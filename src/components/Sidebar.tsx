import React from 'react'
import {
  ArrowLeft,
  BookOpen,
  Compass,
  GraduationCap,
  Home,
  Languages,
  Layers,
  Newspaper,
  Sparkles,
  UserCircle2,
} from 'lucide-react'
import { STUDY_LANGUAGE_META } from '../data/worldLanguagesData'
import type { NavTab, StudyLanguage, TargetLevel, UserAccount } from '../types'
import { formatExamForTarget, formatTargetGoalShort } from '../utils/targetGoal'

interface NavItem {
  id: NavTab
  label: string
  jpLabel: string
  icon: React.ComponentType<{ className?: string }>
}

const LANG_ORDER: StudyLanguage[] = ['ja', 'es', 'ko', 'ru', 'zh']

export function getNavItemsForLanguage(lang: StudyLanguage): NavItem[] {
  if (lang === 'ja') {
    return [
      { id: 'dashboard', label: 'Tableau de bord', jpLabel: 'ホーム', icon: Home },
      { id: 'kana', label: 'Labo Kana', jpLabel: 'かな', icon: Languages },
      { id: 'curriculum', label: 'Parcours A1→B2', jpLabel: '講座', icon: GraduationCap },
      { id: 'kanji', label: 'Kanji & SRS', jpLabel: '漢字', icon: Layers },
      { id: 'grammar', label: 'Grammaire & Verbes', jpLabel: '文法', icon: BookOpen },
      { id: 'immersion', label: 'Lecture & Écoute', jpLabel: '読解', icon: Newspaper },
      { id: 'minato', label: 'Ressources Minato', jpLabel: '公式資料', icon: Compass },
    ]
  }
  return [
    { id: 'dashboard', label: 'Tableau de bord', jpLabel: 'Accueil', icon: Home },
    { id: 'kana', label: 'Écriture & Sons', jpLabel: 'Alphabet', icon: Languages },
    { id: 'curriculum', label: 'Parcours A1→B2', jpLabel: 'Cours', icon: GraduationCap },
    { id: 'kanji', label: 'Vocabulaire & SRS', jpLabel: 'SM-2', icon: Layers },
    { id: 'grammar', label: 'Grammaire A1→B2', jpLabel: 'Règles', icon: BookOpen },
    { id: 'immersion', label: 'Lectures & Audio', jpLabel: 'Textes', icon: Newspaper },
    { id: 'minato', label: 'Ressources officielles', jpLabel: 'Officiel', icon: Compass },
  ]
}

