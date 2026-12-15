# Rapport complet d'analyse — JF Japanese e-Learning **Minato** (`https://minato-jf.jp/`)

> **Source officielle analysée :** `https://minato-jf.jp/` (The Japan Foundation · 国際交流基金)  
> **Catalogue complet structuré :** [`src/data/minatoCatalog.json`](./src/data/minatoCatalog.json) (119 cours extraits sans erreur, 17 applications mobiles officielles, 10 sites compagnons).

---

## 1. Vue d'ensemble de la plateforme Minato

**JF Japanese e-Learning *Minato*** (« port » en japonais, 港) est la plateforme officielle d'apprentissage en ligne de la **Fondation du Japon** (*The Japan Foundation*). Elle est conçue autour de deux piliers :
1. **Des cours de japonais en ligne** structurés sur le **JF Standard for Japanese-Language Education**, directement aligné sur le **CECR** (Cadre européen commun de référence pour les langues : `A1` → `C2`).
2. **Des communautés d'échange** permettant aux apprenants du monde entier de pratiquer et d'échanger via des tableaux d'affichage de groupe.

### Chiffres clés extraits du catalogue (`minatoCatalog.json`)

- **Total de cours actifs indexés sur la page d'accueil :** **119 cours** (`0` erreur d'extraction)
  - **102 cours destinés aux apprenants**
  - **17 cours destinés aux enseignants** (`【教師向け】` / `【Bagi Pengajar】`, niveaux A2, B1 et B2)
- **Répartition par format :**
  - **112 cours en auto-apprentissage (*Self-Study*)** : gratuits, inscription ouverte à tout moment (*Anytime*), accès de **3 à 6 mois** dès l'inscription.
  - **7 cours avec tuteur (*Tutor Support*)** : cours encadrés avec sessions live, corrections écrites/orales, tirage au sort ou sélection régionale (parfois payants selon les centres culturels locaux).
- **Répartition par niveau CECR (tous cours confondus) :**
  - `A1` : **69 cours**
  - `A1 - A2` : **3 cours**
  - `A2` : **24 cours**
  - `A2 - B1` : **3 cours**
  - `B1` : **15 cours** *(dont 11 destinés aux enseignants + 4 destinés aux apprenants)*
  - `B1 - B2` : **1 cours** *(Anime & Manga *Black Jack*, en japonais)*
  - `B2` : **4 cours** *(tous destinés aux enseignants `【教師向け】`)*
- **Répartition par langue d'explication (12 langues sur les cartes actives) :**
  - English (`26`), 日本語 (`20`), Español (`18`), Bahasa Indonesia (`16`), ภาษาไทย (`13`), 中文 (`5`), Tiếng Việt (`5`), Português (`5`), Magyar (`5`), **Français (`4`)**, Deutsch (`1`), Italiano (`1`).
- **Critères de validation / certificat d'achèvement :**
  - Score minimal de réussite : **60 % (60 points)** sur la majorité des cours *Marugoto*, *Kana*, *Kanji*, *Culture* et *Anime & Manga* ; **70 % (70 points)** sur les cours *Interviews de spécialistes B1*.
  - Répartition type : ~70 % progression dans les modules interactifs + ~30 % test final ou réflexion d'apprentissage.

---

## 2. La pédagogie officielle : JF Standard & Méthode **Marugoto**

La majorité du cursus généraliste de Minato repose sur le manuel officiel ***Marugoto : langue et culture japonaises*** (*Marugoto: Japanese Language and Culture*), qui repose sur :

1. **Les objectifs *Can-do* (JF Standard)** : chaque leçon vise des capacités concrètes (« *Faire des salutations* », « *Passer commande dans un fast-food* », « *Décliner une invitation en donnant une raison* »).
2. **La double approche complémentaire (niveaux A1 & A2) :**
   - **Katsudoo (かつどう · Activités de communication)** : priorité à l'écoute abondante, aux dialogues de la vie réelle et à la prise de parole.
   - **Rikai (りかい · Compréhension du système)** : analyse structurée de la grammaire, du vocabulaire, de l'écriture (Hiragana, Katakana, Kanji) et de la syntaxe.
   - *Note Minato importante :* sur la plateforme, s'inscrire au cours *Katsudoo seul* d'un niveau peut remplacer l'accès à *Katsudoo & Rikai* du même niveau — il est donc recommandé pour un objectif B1–B2 de suivre **Katsudoo & Rikai**.
3. **La transition A2/B1 (Pré-intermédiaire) :**
   - Aux niveaux `A2B1-1` et `A2B1-2`, la structure évolue vers **きいてはなす** (*écouter et parler* en prises de parole plus longues) et **よんでかく** (*lire et écrire* des e-mails, articles de blog et avis structurés).

---

## 3. Inventaire détaillé des cours disponibles pour un apprenant francophone

### A. Les 4 cours disponibles directement en **Français** (Niveau A1)

