export type CefrLevel = 'A1' | 'A2' | 'B1' | 'B2'
export type TargetLevel = 'B1' | 'B2' | 'B1_B2'

export type NavTab =
  | 'dashboard'
  | 'kana'
  | 'curriculum'
  | 'kanji'
  | 'grammar'
  | 'immersion'
  | 'minato'

export interface MinatoCourse {
  id: string
  title: string
  url: string
  level: string
  language: string
  fee: string
  status: string
  courseType: string
  studyCategory: string
  expectedHours: string
  attendancePeriod: string
  operator: string
  passingScore: string
  isTeacherCourse: boolean
  outline: string
  canDoSample: string[]
}

export interface MinatoOfficialApp {
  name: string
  price: string
  description: string
  iosUrl: string
  androidUrl: string
}

export interface MinatoCompanionSite {
  domain: string
  title: string
  url: string
  description: string
}

export interface MinatoCatalog {
  sourceUrl: string
  scrapedAt: string
  totalCourses: number
  learnerCoursesCount: number
  teacherCoursesCount: number
  errorsCount: number
  stats: {
    byLevel: Record<string, number>
    byLanguage: Record<string, number>
    byCourseType: Record<string, number>
  }
  officialFilters: {
    levels: string[]
    languages: string[]
    categories: string[]
    tuitionFeeTypes: string[]
  }
  courses: MinatoCourse[]
  officialApps: MinatoOfficialApp[]
  companionSites: MinatoCompanionSite[]
}

export interface KanaChar {
  id: string
  kana: string
  romaji: string
  type: 'hiragana' | 'katakana'
  category: 'basic' | 'dakuten' | 'yoon'
  row: string
  col: string
  mnemonic: string
  confusionHint?: string
  exampleWord: string
  exampleReading: string
  exampleFr: string
}

export interface KanaDrillWord {
  id: string
  jp: string
  romaji: string
  fr: string
  type: 'hiragana' | 'katakana'
}

export interface RubySegment {
  text: string
  reading?: string
}

export interface CanDoItem {
  id: string
  text: string
}

export interface DialogueLine {
  speaker: string
  jp: string
  reading: string
  romaji: string
  fr: string
  segments?: RubySegment[]
  note?: string
}

export interface GrammarExample {
  jp: string
  reading: string
  romaji: string
  fr: string
}

export interface LessonGrammarPoint {
  title: string
  pattern: string
  explanation: string
  frenchTrap?: string
  examples: GrammarExample[]
}

export interface VocabEntry {
  id: string
  jp: string
  reading: string
  romaji: string
  fr: string
  level: CefrLevel
  category: string
  exampleJp: string
  exampleReading: string
  exampleFr: string
}

export interface QuizQuestion {
  id: string
  question: string
  jpPrompt?: string
  options: string[]
  correctIndex: number
  explanation: string
}

export interface Lesson {
  id: string
  number: number
  level: CefrLevel
  minatoRef: string
  theme: string
  title: string
  subtitle: string
  estimatedMinutes: number
  canDo: CanDoItem[]
  culturalNote: string
  dialogue: DialogueLine[]
  grammarPoints: LessonGrammarPoint[]
  vocab: VocabEntry[]
  quiz: QuizQuestion[]
}

export interface KanjiJukugo {
  word: string
  reading: string
  romaji: string
  fr: string
}

export interface KanjiEntry {
  id: string
  char: string
  level: CefrLevel
  meaningFr: string
  onyomi: string[]
  kunyomi: string[]
  strokes: number
  radical: string
  mnemonicFr: string
  jukugo: KanjiJukugo[]
}

export interface GrammarPoint {
  id: string
  level: CefrLevel
  jlpt: 'N5' | 'N4' | 'N3' | 'N2'
  title: string
  pattern: string
  meaningFr: string
  explanationFr: string
  nuanceFr?: string
  examples: GrammarExample[]
}

export interface GrammarComparison {
  id: string
  title: string
  level: CefrLevel
  summary: string
  rows: {
    form: string
    usage: string
    exampleJp: string
    exampleReading: string
    exampleFr: string
  }[]
}

export type VerbGroup = 'godan' | 'ichidan' | 'suru' | 'kuru'

export interface VerbEntry {
  id: string
  dict: string
  reading: string
  romaji: string
  fr: string
  group: VerbGroup
  level: CefrLevel
}

export type ConjugationFormKey =
  | 'dict'
  | 'masu'
  | 'masen'
  | 'nai'
  | 'ta'
  | 'te'
  | 'potential'
  | 'volitional'
  | 'imperative'
  | 'ba'
  | 'tara'
  | 'passive'
  | 'causative'

export interface GlossaryItem {
  surface: string
  reading: string
  romaji: string
  fr: string
}

