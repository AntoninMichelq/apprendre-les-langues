#!/usr/bin/env python3
"""Scrape exhaustive real course catalog, official apps, and companion sites from https://minato-jf.jp/."""

from __future__ import annotations

import html
import json
import os
import re
import time
import urllib.request
from collections import Counter
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime, timezone
from pathlib import Path
from typing import Any


BASE_URL = "https://minato-jf.jp"
HEADERS = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
    "Accept-Language": "en,fr;q=0.9,ja;q=0.8",
}

COMPANION_TARGETS = {
    "marugoto-online.jp": ("Marugoto Japanese Online Course", "Portail officiel du manuel Marugoto en ligne (versions A1-A2 & test de niveau)"),
    "marugotoweb.jp": ("Marugoto+ (Marugoto Plus)", "Compléments multimédias, vidéos culturelles, grammaire et kana pour Marugoto"),
    "irodori-online.jpf.go.jp": ("IRODORI Japanese Online Course", "Cours en ligne gratuit pour la vie quotidienne et le travail au Japon (A1-A2)"),
    "hirogaru-nihongo.jpf.go.jp": ("Hirogaru, get more of Japan and Japanese", "Articles, vidéos et activités thématiques A1-A2 autour de la culture japonaise"),
    "anime-manga.jp": ("Japanese in Anime & Manga", "Expressions, onomatopées, registres de langue et quiz tirés d'animés et mangas"),
    "erin.jpf.go.jp": ("Erin's Challenge! I can speak Japanese.", "Sketches vidéo, manga et exercices pratiques d'expression orale"),
    "hikidasu.jpf.go.jp": ("Hikidasu Nihongo", "Série vidéo éducative de la Fondation du Japon pour apprendre le japonais de tous les jours"),
    "nihongo-e-na.com": ("NIHONGO eな (Portal for Learning Japanese)", "Annuaire sélectif des meilleurs sites et applications pour apprendre le japonais"),
    "jlpt.jp": ("JLPT Official Website", "Site officiel du Japanese-Language Proficiency Test (N5 à N1)"),
    "mcjp.fr": ("Maison de la culture du Japon à Paris (MCJP)", "Centre culturel japonais à Paris organisant notamment des sessions tuteurées pour francophones"),
}


def fetch_html(url: str, retries: int = 1, timeout: int = 20) -> str:
    last_err: Exception | None = None
    for attempt in range(retries + 1):
        try:
            req = urllib.request.Request(url, headers=HEADERS)
            with urllib.request.urlopen(req, timeout=timeout) as resp:
                return resp.read().decode("utf-8", errors="replace")
        except Exception as exc:  # noqa: BLE001
            last_err = exc
            if attempt < retries:
                time.sleep(0.6)
    raise RuntimeError(f"Failed to fetch {url}: {last_err}")


def strip_html_lines(fragment: str) -> list[str]:
    text = re.sub(r"<script.*?</script>", " ", fragment, flags=re.S | re.I)
    text = re.sub(r"<style.*?</style>", " ", text, flags=re.S | re.I)
    text = re.sub(r"<br\s*/?>", "\n", text, flags=re.I)
    text = re.sub(r"</?(?:p|div|li|tr|h[1-6])[^>]*>", "\n", text, flags=re.I)
    text = re.sub(r"<[^>]+>", " ", text)
    text = html.unescape(text)
    lines = [re.sub(r"\s+", " ", line).strip() for line in text.splitlines()]
    return [line for line in lines if line]


def strip_html_inline(fragment: str) -> str:
    return " ".join(strip_html_lines(fragment))