| ID Minato | Titre officiel | Niveau | Format | Charge estimée | Durée d'accès | Validation |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `KC26_MGKS_A101_FR02` | Marugoto A1-1 (Katsudoo) Cours en auto-apprentissage | `A1` | Self-Study · Gratuit | **24 h** | 6 mois | ≥ 60 pts |
| `KC26_MGRS_A101_FR02` | **Marugoto A1-1 (Katsudoo & Rikai)** Cours en auto-apprentissage | `A1` | Self-Study · Gratuit | **48 h** | 6 mois | ≥ 60 pts |
| `KC26_MGKS_A102_FR02` | Marugoto A1-2 (Katsudoo) Cours en auto-apprentissage | `A1` | Self-Study · Gratuit | **20 h** | 6 mois | ≥ 60 pts |
| `KC26_MGRS_A102_FR02` | **Marugoto A1-2 (Katsudoo & Rikai)** Cours en auto-apprentissage | `A1` | Self-Study · Gratuit | **40 h** | 6 mois | ≥ 60 pts |

> **Constat crucial :** Sur `minato-jf.jp`, le catalogue en **français** s'arrête aujourd'hui au niveau **A1** (`A1-1` et `A1-2`). Des sessions tuteurées ponctuelles existent parfois via des partenaires locaux (ex. *Maison de la culture du Japon à Paris*), mais pour poursuivre vers **A2** et **A2–B1** sur Minato, il faut basculer sur les cours en **anglais** (ou espagnol).

---

### B. Le parcours complet **A1 → A2 → A2/B1** en **Anglais** (24 cours apprenants gratuits)

#### 1. Kana & Kanji (Écriture)
- `KC26_HRGS_A100_EN02` — **Hiragana A1** (14 h · Gratuit · ≥ 60 pts)
- `KC26_KTKS_A100_EN02` — **Katakana A1** (14 h · Gratuit · ≥ 60 pts)
- `KC26_KNJS_A101_EN02` — **Kanji A1-1** (3 h · 20 mots en kanji + origines · ≥ 60 pts)
- `KC26_KNJS_A102_EN02` — **Kanji A1-2** (4 h · 37 mots en kanji · ≥ 60 pts)
- `KC26_KNJS_A201_EN02` — **Kanji A2-1** (10 h · 84 mots en kanji · ≥ 60 pts)

