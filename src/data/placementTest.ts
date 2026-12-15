import type { CefrLevel, PlacementQuestion } from '../types'

export const PLACEMENT_QUESTIONS: PlacementQuestion[] = [
  // A1 (3 questions)
  {
    id: 'pq-1',
    level: 'A1',
    prompt: 'Quelle phrase signifie correctement « Je m’appelle Lucas » lors d’une première rencontre ?',
    jpContext: 'はじめまして。＿＿＿。どうぞ よろしく。',
    options: [
      'わたしは リュカ です',
      'わたしを リュカ います',
      'わたしの リュカ あります',
      'わたしに リュカ します',
    ],
    correctIndex: 0,
    explanation: 'La particule は marque le thème (« Quant à moi ») suivie de です (copule polie).',
  },
  {
    id: 'pq-2',
    level: 'A1',
    prompt: 'Choisissez la bonne particule pour indiquer l’action de « manger du pain » :',
    jpContext: 'まいあさ パン（　）たべます。',
    options: ['に', 'を', 'で', 'が'],
    correctIndex: 1,
    explanation: 'を (prononcé « o ») marque le complément d’objet direct d’un verbe transitif comme たべます.',
  },
  {
    id: 'pq-3',
    level: 'A1',
    prompt: 'Comment lit-on ce mot écrit en katakana : レストラン ?',
    options: ['supermarché', 'restaurant', 'bibliothèque', 'hôtel'],
    correctIndex: 1,
    explanation: 'レ (re) ス (su) ト (to) ラ (ra) ン (n) = restaurant.',
  },
  // A2 (3 questions)
  {
    id: 'pq-4',
    level: 'A2',
    prompt: 'Quelle est la forme en ～て correcte du verbe 行く（いく · aller）?',
    jpContext: 'えきへ（　）、ともだちに あいました。',
    options: ['いきて', 'いって', 'いくて', 'いいて'],
    correctIndex: 1,
    explanation: 'Exception classique en japonais : 行く fait 行って (いって) et 行った (いった).',
  },
  {
    id: 'pq-5',
    level: 'A2',
    prompt: 'Comment dire « Je suis déjà allé à Kyoto une fois » ?',
    jpContext: 'きょうとに（　）ことが あります。',
    options: ['いく', 'いって', 'いった', 'いきたい'],
    correctIndex: 2,
    explanation: 'V(forme た) + ことがある exprime une expérience passée (« il m’est déjà arrivé de… »).',
  },
  {
    id: 'pq-6',
    level: 'A2',
    prompt: 'Votre ami tousse beaucoup. Comment lui conseiller « Il vaut mieux te reposer » ?',
    jpContext: 'はやく うちに かえって、（　）ほうが いいですよ。',
    options: ['やすむ', 'やすんだ', 'やすんで', 'やすみます'],
    correctIndex: 1,
    explanation: 'Pour donner un conseil positif, on utilise V(forme た) + ほうがいいです.',
  },
  // B1 (3 questions)
  {
    id: 'pq-7',
    level: 'B1',
    prompt: 'Complétez pour exprimer un regret (« J’ai malencontreusement oublié mon portefeuille dans le train ») :',
    jpContext: 'でんしゃの なかに さいふを わすれて（　）。',
    options: ['おきました', 'みました', 'しまいました', 'ありました'],
    correctIndex: 2,
    explanation: '～てしまう (～てしまいました) exprime qu’une action est achevée, souvent avec regret ou contrariété.',
  },
  {
    id: 'pq-8',
    level: 'B1',
    prompt: 'Choisissez la construction correcte pour « J’ai décidé de m’installer à Osaka le mois prochain » :',
    jpContext: 'らいげつ 大阪に 引っ越す（　）。',
    options: ['ことになりました', 'ようにしています', 'はずです', 'ばかりです'],
    correctIndex: 0,
    explanation: 'V(dictionnaire) + ことになる exprime une décision prise (par une circonstance ou une entreprise).',
  },
  {
    id: 'pq-9',
    level: 'B1',
    prompt: 'Que signifie cette phrase de niveau B1 : 「雨が 降っているのに、子どもたちは 外で 遊んでいる」 ?',
    options: [
      'Parce qu’il pleut, les enfants jouent dehors.',
      'Bien qu’il pleuve, les enfants jouent dehors.',
      'S’il pleut, les enfants ne joueront pas dehors.',
      'Dès qu’il pleuvra, les enfants sortiront jouer.',
    ],
    correctIndex: 1,
    explanation: 'のに marque une opposition / contradiction inattendue (« bien que… alors que… »).',
  },
  // B2 (3 questions)
  {
    id: 'pq-10',
    level: 'B2',
    prompt: 'Dans un e-mail professionnel (Keigo), comment demander poliment à un client « Avez-vous déjà consulté le document ? » ?',
    jpContext: '先ほど お送りした 資料を（　）でしょうか。',
    options: [
      '見ていただきました',
      'ご覧になりました',
      '拝見いたしました',
      'お目にかかりました',
    ],
    correctIndex: 1,
    explanation: 'ご覧になる est la forme honorifique (尊敬語) de 見る pour élever l’action du client. 拝見する serait humble (pour soi).',
  },
  {
    id: 'pq-11',
    level: 'B2',
    prompt: 'Complétez ce passage d’article de presse (« Ce n’est pas parce que c’est bon marché que c’est forcément populaire ») :',
    jpContext: '価格が 安いからといって、必ずしも 売れる（　）。',
    options: [
      'わけにはいかない',
      'わけではない',
      'にちがいない',
      'ざるを得ない',
    ],
    correctIndex: 1,
    explanation: '～わけではない signifie « cela ne veut pas forcément dire que… » (nuance partielle très fréquente en B2).',
  },
  {
    id: 'pq-12',
    level: 'B2',
    prompt: 'Quel connecteur exprime « malgré (des conditions difficiles) » dans un registre formel ?',
    jpContext: '悪天候（　）、多くの 参加者が 会場に 集まった。',
    options: [
      'にもかかわらず',
      'に伴って',
      'に対して',
      'をはじめ',
    ],
    correctIndex: 0,
    explanation: 'N + にもかかわらず signifie « malgré / en dépit de » dans un style écrit ou soutenu (JLPT N2).',
  },
]