def parse_homepage(home_html: str) -> dict[str, Any]:
    filters: dict[str, list[str]] = {
        "levels": [],
        "languages": [],
        "categories": [],
        "tuitionFeeTypes": [],
    }
    for m in re.finditer(r'<label[^>]*for=["\']([^"\']+)["\'][^>]*>(.*?)</label>', home_html, re.S | re.I):
        fid = m.group(1)
        label = strip_html_inline(m.group(2))
        if not label:
            continue
        if "JapaneseLevel_" in fid and label not in filters["levels"]:
            filters["levels"].append(label)
        elif "Language_" in fid and label not in filters["languages"]:
            filters["languages"].append(label)
        elif "Categoty_" in fid and label not in filters["categories"]:
            filters["categories"].append(label)
        elif "TuitionFeeType_" in fid and label not in filters["tuitionFeeTypes"]:
            filters["tuitionFeeTypes"].append(label)

    cards: dict[str, dict[str, Any]] = {}
    for m in re.finditer(r'<a href="/CourseDetail/Index/([A-Za-z0-9_]+)">(.*?)</a>', home_html, re.S):
        cid = m.group(1)
        if cid in cards:
            continue
        inner = m.group(2)
        lvl_m = re.search(r'class="course-level"[^>]*>(.*?)</span>', inner, re.S)
        lang_m = re.search(r'class="course-lang"[^>]*>(.*?)</span>', inner, re.S)
        fee_m = re.search(r'class="course-tuitionfeetype[^"]*"[^>]*>(.*?)</div>', inner, re.S)
        st_m = re.search(r"class='course-result[^']*'[^>]*>(.*?)</span>", inner, re.S)
        cards[cid] = {
            "id": cid,
            "url": f"{BASE_URL}/CourseDetail/Index/{cid}",
            "level": strip_html_inline(lvl_m.group(1)) if lvl_m else "",
            "language": strip_html_inline(lang_m.group(1)) if lang_m else "",
            "fee": strip_html_inline(fee_m.group(1)) if fee_m else "",
            "status": strip_html_inline(st_m.group(1)) if st_m else "",
        }

    hrefs = sorted(set(re.findall(r'href=["\'](https?://[^"\']+)["\']', home_html)))
    companions: list[dict[str, str]] = []
    seen_domains: set[str] = set()
    for url in hrefs:
        for domain, (title, desc) in COMPANION_TARGETS.items():
            if domain in url and domain not in seen_domains:
                seen_domains.add(domain)
                companions.append({"domain": domain, "title": title, "url": url, "description": desc})

    return {
        "filters": filters,
        "cards": list(cards.values()),
        "companionSites": companions,
    }


def extract_course_box(page_html: str, heading_keyword: str) -> str:
    pattern = re.compile(
        r'<div class="course-box">\s*<h4 class="h-drop">([^<]*'
        + re.escape(heading_keyword)
        + r'[^<]*)</h4>\s*<div class="p-large[^"]*">(.*?)</div>\s*</div>',
        re.S | re.I,
    )
    m = pattern.search(page_html)
    if m:
        return m.group(2)
    # Fallback matching next course-box or syllabus end
    idx = page_html.find(heading_keyword)
    if idx == -1:
        return ""
    sub = page_html[idx : idx + 6000]
    m2 = re.search(r'<div class="p-large[^"]*">(.*?)</div>', sub, re.S | re.I)
    return m2.group(1) if m2 else ""


def parse_course_detail(card: dict[str, Any]) -> dict[str, Any]:
    cid = card["id"]
    url = card["url"]
    page = fetch_html(url, retries=1, timeout=20)

    title_m = re.search(r'<h3 class="course-title[^"]*">(.*?)</h3>', page, re.S | re.I)
    title = strip_html_inline(title_m.group(1)) if title_m else cid

    # Parse right-column key/value metadata pairs
    meta: dict[str, str] = {}
    for m in re.finditer(
        r'<li class="course-detail-title[^"]*">(.*?)</li>\s*<li[^>]*>(.*?)</li>',
        page,
        re.S | re.I,
    ):
        k = strip_html_inline(m.group(1))
        v = strip_html_inline(m.group(2))
        if k:
            meta[k] = v

    outline_raw = extract_course_box(page, "Outline")
    outline_text = " ".join(strip_html_lines(outline_raw))
    if len(outline_text) > 280:
        outline_short = outline_text[:277].rstrip() + "..."
    else:
        outline_short = outline_text

    cando_raw = extract_course_box(page, "Can-do")
    cando_lines = strip_html_lines(cando_raw)
    can_do_sample = [line for line in cando_lines if len(line) > 4][:8]

    comp_raw = extract_course_box(page, "Completion Requirements")
    comp_lines = strip_html_lines(comp_raw)
    passing_score = next(
        (l for l in comp_lines if any(k in l for k in ["Passing", "合格", "Score", "Puntuación", "point", "%"])),
        comp_lines[0] if comp_lines else "",
    )

    study_category = meta.get("Study Category", "")
    course_type = meta.get("Course Type", "")
    expected_hours = meta.get("Expected Hours of Study", "")
    attendance_period = meta.get("Attendance Period", "")
    operator = meta.get("Course Operator", "")
    level = meta.get("Level of Japanese", "") or card["level"]
    language = meta.get("Language of Explanation", "") or card["language"]
    fee = meta.get("Course Fee", "") or card["fee"]

    is_teacher = (
        "【教師向け】" in title
        or "[For Teachers]" in title
        or "For Teachers" in title
        or "Teaching Method" in study_category
        or "Creating Teaching Materials" in study_category
        or cid.endswith("91")
        or cid.endswith("92")
    )

    return {
        "id": cid,
        "title": title,
        "url": url,
        "level": level,
        "language": language,
        "fee": fee,
        "status": card["status"],
        "courseType": course_type,
        "studyCategory": study_category,
        "expectedHours": expected_hours,
        "attendancePeriod": attendance_period,
        "operator": operator,
        "passingScore": passing_score,
        "isTeacherCourse": is_teacher,
        "outline": outline_short,
        "canDoSample": can_do_sample,
    }


