import type { Lesson } from '../types'

export const LESSONS_A1_A2: Lesson[] = [
  // ==================== A1-1 ====================
  {
    id: 'a1-1',
    number: 1,
    level: 'A1',
    minatoRef: 'Marugoto A1-1 FR · Thèmes 1 & 2 (Leçons 1–4)',
    theme: 'Le japonais & Moi',
    title: 'Salutations, identité & 3 systèmes d’écriture',
    subtitle: 'Se présenter, distinguer hiragana / katakana / kanji et parler de sa famille.',
    estimatedMinutes: 35,
    canDo: [
      { id: 'cd-a1-1-1', text: 'Échanger des salutations adaptées au moment de la journée' },
      { id: 'cd-a1-1-2', text: 'Distinguer hiragana, katakana et kanji dans un texte simple' },
      { id: 'cd-a1-1-3', text: 'Me présenter brièvement (nom, nationalité, profession)' },
      { id: 'cd-a1-1-4', text: 'Présenter les membres de ma famille brièvement' },
    ],
    culturalNote:
      'Au Japon, la première rencontre s’accompagne d’une légère inclinaison (お辞儀, ojigi) et de la formule « はじめまして » suivie de « どうぞよろしくおねがいします ». Les noms étrangers s’écrivent en katakana.',
    dialogue: [
      {
        speaker: '佐藤 (Satō)',
        jp: 'おはようございます。わたしは 佐藤です。',
        reading: 'おはようございます。わたしは さとうです。',
        romaji: 'Ohayou gozaimasu. Watashi wa Satou desu.',
        fr: 'Bonjour (le matin). Je suis Satō.',
        note: 'En japonais, on se présente directement par son nom de famille.',
      },
      {
        speaker: 'リュカ (Lucas)',
        jp: 'はじめまして。リュカです。フランス人です。',
        reading: 'はじめまして。リュカです。フランスじんです。',
        romaji: 'Hajimemashite. Ryuka desu. Furansujin desu.',
        fr: 'Enchanté. Je suis Lucas. Je suis français.',
      },
      {
        speaker: '佐藤 (Satō)',
        jp: 'リュカさんは お仕事は 何ですか。',
        reading: 'リュカさんは おしごとは なんですか。',
        romaji: 'Ryuka-san wa oshigoto wa nan desu ka.',
        fr: 'Lucas, quel est votre travail ?',
        note: 'On ajoute toujours « -san » au nom de l’interlocuteur, jamais au sien.',
      },
      {
        speaker: 'リュカ (Lucas)',
        jp: 'エンジニアです。どうぞ よろしくおねがいします。',
        reading: 'エンジニアです。どうぞ よろしくおねがいします。',
        romaji: 'Enjinia desu. Douzo yoroshiku onegaishimasu.',
        fr: 'Je suis ingénieur. Ravi de faire votre connaissance.',
      },
      {
        speaker: '佐藤 (Satō)',
        jp: 'ご家族は 何人ですか。',
        reading: 'ごかぞくは なんにんですか。',
        romaji: 'Gokazoku wa nannin desu ka.',
        fr: 'Combien de personnes y a-t-il dans votre famille ?',
      },
      {
        speaker: 'リュカ (Lucas)',
        jp: '三人です。父と 母と わたしです。',
        reading: 'さんにんです。ちちと ははと わたしです。',
        romaji: 'Sannin desu. Chichi to haha to watashi desu.',
        fr: 'Nous sommes trois : mon père, ma mère et moi.',
      },
    ],
    grammarPoints: [
      {
        title: 'La structure de thème [A] は [B] です',
        pattern: 'Nom A ＋ は ＋ Nom B ＋ です（か）',
        explanation:
          'は (écrit ha mais prononcé « wa ») annonce le sujet dont on parle. です termine poliment la phrase et か la transforme en question sans inverser les mots.',
        frenchTrap: 'En français « Je suis ingénieur », le pronom est obligatoire. En japonais, une fois le thème posé, on omet très souvent わたしは !',
        examples: [
          { jp: 'わたしは カミラです。', reading: 'わたしは カミラです。', romaji: 'Watashi wa Kamira desu.', fr: 'Je suis Camille.' },
          { jp: '田中さんは 先生ですか。', reading: 'たなかさんは せんせいですか。', romaji: 'Tanaka-san wa sensei desu ka.', fr: 'M. Tanaka est-il professeur ?' },
        ],
      },
      {
        title: 'Les 3 écritures & la particule と (et)',
        pattern: 'Hiragana (grammaire) + Katakana (mots étrangers) + Kanji (sens) ／ A と B',
        explanation:
          'Une phrase japonaise combine naturellement les trois systèmes : « フランス人です » mêle katakana (フランス), kanji (人) et hiragana (です). と relie deux noms dans une liste exhaustive.',
        examples: [
          { jp: '父と 母と 妹が います。', reading: 'ちちと ははと いもうとが います。', romaji: 'Chichi to haha to imouto ga imasu.', fr: 'J’ai un père, une mère et une petite sœur.' },
        ],
      },
    ],
    vocab: [
      { id: 'lv-a1-1-1', jp: 'はじめまして', reading: 'はじめまして', romaji: 'hajimemashite', fr: 'enchanté (1re rencontre)', level: 'A1', category: 'Salutations', exampleJp: 'はじめまして、ミアです。', exampleReading: 'はじめまして、ミアです。', exampleFr: 'Enchanté, je suis Mia.' },
      { id: 'lv-a1-1-2', jp: 'フランス人', reading: 'フランスじん', romaji: 'furansujin', fr: 'Français(e)', level: 'A1', category: 'Nationalités', exampleJp: '友達はフランス人です。', exampleReading: 'ともだちはフランスじんです。', exampleFr: 'Mon ami est français.' },
      { id: 'lv-a1-1-3', jp: 'お仕事', reading: 'おしごと', romaji: 'oshigoto', fr: 'travail (poli)', level: 'A1', category: 'Travail', exampleJp: 'お仕事は何ですか。', exampleReading: 'おしごとはなんですか。', exampleFr: 'Quel est votre métier ?' },
      { id: 'lv-a1-1-4', jp: '学生', reading: 'がくせい', romaji: 'gakusei', fr: 'étudiant(e)', level: 'A1', category: 'Statut', exampleJp: 'わたしは大学生です。', exampleReading: 'わたしはだいがくせいです。', exampleFr: 'Je suis étudiant à l’université.' },
      { id: 'lv-a1-1-5', jp: '父 / お父さん', reading: 'ちち / おとうさん', romaji: 'chichi / otousan', fr: 'mon père / père d’autrui', level: 'A1', category: 'Famille', exampleJp: '父は大阪に住んでいます。', exampleReading: 'ちちはおおさかにすんでいます。', exampleFr: 'Mon père habite à Osaka.' },
      { id: 'lv-a1-1-6', jp: '母 / お母さん', reading: 'はは / おかあさん', romaji: 'haha / okaasan', fr: 'ma mère / mère d’autrui', level: 'A1', category: 'Famille', exampleJp: 'お母さんはお元気ですか。', exampleReading: 'おかあさんはおげんきですか。', exampleFr: 'Comment va votre mère ?' },
    ],
    quiz: [
      {
        id: 'qz-a1-1-1',
        question: 'Comment prononce-t-on le caractère は lorsqu’il sert de particule de thème ?',
        options: ['ha', 'wa', 'ba', 'pa'],
        correctIndex: 1,
        explanation: 'En tant que particule de thème, は se lit toujours « wa ».',
      },
      {
        id: 'qz-a1-1-2',
        question: 'Dans « わたしは フランス人です », quel rôle jouent les katakana フランス ?',
        options: ['La terminaison verbale', 'La particule de politesse', 'Un nom étranger / d’emprunt', 'Un verbe irrégulier'],
        correctIndex: 2,
        explanation: 'Les noms de pays étrangers (France → フランス) et prénoms étrangers s’écrivent en katakana.',
      },
      {
        id: 'qz-a1-1-3',
        question: 'Pour parler de VOTRE propre mère à un interlocuteur, quel mot utilisez-vous ?',
        options: ['お母さん (okaasan)', '母 (haha)', '妹 (imouto)', 'お姉さん (oneesan)'],
        correctIndex: 1,
        explanation: 'On emploie les termes modestes (父, 母) pour sa propre famille et les termes honorifiques (お父さん, お母さん) pour celle d’autrui.',
      },
      {
        id: 'qz-a1-1-4',
        question: 'Quelle particule transforme une phrase polie en question ?',
        options: ['の', 'と', 'か', 'を'],
        correctIndex: 2,
        explanation: 'On place simplement か en fin de phrase après です ou ます.',
      },
    ],
  },

  // ==================== A1-2 ====================
  {
    id: 'a1-2',
    number: 2,
    level: 'A1',
    minatoRef: 'Marugoto A1-1 FR · Thème 3 (Leçons 5–6)',
    theme: 'Les aliments',
    title: 'Goûts, boissons & commander au restaurant',
    subtitle: 'Exprimer ses préférences alimentaires, lire un menu simple et passer commande.',
    estimatedMinutes: 35,
    canDo: [
      { id: 'cd-a1-2-1', text: 'Parler de mes aliments et boissons préférés' },
      { id: 'cd-a1-2-2', text: 'Proposer à boire à quelqu’un et accepter ou refuser poliment' },
      { id: 'cd-a1-2-3', text: 'Décrire mon petit-déjeuner habituel' },
      { id: 'cd-a1-2-4', text: 'Commander un plat et une boisson au restaurant ou au fast-food' },
    ],
    culturalNote:
      'Avant de manger, on dit « いただきます » (j’accueille humblement ce repas), et après le repas « ごちそうさまでした » (merci pour ce festin). À l’entrée de nombreux restaurants, on trouve des vitrines de plats en cire très réalistes (食品サンプル).',
    dialogue: [
      {
        speaker: '健太 (Kenta)',
        jp: 'きょう、どこで 昼ごはんを 食べますか。',
        reading: 'きょう、どこで ひるごはんを たべますか。',
        romaji: 'Kyou, doko de hirugohan wo tabemasu ka.',
        fr: 'Où déjeunons-nous aujourd’hui ?',
      },
      {
        speaker: 'リュカ (Lucas)',
        jp: 'ラーメン屋さんは どうですか。ラーメンが 大好きです。',
        reading: 'ラーメンやさんは どうですか。ラーメンが だいすきです。',
        romaji: 'Raamenya-san wa dou desu ka. Raamen ga daisuki desu.',
        fr: 'Que diriez-vous d’un restaurant de rāmen ? J’adore les rāmen.',
      },
      {
        speaker: '健太 (Kenta)',
        jp: 'いいですね！あそこに おいしい店が ありますよ。',
        reading: 'いいですね！あそこに おいしいみせが ありますよ。',
        romaji: 'Ii desu ne! Asoko ni oishii mise ga arimasu yo.',
        fr: 'Bonne idée ! Il y a un excellent restaurant juste là-bas.',
      },
      {
        speaker: '店員 (Serveur)',
        jp: 'いらっしゃいませ。ご注文は お決まりですか。',
        reading: 'いらっしゃいませ。ごちゅうもんは おきまりですか。',
        romaji: 'Irasshaimase. Gochuumon wa okimari desu ka.',
        fr: 'Bienvenue ! Avez-vous choisi votre commande ?',
      },
      {
        speaker: 'リュカ (Lucas)',
        jp: 'しょうゆラーメンを 一つと、お水を ください。',
        reading: 'しょうゆラーメンを ひとつと、おみずを ください。',
        romaji: 'Shouyu raamen wo hitotsu to, omizu wo kudasai.',
        fr: 'Un rāmen au soja et de l’eau, s’il vous plaît.',
      },
      {
        speaker: '店員 (Serveur)',
        jp: 'かしこまりました。しょうゆラーメン一つですね。',
        reading: 'かしこまりました。しょうゆラーメンひとつですね。',
        romaji: 'Kashikomarimashita. Shouyu raamen hitotsu desu ne.',
        fr: 'Bien compris. Un rāmen au soja.',
      },
    ],
    grammarPoints: [
      {
        title: 'を (objet direct) vs が (préférence / existence)',
        pattern: '[Plat] を 食べます ／ [Plat] が 好きです・あります',
        explanation:
          'Avec un verbe d’action comme 食べます (manger) ou 飲みます (boire), l’aliment prend を. Avec l’adjectif 好き (aimer) ou あります (il y a), on utilise が.',
        frenchTrap: 'En français, « aimer » est un verbe transitif (« J’aime les sushis »), mais en japonais 好き est un adjectif : ne dites pas ✕ すしを好きです !',
        examples: [
          { jp: '朝、よく パンと 卵を 食べます。', reading: 'あさ、よく パンと たまごを たべます。', romaji: 'Asa, yoku pan to tamago wo tabemasu.', fr: 'Le matin, je mange souvent du pain et des œufs.' },
          { jp: 'わたしは さしみが あまり 好きじゃありません。', reading: 'わたしは さしみが あまり すきじゃありません。', romaji: 'Watashi wa sashimi ga amari suki ja arimasen.', fr: 'Je n’aime pas tellement le sashimi.' },
        ],
      },
      {
        title: 'Commander avec ～を ください & les classificateurs',
        pattern: '[Objet] を [Quantité : 一つ・二つ・三つ] ください',
        explanation:
          'ください sert à commander poliment. Les compteurs japonais de base 一つ (hitotsu, 1), 二つ (futatsu, 2), 三つ (mittsu, 3) fonctionnent pour presque tous les plats.',
        examples: [
          { jp: 'ホットコーヒーを 二つ ください。', reading: 'ホットコーヒーを ふたつ ください。', romaji: 'Hotto koohii wo futatsu kudasai.', fr: 'Deux cafés chauds s’il vous plaît.' },
        ],
      },
    ],
    vocab: [
      { id: 'lv-a1-2-1', jp: '昼ごはん', reading: 'ひるごはん', romaji: 'hirugohan', fr: 'déjeuner', level: 'A1', category: 'Repas', exampleJp: '十二時に昼ごはんを食べます。', exampleReading: 'じゅうにじにひるごはんをたべます。', exampleFr: 'Je déjeune à midi.' },
      { id: 'lv-a1-2-2', jp: '晩ごはん', reading: 'ばんごはん', romaji: 'bangohan', fr: 'dîner', level: 'A1', category: 'Repas', exampleJp: '晩ごはんに魚を食べました。', exampleReading: 'ばんごはんにさかなをたべました。', exampleFr: 'J’ai mangé du poisson au dîner.' },
      { id: 'lv-a1-2-3', jp: '大好き', reading: 'だいすき', romaji: 'daisuki', fr: 'adorer', level: 'A1', category: 'Goûts', exampleJp: '甘いケーキが大好きです。', exampleReading: 'あまいケーキがだいすきです。', exampleFr: 'J’adore les gâteaux sucrés.' },
      { id: 'lv-a1-2-4', jp: '一つ / 二つ / 三つ', reading: 'ひとつ / ふたつ / みっつ', romaji: 'hitotsu / futatsu / mittsu', fr: 'un / deux / trois (choses)', level: 'A1', category: 'Nombres', exampleJp: 'りんごを三つ買いました。', exampleReading: 'りんごをみっつかいました。', exampleFr: 'J’ai acheté trois pommes.' },
      { id: 'lv-a1-2-5', jp: 'メニュー', reading: 'メニュー', romaji: 'menyuu', fr: 'menu / carte', level: 'A1', category: 'Restaurant', exampleJp: '英語のメニューはありますか。', exampleReading: 'えいごのメニューはありますか。', exampleFr: 'Avez-vous un menu en anglais ?' },
      { id: 'lv-a1-2-6', jp: 'どうですか', reading: 'どうですか', romaji: 'dou desu ka', fr: 'qu’en pensez-vous / ça vous dit ?', level: 'A1', category: 'Expressions', exampleJp: 'お茶はいかがですか／どうですか。', exampleReading: 'おちゃはいかがですか／どうですか。', exampleFr: 'Que diriez-vous d’un thé ?' },
    ],
    quiz: [
      {
        id: 'qz-a1-2-1',
        question: 'Complétez : « わたしは 魚（　）大好きです。 »',
        options: ['を', 'が', 'に', 'で'],
        correctIndex: 1,
        explanation: 'Avec 好き / 大好き, on emploie toujours la particule が.',
      },
      {
        id: 'qz-a1-2-2',
        question: 'Comment commander poliment deux cafés ?',
        options: [
          'コーヒーが 二つ 食べます',
          'コーヒーを 二つ ください',
          'コーヒーに 二つ います',
          'コーヒーは 二つ ありますか',
        ],
        correctIndex: 1,
        explanation: '« [Article] を [Nombre] ください » est la formule standard pour commander.',
      },
      {
        id: 'qz-a1-2-3',
        question: 'Que répond le client au serveur qui dit « いらっしゃいませ » ?',
        options: ['Ce n’est pas un salut réciproque : il suffit d’entrer ou de s’asseoir', 'Il faut dire おはようございます', 'Il faut dire さようなら', 'Il faut dire ごちそうさま'],
        correctIndex: 0,
        explanation: '« いらっしゃいませ » est une formule d’accueil des commerçants : le client n’a pas à la répéter.',
      },
      {
        id: 'qz-a1-2-4',
        question: 'Que signifie « ごちそうさまでした » ?',
        options: ['Bon appétit', 'Merci pour ce bon repas (à la fin)', 'L’addition s’il vous plaît', 'C’est trop épicé'],
        correctIndex: 1,
        explanation: 'On prononce « ごちそうさまでした » en quittant la table ou le restaurant.',
      },
    ],
  },

  // ==================== A1-3 ====================
  {
    id: 'a1-3',
    number: 3,
    level: 'A1',
    minatoRef: 'Marugoto A1-1 FR · Thèmes 4 & 5 (Leçons 7–10)',
    theme: 'La maison & La vie quotidienne',
    title: 'Logement, horaires & emploi du temps hebdomadaire',
    subtitle: 'Décrire les pièces de sa maison, situer un objet et dire son emploi du temps.',
    estimatedMinutes: 35,
    canDo: [
      { id: 'cd-a1-3-1', text: 'Dire dans quel type de logement j’habite et ce qu’il y a chez moi' },
      { id: 'cd-a1-3-2', text: 'Indiquer où se trouve un objet ou une personne (うえ・した・なか)' },
      { id: 'cd-a1-3-3', text: 'Dire l’heure exacte à laquelle je fais une activité' },
      { id: 'cd-a1-3-4', text: 'Discuter de mes disponibilités pour fixer la date d’une fête' },
    ],
    culturalNote:
      'Au Japon, la taille des appartements se note en nombre de pièces + LDK : par exemple 1LDK signifie 1 chambre + Living (salon) + Dining (salle à manger) + Kitchen (cuisine).',
    dialogue: [
      {
        speaker: 'ユナ (Yuna)',
        jp: 'リュカさんの 部屋は どんな 部屋ですか。',
        reading: 'リュカさんの へやは どんな へやですか。',
        romaji: 'Ryuka-san no heya wa donna heya desu ka.',
        fr: 'Comment est votre appartement / chambre, Lucas ?',
      },
      {
        speaker: 'リュカ (Lucas)',
        jp: '小さい アパートですが、明るくて きれいです。エアコンが あります。',
        reading: 'ちいさい アパートですが、あかるくて きれいです。エアコンが あります。',
        romaji: 'Chiisai apaato desu ga, akarukute kirei desu. Eakon ga arimasu.',
        fr: 'C’est un petit appartement, mais il est lumineux et propre. Il y a la climatisation.',
      },
      {
        speaker: 'ユナ (Yuna)',
        jp: '毎日 何時に 起きますか。',
        reading: 'まいにち なんじに おきますか。',
        romaji: 'Mainichi nanji ni okimasu ka.',
        fr: 'À quelle heure vous levez-vous chaque jour ?',
      },
      {
        speaker: 'リュカ (Lucas)',
        jp: '七時ごろ 起きます。九時から 五時まで 働きます。',
        reading: 'しちじごろ おきます。くじから ごじまで はたらきます。',
        romaji: 'Shichiji goro okimasu. Kuji kara goji made hatarakimasu.',
        fr: 'Je me lève vers 7 h. Je travaille de 9 h à 17 h.',
      },
      {
        speaker: 'ユナ (Yuna)',
        jp: '今週の 土曜日は どうですか。うちで パーティーを しませんか。',
        reading: 'こんしゅうの どようびは どうですか。うちで パーティーを しませんか。',
        romaji: 'Konshuu no doyoubi wa dou desu ka. Uchi de paatii wo shimasen ka.',
        fr: 'Que diriez-vous de ce samedi ? On fait une fête chez moi ?',
      },
      {
        speaker: 'リュカ (Lucas)',
        jp: 'いいですね！土曜日の 夜は 大丈夫です。',
        reading: 'いいですね！どようびの よるは だいじょうぶです。',
        romaji: 'Ii desu ne! Doyoubi no yoru wa daijoubu desu.',
        fr: 'Super idée ! Samedi soir, ça me convient parfaitement.',
      },
    ],
    grammarPoints: [
      {
        title: 'います vs あります (Êtres vivants vs Objets)',
        pattern: '[Lieu] に [Personne/Animal] が います ／ [Objet] が あります',
        explanation:
          'います s’emploie uniquement pour les êtres animés (humains, animaux). あります s’emploie pour les objets inanimés, lieux et plantes.',
        examples: [
          { jp: '机の上に パソコンが あります。', reading: 'つくえのうえに パソコンが あります。', romaji: 'Tsukue no ue ni pasokon ga arimasu.', fr: 'Il y a un ordinateur sur le bureau.' },
          { jp: 'いすの下に ねこが います。', reading: 'いすのしたに ねこが います。', romaji: 'Isu no shita ni neko ga imasu.', fr: 'Il y a un chat sous la chaise.' },
        ],
      },
      {
        title: 'Repères horaires : に, ～ごろ, から～まで',
        pattern: '[Heure précise] に ／ [Heure] ごろ ／ A から B まで',
        explanation:
          'に marque l’heure ou le jour précis (七時に). ごろ (« environ ») peut remplacer ou suivre に. から…まで exprime l’intervalle « de… à… ».',
        examples: [
          { jp: '月曜日から 金曜日まで 働きます。', reading: 'げつようびから きんようびまで はたらきます。', romaji: 'Getsuyoubi kara kinyoubi made hatarakimasu.', fr: 'Je travaille du lundi au vendredi.' },
        ],
      },
    ],
    vocab: [
      { id: 'lv-a1-3-1', jp: '机', reading: 'つくえ', romaji: 'tsukue', fr: 'bureau (meuble)', level: 'A1', category: 'Maison', exampleJp: '机の上に本があります。', exampleReading: 'つくえのうえにほんがあります。', exampleFr: 'Il y a un livre sur le bureau.' },
      { id: 'lv-a1-3-2', jp: '明るい', reading: 'あかるい', romaji: 'akarui', fr: 'lumineux / enjoué', level: 'A1', category: 'Adjectifs', exampleJp: 'この部屋は明るいです。', exampleReading: 'このへやはあかるいです。', exampleFr: 'Cette pièce est lumineuse.' },
      { id: 'lv-a1-3-3', jp: '起きる', reading: 'おきる', romaji: 'okiru', fr: 'se lever', level: 'A1', category: 'Routine', exampleJp: '六時半に起きます。', exampleReading: 'ろくじはんにおきます。', exampleFr: 'Je me lève à 6 h 30.' },
      { id: 'lv-a1-3-4', jp: '寝る', reading: 'ねる', romaji: 'neru', fr: 'dormir / se coucher', level: 'A1', category: 'Routine', exampleJp: '十一時に寝ます。', exampleReading: 'じゅういちじにねます。', exampleFr: 'Je me couche à 23 h.' },
      { id: 'lv-a1-3-5', jp: '土曜日', reading: 'どようび', romaji: 'doyoubi', fr: 'samedi', level: 'A1', category: 'Jours', exampleJp: '土曜日に買い物します。', exampleReading: 'どようびにかいものします。', exampleFr: 'Je fais les courses samedi.' },
      { id: 'lv-a1-3-6', jp: '大丈夫', reading: 'だいじょうぶ', romaji: 'daijoubu', fr: 'ça va / pas de problème', level: 'A1', category: 'Expressions', exampleJp: '明日の午後三時は大丈夫ですか。', exampleReading: 'あしたのごごさんじはだいじょうぶですか。', exampleFr: 'Est-ce que demain 15 h vous convient ?' },
    ],
    quiz: [
      {
        id: 'qz-a1-3-1',
        question: 'Complétez : « 部屋に いぬが（　）。 »',
        options: ['あります', 'います', 'です', 'します'],
        correctIndex: 1,
        explanation: 'Un chien (いぬ) est un être vivant, donc on utilise います.',
      },
      {
        id: 'qz-a1-3-2',
        question: 'Comment dire « de 9 h à 18 h » ?',
        options: ['九時に 六時へ', '九時から 六時まで', '九時と 六時も', '九時で 六時に'],
        correctIndex: 1,
        explanation: 'から (point de départ) … まで (point d’arrivée).',
      },
      {
        id: 'qz-a1-3-3',
        question: 'Quel mot ne prend PAS la particule に pour indiquer le moment ?',
        options: ['七時 (7 h)', '月曜日 (lundi)', '毎日 (tous les jours)', '五月一日 (1er mai)'],
        correctIndex: 2,
        explanation: 'Les expressions relatives comme 今日, 明日, 毎日, 今朝 ne prennent jamais に.',
      },
      {
        id: 'qz-a1-3-4',
        question: 'Que signifie « きれい » en parlant d’une pièce ?',
        options: ['Sombre', 'Propre / jolie', 'Bruyante', 'Étroite'],
        correctIndex: 1,
        explanation: 'きれい (adjectif en な) signifie à la fois « propre » et « joli(e) ».',
      },
    ],
  },

  // ==================== A1-4 ====================
  {
    id: 'a1-4',
    number: 4,
    level: 'A1',
    minatoRef: 'Marugoto A1-2 FR · Thèmes 6–9 (Leçons 11–18)',
    theme: 'Loisirs, Ville, Achats & Congés',
    title: 'Itinéraires, shopping & raconter ses voyages au passé',
    subtitle: 'Demander son chemin, lire un prix, acheter en boutique et raconter ses congés.',
    estimatedMinutes: 40,
    canDo: [
      { id: 'cd-a1-4-1', text: 'Parler de mes loisirs et activités du week-end' },
      { id: 'cd-a1-4-2', text: 'Demander et indiquer un itinéraire simple en ville ou en taxi' },
      { id: 'cd-a1-4-3', text: 'Demander un prix et acheter un article dans un magasin' },
      { id: 'cd-a1-4-4', text: 'Raconter ce que j’ai fait pendant mes congés et mes impressions' },
    ],
    culturalNote:
      'Dans les magasins japonais, les prix s’affichent souvent en kanji sur les panneaux traditionnels ou suivis de 円 (en) et 税込 (zeikomi, TTC). On utilise les adjectifs démonstratifs これ (ceci près de moi), それ (cela près de vous), あれ (là-bas).',
    dialogue: [
      {
        speaker: 'リュカ (Lucas)',
        jp: 'すみません。金閣寺へ 行きたいですが、どうやって 行きますか。',
        reading: 'すみません。きんかくじへ いきたいですが、どうやって いきますか。',
        romaji: 'Sumimasen. Kinkakuji e ikitai desu ga, douyatte ikimasu ka.',
        fr: 'Excusez-moi. Je voudrais aller au Kinkaku-ji, comment y va-t-on ?',
      },
      {
        speaker: '駅員 (Agent)',
        jp: 'あ、それなら、あそこの バス停から 二百五番の バスに 乗ってください。',
        reading: 'あ、それなら、あそこの バスていから にひゃくごばんの バスに のってください。',
        romaji: 'A, sore nara, asoko no basutei kara nihyakugoban no basu ni notte kudasai.',
        fr: 'Dans ce cas, prenez le bus numéro 205 à l’arrêt là-bas.',
      },
      {
        speaker: 'リュカ (Lucas)',
        jp: 'ありがとうございます。おみやげ屋で 買い物を しました。これ、いくらですか。',
        reading: 'ありがとうございます。おみやげやで かいものを しました。これ、いくらですか。',
        romaji: 'Arigatou gozaimasu. Omiyageya de kaimono wo shimashita. Kore, ikura desu ka.',
        fr: 'Merci. (À la boutique de souvenirs) Combien coûte ceci ?',
      },
      {
        speaker: '店員 (Vendeuse)',
        jp: 'その マグカップは 千二百円です。',
        reading: 'その マグカップは せんにひゃくえんです。',
        romaji: 'Sono magukappu wa sennihyakuen desu.',
        fr: 'Cette tasse coûte 1 200 yens.',
      },
      {
        speaker: 'リュカ (Lucas)',
        jp: 'きれいですから、これを ください！京都は とても 楽しかったです。',
        reading: 'きれいですから、これを ください！きょうとは とても たのしかったです。',
        romaji: 'Kirei desu kara, kore wo kudasai! Kyouto wa totemo tanoshikatta desu.',
        fr: 'Elle est jolie, je la prends ! Kyoto était vraiment génial.',
      },
    ],
    grammarPoints: [
      {
        title: 'Passé des verbes et des adjectifs en い',
        pattern: 'V-ました / V-ませんでした ／ Adj-い → Adj-かったです',
        explanation:
          'Pour dire « c’était amusant / délicieux / cher » au passé, on retire le い final de l’adjectif et on le remplace par かったです (négation : ～くなかったです).',
        frenchTrap: 'Ne dites jamais ✕ たのしいでした ! Un adjectif en い se conjugue directement : 楽しかったです.',
        examples: [
          { jp: 'お寺は とても 大きかったです。', reading: 'おてらは とても おおきかったです。', romaji: 'Otera wa totemo ookikatta desu.', fr: 'Le temple était très grand.' },
          { jp: 'おみやげは 高くなかったです。', reading: 'おみやげは たかくなかったです。', romaji: 'Omiyage wa takakunakatta desu.', fr: 'Le souvenir n’était pas cher.' },
        ],
      },
      {
        title: 'Démonstratifs こ・そ・あ・ど',
        pattern: 'これ・それ・あれ・どれ ／ この・その・あの・どの + Nom',
        explanation:
          'これ/それ/あれ fonctionnent seuls (« ceci/cela »). この/その/あの doivent toujours être suivis d’un nom (« ce sac », « ce magasin »).',
        examples: [
          { jp: 'この かばんは 軽くて いいですね。', reading: 'この かばんは かるくて いいですね。', romaji: 'Kono kaban wa karukute ii desu ne.', fr: 'Ce sac-ci est léger et bien.' },
        ],
      },
    ],
    vocab: [
      { id: 'lv-a1-4-1', jp: 'どうやって', reading: 'どうやって', romaji: 'douyatte', fr: 'comment / par quel moyen', level: 'A1', category: 'Questions', exampleJp: '空港までどうやって行きますか。', exampleReading: 'くうこうまでどうやっていきますか。', exampleFr: 'Comment va-t-on jusqu’à l’aéroport ?' },
      { id: 'lv-a1-4-2', jp: '乗る', reading: 'のる', romaji: 'noru', fr: 'monter dans (transport : に乗る)', level: 'A1', category: 'Transports', exampleJp: '地下鉄に乗ります。', exampleReading: 'ちかてつにのります。', exampleFr: 'Je prends le métro.' },
      { id: 'lv-a1-4-3', jp: 'おみやげ', reading: 'おみやげ', romaji: 'omiyage', fr: 'souvenir / cadeau de voyage', level: 'A1', category: 'Voyage', exampleJp: '友達におみやげを買いました。', exampleReading: 'ともだちにおみやげをかいました。', exampleFr: 'J’ai acheté des souvenirs pour mes amis.' },
      { id: 'lv-a1-4-4', jp: '楽しい', reading: 'たのしい', romaji: 'tanoshii', fr: 'amusant / plaisant', level: 'A1', category: 'Adjectifs', exampleJp: 'パーティーは楽しかったです。', exampleReading: 'パーティーはたのしかったです。', exampleFr: 'La fête était très sympa.' },
      { id: 'lv-a1-4-5', jp: '千二百円', reading: 'せんにひゃくえん', romaji: 'sennihyakuen', fr: '1 200 yens', level: 'A1', category: 'Prix', exampleJp: '全部で千二百円です。', exampleReading: 'ぜんぶでせんにひゃくえんです。', exampleFr: 'Cela fait 1 200 yens au total.' },
      { id: 'lv-a1-4-6', jp: '有名', reading: 'ゆうめい', romaji: 'yuumei', fr: 'célèbre (adj-な)', level: 'A1', category: 'Ville', exampleJp: 'ここは有名な神社です。', exampleReading: 'ここはゆうめいなじんじゃです。', exampleFr: 'C’est un sanctuaire célèbre.' },
    ],
    quiz: [
      {
        id: 'qz-a1-4-1',
        question: 'Comment dire correctement « Le voyage était amusant » ?',
        options: ['旅行は 楽しいでした', '旅行は 楽しかったです', '旅行は 楽しくないでした', '旅行は 楽しかったました'],
        correctIndex: 1,
        explanation: '楽しい (adjectif en い) donne 楽しかったです au passé poli.',
      },
      {
        id: 'qz-a1-4-2',
        question: 'Quelle particule s’emploie avec 乗る (monter dans un train/bus) ?',
        options: ['電車を 乗ります', '電車に 乗ります', '電車で 乗ります', '電車は 乗ります'],
        correctIndex: 1,
        explanation: 'On monte DANS un véhicule en japonais avec に : バスに乗ります / 電車に乗ります.',
      },
      {
        id: 'qz-a1-4-3',
        question: 'Choisissez la forme correcte pour « ce T-shirt » (devant un nom) :',
        options: ['これ Tシャツ', 'この Tシャツ', 'ここ Tシャツ', 'どれ Tシャツ'],
        correctIndex: 1,
        explanation: 'Devant un nom, on utilise この / その / あの.',
      },
      {
        id: 'qz-a1-4-4',
        question: 'Combien fait « にせんごひゃくえん » ?',
        options: ['250 yens', '2 050 yens', '2 500 yens', '5 200 yens'],
        correctIndex: 2,
        explanation: 'にせん (2000) + ごひゃく (500) = 2 500 yens.',
      },
    ],
  },

  // ==================== A2-1 ====================
  {
    id: 'a2-1',
    number: 5,
    level: 'A2',
    minatoRef: 'Marugoto A2-1 EN · Thèmes 1–5',
    theme: 'Saisons, Ville & Langues',
    title: 'Parler du temps, décrire un quartier & ses études',
    subtitle: 'Comparer les saisons, recommander un lieu sur un plan et évoquer les langues apprises.',
    estimatedMinutes: 40,
    canDo: [
      { id: 'cd-a2-1-1', text: 'Engager la conversation en parlant de la météo et de la saison préférée' },
      { id: 'cd-a2-1-2', text: 'Recommander un endroit de ma ville et expliquer pourquoi' },
      { id: 'cd-a2-1-3', text: 'Relier deux adjectifs ou deux actions dans une même phrase' },
      { id: 'cd-a2-1-4', text: 'Dire quelles langues j’étudie et ce que j’en pense' },
    ],
    culturalNote:
      'Au Japon, la météo sert d’ouverture de conversation quotidienne (« いい天気ですね ») même dans les e-mails formels où l’on mentionne souvent la saison en introduction.',
    dialogue: [
      {
        speaker: '真央 (Mao)',
        jp: 'いい 天気ですね。春に なって、あたたかく なりましたね。',
        reading: 'いい てんきですね。はるに なって、あたたかく なりましたね。',
        romaji: 'Ii tenki desu ne. Haru ni natte, atatakaku narimashita ne.',
        fr: 'Il fait beau, n’est-ce pas ! Avec le printemps, il fait doux maintenant.',
      },
      {
        speaker: 'リュカ (Lucas)',
        jp: 'ええ、わたしは 春が いちばん 好きです。公園の 桜が きれいですから。',
        reading: 'ええ、わたしは はるが いちばん すきです。こうえんの さくらが きれいですから。',
        romaji: 'Ee, watashi wa haru ga ichiban suki desu. Kouen no sakura ga kirei desu kara.',
        fr: 'Oui, c’est le printemps que je préfère. Parce que les cerisiers du parc sont magnifiques.',
      },
      {
        speaker: '真央 (Mao)',
        jp: 'どの 公園が おすすめですか。',
        reading: 'どの こうえんが おすすめですか。',
        romaji: 'Dono kouen ga osusume desu ka.',
        fr: 'Quel parc recommandez-vous ?',
      },
      {
        speaker: 'リュカ (Lucas)',
        jp: '代々木公園です。広くて 静かですよ。週末、そこで 散歩します。',
        reading: 'よよぎこうえんです。ひろくて しずかですよ。しゅうまつ、そこで さんぽします。',
        romaji: 'Yoyogi kouen desu. Hirokute shizuka desu yo. Shuumatsu, soko de sanpo shimasu.',
        fr: 'Le parc Yoyogi. Il est vaste et calme. Le week-end, je m’y promène.',
      },
      {
        speaker: '真央 (Mao)',
        jp: '日本語が 上手ですね。いつから 勉強していますか。',
        reading: 'にほんごが じょうずですね。いつから べんきょうしていますか。',
        romaji: 'Nihongo ga jouzu desu ne. Itsu kara benkyou shite imasu ka.',
        fr: 'Votre japonais est très bon ! Depuis quand l’étudiez-vous ?',
      },
      {
        speaker: 'リュカ (Lucas)',
        jp: '一年前から 勉強しています。漢字は 難しいですが、発音は 簡単です。',
        reading: 'いちねんまえから べんきょうしています。かんじは むずかしいですが、はつおんは かんたんです。',
        romaji: 'Ichinenmae kara benkyou shite imasu. Kanji wa muzukashii desu ga, hatsuon wa kantan desu.',
        fr: 'Je l’étudie depuis un an. Les kanji sont difficiles, mais la prononciation est simple.',
      },
    ],
    grammarPoints: [
      {
        title: 'Relier deux adjectifs (～くて / ～で)',
        pattern: 'Adj-い → ～くて ／ Adj-な・Nom → ～で',
        explanation:
          'Pour enchaîner deux adjectifs de même orientation, on transforme le premier en くて (い → くて) ou で (pour les adjectifs en な et noms). S’ils s’opposent, on utilise が (« mais »).',
        examples: [
          { jp: 'この店は 安くて おいしいです。', reading: 'このみせは やすくて おいしいです。', romaji: 'Kono mise wa yakusute oishii desu.', fr: 'Ce restaurant est bon marché et délicieux.' },
          { jp: '京都は 静かで きれいな 町です。', reading: 'きょうとは しずかで きれいな まちです。', romaji: 'Kyouto wa shizuka de kirei na machi desu.', fr: 'Kyoto est une ville calme et jolie.' },
        ],
      },
      {
        title: 'Exprimer un changement (～く / ～に なる)',
        pattern: 'Adj-い → ～く なる ／ Adj-な・Nom → ～に なる',
        explanation:
          'なる (« devenir ») décrit l’évolution du climat, d’une ville ou de vos compétences.',
        examples: [
          { jp: '日本語が 上手に なりましたね。', reading: 'にほんごが じょうずに なりましたね。', romaji: 'Nihongo ga jouzu ni narimashita ne.', fr: 'Vous êtes devenu doué en japonais !' },
        ],
      },
    ],
    vocab: [
      { id: 'lv-a2-1-1', jp: '季節', reading: 'きせつ', romaji: 'kisetsu', fr: 'saison', level: 'A2', category: 'Nature', exampleJp: '日本には四つの季節があります。', exampleReading: 'にほんにはよっつのきせつがあります。', exampleFr: 'Il y a quatre saisons au Japon.' },
      { id: 'lv-a2-1-2', jp: '桜', reading: 'さくら', romaji: 'sakura', fr: 'fleur de cerisier', level: 'A2', category: 'Nature', exampleJp: '四月に桜が咲きます。', exampleReading: 'しがつにさくらがさきます。', exampleFr: 'Les cerisiers fleurissent en avril.' },
      { id: 'lv-a2-1-3', jp: '広い', reading: 'ひろい', romaji: 'hiroi', fr: 'vaste / spacieux', level: 'A2', category: 'Adjectifs', exampleJp: 'とても広い公園ですね。', exampleReading: 'とてもひろいこうえんですね。', exampleFr: 'Quel grand parc !' },
      { id: 'lv-a2-1-4', jp: '静か', reading: 'しずか', romaji: 'shizuka', fr: 'calme (adj-な)', level: 'A2', category: 'Adjectifs', exampleJp: '夜は静かなところです。', exampleReading: 'よるはしずかなところです。', exampleFr: 'C’est un endroit calme le soir.' },
      { id: 'lv-a2-1-5', jp: '発音', reading: 'はつおん', romaji: 'hatsuon', fr: 'prononciation', level: 'A2', category: 'Langues', exampleJp: '発音の練習をします。', exampleReading: 'はつおんのれんしゅうをします。', exampleFr: 'Je m’entraîne à la prononciation.' },
      { id: 'lv-a2-1-6', jp: 'いちばん', reading: 'いちばん', romaji: 'ichiban', fr: 'le plus / numéro 1', level: 'A2', category: 'Comparaison', exampleJp: '夏がいちばん暑いです。', exampleReading: 'なつがいちばんあついです。', exampleFr: 'L’été est la saison la plus chaude.' },
    ],
    quiz: [
      {
        id: 'qz-a2-1-1',
        question: 'Comment relier « 広い (spatieux) » et « 明るい (lumineux) » ?',
        options: ['広いで 明るいです', '広くて 明るいです', '広いと 明るいです', '広くなった 明るいです'],
        correctIndex: 1,
        explanation: '広い est un adjectif en い : 広い → 広くて.',
      },
      {
        id: 'qz-a2-1-2',
        question: 'Complétez : « 毎日 練習して、日本語が（　）なりました。 »',
        options: ['上手に', '上手くて', '上手を', '上手だ'],
        correctIndex: 0,
        explanation: '上手 est un adjectif en な : on le relie à なる avec に (上手になる).',
      },
      {
        id: 'qz-a2-1-3',
        question: 'Quel connecteur s’impose pour opposer « facile » et « intéressant » ou « difficile » et « amusant » ?',
        options: ['が (mais)', 'から (parce que)', 'と (et)', 'の (de)'],
        correctIndex: 0,
        explanation: 'Quand deux propriétés contrastent (« difficile mais amusant »), on emploie が.',
      },
      {
        id: 'qz-a2-1-4',
        question: 'Comment dit-on « il fait de plus en plus chaud / plus chaud » avec 暑い ?',
        options: ['暑いに なりました', '暑く なりました', '暑くて なりました', '暑いを なりました'],
        correctIndex: 1,
        explanation: 'Adjectif en い + なる : on remplace い par く → 暑くなりました.',
      },
    ],
  },

  // ==================== A2-2 ====================
  {
    id: 'a2-2',
    number: 6,
    level: 'A2',
    minatoRef: 'Marugoto A2-2 EN · Thèmes 6–9',
    theme: 'Forme て, Bureau, Santé & Souvenirs',
    title: 'Forme en ～て, autorisations, santé & expériences',
    subtitle: 'Demander poliment, utiliser des objets au bureau et parler de ses habitudes de santé.',
    estimatedMinutes: 45,
    canDo: [
      { id: 'cd-a2-2-1', text: 'Demander la permission d’utiliser quelque chose (～てもいいですか)' },
      { id: 'cd-a2-2-2', text: 'Décrire mes habitudes quotidiennes et mon état de santé (～ています)' },
      { id: 'cd-a2-2-3', text: 'Raconter des expériences passées (～たことがあります)' },
      { id: 'cd-a2-2-4', text: 'Expliquer de qui j’ai reçu un objet ou à qui j’ai offert un cadeau' },
    ],
    culturalNote:
      'Dans les entreprises japonaises, le partage et la prévenance (気配り) passent par le fait de demander la permission avec « ～てもいいですか » avant d’emprunter le matériel d’un collègue.',
    dialogue: [
      {
        speaker: 'リュカ (Lucas)',
        jp: '高橋さん、すみません。この ペンを 使っても いいですか。',
        reading: 'たかはしさん、すみません。この ペンを つかっても いいですか。',
        romaji: 'Takahashi-san, sumimasen. Kono pen wo tsukatte mo ii desu ka.',
        fr: 'Takahashi, excusez-moi. Puis-je utiliser ce stylo ?',
      },
      {
        speaker: '高橋 (Takahashi)',
        jp: 'ええ、どうぞ 使ってください。ところで、少し 顔色が 悪いですね。',
        reading: 'ええ、どうぞ つかってください。ところで、すこし かおいろが わるいですね。',
        romaji: 'Ee, douzo tsukatte kudasai. Tokoro de, sukoshi kaoiro ga warui desu ne.',
        fr: 'Oui, je vous en prie, utilisez-le. Au fait, vous avez un peu mauvaise mine…',
      },
      {
        speaker: 'リュカ (Lucas)',
        jp: 'ええ、きのうから のどが 痛くて、少し 熱が あります。',
        reading: 'ええ、きのうから のどが いたくて、すこし ねつが あります。',
        romaji: 'Ee, kinou kara nodo ga itakute, sukoshi netsu ga arimasu.',
        fr: 'Oui, depuis hier j’ai mal à la gorge et un peu de fièvre.',
      },
      {
        speaker: '高橋 (Takahashi)',
        jp: 'それは いけませんね。早く 帰って 薬を 飲んだほうが いいですよ。',
        reading: 'それは いけませんね。はやく かえって くすりを のんだほうが いいですよ。',
        romaji: 'Sore wa ikemasen ne. Hayaku kaette kusuri wo nonda hou ga ii desu yo.',
        fr: 'Oh là là, ce n’est pas bon. Vous feriez mieux de rentrer tôt et de prendre un médicament.',
      },
      {
        speaker: 'リュカ (Lucas)',
        jp: 'ありがとうございます。病院へ 行ったことが ないので、地図を 見せて ください。',
        reading: 'ありがとうございます。びょういんへ いったことが ないので、ちずを みせて ください。',
        romaji: 'Arigatou gozaimasu. Byouin e itta koto ga nai node, chizu wo misete kudasai.',
        fr: 'Merci. Comme je ne suis jamais allé à la clinique ici, montrez-moi le plan s’il vous plaît.',
      },
    ],
    grammarPoints: [
      {
        title: 'Les 4 usages majeurs de la forme en ～て',
        pattern: 'V-てください ／ V-てもいいですか ／ V-ています ／ V-て + V',
        explanation:
          'La forme en ～て est le pivot du niveau A2 : demande polie (ください), permission (てもいいですか), action en cours/état (ています), succession d’actions dans le temps.',
        frenchTrap: 'Attention aux verbes Godan en う・つ・る (って), ぶ・む・ぬ (んで), く (いて — mais 行く → 行って !), ぐ (いで), す (して).',
        examples: [
          { jp: '朝、ジョギングをして シャワーを 浴びます。', reading: 'あさ、ジョギングをして シャワーを あびます。', romaji: 'Asa, jogingu wo shite shawaa wo abimasu.', fr: 'Le matin, je fais un footing puis je prends une douche.' },
        ],
      },
      {
        title: 'Expérience (～たことがある) & Conseil (～たほうがいい)',
        pattern: 'V-た + ことがあります ／ V-た + ほうがいいです',
        explanation:
          'La forme en ～た sert à la fois au passé neutre, à l’expérience vécue (ことがある) et au conseil positif (ほうがいい).',
        examples: [
          { jp: '日本の 温泉に 入ったことが ありますか。', reading: 'にほんの おんせんに はいったことが ありますか。', romaji: 'Nihon no onsen ni haitta koto ga arimasu ka.', fr: 'Êtes-vous déjà entré dans un onsen japonais ?' },
        ],
      },
    ],
    vocab: [
      { id: 'lv-a2-2-1', jp: '使う', reading: 'つかう', romaji: 'tsukau', fr: 'utiliser', level: 'A2', category: 'Actions', exampleJp: '辞書を使ってもいいですか。', exampleReading: 'じしょをつかってもいいですか。', exampleFr: 'Puis-je utiliser le dictionnaire ?' },
      { id: 'lv-a2-2-2', jp: 'のどが痛い', reading: 'のどがいたい', romaji: 'nodo ga itai', fr: 'avoir mal à la gorge', level: 'A2', category: 'Santé', exampleJp: '今朝からのどが痛いです。', exampleReading: 'けさからのどがいたいです。', exampleFr: 'J’ai mal à la gorge depuis ce matin.' },
      { id: 'lv-a2-2-3', jp: '熱', reading: 'ねつ', romaji: 'netsu', fr: 'fièvre', level: 'A2', category: 'Santé', exampleJp: '熱を測りました。', exampleReading: 'ねつをはかりました。', exampleFr: 'J’ai pris ma température.' },
      { id: 'lv-a2-2-4', jp: '薬', reading: 'くすり', romaji: 'kusuri', fr: 'médicament', level: 'A2', category: 'Santé', exampleJp: '食後に薬を飲みます。', exampleReading: 'しょくごにくすりをのみます。', exampleFr: 'Je prends un médicament après le repas.' },
      { id: 'lv-a2-2-5', jp: 'もらう / あげる', reading: 'もらう / あげる', romaji: 'morau / ageru', fr: 'recevoir / donner', level: 'A2', category: 'Social', exampleJp: '友達に誕生日のプレゼントをもらいました。', exampleReading: 'ともだちにたんじょうびのプレゼントをもらいました。', exampleFr: 'J’ai reçu un cadeau d’anniversaire d’un ami.' },
      { id: 'lv-a2-2-6', jp: '見せる', reading: 'みせる', romaji: 'miseru', fr: 'montrer', level: 'A2', category: 'Actions', exampleJp: 'パスポートを見せてください。', exampleReading: 'パスポートをみせてください。', exampleFr: 'Veuillez montrer votre passeport.' },
    ],
    quiz: [
      {
        id: 'qz-a2-2-1',
        question: 'Comment demander « Puis-je m’asseoir ici ? » avec 座る (suwaru) ?',
        options: ['ここに 座りてもいいですか', 'ここに 座ってもいいですか', 'ここに 座ったほうがいいですか', 'ここに 座らないでください'],
        correctIndex: 1,
        explanation: '座る est un godan en る → forme て : 座って → 座ってもいいですか.',
      },
      {
        id: 'qz-a2-2-2',
        question: 'Quelle est la forme en ～て du verbe 飲む (nomu) ?',
        options: ['飲みて', '飲んて', '飲んで', '飲って'],
        correctIndex: 2,
        explanation: 'Les verbes en む・ぶ・ぬ prennent んで → 飲んで.',
      },
      {
        id: 'qz-a2-2-3',
        question: 'Complétez : « わたしは スキーを（　）ことが あります。 »',
        options: ['する', 'して', 'した', 'しない'],
        correctIndex: 2,
        explanation: 'Expérience vécue = V(forme た) + ことがある → したことがある.',
      },
      {
        id: 'qz-a2-2-4',
        question: 'Que conseille Takahashi à Lucas ?',
        options: ['De travailler plus tard', 'De rentrer tôt et prendre un médicament', 'D’aller manger des rāmen', 'De prêter son stylo'],
        correctIndex: 1,
        explanation: '早く帰って薬を飲んだほうがいいですよ = Il vaut mieux rentrer tôt et prendre un médicament.',
      },
    ],
  },

  // ==================== A2-3 ====================
  {
    id: 'a2-3',
    number: 7,
    level: 'A2',
    minatoRef: 'Marugoto A2-3 EN · Thèmes 1–4',
    theme: 'Restaurant, Voyage & Festival',
    title: 'Forme en ～ない, interdictions, potentiel & ordre d’actions',
    subtitle: 'Exprimer des restrictions alimentaires, expliquer des règles et savoir expliquer comment faire.',
    estimatedMinutes: 45,
    canDo: [
      { id: 'cd-a2-3-1', text: 'Indiquer le nombre de convives et ce que je ne peux pas manger (allergies)' },
      { id: 'cd-a2-3-2', text: 'Expliquer l’ordre dans lequel manger un plat ou accomplir une tâche' },
      { id: 'cd-a2-3-3', text: 'Formuler des interdictions polies et des obligations (～ないで / ～なければ)' },
      { id: 'cd-a2-3-4', text: 'Poser des questions sur les consignes d’un événement ou d’un voyage' },
    ],
    culturalNote:
      'Dans les restaurants traditionnels japonais, les menus sont souvent rédigés verticalement de droite à gauche, avec les chiffres en kanji (例 : 八百円). En cas d’allergie ou de restriction, prévenez avant de commander !',
    dialogue: [
      {
        speaker: 'リュカ (Lucas)',
        jp: 'すみません、三人ですが、禁煙席は ありますか。',
        reading: 'すみません、さんにんですが、きんえんせきは ありますか。',
        romaji: 'Sumimasen, sannin desu ga, kin-enseki wa arimasu ka.',
        fr: 'Excusez-moi, nous sommes trois, avez-vous une table non-fumeur ?',
      },
      {
        speaker: '店員 (Serveur)',
        jp: 'はい、こちらへ どうぞ。アレルギーなどは ありませんか。',
        reading: 'はい、こちらへ どうぞ。アレルギーなどは ありませんか。',
        romaji: 'Hai, kochira e douzo. Arerugii nado wa arimasen ka.',
        fr: 'Oui, par ici je vous prie. Avez-vous des allergies ou restrictions ?',
      },
      {
        speaker: 'リュカ (Lucas)',
        jp: 'わたしは えびが 食べられません。えびを 入れないで ください。',
        reading: 'わたしは えびが たべられません。えびを いれないで ください。',
        romaji: 'Watashi wa ebi ga taberaremasen. Ebi wo irenaide kudasai.',
        fr: 'Je ne peux pas manger de crevettes. N’en mettez pas s’il vous plaît.',
      },
      {
        speaker: '美咲 (Misaki)',
        jp: 'これ、どうやって 食べますか。',
        reading: 'これ、どうやって たべますか。',
        romaji: 'Kore, douyatte tabemasu ka.',
        fr: 'Comment mange-t-on ce plat ?',
      },
      {
        speaker: '店員 (Serveur)',
        jp: 'まず タレを つけて、それから 野菜と いっしょに 食べて ください。',
        reading: 'まず タレを つけて、それから やさいと いっしょに たべて ください。',
        romaji: 'Mazu tare wo tsukete, sorekara yasai to issho ni tabete kudasai.',
        fr: 'Trempez d’abord dans la sauce, puis mangez-le avec les légumes.',
      },
    ],
    grammarPoints: [
      {
        title: 'La forme négative neutre (～ない) et ses emplois',
        pattern: 'V-ないでください (Ne faites pas…) ／ V-なければなりません (Il faut…)',
        explanation:
          'Pour les verbes Ichidan, remplacez る par ない (食べる → 食べない). Pour les Godan, passez à la colonne en « a » + ない (入れる → 入れない, 書く → 書かない, 買う → 買わない).',
        frenchTrap: 'Les verbes godan en う font わ + ない (買わない, 会わない), JAMAIS あ + ない !',
        examples: [
          { jp: '美術館では 写真を撮らないで ください。', reading: 'びじゅつかんでは しゃしんを とらないで ください。', romaji: 'Bijutsukan de wa shashin wo toranaide kudasai.', fr: 'Veuillez ne pas prendre de photos au musée.' },
          { jp: '受付で 名前を 書かなければ なりません。', reading: 'うけつけで なまえを かかなければ なりません。', romaji: 'Uketsuke de namae wo kakanakereba narimasen.', fr: 'Il faut écrire son nom à l’accueil.' },
        ],
      },
      {
        title: 'Potentiel (～られる / ～える) pour exprimer une capacité ou contrainte',
        pattern: '[Chose] が V-potentiel',
        explanation:
          '食べる (manger) → 食べられる (pouvoir manger). 話す (parler) → 話せる (pouvoir parler). Très utilisé pour dire ce qu’on sait faire ou ce qu’on ne peut pas manger.',
        examples: [
          { jp: 'わたしは 日本語が 少し 話せます。', reading: 'わたしは にほんごが すこし はなせます。', romaji: 'Watashi wa nihongo ga sukoshi hanasemasu.', fr: 'Je sais parler un peu japonais.' },
        ],
      },
    ],
    vocab: [
      { id: 'lv-a2-3-1', jp: '三人', reading: 'さんにん', romaji: 'sannin', fr: 'trois personnes', level: 'A2', category: 'Nombres', exampleJp: '三人ですが、入れますか。', exampleReading: 'さんにんですが、はいれますか。', exampleFr: 'Nous sommes trois, peut-on entrer ?' },
      { id: 'lv-a2-3-2', jp: '禁煙席', reading: 'きんえんせき', romaji: 'kin-enseki', fr: 'place non-fumeur', level: 'A2', category: 'Restaurant', exampleJp: '禁煙席をお願いします。', exampleReading: 'きんえんせきをおねがいします。', exampleFr: 'Une table non-fumeur s’il vous plaît.' },
      { id: 'lv-a2-3-3', jp: 'まず・それから', reading: 'まず・それから', romaji: 'mazu / sorekara', fr: 'd’abord / ensuite', level: 'A2', category: 'Connecteurs', exampleJp: 'まず手を洗って、それから食べます。', exampleReading: 'まずてをあらって、それからたべます。', exampleFr: 'D’abord je me lave les mains, ensuite je mange.' },
      { id: 'lv-a2-3-4', jp: 'アレルギー', reading: 'アレルギー', romaji: 'arerugii', fr: 'allergie', level: 'A2', category: 'Santé', exampleJp: '卵のアレルギーがあります。', exampleReading: 'たまごのアレルギーがあります。', exampleFr: 'Je suis allergique aux œufs.' },
      { id: 'lv-a2-3-5', jp: '案内する', reading: 'あんないする', romaji: 'annai suru', fr: 'guider / faire visiter', level: 'A2', category: 'Tourisme', exampleJp: 'ガイドが町を案内します。', exampleReading: 'ガイドがまちをあんないします。', exampleFr: 'Le guide fait visiter la ville.' },
      { id: 'lv-a2-3-6', jp: '準備する', reading: 'じゅんびする', romaji: 'junbi suru', fr: 'préparer', level: 'A2', category: 'Événements', exampleJp: 'お祭りの準備を手伝います。', exampleReading: 'おまつりのじゅんびをてつだいます。', exampleFr: 'J’aide à préparer le festival.' },
    ],
    quiz: [
      {
        id: 'qz-a2-3-1',
        question: 'Quelle est la forme en ～ない correcte de 買う (kau · acheter) ?',
        options: ['買あない', '買わない', '買いない', '買ない'],
        correctIndex: 1,
        explanation: 'Les verbes godan terminés par う prennent わ devant ない → 買わない.',
      },
      {
        id: 'qz-a2-3-2',
        question: 'Comment dire « Veuillez ne pas toucher » avec さわる (godan en る) ?',
        options: ['さわらないで ください', 'さわてないで ください', 'さわないで ください', 'さわりないで ください'],
        correctIndex: 0,
        explanation: 'さわる (godan) → さわらない → さわらないで ください.',
      },
      {
        id: 'qz-a2-3-3',
        question: 'Quelle phrase signifie « Je peux lire les hiragana » ?',
        options: ['ひらがなが 読めます', 'ひらがなを 読まます', 'ひらがなに 読みます', 'ひらがなが 読んでます'],
        correctIndex: 0,
        explanation: '読む (godan) → 読める (potentiel) → 読めます, avec が pour l’objet.',
      },
      {
        id: 'qz-a2-3-4',
        question: 'Que signifie « ～なければ なりません » ?',
        options: ['Il est interdit de…', 'Il n’est pas nécessaire de…', 'Il faut / On doit…', 'Il vaut mieux…'],
        correctIndex: 2,
        explanation: '～なければなりません exprime l’obligation (« devoir faire »).',
      },
    ],
  },

  // ==================== A2-4 ====================
  {
    id: 'a2-4',
    number: 8,
    level: 'A2',
    minatoRef: 'Marugoto A2-4 EN · Thèmes 6–9',
    theme: 'Comparaisons, Histoire, Écologie & Biographies',
    title: 'Comparer, exprimer une opinion & manier le style neutre',
    subtitle: 'Comparer deux produits, citer une information lue et passer du style poli au style neutre.',
    estimatedMinutes: 45,
    canDo: [
      { id: 'cd-a2-4-1', text: 'Comparer deux articles et dire lequel je préfère et pourquoi' },
      { id: 'cd-a2-4-2', text: 'Rapporter brièvement l’explication lue sur un cartel de musée (～そうです)' },
      { id: 'cd-a2-4-3', text: 'Donner mon opinion avec ～と思います en utilisant le style neutre' },
      { id: 'cd-a2-4-4', text: 'Raconter ce qui m’a motivé à commencer quelque chose de nouveau' },
    ],
    culturalNote:
      'Maîtriser le style neutre (普通体, futsūtai) à la fin du niveau A2 est la clé qui débloque toute la grammaire B1 et B2 : les propositions subordonnées, ～と思います, ～そうです (ouï-dire) et ～ので exigent presque toutes le style neutre.',
    dialogue: [
      {
        speaker: 'ユナ (Yuna)',
        jp: '掃除機が 壊れたので、ネットショッピングで 探しています。',
        reading: 'そうじきが こわれたので、ネットショッピングで さがしています。',
        romaji: 'Soujiki ga kowareta node, netto shoppingu de sagashite imasu.',
        fr: 'Mon aspirateur est cassé, donc j’en cherche un en ligne.',
      },
      {
        speaker: 'リュカ (Lucas)',
        jp: 'A社と B社と どちらの ほうが 軽いですか。',
        reading: 'Aしゃと Bしゃと どちらの ほうが かるいですか。',
        romaji: 'A-sha to B-sha to dochira no hou ga karui desu ka.',
        fr: 'Entre l’entreprise A et B, lequel est le plus léger ?',
      },
      {
        speaker: 'ユナ (Yuna)',
        jp: 'A社の ほうが ずっと 軽いですが、B社の ほうが 音が 静かだそうです。',
        reading: 'Aしゃの ほうが ずっと かるいですが、Bしゃの ほうが おとが しずかだそうです。',
        romaji: 'A-sha no hou ga zutto karui desu ga, B-sha no hou ga oto ga shizuka da sou desu.',
        fr: 'Celui de la marque A est nettement plus léger, mais il paraît que celui de B est plus silencieux.',
      },
      {
        speaker: 'リュカ (Lucas)',
        jp: 'なるほど。でも 毎日 使うなら、軽い ほうが 便利だと 思いますよ。',
        reading: 'なるほど。でも まいにち つかうなら、かるい ほうが べんりだと おもいますよ。',
        romaji: 'Naruhodo. Demo mainichi tsukau nara, karui hou ga benri da to omoimasu yo.',
        fr: 'Je vois. Mais si tu l’utilises tous les jours, je pense que le plus léger est plus pratique.',
      },
      {
        speaker: 'ユナ (Yuna)',
        jp: '確かに そうですね。古いのは リサイクルショップへ 持って 行きます。',
        reading: 'たしかに そうですね。ふるいのは リサイクルショップへ もって いきます。',
        romaji: 'Tashika ni sou desu ne. Furui no wa risaikuru shoppu e motte ikimasu.',
        fr: 'C’est bien vrai. Je vais apporter l’ancien dans un magasin de seconde main.',
      },
    ],
    grammarPoints: [
      {
        title: 'Comparer deux éléments (A より B のほうが…)',
        pattern: 'A と B と どちらが [Adj] ですか ／ B のほうが A より [Adj] です',
        explanation:
          'Pour poser une question entre deux choix : どちらが…ですか. Pour répondre : [Choix] のほうが [Adj] です. ずっと (« beaucoup plus ») renforce la comparaison.',
        examples: [
          { jp: '電車より バスの ほうが 安いです。', reading: 'でんしゃより バスの ほうが やすいです。', romaji: 'Densha yori basu no hou ga yasui desu.', fr: 'Le bus est moins cher que le train.' },
        ],
      },
      {
        title: 'Style neutre avant ～と思います et ～そうです (ouï-dire)',
        pattern: '[V-neutre / Adj-い / Adj-な・Nom + だ] + と思います・そうです',
        explanation:
          'N’utilisez JAMAIS です/ます juste avant と思います ou そうです (ouï-dire) : 便利です → 便利だと思います / 便利だそうです.',
        frenchTrap: 'Beaucoup d’apprenants disent ✕ おいしいだと思います. Pour les adjectifs en い, pas de だ ! Dites おいしいと思います.',
        examples: [
          { jp: 'この映画は おもしろいと 思います。', reading: 'このえいがは おもしろいと おもいます。', romaji: 'Kono eiga wa omoshiroi to omoimasu.', fr: 'Je pense que ce film est intéressant.' },
          { jp: 'この建物は とても 古いそうです。', reading: 'このたてものは とても ふるいそうです。', romaji: 'Kono tatemono wa totemo furui sou desu.', fr: 'Il paraît que ce bâtiment est très ancien.' },
        ],
      },
    ],
    vocab: [
      { id: 'lv-a2-4-1', jp: '壊れる', reading: 'こわれる', romaji: 'kowareru', fr: 'se casser / tomber en panne', level: 'A2', category: 'Quotidien', exampleJp: 'エアコンが壊れました。', exampleReading: 'エアコンがこわれました。', exampleFr: 'La climatisation est tombée en panne.' },
      { id: 'lv-a2-4-2', jp: '軽い / 重い', reading: 'かるい / おもい', romaji: 'karui / omoi', fr: 'léger / lourd', level: 'A2', category: 'Adjectifs', exampleJp: 'このパソコンはとても軽いです。', exampleReading: 'このパソコンはとてもかるいです。', exampleFr: 'Cet ordinateur est très léger.' },
      { id: 'lv-a2-4-3', jp: 'ずっと', reading: 'ずっと', romaji: 'zutto', fr: 'beaucoup plus / tout du long', level: 'A2', category: 'Adverbes', exampleJp: 'こっちのほうがずっと安いです。', exampleReading: 'こっちのほうがずっとやすいです。', exampleFr: 'Celui-ci est nettement moins cher.' },
      { id: 'lv-a2-4-4', jp: '便利', reading: 'べんり', romaji: 'benri', fr: 'pratique (adj-な)', level: 'A2', category: 'Adjectifs', exampleJp: '駅に近くて便利です。', exampleReading: 'えきにちかくてべんりです。', exampleFr: 'C’est proche de la gare et pratique.' },
      { id: 'lv-a2-4-5', jp: '確かに', reading: 'たしかに', romaji: 'tashika ni', fr: 'effectivement / c’est vrai', level: 'A2', category: 'Discours', exampleJp: '確かにその通りですね。', exampleReading: 'たしかにそのとおりですね。', exampleFr: 'Effectivement, c’est tout à fait ça.' },
      { id: 'lv-a2-4-6', jp: '建てる / 建てられる', reading: 'たてる / たてられる', romaji: 'tateru / taterareru', fr: 'construire / être construit', level: 'A2', category: 'Histoire', exampleJp: 'この城は十六世紀に建てられました。', exampleReading: 'このしろはじゅうろくせいきにたてられました。', exampleFr: 'Ce château a été construit au XVIe siècle.' },
    ],
    quiz: [
      {
        id: 'qz-a2-4-1',
        question: 'Quelle phrase est grammaticalement correcte ?',
        options: [
          'この町は 静かと 思います',
          'この町は 静かだと 思います',
          'この町は 静かなと 思います',
          'この町は 静かですと 思います',
        ],
        correctIndex: 1,
        explanation: '静か est un adjectif en な : au style neutre devant と思います, il prend だ → 静かだと思います.',
      },
      {
        id: 'qz-a2-4-2',
        question: 'Comment traduire « Le train est plus rapide que le bus » ?',
        options: [
          'バスより 電車のほうが 速いです',
          '電車より バスのほうが 速いです',
          '電車と バスが 速いです',
          'バスのほうが 電車より 速いです',
        ],
        correctIndex: 0,
        explanation: '« A より B のほうが… » signifie « B est plus… que A ».',
      },
      {
        id: 'qz-a2-4-3',
        question: 'Que signifie « 音が 静かだそうです » dans le dialogue ?',
        options: ['On dirait qu’il va faire du bruit', 'Il paraît (j’ai lu/entendu) qu’il est silencieux', 'J’espère qu’il est silencieux', 'Il était silencieux autrefois'],
        correctIndex: 1,
        explanation: '[Style neutre] + そうです rapporte une information lue ou entendue (« il paraît que… »).',
      },
      {
        id: 'qz-a2-4-4',
        question: 'Quel adjectif ne prend PAS だ devant と思います ?',
        options: ['親切 (gentil · adj-な)', '雨 (pluie · nom)', '高い (cher · adj-い)', '元気 (en forme · adj-な)'],
        correctIndex: 2,
        explanation: 'Les adjectifs en い (高い) ne prennent jamais だ devant と思います.',
      },
    ],
  },
]
