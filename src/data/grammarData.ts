import type { GrammarComparison, GrammarPoint, VerbEntry } from '../types'

export const GRAMMAR_POINTS: GrammarPoint[] = [
  // ================= A1 (10 points) =================
  {
    id: 'gr-01', level: 'A1', jlpt: 'N5', title: 'A は B です (Présentation & thème)',
    pattern: '[Nom A] は [Nom B] です', meaningFr: 'A est B',
    explanationFr: 'は (lu « wa ») pose le thème de la phrase (« En ce qui concerne A… »). です clôt poliment une phrase nominale ou adjectivale.',
    nuanceFr: 'Négation polie : ではありません / じゃありません.',
    examples: [
      { jp: 'わたしはリュカです。', reading: 'わたしはリュカです。', romaji: 'Watashi wa Ryuka desu.', fr: 'Je suis Lucas.' },
      { jp: '田中さんは学生じゃありません。', reading: 'たなかさんはがくせいじゃありません。', romaji: 'Tanaka-san wa gakusei ja arimasen.', fr: 'M./Mme Tanaka n’est pas étudiant(e).' },
    ],
  },
  {
    id: 'gr-02', level: 'A1', jlpt: 'N5', title: 'Particule の (Appartenance & lien)',
    pattern: '[Nom 1] の [Nom 2]', meaningFr: 'Nom 2 de Nom 1',
    explanationFr: 'Relie deux noms. En japonais, le déterminant se place toujours AVANT le nom déterminé.',
    examples: [
      { jp: 'わたしの本です。', reading: 'わたしのほんです。', romaji: 'Watashi no hon desu.', fr: 'C’est mon livre.' },
      { jp: '日本語の先生です。', reading: 'にほんごのせんせいです。', romaji: 'Nihongo no sensei desu.', fr: 'C’est un professeur de japonais.' },
    ],
  },
  {
    id: 'gr-03', level: 'A1', jlpt: 'N5', title: 'Particule を (Objet direct)',
    pattern: '[Nom] を [Verbe transitif]', meaningFr: 'Faire [Verbe] sur [Nom]',
    explanationFr: 'Écrite を mais prononcée « o », elle désigne ce sur quoi porte directement l’action.',
    examples: [
      { jp: '朝ごはんを食べます。', reading: 'あさごはんをたべます。', romaji: 'Asagohan wo tabemasu.', fr: 'Je prends le petit-déjeuner.' },
      { jp: '音楽を聞きます。', reading: 'おんがくをききます。', romaji: 'Ongaku wo kikimasu.', fr: 'J’écoute de la musique.' },
    ],
  },
  {
    id: 'gr-04', level: 'A1', jlpt: 'N5', title: 'に vs で (Existence vs Lieu d’action)',
    pattern: '[Lieu] に います・あります ／ [Lieu] で [Verbe]', meaningFr: 'Se trouver à / Agir à',
    explanationFr: 'に indique où se trouve un être ou objet (avec います/あります). で indique la scène où se déroule une action dynamique.',
    examples: [
      { jp: '部屋にねこがいます。', reading: 'へやにねこがいます。', romaji: 'Heya ni neko ga imasu.', fr: 'Il y a un chat dans la chambre.' },
      { jp: 'カフェでコーヒーを飲みます。', reading: 'カフェでコーヒーをのみます。', romaji: 'Kafe de koohii wo nomimasu.', fr: 'Je bois un café au café.' },
    ],
  },
  {
    id: 'gr-05', level: 'A1', jlpt: 'N5', title: 'が 好きです・きらいです (Goûts)',
    pattern: '[Chose] が 好きです', meaningFr: 'J’aime [Chose]',
    explanationFr: 'En japonais, 好き (aimer) et 上手 (doué) sont des adjectifs en な : l’objet du sentiment prend la particule が, pas を.',
    examples: [
      { jp: 'わたしはすしが好きです。', reading: 'わたしはすしがすきです。', romaji: 'Watashi wa sushi ga suki desu.', fr: 'J’aime les sushis.' },
      { jp: 'スポーツはあまり好きじゃありません。', reading: 'スポーツはあまりすきじゃありません。', romaji: 'Supootsu wa amari suki ja arimasen.', fr: 'Je n’aime pas tellement le sport.' },
    ],
  },
  {
    id: 'gr-06', level: 'A1', jlpt: 'N5', title: 'Adjectifs en い vs Adjectifs en な',
    pattern: '[Adj-い] + Nom ／ [Adj-な] + な + Nom', meaningFr: 'Qualification du nom',
    explanationFr: 'Les adjectifs en い se collent directement au nom et se conjuguent (たかい → たかくない / たかかった). Les adjectifs en な ajoutent な devant un nom.',
    examples: [
      { jp: 'おいしいラーメンを食べました。', reading: 'おいしいラーメンをたべました。', romaji: 'Oishii raamen wo tabemashita.', fr: 'J’ai mangé un délicieux rāmen.' },
      { jp: '京都は静かな町です。', reading: 'きょうとはしずかなまちです。', romaji: 'Kyouto wa shizuka na machi desu.', fr: 'Kyoto est une ville calme.' },
    ],
  },
  {
    id: 'gr-07', level: 'A1', jlpt: 'N5', title: 'Temps présent/passé poli (-ます / -ました)',
    pattern: 'V-ます / V-ません / V-ました / V-ませんでした', meaningFr: 'Présent, futur, passé et négations',
    explanationFr: 'La terminaison -ます couvre à la fois l’habitude présente et le futur proche. Le passé est -ました.',
    examples: [
      { jp: '毎日七時に起きます。', reading: 'まいにちしちじにおきます。', romaji: 'Mainichi shichiji ni okimasu.', fr: 'Je me lève à 7 h tous les jours.' },
      { jp: 'きのうは勉強しませんでした。', reading: 'きのうはべんきょうしませんでした。', romaji: 'Kinou wa benkyou shimasen deshita.', fr: 'Hier, je n’ai pas étudié.' },
    ],
  },
  {
    id: 'gr-08', level: 'A1', jlpt: 'N5', title: '～たいです (Envie de faire)',
    pattern: '[Base V-ます] + たいです', meaningFr: 'Je veux / J’aimerais faire…',
    explanationFr: 'Remplacez ます par たいです pour exprimer un souhait personnel.',
    examples: [
      { jp: '来年、京都へ行きたいです。', reading: 'らいねん、きょうとへいきたいです。', romaji: 'Rainen, Kyouto e ikitai desu.', fr: 'L’an prochain, je veux aller à Kyoto.' },
      { jp: '冷たい水が飲みたいです。', reading: 'つめたいみずがのみたいです。', romaji: 'Tsumetai mizu ga nomitai desu.', fr: 'J’ai envie de boire de l’eau fraîche.' },
    ],
  },
  {
    id: 'gr-09', level: 'A1', jlpt: 'N5', title: '～ませんか / ～ましょう (Invitation)',
    pattern: 'V-ませんか ／ V-ましょう', meaningFr: 'Et si on… ? / Faisons… !',
    explanationFr: '～ませんか propose poliment en laissant le choix ; ～ましょう invite avec entrain ou accepte.',
    examples: [
      { jp: 'いっしょに昼ごはんを食べませんか。', reading: 'いっしょにひるごはんをたべませんか。', romaji: 'Issho ni hirugohan wo tabemasen ka.', fr: 'Voulez-vous déjeuner ensemble ?' },
      { jp: 'はい、食べましょう！', reading: 'はい、たべましょう！', romaji: 'Hai, tabemashou!', fr: 'Oui, allons-y !' },
    ],
  },
  {
    id: 'gr-10', level: 'A1', jlpt: 'N5', title: 'Particule に de moment précis & へ de direction',
    pattern: '[Heure/Jour] に ／ [Lieu] へ・に 行く', meaningFr: 'À [heure] / Aller vers [lieu]',
    explanationFr: 'に se met après les heures et jours précis (pas après 今日, 明日, 毎日). へ (lu « e ») indique la direction.',
    examples: [
      { jp: '六時にうちへ帰ります。', reading: 'ろくじにうちへかえります。', romaji: 'Rokuji ni uchi e kaerimasu.', fr: 'Je rentre chez moi à 6 h.' },
      { jp: '日曜日に大阪へ行きます。', reading: 'にちようびにおおさかへいきます。', romaji: 'Nichiyoubi ni Oosaka e ikimasu.', fr: 'Dimanche, je vais à Osaka.' },
    ],
  },

  // ================= A2 (10 points) =================
  {
    id: 'gr-11', level: 'A2', jlpt: 'N4', title: '～てください (Demande polie)',
    pattern: 'V-て + ください', meaningFr: 'Veuillez… / S’il vous plaît…',
    explanationFr: 'Forme indispensable pour demander une action, un itinéraire ou donner une consigne polie.',
    examples: [
      { jp: 'この紙に名前を書いてください。', reading: 'このかみになまえをかいてください。', romaji: 'Kono kami ni namae wo kaite kudasai.', fr: 'Veuillez écrire votre nom sur ce papier.' },
      { jp: 'もう少しゆっくり話してください。', reading: 'もうすこしゆっくりはなしてください。', romaji: 'Mou sukoshi yukkuri hanashite kudasai.', fr: 'Parlez un peu plus lentement s’il vous plaît.' },
    ],
  },
  {
    id: 'gr-12', level: 'A2', jlpt: 'N4', title: '～ています (Action en cours / État habituel)',
    pattern: 'V-て + います', meaningFr: 'Être en train de / Habiter / Travailler',
    explanationFr: 'Décrit soit une action qui se déroule en ce moment, soit un état résultant durable (être marié, habiter, connaître).',
    examples: [
      { jp: '今、日本語を勉強しています。', reading: 'いま、にほんごをべんきょうしています。', romaji: 'Ima, nihongo wo benkyou shite imasu.', fr: 'En ce moment, j’étudie le japonais.' },
      { jp: '兄は東京に住んでいます。', reading: 'あにはとうきょうにすんでいます。', romaji: 'Ani wa Toukyou ni sunde imasu.', fr: 'Mon grand frère habite à Tokyo.' },
    ],
  },
  {
    id: 'gr-13', level: 'A2', jlpt: 'N4', title: '～てもいいですか / ～てはいけません',
    pattern: 'V-てもいいですか ／ V-てはいけません', meaningFr: 'Puis-je… ? / Il est interdit de…',
    explanationFr: 'Permet de demander une autorisation polie et d’énoncer une interdiction claire.',
    examples: [
      { jp: 'ここで写真を撮ってもいいですか。', reading: 'ここでしゃしんをとってもいいですか。', romaji: 'Koko de shashin wo totte mo ii desu ka.', fr: 'Puis-je prendre des photos ici ?' },
      { jp: '美術館の中で食べてはいけません。', reading: 'びじゅつかんのなかでたべてはいけません。', romaji: 'Bijutsukan no naka de tabete wa ikemasen.', fr: 'Il est interdit de manger dans le musée.' },
    ],
  },
  {
    id: 'gr-14', level: 'A2', jlpt: 'N4', title: '～ないでください / ～なければなりません',
    pattern: 'V-ないでください ／ V-なければなりません', meaningFr: 'Ne faites pas… / Il faut…',
    explanationFr: 'Constructions essentielles formées à partir de la base négative neutre (forme ない).',
    examples: [
      { jp: 'ここに車を止めないでください。', reading: 'ここにくるまをとめないでください。', romaji: 'Koko ni kuruma wo tomenaide kudasai.', fr: 'Ne garez pas votre voiture ici.' },
      { jp: '明日は早く起きなければなりません。', reading: 'あしたははやくおきなければなりません。', romaji: 'Ashita wa hayaku okinakereba narimasen.', fr: 'Demain, je dois me lever tôt.' },
    ],
  },
  {
    id: 'gr-15', level: 'A2', jlpt: 'N4', title: '～たことがあります (Expérience passée)',
    pattern: 'V-た + ことがあります', meaningFr: 'Il m’est déjà arrivé de…',
    explanationFr: 'S’emploie pour parler d’expériences marquantes vécues au moins une fois dans sa vie.',
    examples: [
      { jp: '富士山に登ったことがあります。', reading: 'ふじさんにのぼったことがあります。', romaji: 'Fujisan ni nobotta koto ga arimasu.', fr: 'Je suis déjà monté sur le mont Fuji.' },
      { jp: '納豆を食べたことがありません。', reading: 'なっとうをたべたことがありません。', romaji: 'Nattou wo tabeta koto ga arimasen.', fr: 'Je n’ai jamais mangé de nattō.' },
    ],
  },
  {
    id: 'gr-16', level: 'A2', jlpt: 'N4', title: '～たほうがいいです (Conseil)',
    pattern: 'V-た / V-ない + ほうがいいです', meaningFr: 'Il vaudrait mieux (ne pas)…',
    explanationFr: 'Pour conseiller de faire quelque chose, le verbe est au passé neutre (た). Pour déconseiller, au négatif (ない).',
    examples: [
      { jp: '熱があるなら、薬を飲んだほうがいいですよ。', reading: 'ねつがあるなら、くすりをのんだほうがいいですよ。', romaji: 'Netsu ga aru nara, kusuri wo nonda hou ga ii desu yo.', fr: 'Si vous avez de la fièvre, vous feriez mieux de prendre un médicament.' },
      { jp: 'あまり無理をしないほうがいいです。', reading: 'あまりむりをしないほうがいいです。', romaji: 'Amari muri wo shinai hou ga ii desu.', fr: 'Il vaut mieux ne pas trop forcer.' },
    ],
  },
  {
    id: 'gr-17', level: 'A2', jlpt: 'N4', title: '～と思います / ～と言っていました',
    pattern: '[Style neutre] + と思います ／ と言っていました', meaningFr: 'Je pense que… / Il a dit que…',
    explanationFr: 'Exiger l’usage du style neutre (普通体) avant と marque l’entrée dans le niveau A2–B1.',
    examples: [
      { jp: '明日は雨が降ると思います。', reading: 'あしたはあめがふると思います。', romaji: 'Ashita wa ame ga furu to omoimasu.', fr: 'Je pense qu’il va pleuvoir demain.' },
      { jp: '先生はテストが簡単だと言っていました。', reading: 'せんせいはテストがかんたんだといっていました。', romaji: 'Sensei wa tesuto ga kantan da to itte imashita.', fr: 'Le professeur a dit que le test était facile.' },
    ],
  },
  {
    id: 'gr-18', level: 'A2', jlpt: 'N4', title: 'Forme potentielle (～える / ～られる)',
    pattern: 'V-potentiel + ができます / V-れる・られる', meaningFr: 'Pouvoir faire / Savoir faire',
    explanationFr: 'L’objet d’un verbe au potentiel prend souvent が (ex. 日本語が話せる).',
    examples: [
      { jp: 'ひらがなが全部読めます。', reading: 'ひらがながぜんぶよめます。', romaji: 'Hiragana ga zenbu yomemasu.', fr: 'Je sais lire tous les hiragana.' },
      { jp: '箸で上手に食べられますか。', reading: 'はしでじょうずにたべられますか。', romaji: 'Hashi de jouzu ni taberaremasu ka.', fr: 'Savez-vous bien manger avec des baguettes ?' },
    ],
  },
  {
    id: 'gr-19', level: 'A2', jlpt: 'N4', title: '～たり～たりする (Actions non exhaustives)',
    pattern: 'V-たり、V-たり します', meaningFr: 'Faire ceci, cela (entre autres)',
    explanationFr: 'Énumère quelques activités représentatives parmi d’autres.',
    examples: [
      { jp: '休みの日は本を読んだり映画を見たりします。', reading: 'やすみのひはほんをよんだりえいがをみたりします。', romaji: 'Yasumi no hi wa hon wo yondari eiga wo mitari shimasu.', fr: 'Les jours de congé, je lis, je regarde des films, etc.' },
    ],
  },
  {
    id: 'gr-20', level: 'A2', jlpt: 'N4', title: '～ので / ～から (Exprimer la cause)',
    pattern: '[Cause neutre] + ので (noms/adj-な + なので)', meaningFr: 'Comme / Parce que',
    explanationFr: 'ので est plus doux, objectif et poli que から, idéal pour s’excuser ou décliner poliment.',
    examples: [
      { jp: '用事があるので、お先に失礼します。', reading: 'ようじがあるので、おさきにしつれいします。', romaji: 'Youji ga aru node, osaki ni shitsurei shimasu.', fr: 'Comme j’ai un empêchement, je prends congé avant vous.' },
    ],
  },

  // ================= B1 (10 points) =================
  {
    id: 'gr-21', level: 'B1', jlpt: 'N3', title: '～てしまう (Achèvement ou regret)',
    pattern: 'V-て + しまう (oral : ～ちゃう / ～じゃう)', meaningFr: 'Finir complètement / Avoir fait par mégarde',
    explanationFr: 'Selon le contexte, indique soit qu’une tâche est bouclée, soit une déception/erreur involontaire.',
    examples: [
      { jp: '電車に乗り遅れてしまいました。', reading: 'でんしゃにのりおくれてしまいました。', romaji: 'Densha ni noriokurete shimaimashita.', fr: 'J’ai malheureusement raté mon train.' },
      { jp: '宿題を全部やってしまった！', reading: 'しゅだいをぜんぶやってしまった！', romaji: 'Shukudai wo zenbu yatte shimatta!', fr: 'J’ai fini tous mes devoirs !' },
    ],
  },
  {
    id: 'gr-22', level: 'B1', jlpt: 'N3', title: '～てみる (Essayer de faire)',
    pattern: 'V-て + みる', meaningFr: 'Essayer pour voir ce que ça donne',
    explanationFr: 'Très utile dans les récits de voyage, de cuisine ou de défis personnels.',
    examples: [
      { jp: 'わからないけど、まず自分でやってみます。', reading: 'わからないけど、まずじぶんでやってみます。', romaji: 'Wakaranai kedo, mazu jibun de yatte mimasu.', fr: 'Je ne suis pas sûr, mais je vais d’abord essayer par moi-même.' },
    ],
  },
  {
    id: 'gr-23', level: 'B1', jlpt: 'N3', title: '～ておく (Faire à l’avance)',
    pattern: 'V-て + おく (oral : ～とく)', meaningFr: 'Préparer à l’avance / Laisser tel quel',
    explanationFr: 'Indique une action effectuée en prévision d’un événement futur.',
    examples: [
      { jp: '旅行の前にホテルを予約しておきます。', reading: 'りょこうのまえにホテルをよやくしておきます。', romaji: 'Ryokou no mae ni hoteru wo yoyaku shite okimasu.', fr: 'Je réserve l’hôtel à l’avance avant le voyage.' },
    ],
  },
  {
    id: 'gr-24', level: 'B1', jlpt: 'N3', title: '～のに (Contradiction inattendue)',
    pattern: '[Proposition neutre] + のに (noms/adj-な + なのに)', meaningFr: 'Bien que / Alors que (contre toute attente)',
    explanationFr: 'Exprime la surprise, la frustration ou le contraste fort entre ce qui est et ce qu’on attendait.',
    examples: [
      { jp: '毎日練習しているのに、なかなか上手になりません。', reading: 'まいにちれんしゅうしているのに、なかなかじょうずになりません。', romaji: 'Mainichi renshuu shite iru noni, nakanaka jouzu ni narimasen.', fr: 'Bien que je m’entraîne tous les jours, j’ai du mal à progresser.' },
    ],
  },
  {
    id: 'gr-25', level: 'B1', jlpt: 'N3', title: '～ようにする / ～ようになる',
    pattern: 'V-dict / V-ない + ようにする・ようになる', meaningFr: 'Faire en sorte de / Devenir capable de',
    explanationFr: 'ようにする exprime un effort volontaire continu ; ようになる exprime une évolution progressive.',
    examples: [
      { jp: '毎日日本語で日記を書くようにしています。', reading: 'まいにちにほんごでにっきをかくようにしています。', romaji: 'Mainichi nihongo de nikki wo kaku you ni shite imasu.', fr: 'Je m’efforce d’écrire mon journal en japonais chaque jour.' },
      { jp: '最近、日本のニュースがわかるようになりました。', reading: 'さいきん、にほんのニュースがわかるようになりました。', romaji: 'Saikin, nihon no nyuusu ga wakaru you ni narimashita.', fr: 'Récemment, je suis devenu capable de comprendre les infos japonaises.' },
    ],
  },
  {
    id: 'gr-26', level: 'B1', jlpt: 'N3', title: '～ことにする / ～ことになる',
    pattern: 'V-dict / V-ない + ことにする・ことになる', meaningFr: 'Décider personnellement / Être décidé',
    explanationFr: 'ことにする relève d’un choix personnel ; ことになる présente la décision comme extérieure, institutionnelle ou diplomatique.',
    examples: [
      { jp: '来年から日本へ留学することになりました。', reading: 'らいねんからにほんへりゅうがくすることになりました。', romaji: 'Rainen kara nihon e ryuugaku suru koto ni narimashita.', fr: 'Il a été décidé que j’irai étudier au Japon l’an prochain.' },
    ],
  },
  {
    id: 'gr-27', level: 'B1', jlpt: 'N3', title: 'Passif (受身形 : ～れる / ～られる)',
    pattern: '[Sujet] は [Agent] に V-passif', meaningFr: 'Subir une action / Être [participe passé]',
    explanationFr: 'Sert pour le passif factuel (« le temple a été construit au XIVe siècle ») et le passif de désagrément (« je me suis fait arroser par la pluie »).',
    examples: [
      { jp: 'このお寺は十四世紀に建てられました。', reading: 'このおてらはじゅうよんせいきにたてられました。', romaji: 'Kono otera wa juuyonseiki ni tateraremashita.', fr: 'Ce temple a été bâti au XIVe siècle.' },
      { jp: '帰る途中で雨に降られました。', reading: 'かえるとちゅうであめにふられました。', romaji: 'Kaeru tochuu de ame ni furaremashita.', fr: 'J’ai été surpris par la pluie en rentrant.' },
    ],
  },
  {
    id: 'gr-28', level: 'B1', jlpt: 'N3', title: '～はずだ / ～かもしれない (Probabilité)',
    pattern: '[Neutre] + はずだ ／ かもしれない', meaningFr: 'Devrait logiquement… / Il se peut que…',
    explanationFr: 'はずだ traduit une attente logique fondée sur des indices ; かもしれない exprime l’incertitude (~50 %).',
    examples: [
      { jp: '佐藤さんはもう駅に着いたはずです。', reading: 'さとうさんはもうえきについたはずです。', romaji: 'Satou-san wa mou eki ni tsuita hazu desu.', fr: 'M. Satō devrait déjà être arrivé à la gare.' },
      { jp: '明日は雪が降るかもしれません。', reading: 'あしたはゆきがふるかもしれません。', romaji: 'Ashita wa yuki ga furu kamoshiremasen.', fr: 'Il se pourrait qu’il neige demain.' },
    ],
  },
  {
    id: 'gr-29', level: 'B1', jlpt: 'N3', title: '～おかげで vs ～せいで (Cause positive/négative)',
    pattern: '[Cause] + おかげで ／ せいで', meaningFr: 'Grâce à… / À cause de…',
    explanationFr: 'おかげで exprime la gratitude pour un résultat positif ; せいで impute la faute à quelque chose.',
    examples: [
      { jp: '皆さんの協力のおかげで、イベントが成功しました。', reading: 'みなさんのきょうりょくのおかげで、イベントがせいこうしました。', romaji: 'Minasan no kyouryoku no okage de, ibento ga seikou shimashita.', fr: 'Grâce à votre coopération à tous, l’événement a réussi.' },
      { jp: '寝不足のせいで、頭が痛いです。', reading: 'ねぶそくのせいで、あたまがいたいです。', romaji: 'Nebusoku no sei de, atama ga itai desu.', fr: 'À cause du manque de sommeil, j’ai mal à la tête.' },
    ],
  },
  {
    id: 'gr-30', level: 'B1', jlpt: 'N3', title: '～ば / ～たら (Conditionnels avancés)',
    pattern: 'V-ば / V-たら', meaningFr: 'Si jamais / Une fois que…',
    explanationFr: '～たら est polyvalent et naturel avec une action précise ou un souhait dans la suite. ～ば exprime plutôt une condition générale ou hypothétique.',
    examples: [
      { jp: '春になれば、桜がきれいに咲きます。', reading: 'はるになれば、さくらがきれいにさきます。', romaji: 'Haru ni nareba, sakura ga kirei ni sakimasu.', fr: 'Si le printemps arrive, les cerisiers fleurissent magnifiquement.' },
      { jp: '駅に着いたら、電話してください。', reading: 'えきについたら、でんわしてください。', romaji: 'Eki ni tsuitara, denwa shite kudasai.', fr: 'Une fois arrivé à la gare, téléphone-moi.' },
    ],
  },

  // ================= B2 (10 points) =================
  {
    id: 'gr-31', level: 'B2', jlpt: 'N2', title: '尊敬語・謙譲語 (Keigo honorifique vs humble)',
    pattern: 'お + V-ます + になる (Honor.) ／ お + V-ます + する (Humble)',
    meaningFr: 'Élever l’interlocuteur vs s’abaisser poliment',
    explanationFr: 'Règle d’or du B2 professionnel : le honorifique (尊敬語) s’applique aux actions de l’autre ; l’humble (謙譲語) s’applique à ses propres actions dirigées vers l’autre.',
    examples: [
      { jp: '社長はもうお帰りになりましたか。', reading: 'しゃちょうはもうおかえりになりましたか。', romaji: 'Shachou wa mou okaeri ni narimashita ka.', fr: 'Le PDG est-il déjà rentré ?' },
      { jp: '資料をメールでお送りいたします。', reading: 'しりょうをメールでおおくりいたします。', romaji: 'Shiryou wo meeru de ookuri itashimasu.', fr: 'Je me permets de vous envoyer le document par e-mail.' },
    ],
  },
  {
    id: 'gr-32', level: 'B2', jlpt: 'N2', title: '～わけではない (Ce n’est pas que…)',
    pattern: '[Neutre] + わけではない', meaningFr: 'Il ne s’ensuit pas forcément que…',
    explanationFr: 'Nuance une affirmation pour éviter une généralisation hâtive ou un malentendu.',
    examples: [
      { jp: '日本の食べ物が嫌いなわけではないが、毎日だと少し飽きる。', reading: 'にほんのたべものがきらいなわけではないが、まいにちだとすこしあきる。', romaji: 'Nihon no tabemono ga kirai na wake de wa nai ga, mainichi da to sukoshi akiru.', fr: 'Ce n’est pas que je n’aime pas la cuisine japonaise, mais tous les jours ça lasse un peu.' },
    ],
  },
  {
    id: 'gr-33', level: 'B2', jlpt: 'N2', title: '～にもかかわらず (En dépit de / Malgré)',
    pattern: '[Nom / Neutre] + にもかかわらず', meaningFr: 'Malgré / Bien que (formel)',
    explanationFr: 'Équivalent soutenu de のに pour les articles de presse, rapports et discours formels.',
    examples: [
      { jp: '何度注意されたにもかかわらず、同じミスを繰り返した。', reading: 'なんどちゅういされたにもかかわらず、おなじミスをくりかえした。', romaji: 'Nando chuui sareta nimo kakawarazu, onaji misu wo kurikaeshita.', fr: 'Bien qu’il ait été averti maintes fois, il a répété la même erreur.' },
    ],
  },
  {
    id: 'gr-34', level: 'B2', jlpt: 'N2', title: '～ざるを得ない (Ne pouvoir s’empêcher de / Être contraint à)',
    pattern: '[V-ない stem] + ざるを得ない (する → せざるを得ない)', meaningFr: 'Être forcé de / N’avoir d’autre choix que…',
    explanationFr: 'Exprime une obligation incontournable contre son gré dans un registre écrit ou formel.',
    examples: [
      { jp: '予算不足のため、計画を中止せざるを得ない。', reading: 'よさんぶそくのため、けいかくをちゅうしせざるをえない。', romaji: 'Yosan busoku no tame, keikaku wo chuushi sezaru wo enai.', fr: 'Faute de budget, nous sommes contraints d’annuler le projet.' },
    ],
  },
  {
    id: 'gr-35', level: 'B2', jlpt: 'N2', title: '～に対して (Envers / Par opposition à)',
    pattern: '[Nom] + に対して ／ [Proposition] + のに対して', meaningFr: 'À l’égard de / Tandis que',
    explanationFr: 'Deux emplois majeurs : indiquer la cible d’une attitude/action, ou opposer deux tendances dans un texte analytique.',
    examples: [
      { jp: '兄が外交的なのに対して、弟はおとなしい。', reading: 'あにががいこうてきなのに対して、おとうとはおとなしい。', romaji: 'Ani ga gaikouteki na no ni taishite, otouto wa otonashii.', fr: 'Tandis que l’aîné est extraverti, le cadet est calme.' },
    ],
  },
  {
    id: 'gr-36', level: 'B2', jlpt: 'N2', title: '～に伴って (À mesure que / Parallèlement à)',
    pattern: '[Nom / V-dict] + に伴って (に伴ない)', meaningFr: 'Parallèlement à / Avec l’évolution de',
    explanationFr: 'Relie un phénomène principal à une transformation qui l’accompagne.',
    examples: [
      { jp: '高齢化に伴って、医療費が増え続けている。', reading: 'こうれいかにともなって、いりょうひがふえつづけている。', romaji: 'Koureika ni tomonatte, iryouhi ga fuetsuzukete iru.', fr: 'Avec le vieillissement démographique, les dépenses de santé continuent d’augmenter.' },
    ],
  },
  {
    id: 'gr-37', level: 'B2', jlpt: 'N2', title: '～ばかりか (Non seulement… mais encore)',
    pattern: '[Neutre] + ばかりか、～も', meaningFr: 'Non seulement A, mais en plus B',
    explanationFr: 'Renforce une gradation vers un élément encore plus fort ou inattendu.',
    examples: [
      { jp: '彼は日本語ばかりか、中国語や韓国語も話せる。', reading: 'かれはにほんごばかりか、ちゅうごくごやかんこくごもはなせる。', romaji: 'Kare wa nihongo bakari ka, chuugokugo ya kankokugo mo hanaseru.', fr: 'Non seulement il parle japonais, mais il parle aussi chinois et coréen.' },
    ],
  },
  {
    id: 'gr-38', level: 'B2', jlpt: 'N2', title: '～をはじめ (À commencer par… / Notamment)',
    pattern: '[Nom représentatif] + をはじめ（として）', meaningFr: 'À commencer par [exemple phare]…',
    explanationFr: 'Cite l’exemple le plus emblématique d’une série avant d’élargir à l’ensemble.',
    examples: [
      { jp: '東京をはじめ、各地で桜が満開になった。', reading: 'とうきょうをはじめ、かくちでさくらがまんかいになった。', romaji: 'Toukyou wo hajime, kakuchi de sakura ga mankai ni natta.', fr: 'À commencer par Tokyo, les cerisiers sont en pleine floraison partout.' },
    ],
  },
  {
    id: 'gr-39', level: 'B2', jlpt: 'N2', title: '～に違いない (Sans aucun doute)',
    pattern: '[Neutre] + に違いない', meaningFr: 'C’est sûrement / Il ne fait aucun doute que',
    explanationFr: 'Conviction personnelle très forte basée sur la logique ou l’expérience.',
    examples: [
      { jp: '毎日あんなに練習したのだから、合格するに違いない。', reading: 'まいにちあんなにれんしゅうしたのだから、ごうかくするにちがいない。', romaji: 'Mainichi anna ni renshuu shita no da kara, goukaku suru ni chigainai.', fr: 'Après s’être entraîné autant chaque jour, il va à coup sûr réussir.' },
    ],
  },
  {
    id: 'gr-40', level: 'B2', jlpt: 'N2', title: '～ことから (Du fait que / D’où le nom…)',
    pattern: '[Neutre] + ことから', meaningFr: 'En raison du fait que…',
    explanationFr: 'Explique l’origine d’un nom, d’une coutume ou la base d’une déduction objective.',
    examples: [
      { jp: '形が富士山に似ていることから、そう呼ばれている。', reading: 'かたちがふじさんにていることから、そうよばれている。', romaji: 'Katachi ga Fujisan ni nite iru koto kara, sou yobarete iru.', fr: 'Parce que sa forme ressemble au mont Fuji, on l’appelle ainsi.' },
    ],
  },
]