#### 2. Tronc commun Marugoto (A1 → A2/B1)
- `KC26_MGRS_A101_EN02` — **Marugoto A1-1 (Katsudoo & Rikai)** (48 h)
- `KC26_MGRS_A102_EN02` — **Marugoto A1-2 (Katsudoo & Rikai)** (40 h)
- `KC26_MGRS_A201_EN02` — **Marugoto A2-1 (Katsudoo & Rikai)** (48 h — Famille, saisons, ville, sorties, langues)
- `KC26_MGRS_A202_EN02` — **Marugoto A2-2 (Katsudoo & Rikai)** (40 h — Pique-nique, voyages d'affaires, santé, fêtes)
- `KC26_MGRS_A203_EN02` — **Marugoto A2-3 (Katsudoo & Rikai)** (48 h — Nouveaux amis, restaurant, Okinawa, festival)
- `KC26_MGRS_A204_EN02` — **Marugoto A2-4 (Katsudoo & Rikai)** (40 h — Achats en ligne, histoire/culture, écologie, biographies)
- `KC26_MGRS_A205_EN02` — **Marugoto A2B1-1** (40 h — Sport, recherche de logement, *comfort food*, visites, apprentissage des langues)
- `KC26_MGRS_A206_EN02` — **Marugoto A2B1-2** (32 h — Mariage, problèmes personnels, imprévus en voyage, recherche d'emploi)

#### 3. Modules thématiques & culturels complémentaires (EN)
- **Lecture graduée :** `KC26_YOMS_A100_EN02` (*KC Yom Yom A1*, 5 h) & `KC26_YOMS_A201_EN02` (*KC Yom Yom A2 Vol.1*, 6 h)
- **Anime & Manga :** `KC26_ANMS_A100_EN02` (*Greetings A1*, 1 h) & `KC26_ANSS_A200_EN02` (*School Expressions A2*, 3 h)
- **Dialecte & Culture :** `KC26_KSBS_A200_EN02` (*Kansai dialect A2*, 3 h), `KC26_HOVS_A100_EN02` (*Home Visit A1*, 5 h), `KC26_KADS_A100_EN02` (*Kadoo A1*, 1 h), `KC26_SHOS_A100_EN02` (*Shodoo A1*, 1 h), `KC26_SADS_A100_EN02` (*Sadoo A1*, 3 h).

---

### C. Les cours de niveau **B1 et B1–B2** sur Minato (Apprenants vs Enseignants)

1. **Cours B1 / B1–B2 pour apprenants (en japonais, avec aides ponctuelles) :**
   - `KC26_ANBS_B1B2_JA02` — **Japanese in Anime & Manga B1B2 (*Black Jack* d'Osamu Tezuka)** (`B1 - B2`, 5 h, lecture authentique de manga, expressions narratives et avis écrits).
   - `KC26_HIKS_B100_JA02` — **Introduction to Haiku B1** (`B1`, 2 h, compréhension et rédaction de haïkus).
   - `MC26_ISCS_B100_JA02`, `MC26_ISDS_B100_JA02`, `MC26_ISTS_B100_JA02` — **Interviews de spécialistes B1** (Chef cuisinier Asai, danseuse japonaise Irene, maître de thé Mitsui — 5 h chacun, vidéos avec vocabulaire et scripts téléchargeables, annotations en espagnol).
2. **Attention au filtre B1/B2 sur Minato :**
   - Les **4 cours classés `B2`** et **11 des 15 cours classés `B1`** portent la mention **`【教師向け】`** (*For Teachers*) : ce sont des modules de didactique pour professeurs de japonais, et non des cours de langue générale B2.

---

## 4. Applications mobiles & Écosystème officiel de la Fondation du Japon

### Applications gratuites (iOS & Android) listées dans `/Home/JapaneseApplication`
- **HIRAGANA Memory Hint** (EN, ID, TH, VI) — mémorisation des hiragana par associations visuelles + quiz.
- **KATAKANA Memory Hint** (EN, ID, TH, VI) — mémorisation des katakana par associations visuelles + quiz.
- **KANJI Memory Hint 1, 2 & 3** (EN, ID, TH) — séries alignées sur le vocabulaire kanji de *Marugoto*.

### 10 sites compagnons liés depuis Minato
- **Marugoto Online** (`https://www.marugoto-online.jp/info/`) — présentation du cursus et **test de niveau officiel**.
- **Marugoto+ (Plus)** (`https://marugotoweb.jp/en/`) — grammaire, kana et vidéos culturelles associées au manuel.
- **IRODORI Online** (`https://www.irodori-online.jpf.go.jp/`) — cours gratuit orienté vie quotidienne et travail au Japon (`A1–A2`).
- **Hirogaru** (`https://www.hirogaru-nihongo.jpf.go.jp/en/`) — lecture/écoute culturelle `A1–A2`.
- **Anime & Manga** (`https://anime-manga.jp/`) — expressions et registres par genres de manga.
- **Erin's Challenge!** (`https://www.erin.jpf.go.jp/en/`) — mises en situation vidéo et manga.
- **Hikidasu Nihongo** (`https://www.hikidasu.jpf.go.jp/en/`) — programme vidéo immersif.
- **NIHONGO eな** (`https://nihongo-e-na.com/eng/`) — portail de ressources sélectionnées.
- **JLPT Official** (`https://www.jlpt.jp/e/index.html`) — examen officiel N5→N1.
- **MCJP Paris** (`https://www.mcjp.fr/fr`) — partenaire francophone de la Fondation du Japon.

---

## 5. Stratégie recommandée & Feuille de route vers **B1–B2** (~970 heures cumulées)

Puisque Minato excelle de **0 à A2/B1** mais ne propose pas de cursus complet structuré en français au-delà de A1 ni de programme complet B1–B2, **MINATO STUDIO** unifie les deux :

| Phase | Objectif CECR & JLPT | Heures estimées | Contenu Minato officiel | Ce qu'apporte **MINATO STUDIO** |
| :--- | :--- | :--- | :--- | :--- |
| **Phase 1 · Fondations** | `0 → A1` basique (Kana) | ~28 h | `Hiragana A1` (14h) + `Katakana A1` (14h) | Labo Kana complet (92 kana + Dakuten + Yōon), mnémotechniques FR, audio TTS, canevas tracé, dictée & saisie clavier |
| **Phase 2 · Débutant A1** | `A1` (~JLPT N5) | ~95 h | `Marugoto A1-1 & A1-2 FR` (88h) + `Kanji A1-1/2` (7h) | Leçons 1–4 *Katsudoo + Rikai*, Can-do cochables, 28 premiers Kanji, SRS SM-2 |
| **Phase 3 · Élémentaire A2** | `A2` (~JLPT N4) | ~200 h | `Marugoto A2-1 à A2-4 EN` (176h) + `Kanji A2-1` (10h) + `Yom Yom A1/A2` (11h) | Leçons 5–8 en français (formes て, ない, potentiel, neutre), conjugueur 12 formes, lectures graduées |
| **Phase 4 · Seuil B1** | `A2/B1 → B1` (~JLPT N3) | ~250 h | `Marugoto A2B1-1 & 2` (72h) + `Haïku B1` + `Interviews B1` | Leçons 9–12 (conditionnels, passif, causatif, regrets), 24 Kanji B1, comparateur de nuances |
| **Phase 5 · Avancé B2** | `B1 → B2` (~JLPT N2) | ~400 h | `Anime & Manga Black Jack B1-B2` (5h) *(relais nécessaire hors Minato)* | **Pont B2 intégré** : Leçons 13–16 (Keigo pro, presse, registres manga, essais), 22 Kanji B2, textes presse/B2, constructeur de phrases |
