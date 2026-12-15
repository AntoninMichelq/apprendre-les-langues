import type { ReadingPassage } from '../types'

export const READING_PASSAGES: ReadingPassage[] = [
  // A1 - 1
  {
    id: 'rd-a1-1',
    level: 'A1',
    sourceInspiration: 'Inspiré de KC Yom Yom A1 · Blog quotidien',
    title: 'Mon dimanche à Tokyo',
    titleJp: 'わたしの日曜日',
    paragraphs: [
      {
        jp: 'こんにちは。わたしはソフィです。フランス人です。今、東京に住んでいます。',
        reading: 'こんにちは。わたしはソフィです。フランスじんです。いま、とうきょうにすんでいます。',
        romaji: 'Konnichiwa. Watashi wa Sofi desu. Furansujin desu. Ima, Toukyou ni sunde imasu.',
        fr: 'Bonjour. Je m’appelle Sophie. Je suis française. Actuellement, j’habite à Tokyo.',
      },
      {
        jp: '日曜日、わたしは九時に起きました。朝ごはんにパンとコーヒーをいただきました。とてもおいしかったです。',
        reading: 'にちようび、わたしはくじにおきました。あさごはんにパンとコーヒーをいただきました。とてもおいしかったです。',
        romaji: 'Nichiyoubi, watashi wa kuji ni okimashita. Asagohan ni pan to koohii wo itadakimashita. Totemo oishikatta desu.',
        fr: 'Dimanche, je me suis levée à 9 h. Pour le petit-déjeuner, j’ai pris du pain et un café. C’était très bon.',
      },
      {
        jp: '午後、友達と上野公園へ行きました。公園でたくさん写真を撮りました。とても楽しかったです。',
        reading: 'ごご、ともだちとうえのこうえんへいきました。こうえんでたくさんしゃしんをとりました。とてもたのしかったです。',
        romaji: 'Gogo, tomodachi to Ueno kouen e ikimashita. Kouen de takusan shashin wo torimashita. Totemo tanoshikatta desu.',
        fr: 'L’après-midi, je suis allée au parc d’Ueno avec une amie. Nous avons pris plein de photos dans le parc. C’était très amusant.',
      },
    ],
    glossary: [
      { surface: '住んでいます', reading: 'すんでいます', romaji: 'sunde imasu', fr: 'habiter (actuellement)' },
      { surface: '朝ごはん', reading: 'あさごはん', romaji: 'asagohan', fr: 'petit-déjeuner' },
      { surface: '公園', reading: 'こうえん', romaji: 'kouen', fr: 'parc' },
      { surface: '写真', reading: 'しゃしん', romaji: 'shashin', fr: 'photo' },
      { surface: '楽しかった', reading: 'たのしかった', romaji: 'tanoshikatta', fr: 'était amusant' },
    ],
    questions: [
      {
        id: 'rq-a1-1-1',
        question: 'À quelle heure Sophie s’est-elle levée dimanche ?',
        options: ['À 7 h', 'À 8 h', 'À 9 h', 'À 10 h'],
        correctIndex: 2,
        explanation: 'Le texte indique : 九時に起きました (à 9 h).',
      },
      {
        id: 'rq-a1-1-2',
        question: 'Qu’a-t-elle pris au petit-déjeuner ?',
        options: ['Du riz et du thé', 'Du pain et du café', 'Des fruits et du lait', 'Des nouilles'],
        correctIndex: 1,
        explanation: 'パンとコーヒー (du pain et du café).',
      },
      {
        id: 'rq-a1-1-3',
        question: 'Qu’a-t-elle fait au parc d’Ueno l’après-midi ?',
        options: ['Elle a étudié le kanji', 'Elle a acheté un cadeau', 'Elle a pris beaucoup de photos', 'Elle a fait du vélo'],
        correctIndex: 2,
        explanation: 'たくさん写真を撮りました = elle a pris beaucoup de photos.',
      },
    ],
    sentenceBuilderTarget: {
      promptFr: 'Construisez : « Dimanche, je suis allé(e) au parc avec un ami. »',
      tiles: ['日曜日、', '友達と', '公園へ', '行きました。'],
      correctOrder: ['日曜日、', '友達と', '公園へ', '行きました。'],
      reading: 'にちようび、ともだちとこうえんへいきました。',
      romaji: 'Nichiyoubi, tomodachi to kouen e ikimashita.',
    },
  },

  // A1 - 2
  {
    id: 'rd-a1-2',
    level: 'A1',
    sourceInspiration: 'Inspiré de Marugoto A1-2 · Message & Restaurant',
    title: 'Déjeuner près de la gare',
    titleJp: '駅の前でランチ',
    paragraphs: [
      {
        jp: '田中さん、こんにちは。今日の昼ごはんは、駅前の新しいカレー屋さんはどうですか。',
        reading: 'たなかさん、こんにちは。きょうのひるごはんは、えきまえのあたらしいカレーやさんはどうですか。',
        romaji: 'Tanaka-san, konnichiwa. Kyou no hirugohan wa, ekimae no atarashii kareeya-san wa dou desu ka.',
        fr: 'Bonjour Tanaka. Pour le déjeuner d’aujourd’hui, que diriez-vous du nouveau restaurant de curry devant la gare ?',
      },
      {
        jp: 'カレーは七百円です。野菜カレーもチキンカレーもあります。',
        reading: 'カレーはななひゃくえんです。やさいカレーもチキンカレーもあります。',
        romaji: 'Karee wa nanahyakuen desu. Yasai karee mo chikin karee mo arimasu.',
        fr: 'Le curry coûte 700 yens. Il y a aussi bien du curry aux légumes que du curry au poulet.',
      },
      {
        jp: '十二時十五分に駅の南口で会いましょう。よろしくおねがいします。',
        reading: 'じゅうにじじゅうごふんにえきのみなみぐちであいましょう。よろしくおねがいします。',
        romaji: 'Juuniji juugofun ni eki no minamiguchi de aimashou. Yoroshiku onegaishimasu.',
        fr: 'Retrouvons-nous à 12 h 15 à la sortie sud de la gare. Merci d’avance.',
      },
    ],
    glossary: [
      { surface: '駅前', reading: 'えきまえ', romaji: 'ekimae', fr: 'devant la gare' },
      { surface: '昼ごはん', reading: 'ひるごはん', romaji: 'hirugohan', fr: 'déjeuner' },
      { surface: '野菜', reading: 'やさい', romaji: 'yasai', fr: 'légumes' },
      { surface: '南口', reading: 'みなみぐち', romaji: 'minamiguchi', fr: 'sortie sud' },
    ],
    questions: [
      {
        id: 'rq-a1-2-1',
        question: 'Combien coûte le curry ?',
        options: ['500 yens', '600 yens', '700 yens', '800 yens'],
        correctIndex: 2,
        explanation: '七百円 (ななひゃくえん) = 700 yens.',
      },
      {
        id: 'rq-a1-2-2',
        question: 'Où est le rendez-vous ?',
        options: ['À la sortie nord', 'À la sortie sud de la gare', 'Dans un parc', 'Devant la poste'],
        correctIndex: 1,
        explanation: '駅の南口 (えきのみなみぐち) = sortie sud de la gare.',
      },
      {
        id: 'rq-a1-2-3',
        question: 'À quelle heure doivent-ils se retrouver ?',
        options: ['12 h 00', '12 h 15', '12 h 30', '13 h 00'],
        correctIndex: 1,
        explanation: '十二時十五分 = 12 h 15.',
      },
    ],
    sentenceBuilderTarget: {
      promptFr: 'Construisez : « Retrouvons-nous à la sortie sud à midi. »',
      tiles: ['十二時に', '南口で', '会いましょう。'],
      correctOrder: ['十二時に', '南口で', '会いましょう。'],
      reading: 'じゅうにじにみなみぐちであいましょう。',
      romaji: 'Juuniji ni minamiguchi de aimashou.',
    },
  },

  // A2 - 1
  {
    id: 'rd-a2-1',
    level: 'A2',
    sourceInspiration: 'Inspiré de KC Yom Yom A2 · Voyage à Okinawa',
    title: 'Souvenirs d’Okinawa',
    titleJp: '沖縄旅行の思い出',
    paragraphs: [
      {
        jp: '先月、初めて沖縄へ旅行に行きました。飛行機で東京から二時間半ぐらいかかりました。',
        reading: 'せんげつ、はじめておきなわへりょこうにいきました。ひこうきでとうきょうからにじかんはんぐらいかかりました。',
        romaji: 'Sengetsu, hajimete Okinawa e ryokou ni ikimashita. Hikouki de Toukyou kara nijikanhan gurai kakarimashita.',
        fr: 'Le mois dernier, je suis allé(e) à Okinawa pour la première fois. En avion depuis Tokyo, cela a pris environ deux heures et demie.',
      },
      {
        jp: '海がとても青くてきれいでした。毎日、沖縄そばを食べたり、きれいな魚を見たりしました。',
        reading: 'うみがとてもあおくてきれいでした。まいにち、おきなわそばをたべたり、きれいなさかなをみたりしました。',
        romaji: 'Umi ga totemo aokute kirei deshita. Mainichi, Okinawa soba wo tabetari, kirei na sakana wo mitari shimashita.',
        fr: 'La mer était très bleue et magnifique. Chaque jour, je mangeais des Okinawa soba, j’observais de beaux poissons, etc.',
      },
      {
        jp: '日差しが強いので、帽子を持って行ったほうがいいと思います。また秋に行きたいです。',
        reading: 'ひざしがつよいので、ぼうしをもっていったほうがいいとおもいます。またあきにいきたいです。',
        romaji: 'Hizashi ga tsuyoi node, boushi wo motte itta hou ga ii to omoimasu. Mata aki ni ikitai desu.',
        fr: 'Comme le soleil tape fort, je pense qu’il vaut mieux emporter un chapeau. Je veux y retourner en automne.',
      },
    ],
    glossary: [
      { surface: '初めて', reading: 'はじめて', romaji: 'hajimete', fr: 'pour la première fois' },
      { surface: '飛行機', reading: 'ひこうき', romaji: 'hikouki', fr: 'avion' },
      { surface: '日差し', reading: 'ひざし', romaji: 'hizashi', fr: 'rayons du soleil' },
      { surface: '帽子', reading: 'ぼうし', romaji: 'boushi', fr: 'chapeau / casquette' },
    ],
    questions: [
      {
        id: 'rq-a2-1-1',
        question: 'Combien de temps a duré le vol depuis Tokyo ?',
        options: ['1 h 30', '2 h', '2 h 30', '3 h 30'],
        correctIndex: 2,
        explanation: '二時間半ぐらい = environ 2 h 30.',
      },
      {
        id: 'rq-a2-1-2',
        question: 'Quel conseil l’auteur donne-t-il ?',
        options: ['Prendre un parapluie', 'Emporter un chapeau', 'Réserver un train', 'Apporter un manteau'],
        correctIndex: 1,
        explanation: '帽子を持って行ったほうがいいと思います = il vaut mieux emporter un chapeau.',
      },
      {
        id: 'rq-a2-1-3',
        question: 'Quand veut-il y retourner ?',
        options: ['Au printemps', 'En été', 'En automne', 'En hiver'],
        correctIndex: 2,
        explanation: 'また秋に行きたいです = je veux y retourner en automne.',
      },
    ],
    sentenceBuilderTarget: {
      promptFr: 'Construisez : « Comme le soleil est fort, il vaut mieux prendre un chapeau. »',
      tiles: ['日差しが', '強いので、', '帽子を', '持って行ったほうがいいです。'],
      correctOrder: ['日差しが', '強いので、', '帽子を', '持って行ったほうがいいです。'],
      reading: 'ひざしがつよいので、ぼうしをもっていったほうがいいです。',
      romaji: 'Hizashi ga tsuyoi node, boushi wo motte itta hou ga ii desu.',
    },
  },

  // A2 - 2
  {
    id: 'rd-a2-2',
    level: 'A2',
    sourceInspiration: 'Inspiré de Marugoto A2-4 · Vie écologique & Quotidien',
    title: 'Les marchés aux puces au Japon',
    titleJp: 'フリーマーケットとエコ生活',
    paragraphs: [
      {
        jp: '最近、日本の若い人の間で、フリーマーケットアプリが大人気です。',
        reading: 'さいきん、にほんのわかいひとのあいだで、フリーマーケットアプリがだいにんきです。',
        romaji: 'Saikin, nihon no wakai hito no aida de, furiimaaketto apuri ga daininki desu.',
        fr: 'Récemment, les applications de brocante en ligne sont très populaires parmi les jeunes au Japon.',
      },
      {
        jp: '着なくなった服や読み終わった本を捨てる前に、安い値段で売ることができます。',
        reading: 'きなくなったふくやよみおわったほんをすてるまえに、やすいねだんでうることができます。',
        romaji: 'Kinaku natta fuku ya yomiowatta hon wo suteru mae ni, yasui nedan de uru koto ga dekimasu.',
        fr: 'Avant de jeter les vêtements qu’on ne porte plus ou les livres finis, on peut les vendre à petit prix.',
      },
      {
        jp: 'わたしも先月、古いカメラを売って、新しい自転車を買うお金にしました。環境にもお財布にもいいと思います。',
        reading: 'わたしもせんげつ、ふるいカメラをうって、あたらしいじてんしゃをかうおかねにしました。かんきょうにもおさいふにもいいとおもいます。',
        romaji: 'Watashi mo sengetsu, furui kamera wo utte, atarashii jitensha wo kau okane ni shimashita. Kankyou nimo osaifu nimo ii to omoimasu.',
        fr: 'Moi aussi le mois dernier, j’ai vendu mon vieil appareil photo et utilisé l’argent pour acheter un nouveau vélo. C’est bon pour l’environnement et le porte-monnaie.',
      },
    ],
    glossary: [
      { surface: '人気', reading: 'にんき', romaji: 'ninki', fr: 'popularité' },
      { surface: '捨てる', reading: 'すてる', romaji: 'suteru', fr: 'jeter' },
      { surface: '値段', reading: 'ねだん', romaji: 'nedan', fr: 'prix' },
      { surface: 'お財布', reading: 'おさいふ', romaji: 'osaifu', fr: 'porte-monnaie' },
    ],
    questions: [
      {
        id: 'rq-a2-2-1',
        question: 'Qu’est-ce qui est très populaire auprès des jeunes ?',
        options: ['Les magasins de luxe', 'Les applications de brocante', 'Les journaux papier', 'Les voyages en train'],
        correctIndex: 1,
        explanation: 'フリーマーケットアプリ = applications de marché aux puces / seconde main.',
      },
      {
        id: 'rq-a2-2-2',
        question: 'Qu’a vendu l’auteur le mois dernier ?',
        options: ['Un vélo', 'Un vieil appareil photo', 'Des livres', 'Un manteau'],
        correctIndex: 1,
        explanation: '古いカメラを売って = il a vendu un vieil appareil photo.',
      },
      {
        id: 'rq-a2-2-3',
        question: 'Pourquoi trouve-t-il ce système positif ?',
        options: ['C’est rapide', 'Pour l’environnement et le porte-monnaie', 'Pour rencontrer des étrangers', 'Pour apprendre l’anglais'],
        correctIndex: 1,
        explanation: '環境にもお財布にもいい = bon pour l’environnement et pour le porte-monnaie.',
      },
    ],
    sentenceBuilderTarget: {
      promptFr: 'Construisez : « Je pense que c’est bon à la fois pour l’environnement et le porte-monnaie. »',
      tiles: ['環境にも', 'お財布にも', 'いいと', '思います。'],
      correctOrder: ['環境にも', 'お財布にも', 'いいと', '思います。'],
      reading: 'かんきょうにもおさいふにもいいとおもいます。',
      romaji: 'Kankyou nimo osaifu nimo ii to omoimasu.',
    },
  },

  // B1 - 1
  {
    id: 'rd-b1-1',
    level: 'B1',
    sourceInspiration: 'Inspiré des Interviews de spécialistes B1 (Minato)',
    title: 'Les trois piliers d’un artisan japonais',
    titleJp: '料理人・浅井さんの大切なもの',
    paragraphs: [
      {
        jp: 'メキシコで日本料理の店を開いている浅井さんに、仕事で大切にしていることを聞いてみました。',
        reading: 'メキシコでにほんりょうりのみせをひらいているあさいさんに、しごとでたいせつにしていることをきいてみました。',
        romaji: 'Mekishiko de nihon ryouri no mise wo hiraite iru Asai-san ni, shigoto de taisetsu ni shite iru koto wo kiite mimashita.',
        fr: 'Nous avons demandé à M. Asai, qui tient un restaurant japonais au Mexique, ce à quoi il attache le plus d’importance dans son travail.',
      },
      {
        jp: '「一番大切なのは、地元の食材を尊重しながら日本の技術を生かすことです。最初は言葉が通じなくて大変でしたが、諦めずに毎日スタッフと話し合うようにしました。」',
        reading: '「いちばんたいせつなのは、じもとのしょくざいをそんちょうしながらにほんのぎじゅつをいかすことです。さいしょはことばがつうじなくてたいへんでしたが、あきらめずにまいにちスタッフとはなしあうようにしました。」',
        romaji: '"Ichiban taisetsu na no wa, jimoto no shokuzai wo sonchou shinagara nihon no gijutsu wo ikasu koto desu. Saisho wa kotoba ga tsuujinakute taihen deshita ga, akiramezu ni mainichi sutaffu to hanashiau you ni shimashita."',
        fr: '« Le plus important est de mettre à profit le savoir-faire japonais tout en respectant les ingrédients locaux. Au début c’était dur car la langue ne passait pas, mais sans abandonner, j’ai pris soin de dialoguer chaque jour avec l’équipe. »',
      },
      {
        jp: '浅井さんのおかげで、現地でも本物の和食の魅力が広がっているそうです。',
        reading: 'あさいさんのおかげで、げんちでもほんもののわしょくのみりょくがひろがっているそうです。',
        romaji: 'Asai-san no okage de, genchi demo honmono no washoku no miryoku ga hirogatte iru sou desu.',
        fr: 'Grâce à M. Asai, il paraît que le charme de l’authentique cuisine japonaise se diffuse aussi sur place.',
      },
    ],
    glossary: [
      { surface: '食材', reading: 'しょくざい', romaji: 'shokuzai', fr: 'ingrédients' },
      { surface: '尊重', reading: 'そんちょう', romaji: 'sonchou', fr: 'respect' },
      { surface: '諦めずに', reading: 'あきらめずに', romaji: 'akiramezu ni', fr: 'sans abandonner' },
      { surface: '魅力', reading: 'みりょく', romaji: 'miryoku', fr: 'charme / attrait' },
    ],
    questions: [
      {
        id: 'rq-b1-1-1',
        question: 'Où M. Asai tient-il son restaurant ?',
        options: ['À Tokyo', 'À Paris', 'Au Mexique', 'À Kyoto'],
        correctIndex: 2,
        explanation: 'メキシコで日本料理の店を開いている = il tient un restaurant au Mexique.',
      },
      {
        id: 'rq-b1-1-2',
        question: 'Quelle difficulté a-t-il rencontrée au début ?',
        options: ['Le manque d’ingrédients', 'La barrière de la langue', 'Le loyer trop élevé', 'La météo'],
        correctIndex: 1,
        explanation: '最初は言葉が通じなくて大変でした = au début on ne se comprenait pas à cause de la langue.',
      },
      {
        id: 'rq-b1-1-3',
        question: 'Quelle formule exprime l’effort quotidien de dialogue avec l’équipe ?',
        options: ['話し合うことにした', '話し合うようにした', '話し合ってしまった', '話し合うはずだ'],
        correctIndex: 1,
        explanation: 'V-dict + ようにする exprime l’habitude volontaire mise en place.',
      },
    ],
    sentenceBuilderTarget: {
      promptFr: 'Construisez : « J’ai pris l’habitude de discuter chaque jour avec l’équipe sans abandonner. »',
      tiles: ['諦めずに', '毎日', 'スタッフと', '話し合うようにしました。'],
      correctOrder: ['諦めずに', '毎日', 'スタッフと', '話し合うようにしました。'],
      reading: 'あきらめずにまいにちスタッフとはなしあうようにしました。',
      romaji: 'Akiramezu ni mainichi sutaffu to hanashiau you ni shimashita.',
    },
  },

  // B1 - 2
  {
    id: 'rd-b1-2',
    level: 'B1',
    sourceInspiration: 'Inspiré de Introduction to Haiku B1 (Minato)',
    title: 'L’art du Haïku et le kigo',
    titleJp: '俳句と季節のことば',
    paragraphs: [
      {
        jp: '俳句は「五・七・五」の十七音で作られる、世界で最も短い詩の一つです。',
        reading: 'はいくは「ご・しち・ご」のじゅうしちおんでつくられる、せかいでもっともみじかいしのひとつです。',
        romaji: 'Haiku wa "go-shichi-go" no juushichion de tsukurareru, sekai de mottomo mijikai shi no hitotsu desu.',
        fr: 'Le haïku est l’un des poèmes les plus courts du monde, composé en 17 mores sur le rythme 5-7-5.',
      },
      {
        jp: 'ルールは単純に見えますが、必ず「季語」という季節を表す言葉を入れなければなりません。',
        reading: 'ルールはたんじゅんにみえますが、かならず「きご」というきせつをあらわすことばをいれなければなりません。',
        romaji: 'Ruuru wa tanjun ni miemasu ga, kanarazu "kigo" to iu kisetsu wo arawasu kotoba wo irenakereba narimasen.',
        fr: 'Les règles semblent simples, mais on doit impérativement y intégrer un « kigo », un mot évoquant une saison.',
      },
      {
        jp: 'たった数語なのに、読んだ人の心に風景やにおいまで浮かんでくるのが魅力です。',
        reading: 'たったすうごなのに、よんだひとのこころにふうけいやにおいまでうかんでくるのがみりょくです。',
        romaji: 'Tatta suugo nanoni, yonda hito no kokoro ni fuukei ya nioi made ukande kuru no ga miryoku desu.',
        fr: 'Bien qu’il ne comporte que quelques mots, tout son charme est de faire surgir paysages et parfums dans l’esprit du lecteur.',
      },
    ],
    glossary: [
      { surface: '最も', reading: 'もっとも', romaji: 'mottomo', fr: 'le plus' },
      { surface: '季語', reading: 'きご', romaji: 'kigo', fr: 'mot de saison' },
      { surface: '風景', reading: 'ふうけい', romaji: 'fuukei', fr: 'paysage' },
      { surface: '浮かぶ', reading: 'うかぶ', romaji: 'ukabu', fr: 'surgir à l’esprit' },
    ],
    questions: [
      {
        id: 'rq-b1-2-1',
        question: 'Combien de mores (unités rythmiques) compte un haïku classique ?',
        options: ['14', '17', '21', '31'],
        correctIndex: 1,
        explanation: '五・七・五の十七音 = 17 mores.',
      },
      {
        id: 'rq-b1-2-2',
        question: 'Qu’est-ce qu’un « kigo » (季語) ?',
        options: ['Une rime finale', 'Un mot évoquant la saison', 'Le nom de l’auteur', 'Un proverbe ancien'],
        correctIndex: 1,
        explanation: '「季語」という季節を表す言葉 = un mot exprimant la saison.',
      },
      {
        id: 'rq-b1-2-3',
        question: 'Que permet la brièveté du haïku selon le dernier paragraphe ?',
        options: ['D’être facile à traduire', 'D’évoquer paysages et parfums dans l’esprit', 'De mémoriser les kanji', 'De chanter en groupe'],
        correctIndex: 1,
        explanation: '心に風景やにおいまで浮かんでくる = faire apparaître paysages et senteurs dans le cœur/esprit.',
      },
    ],
    sentenceBuilderTarget: {
      promptFr: 'Construisez : « Bien qu’il n’y ait que quelques mots, un paysage surgit dans le cœur. »',
      tiles: ['たった数語なのに、', '心に', '風景が', '浮かんでくる。'],
      correctOrder: ['たった数語なのに、', '心に', '風景が', '浮かんでくる。'],
      reading: 'たったすうごなのに、こころにふうけいがうかんでくる。',
      romaji: 'Tatta suugo nanoni, kokoro ni fuukei ga ukande kuru.',
    },
  },

  // B2 - 1
  {
    id: 'rd-b2-1',
    level: 'B2',
    sourceInspiration: 'Passerelle B2 · Style journalistique (Société & Travail)',
    title: 'Télétravail et évolution des valeurs au Japon',
    titleJp: 'テレワークの普及と働き方の変化',
    paragraphs: [
      {
        jp: '近年、デジタル技術の進展に伴って、日本の企業でもテレワークを導入する動きが広がっている。',
        reading: 'きんねん、デジタルぎじゅつのしんてんにともなって、にほんのきぎょうでもテレワークをどうにゅうするうごきがひろがっている。',
        romaji: 'Kinnen, dejitaru gijutsu no shinten ni tomonatte, nihon no kigyou demo terewaaku wo dounyuu suru ugoki ga hirogatte iru.',
        fr: 'Ces dernières années, parallèlement aux avancées numériques, l’adoption du télétravail s’étend aussi dans les entreprises japonaises.',
      },
      {
        jp: '通勤時間の削減につながる一方で、対面コミュニケーションの減少を課題視する声も少なくない。',
        reading: 'つうきんじかんのさくげんにつながるいっぽうで、たいめんコミュニケーションのげんしょうをかだいしするこえもすくなくない。',
        romaji: 'Tsuukin jikan no sakugen ni tsunagaru ippou de, taimen komyunikeeshon no genshou wo kadaishi suru koe mo sukunakunai.',
        fr: 'Si cela permet de réduire les temps de trajet, nombreux sont ceux qui pointent comme un défi la baisse des échanges en présentiel.',
      },
      {
        jp: 'すべての業種で在宅勤務が可能なわけではないが、多様な働き方を認める企業ほど優秀な人材が集まる傾向にある。',
        reading: 'すべてのぎょうしゅでざいたくきんむがかのうなわけではないが、たようなはたらきかたをみとめるきぎょうほどゆうしゅうなじんざいがあつまるけいこうにある。',
        romaji: 'Subete no gyoushu de zaitaku kinmu ga kanou na wake de wa nai ga, tayou na hatarakikata wo mitomeru kigyou hodo yuushuu na jinzai ga atsumaru keikou ni aru.',
        fr: 'Le travail à domicile n’est pas possible dans tous les secteurs, mais plus une entreprise accepte des modes de travail variés, plus elle tend à attirer de talents.',
      },
    ],
    glossary: [
      { surface: '進展', reading: 'しんてん', romaji: 'shinten', fr: 'avancée / progression' },
      { surface: '削減', reading: 'さくげん', romaji: 'sakugen', fr: 'réduction / coupe' },
      { surface: '課題視', reading: 'かだいし', romaji: 'kadaishi', fr: 'considérer comme un enjeu' },
      { surface: '人材', reading: 'じんざい', romaji: 'jinzai', fr: 'ressources humaines / talents' },
      { surface: '傾向', reading: 'けいこう', romaji: 'keikou', fr: 'tendance' },
    ],
    questions: [
      {
        id: 'rq-b2-1-1',
        question: 'Quel inconvénient du télétravail est souligné dans le 2e paragraphe ?',
        options: ['La hausse des loyers', 'La baisse des échanges en face à face', 'Les pannes d’électricité', 'La perte de clients'],
        correctIndex: 1,
        explanation: '対面コミュニケーションの減少 = diminution de la communication en présentiel.',
      },
      {
        id: 'rq-b2-1-2',
        question: 'Que nuance l’expression 「可能なわけではない」 ?',
        options: [
          'C’est totalement impossible partout',
          'Ce n’est pas possible dans absolument tous les secteurs',
          'C’est obligatoire par la loi',
          'C’est réservé aux managers',
        ],
        correctIndex: 1,
        explanation: '～わけではない nuance une généralisation : « ce n’est pas le cas pour tous les secteurs ».',
      },
      {
        id: 'rq-b2-1-3',
        question: 'Quelle tendance est observée chez les entreprises flexibles ?',
        options: ['Elles ferment plus tôt', 'Elles attirent plus de talents', 'Elles baissent les salaires', 'Elles suppriment les réunions'],
        correctIndex: 1,
        explanation: '優秀な人材が集まる傾向にある = elles ont tendance à attirer des profils brillants.',
      },
    ],
    sentenceBuilderTarget: {
      promptFr: 'Construisez : « Parallèlement aux avancées technologiques, le mode de travail change aussi. »',
      tiles: ['技術の', '進展に伴って、', '働き方も', '変わっている。'],
      correctOrder: ['技術の', '進展に伴って、', '働き方も', '変わっている。'],
      reading: 'ぎじゅつのしんてんにともなって、はたらきかたもかわっている。',
      romaji: 'Gijutsu no shinten ni tomonatte, hatarakikata mo kawatte iru.',
    },
  },

  // B2 - 2
  {
    id: 'rd-b2-2',
    level: 'B2',
    sourceInspiration: 'Inspiré de Anime & Manga B1B2 (Black Jack · Minato)',
    title: 'Dialogue dramatique & registres de manga',
    titleJp: 'マンガに学ぶ生きた日本語と覚悟',
    paragraphs: [
      {
        jp: '手塚治虫の名作『ブラック・ジャック』では、医療の現場を舞台に人間の命の価値が問いかけられる。',
        reading: 'てづかおさむのめいさく『ブラック・ジャック』では、いりょうのげんばをぶたいににんげんのいのちのかちがといかけられる。',
        romaji: 'Tezuka Osamu no meisaku "Burakku Jakku" de wa, iryou no genba wo butai ni ningen no inochi no kachi ga toikakerareru.',
        fr: 'Dans le chef-d’œuvre d’Osamu Tezuka « Black Jack », la valeur de la vie humaine est questionnée sur la scène médicale.',
      },
      {
        jp: '作中のセリフには、「治してやる」「助けるしかねえ」といった、教科書には載らない強い口調や縮約形が頻繁に登場する。',
        reading: 'さくちゅうのセリフには、「なおしてやる」「たすけるしかねえ」といった、きょうかしょにはのらないつよいくちょうやしゅくやくけいがひんぱんにとうじょうする。',
        romaji: 'Sakuchuu no serifu ni wa, "naoshite yaru" "tasukeru shika nee" to itta, kyoukasho ni wa noranai tsuyoi kuchou ya shukuyakukei ga hinpan ni toujou suru.',
        fr: 'Dans les répliques apparaissent souvent des tons tranchés et contractions absents des manuels, comme « naoshite yaru » ou « tasukeru shika nee » (= ない).',
      },
      {
        jp: '丁寧体との違いを意識しながら読むことで、登場人物の感情や覚悟をより深く味わえるに違いない。',
        reading: 'ていねいたいとのちがいをいしきしながらよむことで、とうじょうじんぶつのかんじょうやかくごをよりふかくあじわえるにちがいない。',
        romaji: 'Teineitai to no chigai wo ishiki shinagara yomu koto de, toujou jinbutsu no kanjou ya kakugo wo yori fukaku ajiwaeru ni chigainai.',
        fr: 'En lisant tout en restant attentif aux écarts avec le registre poli, on savoure à coup sûr bien plus profondément les émotions et la détermination des personnages.',
      },
    ],
    glossary: [
      { surface: '名作', reading: 'めいさく', romaji: 'meisaku', fr: 'chef-d’œuvre' },
      { surface: '問いかける', reading: 'といかける', romaji: 'toikakeru', fr: 'interroger / remettre en question' },
      { surface: '縮約形', reading: 'しゅくやくけい', romaji: 'shukuyakukei', fr: 'forme contractée (orale)' },
      { surface: '覚悟', reading: 'かくご', romaji: 'kakugo', fr: 'détermination / résolution' },
    ],
    questions: [
      {
        id: 'rq-b2-2-1',
        question: 'À quelle forme standard correspond la contraction de manga 「〜しかねえ」 ?',
        options: ['〜しかない', '〜しなければならない', '〜しないだろう', '〜してしまう'],
        correctIndex: 0,
        explanation: '「ねえ」 est une contraction masculine/familière de 「ない」 (しかない = il n’y a plus qu’à).',
      },
      {
        id: 'rq-b2-2-2',
        question: 'Quel thème central traverse Black Jack selon le 1er paragraphe ?',
        options: ['La vie étudiante', 'La valeur de la vie humaine dans le milieu médical', 'Les voyages spatiaux', 'La cuisine traditionnelle'],
        correctIndex: 1,
        explanation: '医療の現場を舞台に人間の命の価値が問いかけられる.',
      },
      {
        id: 'rq-b2-2-3',
        question: 'Pourquoi faut-il observer la différence avec le style poli (丁寧体) ?',
        options: [
          'Pour réussir un examen oral formel',
          'Pour mieux percevoir les émotions et la détermination des personnages',
          'Pour éviter les kanji difficiles',
          'Pour raccourcir les phrases',
        ],
        correctIndex: 1,
        explanation: '登場人物の感情や覚悟をより深く味わえるに違いない.',
      },
    ],
    sentenceBuilderTarget: {
      promptFr: 'Construisez : « En lisant avec ce regard, on comprendra sûrement les sentiments des personnages. »',
      tiles: ['違いを', '意識しながら', '読むことで、', '感情が味わえるに違いない。'],
      correctOrder: ['違いを', '意識しながら', '読むことで、', '感情が味わえるに違いない。'],
      reading: 'ちがいをいしきしながらよむことで、かんじょうがあじわえるにちがいない。',
      romaji: 'Chigai wo ishiki shinagara yomu koto de, kanjou ga ajiwaeru ni chigainai.',
    },
  },
]