interface SidebarProps {
  activeLanguage: StudyLanguage
  onSelectLanguage: (lang: StudyLanguage) => void
  onGoHome: () => void
  activeTab: NavTab
  onSelectTab: (tab: NavTab) => void
  targetLevel: TargetLevel
  dueCount: number
  activeAccount: UserAccount | null
  onOpenPlacement: () => void
  onOpenAccountModal: () => void
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeLanguage,
  onSelectLanguage,
  onGoHome,
  activeTab,
  onSelectTab,
  targetLevel,
  dueCount,
  activeAccount,
  onOpenPlacement,
  onOpenAccountModal,
}) => {
  const navItems = getNavItemsForLanguage(activeLanguage)
  const meta = STUDY_LANGUAGE_META[activeLanguage]
  const brandTitle =
    activeLanguage === 'ja'
      ? 'Apprendre le Japonais'
      : activeLanguage === 'es'
        ? 'Apprendre l’Espagnol'
        : `Apprendre le ${meta.nameFr}`

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex lg:flex-col w-68 shrink-0 border-r border-[var(--border-subtle)] bg-[var(--bg-surface)] min-h-screen sticky top-0 h-screen">
        <div className="p-4 border-b border-[var(--border-subtle)] space-y-3.5">
          <button
            type="button"
            onClick={onGoHome}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--text-ink-muted)] hover:text-[var(--indigo-aizome)] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Toutes les langues
          </button>

          <div className="flex items-center gap-3">
            <span
              className="hanko-seal w-9 h-9 text-base font-jp-serif shrink-0"
              style={{ borderColor: meta.accentHex, color: meta.accentHex }}
            >
              {meta.scriptMonogram}
            </span>
            <div className="min-w-0">
              <div className="font-extrabold tracking-tight text-sm leading-tight truncate">
                {brandTitle}
              </div>
              <div className="text-[11px] text-[var(--text-ink-muted)] truncate mt-0.5">
                {meta.nativeName} · {formatExamForTarget(activeLanguage, targetLevel)}
              </div>
            </div>
          </div>

          {/* 5-language monogram switcher (crisp across all OS fonts) */}
          <div className="grid grid-cols-5 gap-1.5" role="group" aria-label="Changer de langue">
            {LANG_ORDER.map((id) => {
              const m = STUDY_LANGUAGE_META[id]
              const isSelected = activeLanguage === id
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => onSelectLanguage(id)}
                  title={`${m.nameFr} (${m.nativeName})`}
                  aria-pressed={isSelected}
                  className={`py-1.5 rounded-xl border text-center cursor-pointer transition-all ${
                    isSelected
                      ? 'border-[var(--indigo-aizome)] bg-[var(--indigo-soft)] shadow-xs'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-surface-muted)]/70 hover:bg-[var(--bg-surface-muted)]'
                  }`}
                >
                  <div
                    className="text-sm font-extrabold leading-none"
                    style={{ color: isSelected ? m.accentHex : 'var(--text-ink)' }}
                  >
                    {m.scriptMonogram}
                  </div>
                  <div className="text-[10px] font-bold mt-1 uppercase tracking-wider text-[var(--text-ink-muted)]">
                    {id}
                  </div>
                </button>
              )
            })}
          </div>
        </div>

        <nav className="flex-1 p-3 space-y-1 overflow-y-auto" aria-label="Navigation principale">
          {navItems.map((item) => {
            const Icon = item.icon
            const active = activeTab === item.id
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className={`relative w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm transition-colors cursor-pointer ${
                  active
                    ? 'bg-[var(--indigo-soft)] text-[var(--indigo-aizome)] font-semibold'
                    : 'text-[var(--text-ink)] hover:bg-[var(--bg-surface-muted)]'
                }`}
              >
                {active && (
                  <span
                    className="absolute left-0 top-2 bottom-2 w-1 rounded-r-full bg-[var(--indigo-aizome)]"
                    aria-hidden="true"
                  />
                )}
                <span className="flex items-center gap-2.5 min-w-0">
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="truncate">{item.label}</span>
                </span>
                <span className="flex items-center gap-1.5 shrink-0">
                  {item.id === 'kanji' && dueCount > 0 && (
                    <span className="px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-[var(--yuzu-soft)] text-[var(--yuzu-due)] kpi-value">
                      {dueCount}
                    </span>
                  )}
                  <span className="text-[11px] font-jp text-[var(--text-ink-muted)]">
                    {item.jpLabel}
                  </span>
                </span>
              </button>
            )
          })}
        </nav>

        <div className="p-3.5 border-t border-[var(--border-subtle)] space-y-2.5">
          {activeLanguage === 'ja' && (
            <button
              type="button"
              onClick={onOpenPlacement}
              className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] text-[var(--indigo-aizome)] hover:border-[var(--indigo-aizome)]/50 transition-colors cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Test de niveau JP
            </button>
          )}

          {/* Compact Account block */}
          <button
            type="button"
            onClick={onOpenAccountModal}
            className="w-full surface-muted p-2.5 flex items-center gap-2.5 hover:border-[var(--indigo-aizome)]/40 transition-colors cursor-pointer text-left"
          >
            {activeAccount ? (
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-extrabold shrink-0"
                style={{ backgroundColor: activeAccount.avatarColor }}
              >
                {activeAccount.username.slice(0, 2).toUpperCase()}
              </div>
            ) : (
              <UserCircle2 className="w-8 h-8 text-[var(--text-ink-muted)] shrink-0" />
            )}
            <div className="min-w-0 flex-1">
              <div className="text-xs font-bold truncate">
                {activeAccount ? activeAccount.username : 'Mode Invité'}
              </div>
              <div className="text-[11px] text-[var(--text-ink-muted)] truncate">
                {activeAccount ? 'Compte sauvegardé' : 'Sauvegarder un compte'}
              </div>
            </div>
          </button>

          <div className="flex items-center justify-between text-[11px] font-medium text-[var(--text-ink-muted)] px-1">
            <span>5 langues · Cap {formatTargetGoalShort(targetLevel)}</span>
            <span className="font-mono-code text-[10px]">CECR</span>
          </div>
        </div>
      </aside>

      {/* Mobile bottom bar */}
      <nav
        className="lg:hidden fixed bottom-0 left-0 right-0 z-40 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]/95 backdrop-blur-md flex items-center justify-around px-1 py-1.5"
        aria-label="Navigation mobile"
      >
        {navItems.map((item) => {
          const Icon = item.icon
          const active = activeTab === item.id
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTab(item.id)}
              className={`relative flex flex-col items-center justify-center px-2 py-1 rounded-lg text-[10px] cursor-pointer ${
                active ? 'text-[var(--indigo-aizome)] font-bold' : 'text-[var(--text-ink-muted)]'
              }`}
            >
              <Icon className="w-4 h-4 mb-0.5" />
              <span className="truncate max-w-[54px]">{item.jpLabel}</span>
              {item.id === 'kanji' && dueCount > 0 && (
                <span className="absolute -top-0.5 right-0.5 w-2 h-2 rounded-full bg-[var(--yuzu-due)]" />
              )}
            </button>
          )
        })}
      </nav>
    </>
  )
}