export const GRAMMAR_COMPARISONS: GrammarComparison[] = [
  {
    id: 'cmp-1',
    title: 'は vs が (Thème connu vs Sujet focalisé)',
    level: 'A1',
    summary: 'は introduit ce dont on parle (information ancienne/générale) ; が identifie l’élément nouveau, exclusif ou le sujet d’un état.',
    rows: [
      { form: 'は (wa)', usage: 'Thème général / contraste (« Quant à… »)', exampleJp: 'わたしはフランス人です。', exampleReading: 'わたしはフランスじんです。', exampleFr: 'Quant à moi, je suis français.' },
      { form: 'が (ga)', usage: 'Information nouvelle / réponse à « qui ? » / 好き・ある・いる', exampleJp: '田中さんが来ました。', exampleReading: 'たなかさんがきました。', exampleFr: 'C’est M. Tanaka qui est venu.' },
    ],
  },
  {
    id: 'cmp-2',
    title: 'に vs で (Statique vs Dynamique)',
    level: 'A1',
    summary: 'Demandez-vous si le verbe décrit une simple localisation/destination (に) ou une action active ayant un décor (で).',
    rows: [
      { form: 'に (ni)', usage: 'Présence (いる/ある), but d’arrivée, heure précise', exampleJp: '机の上に本があります。', exampleReading: 'つくえのうえにほんがあります。', exampleFr: 'Il y a un livre sur le bureau.' },
      { form: 'で (de)', usage: 'Lieu d’action active, moyen de transport, outil', exampleJp: '図書館で本を読みます。', exampleReading: 'としょかんでほんをよみます。', exampleFr: 'Je lis un livre à la bibliothèque.' },
    ],
  },
  {
    id: 'cmp-3',
    title: 'と vs ば vs たら vs なら (Les 4 conditionnels)',
    level: 'B1',
    summary: 'Chaque conditionnel a son domaine privilégié entre automatisme, hypothèse, temporalité et rebond conversationnel.',
    rows: [
      { form: 'V-dict + と', usage: 'Conséquence naturelle/automatique (jamais d’ordre après !)', exampleJp: '春になると暖かくなります。', exampleReading: 'はるになるとあたたかくなります。', exampleFr: 'Quand le printemps arrive, il fait doux.' },
      { form: 'V-ば', usage: 'Condition générale / logique (« pourvu que »)', exampleJp: '安ければ買います。', exampleReading: 'やすければかいます。', exampleFr: 'Si c’est bon marché, j’achète.' },
      { form: 'V-たら', usage: 'Le plus polyvalent : « une fois que / si » (accepte ordres et souhaits)', exampleJp: '家に着いたら電話してね。', exampleReading: 'いえについたらでんわしてね。', exampleFr: 'Appelle-moi quand tu arrives chez toi.' },
      { form: '～なら', usage: 'Rebondir sur un sujet (« s’il s’agit de… »)', exampleJp: '日本料理なら、京都がおすすめです。', exampleReading: 'にほんりょうりなら、きょうとがおすすめです。', exampleFr: 'Si c’est pour la cuisine japonaise, je recommande Kyoto.' },
    ],
  },
  {
    id: 'cmp-4',
    title: 'ために vs ように (Exprimer le but)',
    level: 'B1',
    summary: 'Choisissez selon que l’action est entièrement sous votre contrôle volontaire ou qu’il s’agit d’un état/capacité visé.',
    rows: [
      { form: 'V-dict / Nの + ために', usage: 'But volontaire direct (même sujet) ou « pour le bien de »', exampleJp: '留学するために貯金しています。', exampleReading: 'りゅうがくするためにちょきんしています。', exampleFr: 'J’économise afin de partir étudier à l’étranger.' },
      { form: 'V-pot / V-ない + ように', usage: 'Objectif non contrôlé directement (potentiel, négatif, état)', exampleJp: '忘れないようにメモを書きます。', exampleReading: 'わすれないようにメモをかきます。', exampleFr: 'Je prends une note pour ne pas oublier.' },
    ],
  },
  {
    id: 'cmp-5',
    title: 'そうだ vs ようだ vs らしい (Apparence & Ouï-dire)',
    level: 'B1',
    summary: 'Indiquez si votre jugement repose sur la vue immédiate, une impression personnelle globale ou une source extérieure.',
    rows: [
      { form: 'V-ます + そうだ', usage: 'Apparence visuelle imminente (« sur le point de… »)', exampleJp: '今にも雨が降りそうだ。', exampleReading: 'いまにもあめがふりそうだ。', exampleFr: 'Il a l’air sur le point de pleuvoir.' },
      { form: '[Neutre] + そうだ', usage: 'Ouï-dire / info rapportée (« on dit que… »)', exampleJp: '明日は寒いそうです。', exampleReading: 'あしたはさむいそうです。', exampleFr: 'Il paraît qu’il fera froid demain.' },
      { form: '[Neutre] + ようだ', usage: 'Déduction personnelle d’après des indices', exampleJp: '誰もいないようだ。', exampleReading: 'だれもいないようだ。', exampleFr: 'Il semble n’y avoir personne.' },
      { form: '[Neutre] + らしい', usage: 'Rumeur fiable / fidèle à sa nature (男らしい)', exampleJp: '彼は来月転勤するらしい。', exampleReading: 'かれはらいげつてんきんするらしい。', exampleFr: 'Apparemment, il va être muté le mois prochain.' },
    ],
  },
  {
    id: 'cmp-6',
    title: '尊敬語 vs 謙譲語 (Les pièges du Keigo B2)',
    level: 'B2',
    summary: 'Ne jamais appliquer un verbe honorifique à soi-même, ni un verbe humble à un client ou supérieur !',
    rows: [
      { form: '行く・来る → いらっしゃる (Hon.) / 参る (Hum.)', usage: 'Déplacement', exampleJp: '部長はいらっしゃいますか。／明日参ります。', exampleReading: 'ぶちょうはいらっしゃいますか。／あしたまいります。', exampleFr: 'Le directeur est-il là ? / Je viendrai demain.' },
      { form: '見る → ご覧になる (Hon.) / 拝見する (Hum.)', usage: 'Regarder / Consulter', exampleJp: '資料をご覧になりましたか。／拝見しました。', exampleReading: 'しりょうをごらんになりましたか。／はいけんしました。', exampleFr: 'Avez-vous consulté le dossier ? / Je l’ai bien consulté.' },
      { form: '言う → おっしゃる (Hon.) / 申す・申し上げる (Hum.)', usage: 'Dire / S’appeler', exampleJp: '田中と申します。先生がおっしゃいました。', exampleReading: 'たなかともうします。せんせいがおっしゃいました。', exampleFr: 'Je m’appelle Tanaka. Le professeur l’a dit.' },
    ],
  },
]