export interface PlacementDiagnosis {
  recommendedLevel: CefrLevel
  headline: string
  summaryFr: string
  recommendedMinatoCourseId: string
  recommendedMinatoCourseTitle: string
  recommendedLessonId: string
  breakdown: Record<CefrLevel, { correct: number; total: number }>
}

export function evaluatePlacement(answers: Record<string, number>): PlacementDiagnosis {
  const breakdown: Record<CefrLevel, { correct: number; total: number }> = {
    A1: { correct: 0, total: 0 },
    A2: { correct: 0, total: 0 },
    B1: { correct: 0, total: 0 },
    B2: { correct: 0, total: 0 },
  }

  for (const q of PLACEMENT_QUESTIONS) {
    breakdown[q.level].total += 1
    if (answers[q.id] === q.correctIndex) {
      breakdown[q.level].correct += 1
    }
  }

  let recommendedLevel: CefrLevel = 'A1'
  if (breakdown.A1.correct >= 2 && breakdown.A2.correct >= 2) {
    recommendedLevel = 'B1'
    if (breakdown.B1.correct >= 2 && breakdown.B2.correct >= 2) {
      recommendedLevel = 'B2'
    } else if (breakdown.B1.correct < 2) {
      recommendedLevel = 'A2'
    }
  } else if (breakdown.A1.correct >= 2) {
    recommendedLevel = 'A2'
  }

  // Edge case: if A1 is < 2, start at A1
  if (breakdown.A1.correct < 2) {
    recommendedLevel = 'A1'
  }

  const map: Record<
    CefrLevel,
    { headline: string; summaryFr: string; courseId: string; courseTitle: string; lessonId: string }
  > = {
    A1: {
      headline: 'Profil Débutant (A1 · Starter)',
      summaryFr:
        'Commencez par consolider les Hiragana et Katakana dans le Labo Kana, puis suivez le parcours Marugoto A1-1 en français.',
      courseId: 'KC26_MGRS_A101_FR02',
      courseTitle: 'Marugoto A1-1 (Katsudoo & Rikai) Cours en auto-apprentissage',
      lessonId: 'a1-1',
    },
    A2: {
      headline: 'Profil Élémentaire (A2 · Elementary)',
      summaryFr:
        'Vous maîtrisez les bases A1 ! Passez au palier A2 pour automatiser les formes て, ない, た et élargir votre vocabulaire quotidien.',
      courseId: 'KC26_MGRS_A201_EN02',
      courseTitle: 'Marugoto A2-1 (Katsudoo & Rikai) Self-Study Course',
      lessonId: 'a2-1',
    },
    B1: {
      headline: 'Profil Seuil (B1 · Pré-intermédiaire)',
      summaryFr:
        'Vos bases élémentaires sont solides. Attaquez la passerelle A2/B1 → B1 : conditionnels, passif, causatif et compréhension suivie.',
      courseId: 'KC26_MGRS_A205_EN02',
      courseTitle: 'Marugoto A2B1-1 Self-Study Course',
      lessonId: 'b1-1',
    },
    B2: {
      headline: 'Profil Avancé (B2 · Passerelle N2)',
      summaryFr:
        'Excellent niveau ! Concentrez-vous sur le Keigo professionnel, la lecture de presse, les registres manga/animé et l’argumentation écrite.',
      courseId: 'KC26_ANBS_B1B2_JA02',
      courseTitle: 'Japanese in Anime & Manga B1B2 (Black Jack)',
      lessonId: 'b2-1',
    },
  }

  const cfg = map[recommendedLevel]
  return {
    recommendedLevel,
    headline: cfg.headline,
    summaryFr: cfg.summaryFr,
    recommendedMinatoCourseId: cfg.courseId,
    recommendedMinatoCourseTitle: cfg.courseTitle,
    recommendedLessonId: cfg.lessonId,
    breakdown,
  }
}
