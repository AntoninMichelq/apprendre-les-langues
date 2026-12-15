import { LANG_ES_PACK } from './langEsData'
import { LANG_KO_PACK } from './langKoData'
import { LANG_RU_PACK } from './langRuData'
import { LANG_ZH_PACK } from './langZhData'
import type { StudyLanguage, WorldLanguageCoursePack, WorldLanguageId } from '../types'

export const WORLD_LANGUAGES_MAP: Record<WorldLanguageId, WorldLanguageCoursePack> = {
  es: LANG_ES_PACK,
  ko: LANG_KO_PACK,
  ru: LANG_RU_PACK,
  zh: LANG_ZH_PACK,
}

export const WORLD_LANGUAGES_LIST: WorldLanguageCoursePack[] = [
  LANG_ES_PACK,
  LANG_KO_PACK,
  LANG_RU_PACK,
  LANG_ZH_PACK,
]

export interface StudyLanguageMeta {
  id: StudyLanguage
  nameFr: string
  nativeName: string
  flag: string
  scriptMonogram: string
  accentHex: string
  sealChar: string
  subtitleFr: string
  targetBadge: string
}

export const STUDY_LANGUAGE_META: Record<StudyLanguage, StudyLanguageMeta> = {
  ja: {
    id: 'ja',
    nameFr: 'Japonais',
    nativeName: '日本語',
    flag: '🇯🇵',
    scriptMonogram: '日',
    accentHex: '#c83e2b',
    sealChar: '日',
    subtitleFr: 'JLPT N3 / N2',
    targetBadge: 'Minato + Cap B1 / B2',
  },
  es: {
    id: 'es',
    nameFr: 'Espagnol',
    nativeName: 'Español',
    flag: '🇪🇸',
    scriptMonogram: 'Ñ',
    accentHex: '#c2410c',
    sealChar: '西',
    subtitleFr: 'DELE B1 / B2',
    targetBadge: 'Cervantes CECR',
  },
  ko: {
    id: 'ko',
    nameFr: 'Coréen',
    nativeName: '한국어',
    flag: '🇰🇷',
    scriptMonogram: '한',
    accentHex: '#1d4ed8',
    sealChar: '韓',
    subtitleFr: 'TOPIK II',
    targetBadge: 'King Sejong',
  },
  ru: {
    id: 'ru',
    nameFr: 'Russe',
    nativeName: 'Русский',
    flag: '🇷🇺',
    scriptMonogram: 'Я',
    accentHex: '#4338ca',
    sealChar: '露',
    subtitleFr: 'ТРКИ-1 / 2',
    targetBadge: 'Institut Pouchkine',
  },
  zh: {
    id: 'zh',
    nameFr: 'Chinois',
    nativeName: '中文',
    flag: '🇨🇳',
    scriptMonogram: '中',
    accentHex: '#b91c1c',
    sealChar: '中',
    subtitleFr: 'HSK 4 / 5',
    targetBadge: 'ChinesePlus HSK',
  },
}
