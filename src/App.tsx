import { useEffect, useState } from 'react'
import { AccountModal } from './components/AccountModal'
import { PlacementModal } from './components/PlacementModal'
import { Sidebar } from './components/Sidebar'
import { TopBar } from './components/TopBar'
import { LESSONS } from './data/lessonsData'
import { WORLD_LANGUAGES_MAP } from './data/worldLanguagesData'
import type {
  AppSettings,
  CefrLevel,
  CustomCard,
  NavTab,
  SrsQuality,
  StudyLanguage,
  TargetLevel,
  UserAccount,
  UserProgress,
  WorldLanguageId,
} from './types'
import { getActiveAccount } from './utils/auth'
import { createInitialCard, getSrsStats, reviewCard } from './utils/srs'
import {
  getDefaultProgress,
  loadProgress,
  loadSettings,
  saveProgress,
  saveSettings,
} from './utils/storage'
import { CurriculumView } from './views/CurriculumView'
import { DashboardView } from './views/DashboardView'
import { GrammarLabView } from './views/GrammarLabView'
import { HomeHubView } from './views/HomeHubView'
import { ImmersionLabView } from './views/ImmersionLabView'
import { KanaLabView } from './views/KanaLabView'
import { KanjiSrsView } from './views/KanjiSrsView'
import { MinatoHubView } from './views/MinatoHubView'
import { WorldLanguageWorkspace } from './views/WorldLanguageWorkspace'

function formatClockTime(): string {
  return new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })
}

