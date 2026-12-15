import type { CefrLevel, ConjugationFormKey, VerbEntry, VerbGroup } from '../types'

export interface ConjugationFormMeta {
  key: ConjugationFormKey
  labelFr: string
  jpTag: string
  level: CefrLevel
  usageNote: string
}

export const CONJUGATION_FORMS: ConjugationFormMeta[] = [
  { key: 'dict', labelFr: 'Dictionnaire (Neutre)', jpTag: '辞書形', level: 'A1', usageNote: 'Forme de base du dictionnaire, style familier/neutre.' },
  { key: 'masu', labelFr: 'Poli présent (-ます)', jpTag: 'ます形', level: 'A1', usageNote: 'Présent / futur poli utilisé au quotidien.' },
  { key: 'masen', labelFr: 'Poli négatif (-ません)', jpTag: 'ません形', level: 'A1', usageNote: 'Négation polie au présent ou futur.' },
  { key: 'nai', labelFr: 'Neutre négatif (-ない)', jpTag: 'ない形', level: 'A2', usageNote: 'Base de ～ないでください, ～なければなりません.' },
  { key: 'ta', labelFr: 'Passé neutre (-た)', jpTag: 'た形', level: 'A2', usageNote: 'Passé familier, ～たことがある, ～たり.' },
  { key: 'te', labelFr: 'Forme en -て', jpTag: 'て形', level: 'A2', usageNote: 'Enchaînement, ～てください, ～ている, ～てみる.' },
  { key: 'potential', labelFr: 'Potentiel (pouvoir)', jpTag: '可能形', level: 'A2', usageNote: 'Capacité ou possibilité (« pouvoir faire »).' },
  { key: 'volitional', labelFr: 'Volitif (proposer)', jpTag: '意向形', level: 'B1', usageNote: '« Faisons… », ～ようと思う (avoir l’intention de).' },
  { key: 'imperative', labelFr: 'Impératif direct', jpTag: '命令形', level: 'B1', usageNote: 'Ordre sec, signalisation ou encouragement sportif.' },
  { key: 'ba', labelFr: 'Conditionnel (-ば)', jpTag: 'ば形', level: 'B1', usageNote: 'Condition logique ou générale (« si jamais… »).' },
  { key: 'tara', labelFr: 'Conditionnel (-たら)', jpTag: 'たら形', level: 'B1', usageNote: '« Si / une fois que… » (très fréquent à l’oral).' },
  { key: 'passive', labelFr: 'Passif (-られる)', jpTag: '受身形', level: 'B1', usageNote: 'Subir une action ou marque de respect (Keigo).' },
  { key: 'causative', labelFr: 'Causatif (-させる)', jpTag: '使役形', level: 'B2', usageNote: 'Faire faire / laisser faire quelque chose à quelqu’un.' },
]

const GODAN_TABLE: Record<
  string,
  { a: string; i: string; e: string; o: string; te: string; ta: string }
> = {
  う: { a: 'わ', i: 'い', e: 'え', o: 'お', te: 'って', ta: 'った' },
  く: { a: 'か', i: 'き', e: 'け', o: 'こ', te: 'いて', ta: 'いた' },
  ぐ: { a: 'が', i: 'ぎ', e: 'げ', o: 'ご', te: 'いで', ta: 'いだ' },
  す: { a: 'さ', i: 'し', e: 'せ', o: 'そ', te: 'して', ta: 'した' },
  つ: { a: 'た', i: 'ち', e: 'て', o: 'と', te: 'って', ta: 'った' },
  ぬ: { a: 'な', i: 'に', e: 'ね', o: 'の', te: 'んで', ta: 'んだ' },
  ぶ: { a: 'ば', i: 'び', e: 'べ', o: 'ぼ', te: 'んで', ta: 'んだ' },
  む: { a: 'ま', i: 'み', e: 'め', o: 'も', te: 'んで', ta: 'んだ' },
  る: { a: 'ら', i: 'り', e: 'れ', o: 'ろ', te: 'って', ta: 'った' },
}