export interface ReadingPassage {
  id: string
  level: CefrLevel
  sourceInspiration: string
  title: string
  titleJp: string
  paragraphs: {
    jp: string
    reading: string
    romaji: string
    fr: string
  }[]
  glossary: GlossaryItem[]
  questions: QuizQuestion[]
  sentenceBuilderTarget: {
    promptFr: string
    tiles: string[]
    correctOrder: string[]
    reading: string
    romaji: string
  }
}

export interface PlacementQuestion {
  id: string
  level: CefrLevel
  prompt: string
  jpContext?: string
  options: string[]
  correctIndex: number
  explanation: string
}

export type SrsQuality = 1 | 2 | 3 | 4

export interface SrsCardState {
  id: string
  interval: number // days (0 means learning/relearning)
  repetition: number
  easeFactor: number
  dueDate: number // epoch ms
  lapses: number
  lastReviewed?: number
}

export interface CustomCard {
  id: string
  jp: string
  reading: string
  romaji: string
  fr: string
  level: CefrLevel
  note?: string
}

export type StudyLanguage = 'ja' | 'es' | 'ko' | 'ru' | 'zh'
export type WorldLanguageId = 'es' | 'ko' | 'ru' | 'zh'

export interface WorldScriptItem {
  id: string
  symbol: string
  transliteration: string
  group: string
  mnemonicFr: string
  exampleNative: string
  exampleTranslit?: string
  exampleFr: string
  drawable?: boolean
}

export interface WorldDialogueLine {
  speaker: string
  native: string
  translit?: string
  fr: string
  note?: string
}

export interface WorldGrammarCard {
  id: string
  level: CefrLevel
  title: string
  pattern: string
  explanationFr: string
  frenchTrap?: string
  examples: { native: string; translit?: string; fr: string }[]
}

export interface WorldLesson {
  id: string
  number: number
  level: CefrLevel
  theme: string
  title: string
  subtitle: string
  officialRef: string
  canDo: CanDoItem[]
  culturalNote: string
  dialogue: WorldDialogueLine[]
  grammarPoints: WorldGrammarCard[]
  quiz: QuizQuestion[]
}

export interface WorldVocabItem {
  id: string
  native: string
  translit?: string
  fr: string
  level: CefrLevel
  category: string
  exampleNative: string
  exampleFr: string
}

export interface WorldReading {
  id: string
  level: CefrLevel
  title: string
  titleNative: string
  sourceLabel: string
  paragraphs: { native: string; translit?: string; fr: string }[]
  questions: QuizQuestion[]
}

export interface WorldLanguageCoursePack {
  id: WorldLanguageId
  nameFr: string
  nativeName: string
  flag: string
  sealChar: string
  ttsLang: string
  targetExam: string
  totalHoursToB2: number
  objectiveSummaryFr: string
  concreteOutcomes: string[]
  minatoAvailabilityNote: string
  officialPlatform: {
    name: string
    org: string
    url: string
    descriptionFr: string
  }
  scriptTabTitle: string
  scriptIntroFr: string
  scriptItems: WorldScriptItem[]
  lessons: WorldLesson[]
  vocab: WorldVocabItem[]
  grammar: WorldGrammarCard[]
  readings: WorldReading[]
  roadmapPhases: {
    phase: number
    level: CefrLevel
    title: string
    hours: number
    details: string
  }[]
}

export interface WorldLangProgress {
  currentLevel: CefrLevel
  targetLevel: TargetLevel
  masteredScriptIds: string[]
  completedLessonIds: string[]
  lessonScores: Record<string, number>
  checkedCanDoIds: string[]
  completedReadingIds: string[]
  srsCards: Record<string, SrsCardState>
}

export interface UserAccount {
  id: string
  username: string
  email: string
  passwordHash: string
  salt: string
  avatarColor: string
  createdAt: string
  lastLoginAt: string
}

export interface AuthSession {
  accountId: string
  loggedInAt: string
}

export interface UserProgress {
  version: number
  targetLevel: TargetLevel
  currentLevel: CefrLevel
  dailyGoalMinutes: number
  xp: number
  streakDays: number
  lastActiveDate: string // YYYY-MM-DD
  todayMinutes: number
  totalMinutes: number
  masteredKanaIds: string[]
  completedLessonIds: string[]
  lessonScores: Record<string, number>
  checkedCanDoIds: string[]
  completedReadingIds: string[]
  srsCards: Record<string, SrsCardState>
  customCards: CustomCard[]
  worldLanguages: Record<WorldLanguageId, WorldLangProgress>
  placementResult?: {
    level: CefrLevel
    score: number
    total: number
    takenAt: string
  }
}

export interface AppSettings {
  showFurigana: boolean
  showRomaji: boolean
  darkMode: boolean
  ttsRate: number
  srsDirection: 'jp-fr' | 'fr-jp'
}