def parse_apps() -> list[dict[str, Any]]:
    apps_html = fetch_html(f"{BASE_URL}/Home/JapaneseApplication", retries=1, timeout=20)
    apps: list[dict[str, Any]] = []
    seen_names: set[str] = set()

    # Each PC block precedes SP block inside <div class="application-box">
    blocks = re.findall(r'<div class="application-box">(.*?)</div>\s*<!--SP-->', apps_html, re.S)
    if not blocks:
        blocks = re.findall(r'<div class="application-box">(.*?)</div>\s*</div>', apps_html, re.S)

    for block in blocks:
        name_m = re.search(r'<p class="app-name">(.*?)</p>', block, re.S)
        if not name_m:
            continue
        name = strip_html_inline(name_m.group(1))
        if not name or name in seen_names:
            continue
        seen_names.add(name)

        star_m = re.search(r'<p class="app-star[^"]*">(.*?)</p>', block, re.S)
        exp_m = re.search(r'<div class="app-exp[^"]*">(.*?)</div>', block, re.S)
        ios_m = re.search(r'href=["\'](https://(?:itunes\.apple|apps\.apple)\.com[^"\']+)["\']', block)
        and_m = re.search(r'href=["\'](https://play\.google\.com[^"\']+)["\']', block)

        apps.append(
            {
                "name": name,
                "price": strip_html_inline(star_m.group(1)) if star_m else "Free",
                "description": strip_html_inline(exp_m.group(1)) if exp_m else "",
                "iosUrl": html.unescape(ios_m.group(1)) if ios_m else "",
                "androidUrl": html.unescape(and_m.group(1)) if and_m else "",
            }
        )

    return apps


def main() -> None:
    root = Path(__file__).resolve().parent.parent
    out_path = root / "src" / "data" / "minatoCatalog.json"
    out_path.parent.mkdir(parents=True, exist_ok=True)

    print("Fetching Minato homepage...")
    home_html = fetch_html(f"{BASE_URL}/", retries=1, timeout=25)
    parsed_home = parse_homepage(home_html)
    cards = parsed_home["cards"]
    print(f"Found {len(cards)} unique course IDs on homepage.")

    courses: list[dict[str, Any]] = []
    errors: list[str] = []

    print(f"Fetching detail pages for {len(cards)} courses...")
    with ThreadPoolExecutor(max_workers=10) as pool:
        futures = {pool.submit(parse_course_detail, card): card["id"] for card in cards}
        for fut, cid in futures.items():
            try:
                courses.append(fut.result())
            except Exception as exc:  # noqa: BLE001
                errors.append(f"{cid}: {exc}")

    # Sort deterministically in original homepage order
    order_map = {c["id"]: i for i, c in enumerate(cards)}
    courses.sort(key=lambda c: order_map.get(c["id"], 9999))

    print("Fetching J-Learning Apps page...")
    apps = parse_apps()

    by_level = dict(Counter(c["level"] for c in courses))
    by_lang = dict(Counter(c["language"] for c in courses))
    by_type = dict(Counter(c["courseType"] for c in courses))
    learner_courses = sum(1 for c in courses if not c["isTeacherCourse"])
    teacher_courses = sum(1 for c in courses if c["isTeacherCourse"])

    catalog = {
        "sourceUrl": f"{BASE_URL}/",
        "scrapedAt": datetime.now(timezone.utc).isoformat(),
        "totalCourses": len(courses),
        "learnerCoursesCount": learner_courses,
        "teacherCoursesCount": teacher_courses,
        "errorsCount": len(errors),
        "errors": errors,
        "stats": {
            "byLevel": by_level,
            "byLanguage": by_lang,
            "byCourseType": by_type,
        },
        "officialFilters": parsed_home["filters"],
        "courses": courses,
        "officialApps": apps,
        "companionSites": parsed_home["companionSites"],
    }

    with open(out_path, "w", encoding="utf-8") as f:
        json.dump(catalog, f, ensure_ascii=False, indent=2)

    print(f"Saved {out_path} ({len(courses)} courses, {len(apps)} apps, {len(parsed_home['companionSites'])} companion sites, {len(errors)} errors).")
    print("By level:", by_level)
    print("By language:", by_lang)
    print(f"Learner vs Teacher: {learner_courses} learner / {teacher_courses} teacher")


if __name__ == "__main__":
    main()