export const VERBS: VerbEntry[] = [
  // Godan covering every ending + exceptions
  { id: 'vb-01', dict: '買う', reading: 'かう', romaji: 'kau', fr: 'acheter', group: 'godan', level: 'A1' },
  { id: 'vb-02', dict: '会う', reading: 'あう', romaji: 'au', fr: 'rencontrer', group: 'godan', level: 'A1' },
  { id: 'vb-03', dict: '使う', reading: 'つかう', romaji: 'tsukau', fr: 'utiliser', group: 'godan', level: 'A1' },
  { id: 'vb-04', dict: '行く', reading: 'いく', romaji: 'iku', fr: 'aller (exception て/た)', group: 'godan', level: 'A1' },
  { id: 'vb-05', dict: '書く', reading: 'かく', romaji: 'kaku', fr: 'écrire', group: 'godan', level: 'A1' },
  { id: 'vb-06', dict: '聞く', reading: 'きく', romaji: 'kiku', fr: 'écouter / demander', group: 'godan', level: 'A1' },
  { id: 'vb-07', dict: '泳ぐ', reading: 'およぐ', romaji: 'oyogu', fr: 'nager', group: 'godan', level: 'A2' },
  { id: 'vb-08', dict: '急ぐ', reading: 'いそぐ', romaji: 'isogu', fr: 'se dépêcher', group: 'godan', level: 'A2' },
  { id: 'vb-09', dict: '話す', reading: 'はなす', romaji: 'hanasu', fr: 'parler', group: 'godan', level: 'A1' },
  { id: 'vb-10', dict: '待つ', reading: 'まつ', romaji: 'matsu', fr: 'attendre', group: 'godan', level: 'A1' },
  { id: 'vb-11', dict: '持つ', reading: 'もつ', romaji: 'motsu', fr: 'tenir / porter', group: 'godan', level: 'A2' },
  { id: 'vb-12', dict: '遊ぶ', reading: 'あそぶ', romaji: 'asobu', fr: 'jouer / s’amuser', group: 'godan', level: 'A1' },
  { id: 'vb-13', dict: '選ぶ', reading: 'えらぶ', romaji: 'erabu', fr: 'choisir', group: 'godan', level: 'B1' },
  { id: 'vb-14', dict: '飲む', reading: 'のむ', romaji: 'nomu', fr: 'boire', group: 'godan', level: 'A1' },
  { id: 'vb-15', dict: '読む', reading: 'よむ', romaji: 'yomu', fr: 'lire', group: 'godan', level: 'A1' },
  { id: 'vb-16', dict: '休む', reading: 'やすむ', romaji: 'yasumu', fr: 'se reposer', group: 'godan', level: 'A1' },
  { id: 'vb-17', dict: '帰る', reading: 'かえる', romaji: 'kaeru', fr: 'rentrer chez soi (piège godan)', group: 'godan', level: 'A1' },
  { id: 'vb-18', dict: '入る', reading: 'はいる', romaji: 'hairu', fr: 'entrer (piège godan)', group: 'godan', level: 'A2' },
  { id: 'vb-19', dict: '走る', reading: 'はしる', romaji: 'hashiru', fr: 'courir (piège godan)', group: 'godan', level: 'A2' },
  { id: 'vb-20', dict: '知る', reading: 'しる', romaji: 'shiru', fr: 'savoir (piège godan)', group: 'godan', level: 'A2' },
  { id: 'vb-21', dict: '作る', reading: 'つくる', romaji: 'tsukuru', fr: 'fabriquer / préparer', group: 'godan', level: 'A2' },
  { id: 'vb-22', dict: '断る', reading: 'ことわる', romaji: 'kotowaru', fr: 'refuser / décliner', group: 'godan', level: 'B1' },

  // Ichidan
  { id: 'vb-23', dict: '食べる', reading: 'たべる', romaji: 'taberu', fr: 'manger', group: 'ichidan', level: 'A1' },
  { id: 'vb-24', dict: '見る', reading: 'みる', romaji: 'miru', fr: 'voir / regarder', group: 'ichidan', level: 'A1' },
  { id: 'vb-25', dict: '起きる', reading: 'おきる', romaji: 'okiru', fr: 'se lever / se réveiller', group: 'ichidan', level: 'A1' },
  { id: 'vb-26', dict: '教える', reading: 'おしえる', romaji: 'oshieru', fr: 'enseigner / indiquer', group: 'ichidan', level: 'A2' },
  { id: 'vb-27', dict: '覚える', reading: 'おぼえる', romaji: 'oboeru', fr: 'mémoriser', group: 'ichidan', level: 'A2' },
  { id: 'vb-28', dict: '調べる', reading: 'しらべる', romaji: 'shiraberu', fr: 'rechercher / vérifier', group: 'ichidan', level: 'B1' },
  { id: 'vb-29', dict: '続ける', reading: 'つづける', romaji: 'tsuzukeru', fr: 'continuer', group: 'ichidan', level: 'B1' },
  { id: 'vb-30', dict: '認める', reading: 'みとめる', romaji: 'mitomeru', fr: 'reconnaître / admettre', group: 'ichidan', level: 'B2' },

  // Irregulars
  { id: 'vb-31', dict: 'する', reading: 'する', romaji: 'suru', fr: 'faire (irrégulier)', group: 'suru', level: 'A1' },
  { id: 'vb-32', dict: '来る', reading: 'くる', romaji: 'kuru', fr: 'venir (irrégulier)', group: 'kuru', level: 'A1' },
]
