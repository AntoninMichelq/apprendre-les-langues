import React, { useMemo, useState } from 'react'
import {
  AlertTriangle,
  Compass,
  ExternalLink,
  Globe,
  Layers,
  Search,
  Smartphone,
  Sparkles,
} from 'lucide-react'
import catalogData from '../data/minatoCatalog.json'
import { FRANCOPHONE_SEQUENCE, ROADMAP_PHASES } from '../data/minatoEcosystem'
import type { MinatoCatalog, MinatoCourse } from '../types'

const catalog = catalogData as MinatoCatalog

type MinatoTab = 'catalog' | 'roadmap' | 'ecosystem'

export const MinatoHubView: React.FC = () => {
  const [tab, setTab] = useState<MinatoTab>('catalog')
  const [search, setSearch] = useState('')
  const [levelFilter, setLevelFilter] = useState('ALL')
  const [langFilter, setLangFilter] = useState('ALL')
  const [audienceFilter, setAudienceFilter] = useState<'learner' | 'teacher' | 'all'>('learner')
  const [feeFilter, setFeeFilter] = useState<'ALL' | 'Free' | 'Charged'>('ALL')
  const [expandedCourseId, setExpandedCourseId] = useState<string | null>(null)

  const languages = useMemo(() => {
    return Object.keys(catalog.stats.byLanguage).sort((a, b) =>
      catalog.stats.byLanguage[b] - catalog.stats.byLanguage[a]
    )
  }, [])

  const filteredCourses = useMemo(() => {
    const q = search.trim().toLowerCase()
    return catalog.courses.filter((c: MinatoCourse) => {
      if (audienceFilter === 'learner' && c.isTeacherCourse) return false
      if (audienceFilter === 'teacher' && !c.isTeacherCourse) return false
      if (levelFilter !== 'ALL' && !c.level.includes(levelFilter)) return false
      if (langFilter !== 'ALL' && c.language !== langFilter) return false
      if (feeFilter !== 'ALL' && c.fee !== feeFilter) return false
      if (!q) return true
      return (
        c.id.toLowerCase().includes(q) ||
        c.title.toLowerCase().includes(q) ||
        c.outline.toLowerCase().includes(q) ||
        c.studyCategory.toLowerCase().includes(q)
      )
    })
  }, [search, levelFilter, langFilter, audienceFilter, feeFilter])

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold flex items-center gap-2">
            Catalogue & Stratégie officielle Minato
          </h1>
          <p className="text-sm text-[var(--text-ink-muted)]">
            Données extraites directement depuis{' '}
            <a
              href="https://minato-jf.jp/"
              target="_blank"
              rel="noreferrer"
              className="text-[var(--indigo-aizome)] underline"
            >
              minato-jf.jp
            </a>{' '}
            : {catalog.totalCourses} cours ({catalog.learnerCoursesCount} apprenants ·{' '}
            {catalog.teacherCoursesCount} enseignants), {catalog.officialApps.length} applications et{' '}
            {catalog.companionSites.length} portails JF.
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2">
        {(
          [
            { id: 'catalog', label: `Explorateur (${catalog.totalCourses} cours réels)`, icon: Compass },
            { id: 'roadmap', label: 'Parcours Francophone → B1 / B2', icon: Layers },
            { id: 'ecosystem', label: 'Apps Memory Hint & Sites JF', icon: Smartphone },
          ] as { id: MinatoTab; label: string; icon: React.ComponentType<{ className?: string }> }[]
        ).map((t) => {
          const Icon = t.icon
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-semibold border cursor-pointer ${
                tab === t.id
                  ? 'bg-[var(--indigo-aizome)] text-white border-[var(--indigo-aizome)]'
                  : 'bg-[var(--bg-surface)] border-[var(--border-subtle)] hover:bg-[var(--bg-surface-muted)]'
              }`}
            >
              <Icon className="w-4 h-4" />
              {t.label}
            </button>
          )
        })}
      </div>

      {/* TAB 1: Catalog Explorer */}
      {tab === 'catalog' && (
        <div className="space-y-4">
          <div className="surface-card p-4 space-y-3">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
              <div className="md:col-span-5 relative">
                <Search className="w-4 h-4 text-[var(--text-ink-muted)] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Rechercher (Marugoto, Black Jack, Kanji, FR02...)"
                  className="w-full pl-9 pr-3 py-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-sm outline-none focus:border-[var(--indigo-aizome)]"
                />
              </div>

              <select
                value={levelFilter}
                onChange={(e) => setLevelFilter(e.target.value)}
                className="md:col-span-2 px-3 py-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-sm"
                aria-label="Filtrer par niveau CECR"
              >
                <option value="ALL">Tous niveaux</option>
                <option value="A1">A1</option>
                <option value="A2">A2</option>
                <option value="B1">B1</option>
                <option value="B2">B2</option>
              </select>

              <select
                value={langFilter}
                onChange={(e) => setLangFilter(e.target.value)}
                className="md:col-span-3 px-3 py-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-sm"
                aria-label="Filtrer par langue"
              >
                <option value="ALL">Toutes langues ({catalog.totalCourses})</option>
                {languages.map((lang) => (
                  <option key={lang} value={lang}>
                    {lang} ({catalog.stats.byLanguage[lang]})
                  </option>
                ))}
              </select>

              <select
                value={feeFilter}
                onChange={(e) => setFeeFilter(e.target.value as 'ALL' | 'Free' | 'Charged')}
                className="md:col-span-2 px-3 py-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-sm"
                aria-label="Filtrer par tarif"
              >
                <option value="ALL">Gratuit & Payant</option>
                <option value="Free">Gratuit (Free)</option>
                <option value="Charged">Payant</option>
              </select>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <div className="flex flex-wrap gap-1.5">
                {(
                  [
                    { id: 'learner', label: `Apprenants (${catalog.learnerCoursesCount})` },
                    { id: 'teacher', label: `Enseignants 【教師向け】 (${catalog.teacherCoursesCount})` },
                    { id: 'all', label: `Tout afficher (${catalog.totalCourses})` },
                  ] as const
                ).map((a) => (
                  <button
                    key={a.id}
                    type="button"
                    onClick={() => setAudienceFilter(a.id)}
                    className={`px-3 py-1 rounded-lg text-xs font-bold border cursor-pointer ${
                      audienceFilter === a.id
                        ? 'bg-[var(--indigo-soft)] text-[var(--indigo-aizome)] border-[var(--indigo-aizome)]'
                        : 'border-[var(--border-subtle)] text-[var(--text-ink-muted)]'
                    }`}
                  >
                    {a.label}
                  </button>
                ))}
              </div>

              <div className="text-xs font-semibold text-[var(--text-ink-muted)]">
                {filteredCourses.length} cours trouvé(s)
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredCourses.map((c) => {
              const expanded = expandedCourseId === c.id
              return (
                <article key={c.id} className="surface-card p-4 space-y-3 flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-[var(--indigo-soft)] text-[var(--indigo-aizome)]">
                          {c.level}
                        </span>
                        <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-[var(--bg-surface-muted)]">
                          {c.language}
                        </span>
                        <span
                          className={`px-2 py-0.5 rounded text-[11px] font-semibold ${
                            c.fee === 'Free'
                              ? 'bg-[var(--matcha-soft)] text-[var(--matcha-ok)]'
                              : 'bg-[var(--yuzu-soft)] text-[var(--yuzu-due)]'
                          }`}
                        >
                          {c.fee}
                        </span>
                      </div>

                      <span className="font-mono-code text-[10px] text-[var(--text-ink-muted)]">
                        {c.id}
                      </span>
                    </div>

                    <h3 className="font-bold text-sm sm:text-base leading-snug">{c.title}</h3>

                    <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-[var(--text-ink-muted)]">
                      {c.courseType && <span>Format : {c.courseType}</span>}
                      {c.expectedHours && <span>Volume : {c.expectedHours}</span>}
                      {c.studyCategory && <span>Catégorie : {c.studyCategory}</span>}
                    </div>

                    {c.outline && (
                      <p className="text-xs text-[var(--text-ink-muted)] leading-relaxed">
                        {c.outline}
                      </p>
                    )}

                    {expanded && c.canDoSample.length > 0 && (
                      <div className="surface-muted p-3 space-y-1">
                        <div className="text-[11px] font-bold text-[var(--indigo-aizome)]">
                          Extrait des objectifs « Can-do » officiels :
                        </div>
                        <ul className="list-disc pl-4 space-y-0.5 text-xs">
                          {c.canDoSample.map((cd, i) => (
                            <li key={i}>{cd}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-[var(--border-subtle)]/70">
                    {c.canDoSample.length > 0 ? (
                      <button
                        type="button"
                        onClick={() => setExpandedCourseId(expanded ? null : c.id)}
                        className="text-xs font-semibold text-[var(--indigo-aizome)] hover:underline cursor-pointer"
                      >
                        {expanded ? 'Masquer Can-do' : `Voir Can-do (${c.canDoSample.length})`}
                      </button>
                    ) : (
                      <span className="text-[11px] text-[var(--text-ink-muted)]">
                        {c.passingScore || c.attendancePeriod}
                      </span>
                    )}

                    <a
                      href={c.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold bg-[var(--bg-surface-muted)] hover:bg-[var(--indigo-soft)] text-[var(--indigo-aizome)]"
                    >
                      Ouvrir sur Minato
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      )}

      {/* TAB 2: Francophone Roadmap */}
      {tab === 'roadmap' && (
        <div className="space-y-6">
          <div className="p-4 rounded-xl border border-[var(--yuzu-due)]/40 bg-[var(--yuzu-soft)] flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-[var(--yuzu-due)] shrink-0 mt-0.5" />
            <div className="text-sm space-y-1">
              <div className="font-bold">Ce que révèle l’audit complet de minato-jf.jp</div>
              <p className="text-xs leading-relaxed">
                Les 4 cours en <strong>français</strong> s’arrêtent à <strong>A1</strong> (
                <code>KC26_MGRS_A101_FR02</code> & <code>A102_FR02</code>). Les cours{' '}
                <strong>A2</strong> et <strong>A2/B1</strong> existent uniquement en{' '}
                <strong>anglais</strong> (ou espagnol), et tous les cours notés <strong>B2</strong>{' '}
                sont réservés aux enseignants (<code>【教師向け】</code>), hormis le module manga{' '}
                <em>Black Jack</em> (<code>B1 / B2</code>). D’où l’intérêt de combiner la séquence
                Minato ci-dessous avec les leçons B1 et B2 francophones intégrées à ce studio.
              </p>
            </div>
          </div>

          <section className="surface-card p-5 space-y-4">
            <h2 className="text-lg font-extrabold flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[var(--indigo-aizome)]" />
              Séquence officielle optimale en 10 étapes sur Minato
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {FRANCOPHONE_SEQUENCE.map((item) => (
                <a
                  key={item.step}
                  href={`https://minato-jf.jp/CourseDetail/Index/${item.id}`}
                  target="_blank"
                  rel="noreferrer"
                  className="surface-muted p-3.5 hover:border-[var(--indigo-aizome)] transition-colors flex items-start justify-between gap-3"
                >
                  <div>
                    <div className="text-xs font-bold text-[var(--indigo-aizome)]">
                      Étape {item.step} · <span className="font-mono-code">{item.id}</span>
                    </div>
                    <div className="font-bold text-sm mt-0.5">{item.label}</div>
                    <div className="text-xs text-[var(--text-ink-muted)] mt-0.5">{item.why}</div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-[var(--text-ink-muted)] shrink-0 mt-1" />
                </a>
              ))}
            </div>
          </section>

          <section className="space-y-3">
            {ROADMAP_PHASES.map((p) => (
              <div key={p.id} className="surface-card p-5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="text-xs font-bold text-[var(--indigo-aizome)]">
                      Phase {p.phaseNumber} · {p.cefrRange} · {p.jlptEquiv}
                    </span>
                    <h3 className="text-lg font-extrabold">{p.title}</h3>
                  </div>
                  <span className="hanko-seal px-2.5 py-0.5 text-xs">
                    ~{p.estimatedHours} h
                  </span>
                </div>
                <ul className="list-disc pl-5 text-sm space-y-1">
                  {p.keyMilestones.map((m, idx) => (
                    <li key={idx}>{m}</li>
                  ))}
                </ul>
                <div className="text-xs text-[var(--text-ink-muted)] pt-2 border-t border-[var(--border-subtle)]">
                  <strong>Stratégie Minato → Apprendre le Japonais :</strong> {p.gapStrategy}
                </div>
              </div>
            ))}
          </section>
        </div>
      )}

      {/* TAB 3: Official Apps & Companion Sites */}
      {tab === 'ecosystem' && (
        <div className="space-y-6">
          <section className="space-y-3">
            <h2 className="text-lg font-extrabold flex items-center gap-2">
              <Globe className="w-4 h-4 text-[var(--indigo-aizome)]" />
              10 sites compagnons officiels de la Fondation du Japon
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {catalog.companionSites.map((s) => (
                <a
                  key={s.domain}
                  href={s.url}
                  target="_blank"
                  rel="noreferrer"
                  className="surface-card p-4 hover:border-[var(--indigo-aizome)] transition-colors flex items-start justify-between gap-3"
                >
                  <div>
                    <div className="font-bold text-sm">{s.title}</div>
                    <div className="text-xs text-[var(--text-ink-muted)] mt-1">
                      {s.description}
                    </div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-[var(--indigo-aizome)] shrink-0 mt-1" />
                </a>
              ))}
            </div>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-extrabold flex items-center gap-2">
              <Smartphone className="w-4 h-4 text-[var(--indigo-aizome)]" />
              Applications mobiles officielles Memory Hint (17)
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {catalog.officialApps.map((app) => (
                <div key={app.name} className="surface-card p-4 space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-bold text-sm">{app.name}</h3>
                    <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-[var(--matcha-soft)] text-[var(--matcha-ok)]">
                      {app.price}
                    </span>
                  </div>
                  <p className="text-xs text-[var(--text-ink-muted)]">{app.description}</p>
                  <div className="flex items-center gap-2 pt-1">
                    {app.iosUrl && (
                      <a
                        href={app.iosUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)]"
                      >
                        App Store <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                    {app.androidUrl && (
                      <a
                        href={app.androidUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)]"
                      >
                        Google Play <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}
    </div>
  )
}
