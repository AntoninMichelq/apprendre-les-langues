import type { KanjiEntry } from '../types'

export const KANJI_LIST: KanjiEntry[] = [
  // ================= A1 (28 Kanji) =================
  {
    id: 'kj-001', char: '一', level: 'A1', meaningFr: 'un',
    onyomi: ['イチ', 'イツ'], kunyomi: ['ひと(つ)'], strokes: 1, radical: '一',
    mnemonicFr: 'Un seul trait horizontal : le chiffre 1.',
    jukugo: [
      { word: '一つ', reading: 'ひとつ', romaji: 'hitotsu', fr: 'un (objet)' },
      { word: '一月', reading: 'いちがつ', romaji: 'ichigatsu', fr: 'janvier' },
      { word: '一番', reading: 'いちばん', romaji: 'ichiban', fr: 'le plus / numéro un' },
    ],
  },
  {
    id: 'kj-002', char: '二', level: 'A1', meaningFr: 'deux',
    onyomi: ['ニ'], kunyomi: ['ふた(つ)'], strokes: 2, radical: '二',
    mnemonicFr: 'Deux traits horizontaux superposés.',
    jukugo: [
      { word: '二つ', reading: 'ふたつ', romaji: 'futatsu', fr: 'deux (objets)' },
      { word: '二月', reading: 'にがつ', romaji: 'nigatsu', fr: 'février' },
    ],
  },
  {
    id: 'kj-003', char: '三', level: 'A1', meaningFr: 'trois',
    onyomi: ['サン'], kunyomi: ['みっ(つ)'], strokes: 3, radical: '一',
    mnemonicFr: 'Trois barres horizontales empilées.',
    jukugo: [
      { word: '三つ', reading: 'みっつ', romaji: 'mittsu', fr: 'trois (objets)' },
      { word: '三人', reading: 'さんにん', romaji: 'sannin', fr: 'trois personnes' },
    ],
  },
  {
    id: 'kj-004', char: '四', level: 'A1', meaningFr: 'quatre',
    onyomi: ['シ'], kunyomi: ['よん', 'よっ(つ)'], strokes: 5, radical: '囗',
    mnemonicFr: 'Une boîte carrée contenant deux rideaux ouverts : 4 coins.',
    jukugo: [
      { word: '四月', reading: 'しがつ', romaji: 'shigatsu', fr: 'avril' },
      { word: '四日', reading: 'よっか', romaji: 'yokka', fr: 'le 4 du mois / 4 jours' },
    ],
  },
  {
    id: 'kj-005', char: '五', level: 'A1', meaningFr: 'cinq',
    onyomi: ['ゴ'], kunyomi: ['いつ(つ)'], strokes: 4, radical: '二',
    mnemonicFr: 'Forme stylisée d’un 5 pris entre deux barres.',
    jukugo: [
      { word: '五月', reading: 'ごがつ', romaji: 'gogatsu', fr: 'mai' },
      { word: '五つ', reading: 'いつつ', romaji: 'itsutsu', fr: 'cinq (objets)' },
    ],
  },
  {
    id: 'kj-006', char: '六', level: 'A1', meaningFr: 'six',
    onyomi: ['ロク'], kunyomi: ['むっ(つ)'], strokes: 4, radical: '八',
    mnemonicFr: 'Un toit posé sur deux pieds écartés (6 heures).',
    jukugo: [
      { word: '六月', reading: 'ろくがつ', romaji: 'rokugatsu', fr: 'juin' },
      { word: '六時', reading: 'ろくじ', romaji: 'rokuji', fr: 'six heures' },
    ],
  },
  {
    id: 'kj-007', char: '七', level: 'A1', meaningFr: 'sept',
    onyomi: ['シチ'], kunyomi: ['なな(つ)'], strokes: 2, radical: '一',
    mnemonicFr: 'Un 7 renversé traversé d’un coup de crayon.',
    jukugo: [
      { word: '七月', reading: 'しちがつ', romaji: 'shichigatsu', fr: 'juillet' },
      { word: '七日', reading: 'なのか', romaji: 'nanoka', fr: 'le 7 du mois / 7 jours' },
    ],
  },
  {
    id: 'kj-008', char: '八', level: 'A1', meaningFr: 'huit',
    onyomi: ['ハチ'], kunyomi: ['やっ(つ)'], strokes: 2, radical: '八',
    mnemonicFr: 'Deux branches qui s’ouvrent en moustache vers le bas.',
    jukugo: [
      { word: '八月', reading: 'はちがつ', romaji: 'hachigatsu', fr: 'août' },
      { word: '八百屋', reading: 'やおや', romaji: 'yaoya', fr: 'primeur / marchand de légumes' },
    ],
  },
  {
    id: 'kj-009', char: '九', level: 'A1', meaningFr: 'neuf',
    onyomi: ['キュウ', 'ク'], kunyomi: ['ここの(つ)'], strokes: 2, radical: '乙',
    mnemonicFr: 'Un « n » incliné avec un crochet final.',
    jukugo: [
      { word: '九月', reading: 'くがつ', romaji: 'kugatsu', fr: 'septembre' },
      { word: '九州', reading: 'きゅうしゅう', romaji: 'Kyuushuu', fr: 'Kyūshū' },
    ],
  },
  {
    id: 'kj-010', char: '十', level: 'A1', meaningFr: 'dix',
    onyomi: ['ジュウ'], kunyomi: ['とお'], strokes: 2, radical: '十',
    mnemonicFr: 'Une croix : les deux mains croisées (10 doigts).',
    jukugo: [
      { word: '十月', reading: 'じゅうがつ', romaji: 'juugatsu', fr: 'octobre' },
      { word: '十分', reading: 'じゅっぷん / じゅうぶん', romaji: 'juppun / juubun', fr: '10 minutes / suffisant' },
    ],
  },
  {
    id: 'kj-011', char: '百', level: 'A1', meaningFr: 'cent',
    onyomi: ['ヒャク'], kunyomi: [], strokes: 6, radical: '白',
    mnemonicFr: 'Un trait « un » (一) posé sur blanc (白) = 100.',
    jukugo: [
      { word: '百円', reading: 'ひゃくえん', romaji: 'hyakuen', fr: '100 yens' },
      { word: '三百', reading: 'さんびゃく', romaji: 'sanbyaku', fr: '300' },
    ],
  },
  {
    id: 'kj-012', char: '千', level: 'A1', meaningFr: 'mille',
    onyomi: ['セン'], kunyomi: ['ち'], strokes: 3, radical: '十',
    mnemonicFr: 'Le kanji dix (十) avec une plume posée au-dessus = 1000.',
    jukugo: [
      { word: '千円', reading: 'せんえん', romaji: 'sen-en', fr: '1 000 yens' },
      { word: '千葉', reading: 'ちば', romaji: 'Chiba', fr: 'Chiba (préfecture)' },
    ],
  },
  {
    id: 'kj-013', char: '円', level: 'A1', meaningFr: 'yen / rond',
    onyomi: ['エン'], kunyomi: ['まる(い)'], strokes: 4, radical: '冂',
    mnemonicFr: 'Une pièce ronde rangée dans un distributeur carré.',
    jukugo: [
      { word: '百円', reading: 'ひゃくえん', romaji: 'hyakuen', fr: '100 yens' },
      { word: '円高', reading: 'えんだか', romaji: 'endaka', fr: 'yen fort' },
    ],
  },
  {
    id: 'kj-014', char: '日', level: 'A1', meaningFr: 'jour / soleil',
    onyomi: ['ニチ', 'ジツ'], kunyomi: ['ひ', 'か'], strokes: 4, radical: '日',
    mnemonicFr: 'Le disque du soleil encadré dans une fenêtre.',
    jukugo: [
      { word: '日本', reading: 'にほん', romaji: 'Nihon', fr: 'Japon' },
      { word: '毎日', reading: 'まいにち', romaji: 'mainichi', fr: 'tous les jours' },
      { word: '日曜日', reading: 'にちようび', romaji: 'nichiyoubi', fr: 'dimanche' },
    ],
  },
  {
    id: 'kj-015', char: '月', level: 'A1', meaningFr: 'lune / mois',
    onyomi: ['ゲツ', 'ガツ'], kunyomi: ['つき'], strokes: 4, radical: '月',
    mnemonicFr: 'Un croissant de lune avec deux nuages devant.',
    jukugo: [
      { word: '月曜日', reading: 'げつようび', romaji: 'getsuyoubi', fr: 'lundi' },
      { word: '今月', reading: 'こんげつ', romaji: 'kongetsu', fr: 'ce mois-ci' },
    ],
  },
  {
    id: 'kj-016', char: '火', level: 'A1', meaningFr: 'feu',
    onyomi: ['カ'], kunyomi: ['ひ'], strokes: 4, radical: '火',
    mnemonicFr: 'Une flamme avec deux étincelles qui sautent de chaque côté.',
    jukugo: [
      { word: '火曜日', reading: 'かようび', romaji: 'kayoubi', fr: 'mardi' },
      { word: '花火', reading: 'はなび', romaji: 'hanabi', fr: 'feu d’artifice' },
    ],
  },
  {
    id: 'kj-017', char: '水', level: 'A1', meaningFr: 'eau',
    onyomi: ['スイ'], kunyomi: ['みず'], strokes: 4, radical: '水',
    mnemonicFr: 'Une rivière centrale avec des éclaboussures de chaque côté.',
    jukugo: [
      { word: '水曜日', reading: 'すいようび', romaji: 'suiyoubi', fr: 'mercredi' },
      { word: '水泳', reading: 'すいえい', romaji: 'suiei', fr: 'natation' },
    ],
  },
  {
    id: 'kj-018', char: '木', level: 'A1', meaningFr: 'arbre / bois',
    onyomi: ['モク', 'ボク'], kunyomi: ['き'], strokes: 4, radical: '木',
    mnemonicFr: 'Un tronc, des branches horizontales et deux racines.',
    jukugo: [
      { word: '木曜日', reading: 'もくようび', romaji: 'mokuyoubi', fr: 'jeudi' },
      { word: '大木', reading: 'たいぼく', romaji: 'taiboku', fr: 'grand arbre' },
    ],
  },
  {
    id: 'kj-019', char: '金', level: 'A1', meaningFr: 'or / argent / métal',
    onyomi: ['キン', 'コン'], kunyomi: ['かね'], strokes: 8, radical: '金',
    mnemonicFr: 'Un toit abritant des pépites d’or enfouies dans la terre.',
    jukugo: [
      { word: '金曜日', reading: 'きんようび', romaji: 'kinyoubi', fr: 'vendredi' },
      { word: 'お金', reading: 'おかね', romaji: 'okane', fr: 'argent (monnaie)' },
    ],
  },
  {
    id: 'kj-020', char: '土', level: 'A1', meaningFr: 'terre / sol',
    onyomi: ['ド', 'ト'], kunyomi: ['つち'], strokes: 3, radical: '土',
    mnemonicFr: 'Une pousse qui sort d’un sol horizontal bien plat.',
    jukugo: [
      { word: '土曜日', reading: 'どようび', romaji: 'doyoubi', fr: 'samedi' },
      { word: 'お土産', reading: 'おみやげ', romaji: 'omiyage', fr: 'souvenir (cadeau)' },
    ],
  },
  {
    id: 'kj-021', char: '人', level: 'A1', meaningFr: 'personne',
    onyomi: ['ジン', 'ニン'], kunyomi: ['ひと'], strokes: 2, radical: '人',
    mnemonicFr: 'Une silhouette qui marche sur ses deux jambes.',
    jukugo: [
      { word: '日本人', reading: 'にほんじん', romaji: 'nihonjin', fr: 'Japonais(e)' },
      { word: 'フランス人', reading: 'フランスじん', romaji: 'furansujin', fr: 'Français(e)' },
      { word: '一人', reading: 'ひとり', romaji: 'hitori', fr: 'une personne / seul' },
    ],
  },
  {
    id: 'kj-022', char: '本', level: 'A1', meaningFr: 'livre / origine',
    onyomi: ['ホン'], kunyomi: ['もと'], strokes: 5, radical: '木',
    mnemonicFr: 'Un arbre (木) avec une marque à la racine = origine, puis livre.',
    jukugo: [
      { word: '日本', reading: 'にほん', romaji: 'Nihon', fr: 'Japon' },
      { word: '本屋', reading: 'ほんや', romaji: 'honya', fr: 'librairie' },
    ],
  },
  {
    id: 'kj-023', char: '山', level: 'A1', meaningFr: 'montagne',
    onyomi: ['サン'], kunyomi: ['やま'], strokes: 3, radical: '山',
    mnemonicFr: 'Trois sommets pointus d’une chaîne de montagnes.',
    jukugo: [
      { word: '富士山', reading: 'ふじさん', romaji: 'Fujisan', fr: 'Mont Fuji' },
      { word: '山登り', reading: 'やまのぼり', romaji: 'yamanobori', fr: 'alpinisme / randonnée' },
    ],
  },
  {
    id: 'kj-024', char: '川', level: 'A1', meaningFr: 'rivière',
    onyomi: ['セン'], kunyomi: ['かわ'], strokes: 3, radical: '川',
    mnemonicFr: 'Trois filets d’eau qui coulent parallèlement.',
    jukugo: [
      { word: '川口', reading: 'かわぐち', romaji: 'kawaguchi', fr: 'embouchure' },
      { word: '小川', reading: 'おがわ', romaji: 'ogawa', fr: 'ruisseau' },
    ],
  },
  {
    id: 'kj-025', char: '大', level: 'A1', meaningFr: 'grand',
    onyomi: ['ダイ', 'タイ'], kunyomi: ['おお(きい)'], strokes: 3, radical: '大',
    mnemonicFr: 'Une personne (人) qui écarte grand les bras.',
    jukugo: [
      { word: '大きい', reading: 'おおきい', romaji: 'ookii', fr: 'grand' },
      { word: '大学', reading: 'だいがく', romaji: 'daigaku', fr: 'université' },
      { word: '大好き', reading: 'だいすき', romaji: 'daisuki', fr: 'adorer' },
    ],
  },
  {
    id: 'kj-026', char: '小', level: 'A1', meaningFr: 'petit',
    onyomi: ['ショウ'], kunyomi: ['ちい(さい)', 'こ'], strokes: 3, radical: '小',
    mnemonicFr: 'Un objet minuscule entouré de deux petits points.',
    jukugo: [
      { word: '小さい', reading: 'ちいさい', romaji: 'chiisai', fr: 'petit' },
      { word: '小学校', reading: 'しょうがっこう', romaji: 'shougakkou', fr: 'école primaire' },
    ],
  },
  {
    id: 'kj-027', char: '上', level: 'A1', meaningFr: 'haut / dessus',
    onyomi: ['ジョウ'], kunyomi: ['うえ', 'あ(がる)'], strokes: 3, radical: '一',
    mnemonicFr: 'Une antenne qui pointe vers le haut au-dessus du sol.',
    jukugo: [
      { word: '上手', reading: 'じょうず', romaji: 'jouzu', fr: 'habile / doué' },
      { word: '机の上', reading: 'つくえのうえ', romaji: 'tsukue no ue', fr: 'sur le bureau' },
    ],
  },
  {
    id: 'kj-028', char: '下', level: 'A1', meaningFr: 'bas / dessous',
    onyomi: ['カ', 'ゲ'], kunyomi: ['した', 'さ(がる)'], strokes: 3, radical: '一',
    mnemonicFr: 'Une racine qui descend sous le niveau du sol.',
    jukugo: [
      { word: '地下鉄', reading: 'ちかてつ', romaji: 'chikatetsu', fr: 'métro' },
      { word: '下手', reading: 'へた', romaji: 'heta', fr: 'maladroit' },
    ],
  },

  // ================= A2 (26 Kanji) =================
  {
    id: 'kj-029', char: '時', level: 'A2', meaningFr: 'temps / heure',
    onyomi: ['ジ'], kunyomi: ['とき'], strokes: 10, radical: '日',
    mnemonicFr: 'Le soleil (日) observé depuis un temple (寺) pour mesurer le temps.',
    jukugo: [
      { word: '時間', reading: 'じかん', romaji: 'jikan', fr: 'temps / durée' },
      { word: '時々', reading: 'ときどき', romaji: 'tokidoki', fr: 'parfois' },
    ],
  },
  {
    id: 'kj-030', char: '分', level: 'A2', meaningFr: 'minute / diviser / comprendre',
    onyomi: ['ブン', 'フン', 'プン'], kunyomi: ['わ(かる)', 'わ(ける)'], strokes: 4, radical: '刀',
    mnemonicFr: 'Un couteau (刀) qui sépare en deux parts (八) : diviser pour comprendre.',
    jukugo: [
      { word: '分かる', reading: 'わかる', romaji: 'wakaru', fr: 'comprendre' },
      { word: '五分', reading: 'ごふん', romaji: 'gofun', fr: '5 minutes' },
      { word: '自分', reading: 'じぶん', romaji: 'jibun', fr: 'soi-même' },
    ],
  },
  {
    id: 'kj-031', char: '今', level: 'A2', meaningFr: 'maintenant',
    onyomi: ['コン'], kunyomi: ['いま'], strokes: 4, radical: '人',
    mnemonicFr: 'Un toit abritant l’instant présent juste sous nos yeux.',
    jukugo: [
      { word: '今日', reading: 'きょう', romaji: 'kyou', fr: 'aujourd’hui' },
      { word: '今朝', reading: 'けさ', romaji: 'kesa', fr: 'ce matin' },
      { word: '今週', reading: 'こんしゅう', romaji: 'konshuu', fr: 'cette semaine' },
    ],
  },
  {
    id: 'kj-032', char: '年', level: 'A2', meaningFr: 'année',
    onyomi: ['ネン'], kunyomi: ['とし'], strokes: 6, radical: '干',
    mnemonicFr: 'Un épi de riz récolté une fois par an.',
    jukugo: [
      { word: '今年', reading: 'ことし', romaji: 'kotoshi', fr: 'cette année' },
      { word: '来年', reading: 'らいねん', romaji: 'rainen', fr: 'l’année prochaine' },
      { word: '去年', reading: 'きょねん', romaji: 'kyonen', fr: 'l’an dernier' },
    ],
  },
  {
    id: 'kj-033', char: '行', level: 'A2', meaningFr: 'aller / ligne',
    onyomi: ['コウ', 'ギョウ'], kunyomi: ['い(く)', 'おこな(う)'], strokes: 6, radical: '行',
    mnemonicFr: 'Un carrefour vu du dessus où l’on avance.',
    jukugo: [
      { word: '行く', reading: 'いく', romaji: 'iku', fr: 'aller' },
      { word: '旅行', reading: 'りょこう', romaji: 'ryokou', fr: 'voyage' },
      { word: '銀行', reading: 'ぎんこう', romaji: 'ginkou', fr: 'banque' },
    ],
  },
  {
    id: 'kj-034', char: '来', level: 'A2', meaningFr: 'venir / prochain',
    onyomi: ['ライ'], kunyomi: ['く(る)'], strokes: 7, radical: '木',
    mnemonicFr: 'Un arbre (木) qui porte les fruits à venir.',
    jukugo: [
      { word: '来る', reading: 'くる', romaji: 'kuru', fr: 'venir' },
      { word: '来月', reading: 'らいげつ', romaji: 'raigetsu', fr: 'le mois prochain' },
    ],
  },
  {
    id: 'kj-035', char: '見', level: 'A2', meaningFr: 'voir / regarder',
    onyomi: ['ケン'], kunyomi: ['み(る)', 'み(せる)'], strokes: 7, radical: '見',
    mnemonicFr: 'Un grand œil (目) monté sur deux jambes pour observer.',
    jukugo: [
      { word: '見る', reading: 'みる', romaji: 'miru', fr: 'regarder' },
      { word: '見学', reading: 'けんがく', romaji: 'kengaku', fr: 'visite d’étude' },
      { word: '意見', reading: 'いけん', romaji: 'iken', fr: 'opinion' },
    ],
  },
  {
    id: 'kj-036', char: '聞', level: 'A2', meaningFr: 'écouter / demander',
    onyomi: ['ブン', 'モン'], kunyomi: ['き(く)'], strokes: 14, radical: '耳',
    mnemonicFr: 'Une oreille (耳) placée contre une porte (門) pour écouter.',
    jukugo: [
      { word: '聞く', reading: 'きく', romaji: 'kiku', fr: 'écouter / demander' },
      { word: '新聞', reading: 'しんぶん', romaji: 'shinbun', fr: 'journal (presse)' },
    ],
  },
  {
    id: 'kj-037', char: '読', level: 'A2', meaningFr: 'lire',
    onyomi: ['ドク'], kunyomi: ['よ(む)'], strokes: 14, radical: '言',
    mnemonicFr: 'Des paroles (言) que l’on vend (売) sous forme de livres à lire.',
    jukugo: [
      { word: '読む', reading: 'よむ', romaji: 'yomu', fr: 'lire' },
      { word: '読書', reading: 'どくしょ', romaji: 'dokusho', fr: 'lecture (loisir)' },
    ],
  },
  {
    id: 'kj-038', char: '書', level: 'A2', meaningFr: 'écrire',
    onyomi: ['ショ'], kunyomi: ['か(く)'], strokes: 10, radical: '曰',
    mnemonicFr: 'Une main tenant un pinceau au-dessus d’une feuille (日).',
    jukugo: [
      { word: '書く', reading: 'かく', romaji: 'kaku', fr: 'écrire' },
      { word: '辞書', reading: 'じしょ', romaji: 'jisho', fr: 'dictionnaire' },
      { word: '図書館', reading: 'としょかん', romaji: 'toshokan', fr: 'bibliothèque' },
    ],
  },
  {
    id: 'kj-039', char: '話', level: 'A2', meaningFr: 'parler / histoire',
    onyomi: ['ワ'], kunyomi: ['はな(す)', 'はなし'], strokes: 13, radical: '言',
    mnemonicFr: 'Des paroles (言) qui sortent grâce à la langue (舌).',
    jukugo: [
      { word: '話す', reading: 'はなす', romaji: 'hanasu', fr: 'parler' },
      { word: '電話', reading: 'でんわ', romaji: 'denwa', fr: 'téléphone' },
      { word: '会話', reading: 'かいわ', romaji: 'kaiwa', fr: 'conversation' },
    ],
  },
  {
    id: 'kj-040', char: '買', level: 'A2', meaningFr: 'acheter',
    onyomi: ['バイ'], kunyomi: ['か(う)'], strokes: 12, radical: '貝',
    mnemonicFr: 'Un filet (罒) rempli de coquillages (貝 = monnaie ancienne).',
    jukugo: [
      { word: '買う', reading: 'かう', romaji: 'kau', fr: 'acheter' },
      { word: '買い物', reading: 'かいもの', romaji: 'kaimono', fr: 'courses / shopping' },
    ],
  },
  {
    id: 'kj-041', char: '食', level: 'A2', meaningFr: 'manger / nourriture',
    onyomi: ['ショク'], kunyomi: ['た(べる)'], strokes: 9, radical: '食',
    mnemonicFr: 'Un toit abritant un bol rempli de bon riz.',
    jukugo: [
      { word: '食べる', reading: 'たべる', romaji: 'taberu', fr: 'manger' },
      { word: '食事', reading: 'しょくじ', romaji: 'shokuji', fr: 'repas' },
      { word: '食堂', reading: 'しょくどう', romaji: 'shokudou', fr: 'cantine / réfectoire' },
    ],
  },
  {
    id: 'kj-042', char: '飲', level: 'A2', meaningFr: 'boire',
    onyomi: ['イン'], kunyomi: ['の(む)'], strokes: 12, radical: '食',
    mnemonicFr: 'La partie nourriture (食) + une personne qui ouvre la bouche (欠) pour boire.',
    jukugo: [
      { word: '飲む', reading: 'のむ', romaji: 'nomu', fr: 'boire' },
      { word: '飲み物', reading: 'のみもの', romaji: 'nomimono', fr: 'boisson' },
    ],
  },
  {
    id: 'kj-043', char: '駅', level: 'A2', meaningFr: 'gare',
    onyomi: ['エキ'], kunyomi: [], strokes: 14, radical: '馬',
    mnemonicFr: 'Autrefois relais de chevaux (馬) sur les grandes routes.',
    jukugo: [
      { word: '駅前', reading: 'えきまえ', romaji: 'ekimae', fr: 'devant la gare' },
      { word: '東京駅', reading: 'とうきょうえき', romaji: 'Toukyou-eki', fr: 'gare de Tokyo' },
    ],
  },
  {
    id: 'kj-044', char: '電', level: 'A2', meaningFr: 'électricité',
    onyomi: ['デン'], kunyomi: [], strokes: 13, radical: '雨',
    mnemonicFr: 'De la pluie (雨) accompagnée d’un éclair zigzagant dessous.',
    jukugo: [
      { word: '電車', reading: 'でんしゃ', romaji: 'densha', fr: 'train' },
      { word: '電気', reading: 'でんき', romaji: 'denki', fr: 'électricité / lumière' },
    ],
  },
  {
    id: 'kj-045', char: '車', level: 'A2', meaningFr: 'voiture / véhicule',
    onyomi: ['シャ'], kunyomi: ['くるま'], strokes: 7, radical: '車',
    mnemonicFr: 'Un essieu et une cabine vus du ciel.',
    jukugo: [
      { word: '自動車', reading: 'じどうしゃ', romaji: 'jidousha', fr: 'automobile' },
      { word: '自転車', reading: 'じてんしゃ', romaji: 'jitensha', fr: 'vélo' },
    ],
  },
  {
    id: 'kj-046', char: '学', level: 'A2', meaningFr: 'étudier / science',
    onyomi: ['ガク'], kunyomi: ['まな(ぶ)'], strokes: 8, radical: '子',
    mnemonicFr: 'Un enfant (子) sous le toit d’une école recevant le savoir.',
    jukugo: [
      { word: '学生', reading: 'がくせい', romaji: 'gakusei', fr: 'étudiant' },
      { word: '学校', reading: 'がっこう', romaji: 'gakkou', fr: 'école' },
    ],
  },
  {
    id: 'kj-047', char: '生', level: 'A2', meaningFr: 'vie / naître / cru',
    onyomi: ['セイ', 'ショウ'], kunyomi: ['い(きる)', 'う(まれる)', 'なま'], strokes: 5, radical: '生',
    mnemonicFr: 'Une jeune pousse vigoureuse qui sort de terre.',
    jukugo: [
      { word: '先生', reading: 'せんせい', romaji: 'sensei', fr: 'professeur' },
      { word: '生活', reading: 'せいかつ', romaji: 'seikatsu', fr: 'vie quotidienne' },
    ],
  },
  {
    id: 'kj-048', char: '友', level: 'A2', meaningFr: 'ami',
    onyomi: ['ユウ'], kunyomi: ['とも'], strokes: 4, radical: '又',
    mnemonicFr: 'Deux mains qui se serrent en signe d’amitié.',
    jukugo: [
      { word: '友達', reading: 'ともだち', romaji: 'tomodachi', fr: 'ami' },
      { word: '友人', reading: 'ゆうじん', romaji: 'yuujin', fr: 'ami (soutenu)' },
    ],
  },
  {
    id: 'kj-049', char: '国', level: 'A2', meaningFr: 'pays',
    onyomi: ['コク'], kunyomi: ['くに'], strokes: 8, radical: '囗',
    mnemonicFr: 'Des frontières (囗) protégeant un trésor royal (玉).',
    jukugo: [
      { word: '外国', reading: 'がいこく', romaji: 'gaikoku', fr: 'pays étranger' },
      { word: '国際', reading: 'こくさい', romaji: 'kokusai', fr: 'international' },
    ],
  },
  {
    id: 'kj-050', char: '語', level: 'A2', meaningFr: 'langue / mot',
    onyomi: ['ゴ'], kunyomi: ['かた(る)'], strokes: 14, radical: '言',
    mnemonicFr: 'Les paroles (言) de cinq (五) bouches (口) forment une langue.',
    jukugo: [
      { word: '日本語', reading: 'にほんご', romaji: 'nihongo', fr: 'japonais' },
      { word: '英語', reading: 'えいご', romaji: 'eigo', fr: 'anglais' },
      { word: 'フランス語', reading: 'フランスご', romaji: 'furansugo', fr: 'français' },
    ],
  },
  {
    id: 'kj-051', char: '新', level: 'A2', meaningFr: 'nouveau',
    onyomi: ['シン'], kunyomi: ['あたら(しい)'], strokes: 13, radical: '斤',
    mnemonicFr: 'Couper un arbre (木) debout (立) avec une hache (斤) donne du bois frais.',
    jukugo: [
      { word: '新しい', reading: 'あたらしい', romaji: 'atarashii', fr: 'nouveau' },
      { word: '新幹線', reading: 'しんかんせん', romaji: 'shinkansen', fr: 'Shinkansen (TGV)' },
    ],
  },
  {
    id: 'kj-052', char: '古', level: 'A2', meaningFr: 'ancien / vieux',
    onyomi: ['コ'], kunyomi: ['ふる(い)'], strokes: 5, radical: '口',
    mnemonicFr: 'Transmis de bouche (口) en bouche sur dix (十) générations.',
    jukugo: [
      { word: '古い', reading: 'ふるい', romaji: 'furui', fr: 'ancien / usé' },
      { word: '中古', reading: 'ちゅうこ', romaji: 'chuuko', fr: 'd’occasion' },
    ],
  },
  {
    id: 'kj-053', char: '天', level: 'A2', meaningFr: 'ciel / paradis',
    onyomi: ['テン'], kunyomi: ['あめ', 'あま'], strokes: 4, radical: '大',
    mnemonicFr: 'Ce qui se trouve au-dessus (一) de la grande personne (大).',
    jukugo: [
      { word: '天気', reading: 'てんき', romaji: 'tenki', fr: 'météo' },
      { word: '天ぷら', reading: 'てんぷら', romaji: 'tenpura', fr: 'tempura' },
    ],
  },
  {
    id: 'kj-054', char: '気', level: 'A2', meaningFr: 'esprit / air / énergie',
    onyomi: ['キ', 'ケ'], kunyomi: [], strokes: 6, radical: '气',
    mnemonicFr: 'La vapeur qui monte du riz en train de cuire.',
    jukugo: [
      { word: '元気', reading: 'げんき', romaji: 'genki', fr: 'en forme' },
      { word: '気持ち', reading: 'きもち', romaji: 'kimochi', fr: 'sentiment / sensation' },
      { word: '人気', reading: 'にんき', romaji: 'ninki', fr: 'popularité' },
    ],
  },

  // ================= B1 (24 Kanji) =================
  {
    id: 'kj-055', char: '思', level: 'B1', meaningFr: 'penser',
    onyomi: ['シ'], kunyomi: ['おも(う)'], strokes: 9, radical: '心',
    mnemonicFr: 'Le cerveau/champ (田) relié directement au cœur (心).',
    jukugo: [
      { word: '思う', reading: 'おもう', romaji: 'omou', fr: 'penser / estimer' },
      { word: '思い出', reading: 'おもいで', romaji: 'omoide', fr: 'souvenir (mémoire)' },
    ],
  },
  {
    id: 'kj-056', char: '考', level: 'B1', meaningFr: 'réfléchir / considérer',
    onyomi: ['コウ'], kunyomi: ['かんが(える)'], strokes: 6, radical: '耂',
    mnemonicFr: 'Un sage âgé qui médite calmement avant de trancher.',
    jukugo: [
      { word: '考える', reading: 'かんがえる', romaji: 'kangaeru', fr: 'réfléchir' },
      { word: '考え方', reading: 'かんがえかた', romaji: 'kangaekata', fr: 'façon de penser' },
    ],
  },
  {
    id: 'kj-057', char: '知', level: 'B1', meaningFr: 'savoir / connaître',
    onyomi: ['チ'], kunyomi: ['し(る)'], strokes: 8, radical: '矢',
    mnemonicFr: 'Des mots précis comme une flèche (矢) sortant de la bouche (口).',
    jukugo: [
      { word: '知る', reading: 'しる', romaji: 'shiru', fr: 'savoir / apprendre' },
      { word: '知識', reading: 'ちしき', romaji: 'chishiki', fr: 'connaissances' },
    ],
  },
  {
    id: 'kj-058', char: '仕', level: 'B1', meaningFr: 'servir / travail',
    onyomi: ['シ'], kunyomi: ['つか(える)'], strokes: 5, radical: '亻',
    mnemonicFr: 'Une personne (亻) au service d’un samouraï/lettré (士).',
    jukugo: [
      { word: '仕事', reading: 'しごと', romaji: 'shigoto', fr: 'travail' },
      { word: '仕方', reading: 'しかた', romaji: 'shikata', fr: 'manière / façon de faire' },
    ],
  },
  {
    id: 'kj-059', char: '事', level: 'B1', meaningFr: 'chose / affaire / fait',
    onyomi: ['ジ'], kunyomi: ['こと'], strokes: 8, radical: '亅',
    mnemonicFr: 'Une main tenant un document officiel pour gérer une affaire.',
    jukugo: [
      { word: '大事', reading: 'だいじ', romaji: 'daiji', fr: 'important / précieux' },
      { word: '食事', reading: 'しょくじ', romaji: 'shokuji', fr: 'repas' },
      { word: '火事', reading: 'かじ', romaji: 'kaji', fr: 'incendie' },
    ],
  },
  {
    id: 'kj-060', char: '会', level: 'B1', meaningFr: 'rencontrer / association',
    onyomi: ['カイ'], kunyomi: ['あ(う)'], strokes: 6, radical: '人',
    mnemonicFr: 'Des gens réunis sous un même toit pour parler (云).',
    jukugo: [
      { word: '会社', reading: 'かいしゃ', romaji: 'kaisha', fr: 'entreprise' },
      { word: '会議', reading: 'かいぎ', romaji: 'kaigi', fr: 'réunion' },
    ],
  },
  {
    id: 'kj-061', char: '社', level: 'B1', meaningFr: 'société / sanctuaire',
    onyomi: ['シャ'], kunyomi: ['やしろ'], strokes: 7, radical: '礻',
    mnemonicFr: 'Un autel sacré (礻) posé sur la terre (土) : communauté.',
    jukugo: [
      { word: '社会', reading: 'しゃかい', romaji: 'shakai', fr: 'la société' },
      { word: '神社', reading: 'じんじゃ', romaji: 'jinja', fr: 'sanctuaire shintō' },
    ],
  },
  {
    id: 'kj-062', char: '働', level: 'B1', meaningFr: 'travailler',
    onyomi: ['ドウ'], kunyomi: ['はたら(く)'], strokes: 13, radical: '亻',
    mnemonicFr: 'Une personne (亻) qui met des choses lourdes en mouvement (動) — kokuji créé au Japon !',
    jukugo: [
      { word: '働く', reading: 'はたらく', romaji: 'hataraku', fr: 'travailler' },
      { word: '労働', reading: 'ろうどう', romaji: 'roudou', fr: 'travail / main-d’œuvre' },
    ],
  },
  {
    id: 'kj-063', char: '住', level: 'B1', meaningFr: 'habiter',
    onyomi: ['ジュウ'], kunyomi: ['す(む)'], strokes: 7, radical: '亻',
    mnemonicFr: 'Une personne (亻) qui est maîtresse (主) de sa demeure.',
    jukugo: [
      { word: '住む', reading: 'すむ', romaji: 'sumu', fr: 'habiter' },
      { word: '住所', reading: 'じゅうしょ', romaji: 'juusho', fr: 'adresse' },
    ],
  },
  {
    id: 'kj-064', char: '場', level: 'B1', meaningFr: 'lieu / place',
    onyomi: ['ジョウ'], kunyomi: ['ば'], strokes: 12, radical: '土',
    mnemonicFr: 'Un terrain (土) éclairé par le soleil (昜) où se rassembler.',
    jukugo: [
      { word: '場所', reading: 'ばしょ', romaji: 'basho', fr: 'endroit / lieu' },
      { word: '場合', reading: 'ばあい', romaji: 'baai', fr: 'cas / situation' },
      { word: '工場', reading: 'こうじょう', romaji: 'koujou', fr: 'usine' },
    ],
  },
  {
    id: 'kj-065', char: '所', level: 'B1', meaningFr: 'endroit',
    onyomi: ['ショ'], kunyomi: ['ところ'], strokes: 8, radical: '戸',
    mnemonicFr: 'Derrière la porte (戸) où l’on coupe le bois à la hache (斤).',
    jukugo: [
      { word: '場所', reading: 'ばしょ', romaji: 'basho', fr: 'lieu' },
      { word: '近所', reading: 'きんじょ', romaji: 'kinjo', fr: 'voisinage' },
    ],
  },
  {
    id: 'kj-066', char: '体', level: 'B1', meaningFr: 'corps',
    onyomi: ['タイ'], kunyomi: ['からだ'], strokes: 7, radical: '亻',
    mnemonicFr: 'La base même (本) d’une personne (亻) : son corps.',
    jukugo: [
      { word: '体育', reading: 'たいいく', romaji: 'taiiku', fr: 'éducation physique' },
      { word: '体験', reading: 'たいけん', romaji: 'taiken', fr: 'expérience vécue' },
    ],
  },
  {
    id: 'kj-067', char: '心', level: 'B1', meaningFr: 'cœur / esprit',
    onyomi: ['シン'], kunyomi: ['こころ'], strokes: 4, radical: '心',
    mnemonicFr: 'Un cœur qui bat avec trois gouttes d’émotion.',
    jukugo: [
      { word: '心配', reading: 'しんぱい', romaji: 'shinpai', fr: 'inquiétude' },
      { word: '安心', reading: 'あんしん', romaji: 'anshin', fr: 'soulagement' },
    ],
  },
  {
    id: 'kj-068', char: '意', level: 'B1', meaningFr: 'idée / intention',
    onyomi: ['イ'], kunyomi: [], strokes: 13, radical: '心',
    mnemonicFr: 'Le son (音) qui résonne dans le cœur (心) forme une intention.',
    jukugo: [
      { word: '意味', reading: 'いみ', romaji: 'imi', fr: 'sens / signification' },
      { word: '注意', reading: 'ちゅうい', romaji: 'chuui', fr: 'attention / prudence' },
    ],
  },
  {
    id: 'kj-069', char: '味', level: 'B1', meaningFr: 'goût / saveur',
    onyomi: ['ミ'], kunyomi: ['あじ'], strokes: 8, radical: '口',
    mnemonicFr: 'Un plat pas encore (未) avalé dont la bouche (口) savoure le goût.',
    jukugo: [
      { word: '意味', reading: 'いみ', romaji: 'imi', fr: 'signification' },
      { word: '趣味', reading: 'しゅみ', romaji: 'shumi', fr: 'loisir / passe-temps' },
    ],
  },
  {
    id: 'kj-070', char: '運', level: 'B1', meaningFr: 'transporter / chance',
    onyomi: ['ウン'], kunyomi: ['はこ(ぶ)'], strokes: 12, radical: '辶',
    mnemonicFr: 'Un chariot (軍) en mouvement sur la route (辶).',
    jukugo: [
      { word: '運動', reading: 'うんどう', romaji: 'undou', fr: 'sport / exercice' },
      { word: '運転', reading: 'うんてん', romaji: 'unten', fr: 'conduite (véhicule)' },
    ],
  },
  {
    id: 'kj-071', char: '動', level: 'B1', meaningFr: 'bouger',
    onyomi: ['ドウ'], kunyomi: ['うご(く)'], strokes: 11, radical: '力',
    mnemonicFr: 'Il faut de la force (力) pour déplacer un objet lourd (重).',
    jukugo: [
      { word: '動物', reading: 'どうぶつ', romaji: 'doubutsu', fr: 'animal' },
      { word: '活動', reading: 'かつどう', romaji: 'katsudou', fr: 'activité (Katsudoo !)' },
    ],
  },
  {
    id: 'kj-072', char: '理', level: 'B1', meaningFr: 'raison / logique',
    onyomi: ['リ'], kunyomi: [], strokes: 11, radical: '玉',
    mnemonicFr: 'Tailler un jade (王) pour suivre ses veines naturelles = la logique.',
    jukugo: [
      { word: '理由', reading: 'りゆう', romaji: 'riyuu', fr: 'raison / motif' },
      { word: '料理', reading: 'りょうり', romaji: 'ryouri', fr: 'cuisine' },
      { word: '無理', reading: 'むり', romaji: 'muri', fr: 'impossible / excessif' },
    ],
  },
  {
    id: 'kj-073', char: '由', level: 'B1', meaningFr: 'raison / origine',
    onyomi: ['ユウ', 'ユ'], kunyomi: ['よし'], strokes: 5, radical: '田',
    mnemonicFr: 'Une pousse qui s’échappe librement vers le haut hors d’un champ.',
    jukugo: [
      { word: '自由', reading: 'じゆう', romaji: 'jiyuu', fr: 'liberté' },
      { word: '理由', reading: 'りゆう', romaji: 'riyuu', fr: 'raison' },
    ],
  },
  {
    id: 'kj-074', char: '問', level: 'B1', meaningFr: 'question / problème',
    onyomi: ['モン'], kunyomi: ['と(う)'], strokes: 11, radical: '口',
    mnemonicFr: 'Une bouche (口) qui demande son chemin devant la porte (門).',
    jukugo: [
      { word: '質問', reading: 'しつもん', romaji: 'shitsumon', fr: 'question' },
      { word: '問題', reading: 'もんだい', romaji: 'mondai', fr: 'problème' },
    ],
  },
  {
    id: 'kj-075', char: '題', level: 'B1', meaningFr: 'sujet / titre',
    onyomi: ['ダイ'], kunyomi: [], strokes: 18, radical: '頁',
    mnemonicFr: 'Ce qui figure en haut de la page (頁) et qui est exact (是).',
    jukugo: [
      { word: '問題', reading: 'もんだい', romaji: 'mondai', fr: 'problème / sujet' },
      { word: '宿題', reading: 'しゅくだい', romaji: 'shukudai', fr: 'devoirs' },
    ],
  },
  {
    id: 'kj-076', char: '試', level: 'B1', meaningFr: 'essayer / test',
    onyomi: ['シ'], kunyomi: ['ため(す)'], strokes: 13, radical: '言',
    mnemonicFr: 'Tester des paroles (言) selon une méthode (式).',
    jukugo: [
      { word: '試験', reading: 'しけん', romaji: 'shiken', fr: 'examen' },
      { word: '試合', reading: 'しあい', romaji: 'shiai', fr: 'match / compétition' },
    ],
  },
  {
    id: 'kj-077', char: '験', level: 'B1', meaningFr: 'tester / expérience',
    onyomi: ['ケン'], kunyomi: [], strokes: 18, radical: '馬',
    mnemonicFr: 'Évaluer la valeur d’un cheval (馬) par un test rigoureux.',
    jukugo: [
      { word: '経験', reading: 'けいけん', romaji: 'keiken', fr: 'expérience' },
      { word: '試験', reading: 'しけん', romaji: 'shiken', fr: 'examen' },
    ],
  },
  {
    id: 'kj-078', char: '経', level: 'B1', meaningFr: 'traverser / économie',
    onyomi: ['ケイ', 'キョウ'], kunyomi: ['へ(る)'], strokes: 11, radical: '糸',
    mnemonicFr: 'Les fils de chaîne (糸) tendus sur le métier à tisser : le fil du temps.',
    jukugo: [
      { word: '経験', reading: 'けいけん', romaji: 'keiken', fr: 'expérience' },
      { word: '経済', reading: 'けいざい', romaji: 'keizai', fr: 'économie' },
    ],
  },

  // ================= B2 (22 Kanji) =================
  {
    id: 'kj-079', char: '議', level: 'B2', meaningFr: 'délibérer / discussion',
    onyomi: ['ギ'], kunyomi: [], strokes: 20, radical: '言',
    mnemonicFr: 'Paroles (言) guidées par la justice (義) lors d’un débat.',
    jukugo: [
      { word: '会議', reading: 'かいぎ', romaji: 'kaigi', fr: 'réunion' },
      { word: '議論', reading: 'ぎろん', romaji: 'giron', fr: 'débat / controverse' },
    ],
  },
  {
    id: 'kj-080', char: '論', level: 'B2', meaningFr: 'théorie / argument',
    onyomi: ['ロン'], kunyomi: [], strokes: 15, radical: '言',
    mnemonicFr: 'Rassembler des paroles (言) de façon ordonnée pour argumenter.',
    jukugo: [
      { word: '議論', reading: 'ぎろん', romaji: 'giron', fr: 'débat' },
      { word: '論文', reading: 'ろんぶん', romaji: 'ronbun', fr: 'thèse / article académique' },
      { word: 'もちろん', reading: '勿論', romaji: 'mochiron', fr: 'bien sûr' },
    ],
  },
  {
    id: 'kj-081', char: '関', level: 'B2', meaningFr: 'lien / barrière / concerner',
    onyomi: ['カン'], kunyomi: ['せき', 'かか(わる)'], strokes: 14, radical: '門',
    mnemonicFr: 'Fermer la porte (門) avec un verrou : point de passage stratégique.',
    jukugo: [
      { word: '関係', reading: 'かんけい', romaji: 'kankei', fr: 'relation / lien' },
      { word: '関心', reading: 'かんしん', romaji: 'kanshin', fr: 'intérêt (pour un sujet)' },
    ],
  },
  {
    id: 'kj-082', char: '係', level: 'B2', meaningFr: 'responsable / relier',
    onyomi: ['ケイ'], kunyomi: ['かかり'], strokes: 9, radical: '亻',
    mnemonicFr: 'Une personne (亻) reliée par un fil (系) à une tâche précise.',
    jukugo: [
      { word: '関係', reading: 'かんけい', romaji: 'kankei', fr: 'relation' },
      { word: '係員', reading: 'かかりいん', romaji: 'kakariin', fr: 'agent / préposé' },
    ],
  },
  {
    id: 'kj-083', char: '対', level: 'B2', meaningFr: 'en face / opposé / envers',
    onyomi: ['タイ', 'ツイ'], kunyomi: [], strokes: 7, radical: '寸',
    mnemonicFr: 'Faire face avec mesure (寸) à un interlocuteur.',
    jukugo: [
      { word: '反対', reading: 'はんたい', romaji: 'hantai', fr: 'opposition / contraire' },
      { word: '対策', reading: 'たいさく', romaji: 'taisaku', fr: 'contre-mesure / plan' },
    ],
  },
  {
    id: 'kj-084', char: '決', level: 'B2', meaningFr: 'décider / trancher',
    onyomi: ['ケツ'], kunyomi: ['き(める)', 'き(まる)'], strokes: 7, radical: '氵',
    mnemonicFr: 'Comme l’eau (氵) qui rompt la digue et fixe son cours.',
    jukugo: [
      { word: '決定', reading: 'けってい', romaji: 'kettei', fr: 'décision officielle' },
      { word: '解決', reading: 'かいけつ', romaji: 'kaiketsu', fr: 'résolution (d’un problème)' },
    ],
  },
  {
    id: 'kj-085', char: '定', level: 'B2', meaningFr: 'fixer / déterminer',
    onyomi: ['テイ', 'ジョウ'], kunyomi: ['さだ(める)'], strokes: 8, radical: '宀',
    mnemonicFr: 'Tout est droit et posé sous le toit (宀) : règle établie.',
    jukugo: [
      { word: '予定', reading: 'よてい', romaji: 'yotei', fr: 'prévision / programme' },
      { word: '安定', reading: 'あんてい', romaji: 'antei', fr: 'stabilité' },
    ],
  },
  {
    id: 'kj-086', char: '情', level: 'B2', meaningFr: 'émotion / information',
    onyomi: ['ジョウ'], kunyomi: ['なさ(け)'], strokes: 11, radical: '忄',
    mnemonicFr: 'Un cœur (忄) pur et vert (青) qui ressent les situations.',
    jukugo: [
      { word: '情報', reading: 'じょうほう', romaji: 'jouhou', fr: 'information / renseignement' },
      { word: '感情', reading: 'かんじょう', romaji: 'kanjou', fr: 'émotion / sentiment' },
    ],
  },
  {
    id: 'kj-087', char: '報', level: 'B2', meaningFr: 'rapporter / informer',
    onyomi: ['ホウ'], kunyomi: ['むく(いる)'], strokes: 12, radical: '土',
    mnemonicFr: 'Annoncer officiellement le bilan d’une affaire.',
    jukugo: [
      { word: '報告', reading: 'ほうこく', romaji: 'houkoku', fr: 'rapport / compte rendu' },
      { word: '天気予報', reading: 'てんきよほう', romaji: 'tenki yohou', fr: 'bulletin météo' },
    ],
  },
  {
    id: 'kj-088', char: '環', level: 'B2', meaningFr: 'anneau / environnement',
    onyomi: ['カン'], kunyomi: [], strokes: 17, radical: '王',
    mnemonicFr: 'Un cercle de jade (王) qui entoure et englobe tout.',
    jukugo: [
      { word: '環境', reading: 'かんきょう', romaji: 'kankyou', fr: 'environnement' },
      { word: '循環', reading: 'じゅんかん', romaji: 'junkan', fr: 'cycle / circulation' },
    ],
  },
  {
    id: 'kj-089', char: '境', level: 'B2', meaningFr: 'frontière / milieu',
    onyomi: ['キョウ'], kunyomi: ['さかい'], strokes: 14, radical: '土',
    mnemonicFr: 'La limite territoriale (土) au-delà de laquelle résonnent d’autres sons (音).',
    jukugo: [
      { word: '環境', reading: 'かんきょう', romaji: 'kankyou', fr: 'environnement' },
      { word: '国境', reading: 'こっきょう', romaji: 'kokkyou', fr: 'frontière nationale' },
    ],
  },
  {
    id: 'kj-090', char: '変', level: 'B2', meaningFr: 'changer / étrange',
    onyomi: ['ヘン'], kunyomi: ['か(わる)', 'か(える)'], strokes: 9, radical: '夂',
    mnemonicFr: 'Des fils qui s’entrecroisent pour transformer l’état des choses.',
    jukugo: [
      { word: '変化', reading: 'へんか', romaji: 'henka', fr: 'changement / évolution' },
      { word: '大変', reading: 'たいへん', romaji: 'taihen', fr: 'très / difficile' },
    ],
  },
  {
    id: 'kj-091', char: '化', level: 'B2', meaningFr: 'transformer / -isation',
    onyomi: ['カ', 'ケ'], kunyomi: ['ば(ける)'], strokes: 4, radical: '亻',
    mnemonicFr: 'Une personne (亻) qui bascule dans un autre état.',
    jukugo: [
      { word: '文化', reading: 'ぶんか', romaji: 'bunka', fr: 'culture' },
      { word: '国際化', reading: 'こくさいか', romaji: 'kokusaika', fr: 'internationalisation' },
    ],
  },
  {
    id: 'kj-092', char: '増', level: 'B2', meaningFr: 'augmenter',
    onyomi: ['ゾウ'], kunyomi: ['ふ(える)', 'ふ(やす)'], strokes: 14, radical: '土',
    mnemonicFr: 'Ajouter couche après couche de terre (土) pour faire grandir.',
    jukugo: [
      { word: '増加', reading: 'ぞうか', romaji: 'zouka', fr: 'augmentation' },
      { word: '増える', reading: 'ふえる', romaji: 'fueru', fr: 'augmenter (intrans.)' },
    ],
  },
  {
    id: 'kj-093', char: '減', level: 'B2', meaningFr: 'diminuer',
    onyomi: ['ゲン'], kunyomi: ['へ(る)', 'へ(らす)'], strokes: 12, radical: '氵',
    mnemonicFr: 'Le niveau d’eau (氵) qui baisse peu à peu.',
    jukugo: [
      { word: '減少', reading: 'げんしょう', romaji: 'genshou', fr: 'diminution / baisse' },
      { word: '減らす', reading: 'へらす', romaji: 'herasu', fr: 'réduire' },
    ],
  },
  {
    id: 'kj-094', char: '調', level: 'B2', meaningFr: 'enquêter / ton / ajuster',
    onyomi: ['チョウ'], kunyomi: ['しら(べる)', 'ととの(える)'], strokes: 15, radical: '言',
    mnemonicFr: 'Des paroles (言) vérifiées sur tout le pourtour (周) = enquête.',
    jukugo: [
      { word: '調査', reading: 'ちょうさ', romaji: 'chousa', fr: 'enquête / étude' },
      { word: '調べる', reading: 'しらべる', romaji: 'shiraberu', fr: 'chercher / vérifier' },
      { word: '強調', reading: 'きょうちょう', romaji: 'kyouchou', fr: 'mise en relief' },
    ],
  },
  {
    id: 'kj-095', char: '査', level: 'B2', meaningFr: 'examiner / inspecter',
    onyomi: ['サ'], kunyomi: [], strokes: 9, radical: '木',
    mnemonicFr: 'Inspecter méticuleusement chaque pièce de bois.',
    jukugo: [
      { word: '調査', reading: 'ちょうさ', romaji: 'chousa', fr: 'enquête' },
      { word: '検査', reading: 'けんさ', romaji: 'kensa', fr: 'contrôle / examen médical' },
    ],
  },
  {
    id: 'kj-096', char: '必', level: 'B2', meaningFr: 'inévitable / nécessaire',
    onyomi: ['ヒツ'], kunyomi: ['かなら(ず)'], strokes: 5, radical: '心',
    mnemonicFr: 'Un cœur (心) traversé d’un trait ferme : conviction absolue.',
    jukugo: [
      { word: '必要', reading: 'ひつよう', romaji: 'hitsuyou', fr: 'nécessaire' },
      { word: '必ず', reading: 'かならず', romaji: 'kanarazu', fr: 'à coup sûr / impérativement' },
    ],
  },
  {
    id: 'kj-097', char: '要', level: 'B2', meaningFr: 'essentiel / avoir besoin',
    onyomi: ['ヨウ'], kunyomi: ['い(る)'], strokes: 9, radical: '覀',
    mnemonicFr: 'Le point central et vital qu’il faut tenir.',
    jukugo: [
      { word: '必要', reading: 'ひつよう', romaji: 'hitsuyou', fr: 'nécessité' },
      { word: '重要', reading: 'じゅうよう', romaji: 'juuyou', fr: 'crucial / majeur' },
    ],
  },
  {
    id: 'kj-098', char: '伝', level: 'B2', meaningFr: 'transmettre',
    onyomi: ['デン'], kunyomi: ['つた(える)'], strokes: 6, radical: '亻',
    mnemonicFr: 'Une personne (亻) qui fait passer un message d’une main à l’autre.',
    jukugo: [
      { word: '伝統', reading: 'でんとう', romaji: 'dentou', fr: 'tradition' },
      { word: '伝える', reading: 'つたえる', romaji: 'tsutaeru', fr: 'transmettre' },
    ],
  },
  {
    id: 'kj-099', char: '統', level: 'B2', meaningFr: 'unifier / lignée',
    onyomi: ['トウ'], kunyomi: ['す(べる)'], strokes: 12, radical: '糸',
    mnemonicFr: 'Un fil (糸) continu qui relie et unifie les générations.',
    jukugo: [
      { word: '伝統', reading: 'でんとう', romaji: 'dentou', fr: 'tradition' },
      { word: '大統領', reading: 'だいとうりょう', romaji: 'daitouryou', fr: 'président (d’un État)' },
    ],
  },
  {
    id: 'kj-100', char: '認', level: 'B2', meaningFr: 'reconnaître / approuver',
    onyomi: ['ニン'], kunyomi: ['みと(める)'], strokes: 14, radical: '言',
    mnemonicFr: 'Paroles (言) acceptées avec patience (忍) = reconnaissance officielle.',
    jukugo: [
      { word: '確認', reading: 'かくにん', romaji: 'kakunin', fr: 'confirmation / vérification' },
      { word: '認める', reading: 'みとめる', romaji: 'mitomeru', fr: 'reconnaître / admettre' },
    ],
  },
]
