import type { CefrLevel } from '../types'

export interface RoadmapPhase {
  id: string
  phaseNumber: number
  level: CefrLevel
  cefrRange: string
  jlptEquiv: string
  title: string
  estimatedHours: number
  minatoCourses: { id: string; title: string; hours: string; lang: string }[]
  studioCoverage: string
  keyMilestones: string[]
  gapStrategy: string
}

export const ROADMAP_PHASES: RoadmapPhase[] = [
  {
    id: 'phase-kana',
    phaseNumber: 1,
    level: 'A1',
    cefrRange: '0 → A1 (Écriture)',
    jlptEquiv: 'Pré-N5',
    title: 'Maîtrise complète des Kana (Hiragana & Katakana)',
    estimatedHours: 28,
    minatoCourses: [
      { id: 'KC26_HRGS_A100_EN02', title: 'Hiragana A1 Self-Study Course', hours: '14 h', lang: 'English' },
      { id: 'KC26_KTKS_A100_EN02', title: 'Katakana A1 Self-Study Course', hours: '14 h', lang: 'English' },
    ],
    studioCoverage: 'Labo Kana : 92 kana de base, 50 dakuten/handakuten, 66 yōon, mnémotechniques FR, tracé tactile & dictée.',
    keyMilestones: [
      'Lire et taper les 46 hiragana et 46 katakana sans romaji',
      'Maîtriser les sons voisés (゛/゜), pauses (っ) et voyelles longues (ー)',
      'Distinguer les paires visuellement proches (シ/ツ, ソ/ン, ぬ/め, わ/ね/れ)',
    ],
    gapStrategy: 'Sur Minato, les cours Kana existent en anglais mais pas en français. Apprendre le Japonais fournit l’intégralité des mnémotechniques et exercices en français.',
  },
  {
    id: 'phase-a1',
    phaseNumber: 2,
    level: 'A1',
    cefrRange: 'A1 (Débutant · Marugoto Starter)',
    jlptEquiv: 'JLPT N5 (partiel → complet)',
    title: 'Fondations communicatives & système de base',
    estimatedHours: 95,
    minatoCourses: [
      { id: 'KC26_MGRS_A101_FR02', title: 'Marugoto A1-1 (Katsudoo & Rikai) · Français', hours: '48 h', lang: 'Français' },
      { id: 'KC26_MGRS_A102_FR02', title: 'Marugoto A1-2 (Katsudoo & Rikai) · Français', hours: '40 h', lang: 'Français' },
      { id: 'KC26_KNJS_A101_EN02', title: 'Kanji A1-1 Self-Study Course', hours: '3 h', lang: 'English' },
      { id: 'KC26_KNJS_A102_EN02', title: 'Kanji A1-2 Self-Study Course', hours: '4 h', lang: 'English' },
    ],
    studioCoverage: 'Leçons 1 à 4 (Katsudoo + Rikai), 28 Kanji A1 avec tracé, 40+ mots A1 en SRS SM-2, 2 textes KC Yom Yom A1.',
    keyMilestones: [
      'Valider les 50 Can-do Marugoto A1 (salutations, famille, repas, maison, ville, achats, congés)',
      'Maîtriser です/ます, les particules は・が・を・に・で・へ・も et les adjectifs い/な',
      'Reconnaître les 57 premiers mots en kanji (A1-1 + A1-2)',
    ],
    gapStrategy: 'C’est le cœur francophone de Minato. Privilégiez toujours la version « Katsudoo & Rikai » plutôt que « Katsudoo seul » pour garder grammaire et écriture.',
  },
  {
    id: 'phase-a2',
    phaseNumber: 3,
    level: 'A2',
    cefrRange: 'A2 (Élémentaire · Marugoto Elementary 1 & 2)',
    jlptEquiv: 'JLPT N4',
    title: 'Interaction quotidienne fluide & formes verbales clés',
    estimatedHours: 200,
    minatoCourses: [
      { id: 'KC26_MGRS_A201_EN02', title: 'Marugoto A2-1 (Katsudoo & Rikai)', hours: '48 h', lang: 'English' },
      { id: 'KC26_MGRS_A202_EN02', title: 'Marugoto A2-2 (Katsudoo & Rikai)', hours: '40 h', lang: 'English' },
      { id: 'KC26_MGRS_A203_EN02', title: 'Marugoto A2-3 (Katsudoo & Rikai)', hours: '48 h', lang: 'English' },
      { id: 'KC26_MGRS_A204_EN02', title: 'Marugoto A2-4 (Katsudoo & Rikai)', hours: '40 h', lang: 'English' },
      { id: 'KC26_KNJS_A201_EN02', title: 'Kanji A2-1 Self-Study Course', hours: '10 h', lang: 'English' },
      { id: 'KC26_YOMS_A201_EN02', title: 'KC Yom Yom A2 (Vol.1)', hours: '6 h', lang: 'English' },
    ],
    studioCoverage: 'Leçons 5 à 8 intégralement en français, conjugueur て/ない/た/potentiel/neutre, 26 Kanji A2, lectures A2.',
    keyMilestones: [
      'Conjuguer sans hésitation aux formes て, ない, た, potentiel et style neutre (普通体)',
      'Relater des expériences (～たことがある), donner des conseils (～たほうがいい) et rapporter des propos (～と言っていました)',
      'Lire des e-mails, blogs simples et menus verticaux',
    ],
    gapStrategy: 'Sur Minato, A2 n’existe pas en français : il faut basculer en anglais. Apprendre le Japonais traduit et structure l’intégralité du programme A2 en français.',
  },
  {
    id: 'phase-b1',
    phaseNumber: 4,
    level: 'B1',
    cefrRange: 'A2/B1 → B1 (Seuil · Pré-intermédiaire)',
    jlptEquiv: 'JLPT N3',
    title: 'Autonomie de communication, nuances & discours suivi',
    estimatedHours: 250,
    minatoCourses: [
      { id: 'KC26_MGRS_A205_EN02', title: 'Marugoto A2B1-1 Self-Study Course', hours: '40 h', lang: 'English' },
      { id: 'KC26_MGRS_A206_EN02', title: 'Marugoto A2B1-2 Self-Study Course', hours: '32 h', lang: 'English' },
      { id: 'KC26_HIKS_B100_JA02', title: 'Introduction to Haiku B1', hours: '2 h', lang: '日本語' },
      { id: 'MC26_ISCS_B100_JA02', title: 'Interviews de spécialistes B1 (Chef Asai / Irene / Mitsui)', hours: '15 h', lang: '日本語' },
    ],
    studioCoverage: 'Leçons 9 à 12 (conditionnels たら/ば, passif, causatif, regrets てしまう/のに, interviews & haïku), 24 Kanji B1, comparateur de nuances.',
    keyMilestones: [
      'Décliner poliment une invitation, gérer un imprévu de voyage ou un problème au travail',
      'Distinguer les conditionnels (と・ば・たら・なら) et manier le passif et le causatif',
      'Comprendre des interviews filmées parlées clairement et exprimer un avis structuré',
    ],
    gapStrategy: 'Attention sur Minato : 11 des 15 cours B1 sont réservés aux enseignants (【教師向け】). Combinez Marugoto A2B1-1/2 avec des lectures et écoutes N3.',
  },
  {
    id: 'phase-b2',
    phaseNumber: 5,
    level: 'B2',
    cefrRange: 'B1 → B2 (Avancé indépendant)',
    jlptEquiv: 'JLPT N2',
    title: 'Keigo professionnel, presse écrite, registres & argumentation',
    estimatedHours: 400,
    minatoCourses: [
      { id: 'KC26_ANBS_B1B2_JA02', title: 'Japanese in Anime & Manga B1B2 (Black Jack)', hours: '5 h', lang: '日本語' },
    ],
    studioCoverage: 'Pont complet B2 intégré : Leçons 13 à 16 (Keigo, presse, registres manga, essais), 22 Kanji B2, textes journalistiques & constructeur de phrases.',
    keyMilestones: [
      'Alterner entre Keigo d’entreprise (尊敬語・謙譲語) et registres familiers/contractés (～ちゃう・～てる)',
      'Lire des articles de presse et synthétiser des arguments avec connecteurs complexes (～に対して・～にもかかわらず・～ざるを得ない)',
      'Maîtriser ~1 000 kanji actifs (100 noyaux haute fréquence + familles de composés) et comprendre des contenus natifs sans sous-titres FR',
    ],
    gapStrategy: 'Minato n’offre aucun cursus généraliste complet B2 (les 4 cours B2 du site sont pour professeurs). Apprendre le Japonais prend donc le relais pour bâtir votre passerelle N3 → N2 / B2.',
  },
]