export function App() {
  const [activeAccount, setActiveAccount] = useState<UserAccount | null>(() =>
    getActiveAccount()
  )
  const [progress, setProgress] = useState<UserProgress>(() => {
    const acc = getActiveAccount()
    return loadProgress(acc?.id)
  })
  const [settings, setSettings] = useState<AppSettings>(() => loadSettings())
  const [activeLanguage, setActiveLanguage] = useState<StudyLanguage>('ja')
  const [showHomeHub, setShowHomeHub] = useState(true)
  const [activeTab, setActiveTab] = useState<NavTab>('dashboard')
  const [selectedLessonId, setSelectedLessonId] = useState<string>(LESSONS[0].id)
  const [placementOpen, setPlacementOpen] = useState(false)
  const [accountModalOpen, setAccountModalOpen] = useState(false)
  const [lastSavedAt, setLastSavedAt] = useState<string | null>(() => formatClockTime())
  const [toast, setToast] = useState<string | null>(null)

  useEffect(() => {
    saveProgress(progress, activeAccount?.id)
    setLastSavedAt(formatClockTime())
  }, [progress, activeAccount])

  useEffect(() => {
    saveSettings(settings)
    if (settings.darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [settings])

  const notify = (msg: string) => {
    setToast(msg)
    setTimeout(() => {
      setToast((curr) => (curr === msg ? null : curr))
    }, 3400)
  }

  const toggleSetting = (key: 'showFurigana' | 'showRomaji' | 'darkMode') => {
    setSettings((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  const recordPractice = (minutes: number, xp: number) => {
    setProgress((prev) => ({
      ...prev,
      xp: prev.xp + xp,
      todayMinutes: prev.todayMinutes + minutes,
      totalMinutes: prev.totalMinutes + minutes,
    }))
  }

  // Japanese handlers
  const handleToggleMasteredKana = (kanaId: string) => {
    setProgress((prev) => {
      const exists = prev.masteredKanaIds.includes(kanaId)
      return {
        ...prev,
        xp: exists ? prev.xp : prev.xp + 5,
        masteredKanaIds: exists
          ? prev.masteredKanaIds.filter((id) => id !== kanaId)
          : [...prev.masteredKanaIds, kanaId],
      }
    })
  }

  const handleToggleCanDo = (canDoId: string) => {
    setProgress((prev) => {
      const exists = prev.checkedCanDoIds.includes(canDoId)
      return {
        ...prev,
        xp: exists ? prev.xp : prev.xp + 10,
        checkedCanDoIds: exists
          ? prev.checkedCanDoIds.filter((id) => id !== canDoId)
          : [...prev.checkedCanDoIds, canDoId],
      }
    })
  }

  const handleAddCardToSrs = (cardId: string, label: string) => {
    setProgress((prev) => {
      if (prev.srsCards[cardId]) return prev
      return {
        ...prev,
        srsCards: {
          ...prev.srsCards,
          [cardId]: createInitialCard(cardId),
        },
      }
    })
    notify(`« ${label} » ajouté à vos révisions SRS !`)
  }

  const handleAddBatchToSrs = (cardIds: string[], label: string) => {
    setProgress((prev) => {
      const next = { ...prev.srsCards }
      let added = 0
      for (const id of cardIds) {
        if (!next[id]) {
          next[id] = createInitialCard(id)
          added += 1
        }
      }
      if (added === 0) {
        notify('Ces cartes sont déjà dans votre deck SRS.')
        return prev
      }
      notify(`${added} nouvelle(s) carte(s) ajoutée(s) (${label}) !`)
      return { ...prev, srsCards: next }
    })
  }

  const handleReviewCard = (cardId: string, quality: SrsQuality) => {
    setProgress((prev) => {
      const existing = prev.srsCards[cardId] ?? createInitialCard(cardId)
      const updated = reviewCard(existing, quality)
      return {
        ...prev,
        xp: prev.xp + (quality >= 3 ? 6 : 2),
        todayMinutes: prev.todayMinutes + 1,
        totalMinutes: prev.totalMinutes + 1,
        srsCards: {
          ...prev.srsCards,
          [cardId]: updated,
        },
      }
    })
  }

  const handleCreateCustomCard = (card: Omit<CustomCard, 'id'>) => {
    const id = `custom-${Date.now()}`
    const fullCard: CustomCard = { id, ...card }
    setProgress((prev) => ({
      ...prev,
      customCards: [fullCard, ...prev.customCards],
      srsCards: {
        ...prev.srsCards,
        [id]: createInitialCard(id),
      },
    }))
    notify(`Carte personnelle « ${card.jp} » créée et ajoutée au SRS !`)
  }

  const handleCompleteLessonQuiz = (
    lessonId: string,
    scorePct: number,
    xpEarned: number
  ) => {
    setProgress((prev) => {
      const prevBest = prev.lessonScores[lessonId] ?? 0
      const passed = scorePct >= 60
      const completed =
        passed && !prev.completedLessonIds.includes(lessonId)
          ? [...prev.completedLessonIds, lessonId]
          : prev.completedLessonIds
      return {
        ...prev,
        xp: prev.xp + xpEarned,
        todayMinutes: prev.todayMinutes + 10,
        totalMinutes: prev.totalMinutes + 10,
        completedLessonIds: completed,
        lessonScores: {
          ...prev.lessonScores,
          [lessonId]: Math.max(prevBest, scorePct),
        },
      }
    })
  }

  const handleCompleteReading = (readingId: string) => {
    setProgress((prev) => {
      if (prev.completedReadingIds.includes(readingId)) return prev
      return {
        ...prev,
        xp: prev.xp + 25,
        todayMinutes: prev.todayMinutes + 8,
        totalMinutes: prev.totalMinutes + 8,
        completedReadingIds: [...prev.completedReadingIds, readingId],
      }
    })
    notify('Lecture validée ! +25 XP')
  }

  const handleApplyPlacement = (
    level: CefrLevel,
    score: number,
    total: number,
    jumpToLessonId: string
  ) => {
    setProgress((prev) => ({
      ...prev,
      currentLevel: level,
      placementResult: {
        level,
        score,
        total,
        takenAt: new Date().toISOString(),
      },
    }))
    setActiveLanguage('ja')
    setSelectedLessonId(jumpToLessonId)
    setActiveTab('curriculum')
    notify(`Niveau ${level} appliqué ! Ouverture de la leçon recommandée.`)
  }

  // World languages (es, ko, ru, zh) handlers
  const handleToggleWorldScript = (langId: WorldLanguageId, scriptId: string) => {
    setProgress((prev) => {
      const wp = prev.worldLanguages[langId]
      const exists = wp.masteredScriptIds.includes(scriptId)
      return {
        ...prev,
        xp: exists ? prev.xp : prev.xp + 5,
        worldLanguages: {
          ...prev.worldLanguages,
          [langId]: {
            ...wp,
            masteredScriptIds: exists
              ? wp.masteredScriptIds.filter((id) => id !== scriptId)
              : [...wp.masteredScriptIds, scriptId],
          },
        },
      }
    })
  }

  const handleToggleWorldCanDo = (langId: WorldLanguageId, canDoId: string) => {
    setProgress((prev) => {
      const wp = prev.worldLanguages[langId]
      const exists = wp.checkedCanDoIds.includes(canDoId)
      return {
        ...prev,
        xp: exists ? prev.xp : prev.xp + 10,
        worldLanguages: {
          ...prev.worldLanguages,
          [langId]: {
            ...wp,
            checkedCanDoIds: exists
              ? wp.checkedCanDoIds.filter((id) => id !== canDoId)
              : [...wp.checkedCanDoIds, canDoId],
          },
        },
      }
    })
  }

  const handleCompleteWorldQuiz = (
    langId: WorldLanguageId,
    lessonId: string,
    pct: number
  ) => {
    setProgress((prev) => {
      const wp = prev.worldLanguages[langId]
      const prevBest = wp.lessonScores[lessonId] ?? 0
      const passed = pct >= 60
      const completed =
        passed && !wp.completedLessonIds.includes(lessonId)
          ? [...wp.completedLessonIds, lessonId]
          : wp.completedLessonIds
      return {
        ...prev,
        xp: prev.xp + (passed ? 50 : 15),
        todayMinutes: prev.todayMinutes + 10,
        totalMinutes: prev.totalMinutes + 10,
        worldLanguages: {
          ...prev.worldLanguages,
          [langId]: {
            ...wp,
            completedLessonIds: completed,
            lessonScores: {
              ...wp.lessonScores,
              [lessonId]: Math.max(prevBest, pct),
            },
          },
        },
      }
    })
  }

  const handleCompleteWorldReading = (langId: WorldLanguageId, readingId: string) => {
    setProgress((prev) => {
      const wp = prev.worldLanguages[langId]
      if (wp.completedReadingIds.includes(readingId)) return prev
      return {
        ...prev,
        xp: prev.xp + 25,
        todayMinutes: prev.todayMinutes + 8,
        totalMinutes: prev.totalMinutes + 8,
        worldLanguages: {
          ...prev.worldLanguages,
          [langId]: {
            ...wp,
            completedReadingIds: [...wp.completedReadingIds, readingId],
          },
        },
      }
    })
    notify('Lecture validée ! +25 XP')
  }

  const handleAddWorldVocabToSrs = (
    langId: WorldLanguageId,
    vocabId: string,
    label: string
  ) => {
    setProgress((prev) => {
      const wp = prev.worldLanguages[langId]
      if (wp.srsCards[vocabId]) return prev
      return {
        ...prev,
        worldLanguages: {
          ...prev.worldLanguages,
          [langId]: {
            ...wp,
            srsCards: {
              ...wp.srsCards,
              [vocabId]: createInitialCard(vocabId),
            },
          },
        },
      }
    })
    notify(`« ${label} » ajouté au SRS !`)
  }

  const handleReviewWorldSrs = (
    langId: WorldLanguageId,
    cardId: string,
    quality: SrsQuality
  ) => {
    setProgress((prev) => {
      const wp = prev.worldLanguages[langId]
      const existing = wp.srsCards[cardId] ?? createInitialCard(cardId)
      const updated = reviewCard(existing, quality)
      return {
        ...prev,
        xp: prev.xp + (quality >= 3 ? 6 : 2),
        todayMinutes: prev.todayMinutes + 1,
        totalMinutes: prev.totalMinutes + 1,
        worldLanguages: {
          ...prev.worldLanguages,
          [langId]: {
            ...wp,
            srsCards: {
              ...wp.srsCards,
              [cardId]: updated,
            },
          },
        },
      }
    })
  }

  const handleUpdateWorldTarget = (langId: WorldLanguageId, level: TargetLevel) => {
    setProgress((prev) => ({
      ...prev,
      worldLanguages: {
        ...prev.worldLanguages,
        [langId]: {
          ...prev.worldLanguages[langId],
          targetLevel: level,
        },
      },
    }))
  }

  const handleUpdateActiveTargetLevel = (level: TargetLevel) => {
    if (activeLanguage === 'ja') {
      setProgress((p) => ({ ...p, targetLevel: level }))
    } else {
      handleUpdateWorldTarget(activeLanguage, level)
    }
  }

  const handleUpdateAllTargetLevels = (level: TargetLevel) => {
    setProgress((p) => ({
      ...p,
      targetLevel: level,
      worldLanguages: {
        es: { ...p.worldLanguages.es, targetLevel: level },
        ko: { ...p.worldLanguages.ko, targetLevel: level },
        ru: { ...p.worldLanguages.ru, targetLevel: level },
        zh: { ...p.worldLanguages.zh, targetLevel: level },
      },
    }))
  }

  // Due count badge for active language
  const activeDueCount =
    activeLanguage === 'ja'
      ? getSrsStats(progress.srsCards).dueCount
      : getSrsStats(progress.worldLanguages[activeLanguage].srsCards).dueCount

  const displayedCurrentLevel =
    activeLanguage === 'ja'
      ? progress.currentLevel
      : progress.worldLanguages[activeLanguage].currentLevel

  const displayedTargetLevel =
    activeLanguage === 'ja'
      ? progress.targetLevel
      : progress.worldLanguages[activeLanguage].targetLevel

  return (
    <>
      {showHomeHub ? (
        <HomeHubView
          progress={progress}
          activeAccount={activeAccount}
          settings={settings}
          onSelectLanguage={(lang) => {
            setActiveLanguage(lang)
            setActiveTab('dashboard')
            setShowHomeHub(false)
          }}
          onUpdateAllTargetLevels={handleUpdateAllTargetLevels}
          onToggleDarkMode={() => toggleSetting('darkMode')}
          onOpenAccountModal={() => setAccountModalOpen(true)}
        />
      ) : (
        <div className="min-h-screen flex bg-[var(--bg-canvas)] text-[var(--text-ink)]">
          <Sidebar
            activeLanguage={activeLanguage}
            onSelectLanguage={(lang) => {
              setActiveLanguage(lang)
              setActiveTab('dashboard')
            }}
            onGoHome={() => setShowHomeHub(true)}
            activeTab={activeTab}
            onSelectTab={setActiveTab}
            targetLevel={displayedTargetLevel}
            dueCount={activeDueCount}
            activeAccount={activeAccount}
            onOpenPlacement={() => setPlacementOpen(true)}
            onOpenAccountModal={() => setAccountModalOpen(true)}
          />

          <div className="flex-1 min-w-0 flex flex-col pb-20 lg:pb-8">
            <TopBar
              activeLanguage={activeLanguage}
              onSelectLanguage={(lang) => {
                setActiveLanguage(lang)
                setActiveTab('dashboard')
              }}
              onGoHome={() => setShowHomeHub(true)}
              currentLevel={displayedCurrentLevel}
              targetLevel={displayedTargetLevel}
              onUpdateTargetLevel={handleUpdateActiveTargetLevel}
              settings={settings}
              activeAccount={activeAccount}
              lastSavedAt={lastSavedAt}
              onToggleSetting={toggleSetting}
              onOpenAccountModal={() => setAccountModalOpen(true)}
            />

        <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6">
          {activeLanguage === 'ja' ? (
            <>
              {activeTab === 'dashboard' && (
                <DashboardView
                  progress={progress}
                  activeAccount={activeAccount}
                  lastSavedAt={lastSavedAt}
                  onNavigate={setActiveTab}
                  onSelectLesson={(id) => {
                    setSelectedLessonId(id)
                    setActiveTab('curriculum')
                  }}
                  onUpdateDailyGoal={(minutes) =>
                    setProgress((p) => ({ ...p, dailyGoalMinutes: minutes }))
                  }
                  onUpdateTargetLevel={(targetLevel) =>
                    setProgress((p) => ({ ...p, targetLevel }))
                  }
                  onOpenPlacement={() => setPlacementOpen(true)}
                  onOpenAccountModal={() => setAccountModalOpen(true)}
                  onImportProgress={(next) => setProgress(next)}
                  onResetProgress={() => {
                    setProgress(getDefaultProgress())
                    notify('Progression réinitialisée.')
                  }}
                  onNotify={notify}
                />
              )}

              {activeTab === 'kana' && (
                <KanaLabView
                  masteredKanaIds={progress.masteredKanaIds}
                  onToggleMasteredKana={handleToggleMasteredKana}
                  onRecordPractice={recordPractice}
                  ttsRate={settings.ttsRate}
                />
              )}

              {activeTab === 'curriculum' && (
                <CurriculumView
                  progress={progress}
                  settings={settings}
                  selectedLessonId={selectedLessonId}
                  onSelectLesson={setSelectedLessonId}
                  onToggleCanDo={handleToggleCanDo}
                  onAddVocabToSrs={handleAddCardToSrs}
                  onCompleteLessonQuiz={handleCompleteLessonQuiz}
                />
              )}

              {activeTab === 'kanji' && (
                <KanjiSrsView
                  progress={progress}
                  settings={settings}
                  onToggleSrsDirection={() =>
                    setSettings((s) => ({
                      ...s,
                      srsDirection: s.srsDirection === 'jp-fr' ? 'fr-jp' : 'jp-fr',
                    }))
                  }
                  onReviewCard={handleReviewCard}
                  onAddCardToSrs={handleAddCardToSrs}
                  onAddBatchToSrs={handleAddBatchToSrs}
                  onCreateCustomCard={handleCreateCustomCard}
                />
              )}

              {activeTab === 'grammar' && (
                <GrammarLabView
                  settings={settings}
                  onRecordPractice={recordPractice}
                />
              )}

              {activeTab === 'immersion' && (
                <ImmersionLabView
                  progress={progress}
                  settings={settings}
                  onCompleteReading={handleCompleteReading}
                  onAddGlossaryToSrs={handleCreateCustomCard}
                />
              )}

              {activeTab === 'minato' && <MinatoHubView />}
            </>
          ) : (
            <WorldLanguageWorkspace
              pack={WORLD_LANGUAGES_MAP[activeLanguage]}
              activeTab={activeTab}
              onNavigate={setActiveTab}
              progress={progress}
              langProgress={progress.worldLanguages[activeLanguage]}
              settings={settings}
              activeAccount={activeAccount}
              onOpenAccountModal={() => setAccountModalOpen(true)}
              onToggleScriptMastered={handleToggleWorldScript}
              onToggleCanDo={handleToggleWorldCanDo}
              onCompleteLessonQuiz={handleCompleteWorldQuiz}
              onCompleteReading={handleCompleteWorldReading}
              onAddVocabToSrs={handleAddWorldVocabToSrs}
              onReviewSrsCard={handleReviewWorldSrs}
              onUpdateTargetLevel={handleUpdateWorldTarget}
              onUpdateDailyGoal={(minutes) =>
                setProgress((p) => ({ ...p, dailyGoalMinutes: minutes }))
              }
              onRecordPractice={recordPractice}
            />
          )}
        </main>
      </div>
    </div>
      )}

      <PlacementModal
        isOpen={placementOpen}
        onClose={() => setPlacementOpen(false)}
        onApplyLevel={handleApplyPlacement}
      />

      <AccountModal
        isOpen={accountModalOpen}
        activeAccount={activeAccount}
        progress={progress}
        lastSavedAt={lastSavedAt}
        onClose={() => setAccountModalOpen(false)}
        onAuthSuccess={(account, nextProgress, notice) => {
          setActiveAccount(account)
          setProgress(nextProgress)
          notify(notice)
        }}
        onLogout={() => {
          setActiveAccount(null)
          setProgress(loadProgress(null))
          notify('Déconnecté. Retour en mode Invité.')
        }}
        onAccountUpdated={(account, notice) => {
          setActiveAccount(account)
          notify(notice)
        }}
        onImportProgress={(next) => setProgress(next)}
        onNotify={notify}
      />

      {toast && (
        <div className="fixed bottom-20 lg:bottom-6 right-6 z-50 px-4 py-3 rounded-xl shadow-xl bg-[var(--text-ink)] text-[var(--bg-canvas)] text-sm font-semibold">
          {toast}
        </div>
      )}
    </>
  )
}

export default App