export function conjugateVerb(
  dict: string,
  group: VerbGroup
): Record<ConjugationFormKey, string> {
  if (group === 'suru') {
    const prefix = dict.endsWith('する') ? dict.slice(0, -2) : ''
    return {
      dict,
      masu: `${prefix}します`,
      masen: `${prefix}しません`,
      nai: `${prefix}しない`,
      ta: `${prefix}した`,
      te: `${prefix}して`,
      potential: `${prefix}できる`,
      volitional: `${prefix}しよう`,
      imperative: `${prefix}しろ`,
      ba: `${prefix}すれば`,
      tara: `${prefix}したら`,
      passive: `${prefix}される`,
      causative: `${prefix}させる`,
    }
  }

  if (group === 'kuru') {
    const prefix = dict.endsWith('来る')
      ? dict.slice(0, -2)
      : dict.endsWith('くる')
        ? dict.slice(0, -2)
        : ''
    return {
      dict,
      masu: `${prefix}きます`,
      masen: `${prefix}きません`,
      nai: `${prefix}こない`,
      ta: `${prefix}きた`,
      te: `${prefix}きて`,
      potential: `${prefix}こられる`,
      volitional: `${prefix}こよう`,
      imperative: `${prefix}こい`,
      ba: `${prefix}くれば`,
      tara: `${prefix}きたら`,
      passive: `${prefix}こられる`,
      causative: `${prefix}こさせる`,
    }
  }

  if (group === 'ichidan') {
    const stem = dict.slice(0, -1)
    return {
      dict,
      masu: `${stem}ます`,
      masen: `${stem}ません`,
      nai: `${stem}ない`,
      ta: `${stem}た`,
      te: `${stem}て`,
      potential: `${stem}られる`,
      volitional: `${stem}よう`,
      imperative: `${stem}ろ`,
      ba: `${stem}れば`,
      tara: `${stem}たら`,
      passive: `${stem}られる`,
      causative: `${stem}させる`,
    }
  }

  // Godan
  const ending = dict.slice(-1)
  const stem = dict.slice(0, -1)
  const row = GODAN_TABLE[ending]
  if (!row) {
    return {
      dict,
      masu: dict,
      masen: dict,
      nai: dict,
      ta: dict,
      te: dict,
      potential: dict,
      volitional: dict,
      imperative: dict,
      ba: dict,
      tara: dict,
      passive: dict,
      causative: dict,
    }
  }

  // Critical Japanese exception: 行く / いく -> 行って / 行った
  const isIku = dict === '行く' || dict === 'いく'
  const te = isIku ? `${stem}って` : `${stem}${row.te}`
  const ta = isIku ? `${stem}った` : `${stem}${row.ta}`

  return {
    dict,
    masu: `${stem}${row.i}ます`,
    masen: `${stem}${row.i}ません`,
    nai: `${stem}${row.a}ない`,
    ta,
    te,
    potential: `${stem}${row.e}る`,
    volitional: `${stem}${row.o}う`,
    imperative: `${stem}${row.e}`,
    ba: `${stem}${row.e}ば`,
    tara: `${ta}ら`,
    passive: `${stem}${row.a}れる`,
    causative: `${stem}${row.a}せる`,
  }
}

export interface ConjugationDrillItem {
  verb: VerbEntry
  targetForm: ConjugationFormMeta
  answer: string
  choices: string[]
}

const LEVEL_RANK: Record<CefrLevel, number> = { A1: 1, A2: 2, B1: 3, B2: 4 }

export function generateConjugationQuestion(
  verbs: VerbEntry[],
  maxLevel: CefrLevel
): ConjugationDrillItem {
  const rank = LEVEL_RANK[maxLevel]
  const eligibleVerbs = verbs.filter((v) => LEVEL_RANK[v.level] <= rank)
  const eligibleForms = CONJUGATION_FORMS.filter(
    (f) => f.key !== 'dict' && LEVEL_RANK[f.level] <= rank
  )

  const verb = eligibleVerbs[Math.floor(Math.random() * eligibleVerbs.length)] ?? verbs[0]
  const targetForm =
    eligibleForms[Math.floor(Math.random() * eligibleForms.length)] ?? CONJUGATION_FORMS[1]

  const allForms = conjugateVerb(verb.dict, verb.group)
  const answer = allForms[targetForm.key]

  // Build plausible distractors (wrong conjugation rules + other forms)
  const wrongPool = new Set<string>()
  const stem = verb.dict.slice(0, -1)
  if (verb.group === 'godan') {
    wrongPool.add(`${stem}ない`)
    wrongPool.add(`${stem}て`)
    wrongPool.add(`${stem}た`)
    wrongPool.add(`${stem}られる`)
    wrongPool.add(`${stem}あない`)
  } else if (verb.group === 'ichidan') {
    wrongPool.add(`${stem}らない`)
    wrongPool.add(`${stem}って`)
    wrongPool.add(`${stem}った`)
    wrongPool.add(`${stem}れる`)
  }
  for (const val of Object.values(allForms)) {
    if (val !== answer) wrongPool.add(val)
  }
  wrongPool.delete(answer)

  const distractors = Array.from(wrongPool)
    .sort(() => Math.random() - 0.5)
    .slice(0, 3)

  const choices = [answer, ...distractors].sort(() => Math.random() - 0.5)

  return { verb, targetForm, answer, choices }
}