export const FRANCOPHONE_SEQUENCE = [
  { step: 1, id: 'KC26_HRGS_A100_EN02', label: 'Hiragana A1 (EN · 14h)', why: 'Indispensable dès le jour 1 pour abandonner le romaji.' },
  { step: 2, id: 'KC26_KTKS_A100_EN02', label: 'Katakana A1 (EN · 14h)', why: 'Indispensable pour menus, emprunts et noms étrangers.' },
  { step: 3, id: 'KC26_MGRS_A101_FR02', label: 'Marugoto A1-1 Katsudoo & Rikai (FR · 48h)', why: 'Votre meilleur point d’entrée francophone complet.' },
  { step: 4, id: 'KC26_KNJS_A101_EN02', label: 'Kanji A1-1 (EN · 3h)', why: 'Premiers 20 mots en kanji alignés sur Marugoto.' },
  { step: 5, id: 'KC26_MGRS_A102_FR02', label: 'Marugoto A1-2 Katsudoo & Rikai (FR · 40h)', why: 'Valide le palier A1 complet en français.' },
  { step: 6, id: 'KC26_KNJS_A102_EN02', label: 'Kanji A1-2 (EN · 4h)', why: 'Complète les 57 mots kanji du niveau A1.' },
  { step: 7, id: 'KC26_MGRS_A201_EN02', label: 'Marugoto A2-1 → A2-4 (EN · 176h)', why: 'Passage en anglais sur Minato pour couvrir tout le niveau A2.' },
  { step: 8, id: 'KC26_KNJS_A201_EN02', label: 'Kanji A2-1 + KC Yom Yom A1/A2 (EN · 21h)', why: 'Renforce la lecture fluide sans blocage sur les kanji.' },
  { step: 9, id: 'KC26_MGRS_A205_EN02', label: 'Marugoto A2B1-1 & A2B1-2 (EN · 72h)', why: 'Transition officielle vers le discours suivi B1.' },
  { step: 10, id: 'KC26_ANBS_B1B2_JA02', label: 'Black Jack B1B2 + Haïku B1 + Interviews B1 (JA · 22h)', why: 'Derniers modules apprenants de Minato avant immersion B2.' },
]
