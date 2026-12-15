import type { Lesson } from '../types'

export const LESSONS_B1_B2: Lesson[] = [
  // ==================== B1-1 ====================
  {
    id: 'b1-1',
    number: 9,
    level: 'B1',
    minatoRef: 'Marugoto A2B1-1 EN · Thèmes 1 & 3 (Invitations & Alimentation)',
    theme: 'Invitations nuancées & Conditionnels',
    title: 'Décliner avec tact, conditionnels たら/ば & regrets',
    subtitle: 'Refuser une invitation sans heurter, exprimer un regret (～てしまう) et poser une condition.',
    estimatedMinutes: 45,
    canDo: [
      { id: 'cd-b1-1-1', text: 'Inviter un ami et accepter ou décliner poliment en expliquant le motif' },
      { id: 'cd-b1-1-2', text: 'Annuler ou reporter un rendez-vous avec tact (～てしまいました)' },
      { id: 'cd-b1-1-3', text: 'Utiliser les conditionnels ～たら et ～ば pour proposer une alternative' },
      { id: 'cd-b1-1-4', text: 'Exprimer l’opposition inattendue avec ～のに' },
    ],
    culturalNote:
      'En japonais, un refus direct (« いいえ、行きません ») paraît sec. On utilise des marqueurs d’hésitation et de regret comme « せっかく誘ってくれたのに… », « ちょっと用事があって… » ou « また今度ぜひ ! ».',
    dialogue: [
      {
        speaker: '健太 (Kenta)',
        jp: '今度の 日曜日、Jリーグの 試合を 見に 行かない？チケットが 取れたんだ。',
        reading: 'こんどの にちようび、Jリーグの しあいを みに いかない？チケットが とれたんだ。',
        romaji: 'Kondo no nichiyoubi, J-riigu no shiai wo mi ni ikanai? Chiketto ga toreta n da.',
        fr: 'Dimanche prochain, ça te dit d’aller voir un match de J-League ? J’ai réussi à avoir des billets !',
      },
      {
        speaker: 'リュカ (Lucas)',
        jp: 'わあ、せっかく 誘って くれたのに、日曜日は アルバイトが 入って しまったんだ。',
        reading: 'わあ、せっかく さそって くれたのに、にちようびは アルバイトが はいって しまったんだ。',
        romaji: 'Waa, sekkaku sasotte kureta noni, nichiyoubi wa arubaito ga haitte shimatta n da.',
        fr: 'Oh, alors que tu as pris la peine de m’inviter, j’ai malheureusement un job étudiant qui s’est mis dimanche.',
      },
      {
        speaker: '健太 (Kenta)',
        jp: 'そうか、それは 残念だね。もし 早く 終わったら、あとで 合流できる？',
        reading: 'そうか、それは ざんねんだね。もし はやく おわったら、あとで ごうりゅうできる？',
        romaji: 'Sou ka, sore wa zannen da ne. Moshi hayaku owattara, atode gouryuu dekiru?',
        fr: 'Ah, c’est dommage. Si jamais ça finit tôt, tu peux nous rejoindre après ?',
      },
      {
        speaker: 'リュカ (Lucas)',
        jp: '店長に 相談してみたら、シフトを 代わって もらえるかも しれない。',
        reading: 'てんちょうに そうだんしてみたら、シフトを かわって もらえるかも しれない。',
        romaji: 'Tenchou ni soudan shite mitara, shifuto wo kawatte moraeru kamo shirenai.',
        fr: 'Si j’essaie d’en parler au gérant, peut-être que quelqu’un pourra reprendre mon créneau.',
      },
      {
        speaker: '健太 (Kenta)',
        jp: '間に合えば いいね！決まったら すぐ 連絡してね。',
        reading: 'まにあえば いいね！きまったら すぐ れんらくしてね。',
        romaji: 'Maniaeba ii ne! Kimattara sugu renraku shite ne.',
        fr: 'Ce serait super si tu y arrives ! Dès que c’est décidé, fais-moi signe.',
      },
    ],
    grammarPoints: [
      {
        title: '～のに (Contraste / Regret) & せっかく (Alors que justement…)',
        pattern: '[Proposition neutre] + のに (Nom/Adj-な + なのに)',
        explanation:
          'のに exprime que la réalité déçoit ou contredit ce qui précède. Associé à せっかく (« gentiment / avec tant d’efforts »), il adoucit idéalement un refus.',
        examples: [
          { jp: 'せっかく 来て くれたのに、すみません。', reading: 'せっかく きて くれたのに、すみません。', romaji: 'Sekkaku kite kureta noni, sumimasen.', fr: 'Je suis désolé alors que vous avez pris la peine de venir.' },
        ],
      },
      {
        title: '～てしまう (Regret/Involontaire) & ～てみる (Essayer)',
        pattern: 'V-て + しまう (oral ～ちゃう) ／ V-て + みる',
        explanation:
          '～てしまう souligne un fait regrettable ou achevé définitivement. ～てみる exprime une tentative (« essayer pour voir »).',
        examples: [
          { jp: '終電に 乗り遅れて しまいました。', reading: 'しゅうでんに のりおくれて しまいました。', romaji: 'Shuuden ni noriokurete shimaimashita.', fr: 'J’ai malheureusement raté le dernier train.' },
          { jp: '新しい やり方を 試して みましょう。', reading: 'あたらしい やりかたを ためして みましょう。', romaji: 'Atarashii yarikata wo tameshite mimashou.', fr: 'Essayons cette nouvelle méthode.' },
        ],
      },
    ],
    vocab: [
      { id: 'lv-b1-1-1', jp: 'せっかく', reading: 'せっかく', romaji: 'sekkaku', fr: 'spécialement / avec tant de peine', level: 'B1', category: 'Nuances', exampleJp: 'せっかく作ったのに、食べなかった。', exampleReading: 'せっかくつくったのに、たべなかった。', exampleFr: 'Alors que j’avais pris la peine de le cuisiner, il n’y a pas touché.' },
      { id: 'lv-b1-1-2', jp: '誘う', reading: 'さそう', romaji: 'sasou', fr: 'inviter / proposer une sortie', level: 'B1', category: 'Social', exampleJp: 'ランチに誘ってくれてありがとう。', exampleReading: 'ランチにさそってくれてありがとう。', exampleFr: 'Merci de m’avoir invité(e) à déjeuner.' },
      { id: 'lv-b1-1-3', jp: '合流する', reading: 'ごうりゅうする', romaji: 'gouryuu suru', fr: 'rejoindre (un groupe)', level: 'B1', category: 'Sorties', exampleJp: '七時に駅で合流しましょう。', exampleReading: 'しちじにえきでごうりゅうしましょう。', exampleFr: 'Retrouvons-nous à la gare à 19 h.' },
      { id: 'lv-b1-1-4', jp: '相談する', reading: 'そうだんする', romaji: 'soudan suru', fr: 'consulter / demander conseil', level: 'B1', category: 'Communication', exampleJp: '先輩に相談してみました。', exampleReading: 'せんぱいにそうだんしてみました。', exampleFr: 'J’ai essayé d’en parler à mon collègue senior.' },
      { id: 'lv-b1-1-5', jp: '間に合う', reading: 'まにあう', romaji: 'maniau', fr: 'arriver à temps / suffire', level: 'B1', category: 'Temps', exampleJp: '飛行機に間に合ってよかったです。', exampleReading: 'ひこうきにまにあってよかったです。', exampleFr: 'Heureusement que j’ai eu l’avion à temps.' },
      { id: 'lv-b1-1-6', jp: '残念', reading: 'ざんねん', romaji: 'zannen', fr: 'dommage / regrettable', level: 'B1', category: 'Émotions', exampleJp: '今回は残念ですが、また誘ってください。', exampleReading: 'こんかいはざんねんですが、またさそってください。', exampleFr: 'C’est dommage pour cette fois, mais réinvitez-moi !' },
    ],
    quiz: [
      {
        id: 'qz-b1-1-1',
        question: 'Quelle nuance apporte « アルバイトが 入ってしまった » par rapport à « 入った » ?',
        options: ['C’est une bonne surprise', 'C’est un contretemps regrettable / inévitable', 'C’est une habitude future', 'C’est une hypothèse'],
        correctIndex: 1,
        explanation: '～てしまう exprime ici la contrariété face à un contretemps.',
      },
      {
        id: 'qz-b1-1-2',
        question: 'Complétez : « 毎日 薬を 飲んで（　）のに、まだ 熱が 下がりません。 »',
        options: ['いる', 'いた', 'ある', 'みる'],
        correctIndex: 0,
        explanation: 'のんでいるのに = « bien que je prenne (actuellement) mes médicaments… ».',
      },
      {
        id: 'qz-b1-1-3',
        question: 'Pourquoi dit-on « 相談してみたら » dans le dialogue ?',
        options: ['« Si j’essaie d’en parler… »', '« Si j’oublie d’en parler… »', '« Parce que j’ai refusé d’en parler… »', '« Sans en parler… »'],
        correctIndex: 0,
        explanation: '～てみる (essayer) + たら (conditionnel « si »).',
      },
      {
        id: 'qz-b1-1-4',
        question: 'Quel conditionnel faut-il éviter lorsque la deuxième partie est un ordre ou une demande (～てください) ?',
        options: ['～たら', '～と', '～なら', 'Aucun des trois'],
        correctIndex: 1,
        explanation: 'La conjonction と exprime un enchaînement automatique et n’accepte jamais d’ordre ou souhait dans la suite.',
      },
    ],
  },

  // ==================== B1-2 ====================
  {
    id: 'b1-2',
    number: 10,
    level: 'B1',
    minatoRef: 'Marugoto A2B1-1 EN · Thèmes 2, 4 & 5',
    theme: 'Logement, Habitudes & Progrès',
    title: 'Passif, décisions (ことになる) & objectifs personnels (ようにする)',
    subtitle: 'Expliquer un déménagement, décrire ses routines d’apprentissage et utiliser le passif.',
    estimatedMinutes: 45,
    canDo: [
      { id: 'cd-b1-2-1', text: 'Expliquer les critères importants pour choisir un logement et son quartier' },
      { id: 'cd-b1-2-2', text: 'Annoncer une décision professionnelle ou un changement de vie (ことになる)' },
      { id: 'cd-b1-2-3', text: 'Décrire mes efforts constants et mes progrès en japonais (ようにする / ようになる)' },
      { id: 'cd-b1-2-4', text: 'Former et comprendre le passif factuel et de désagrément' },
    ],
    culturalNote:
      'Pour annoncer un changement ou une mutation au Japon, on préfère « 大阪に転勤することになりました » (« il a été décidé que… ») à « 転勤することに決めました », même lorsqu’on y a consenti : cela sonne plus modeste et collectif.',
    dialogue: [
      {
        speaker: '真央 (Mao)',
        jp: 'リュカさん、来月から 京都の 支社で 働くことに なったそうですね！',
        reading: 'リュカさん、らいげつから きょうとの ししゃで はたらくことに なったそうですね！',
        romaji: 'Ryuka-san, raigetsu kara Kyouto no shisha de hataraku koto ni natta sou desu ne!',
        fr: 'Lucas, il paraît que vous allez travailler à la filiale de Kyoto dès le mois prochain !',
      },
      {
        speaker: 'リュカ (Lucas)',
        jp: 'はい、急きょ 決まって、今 アパートを 探して いる ところです。',
        reading: 'はい、きゅうきょ きまって、いま アパートを さがして いる ところです。',
        romaji: 'Hai, kyuukyo kimatte, ima apaato wo sagashite iru tokoro desu.',
        fr: 'Oui, cela s’est décidé soudainement et je suis justement en train de chercher un appartement.',
      },
      {
        speaker: '真央 (Mao)',
        jp: 'どんな 条件が 大切ですか。',
        reading: 'どんな じょうけんが たいせつですか。',
        romaji: 'Donna jouken ga taisetsu desu ka.',
        fr: 'Quels critères sont importants pour vous ?',
      },
      {
        speaker: 'リュカ (Lucas)',
        jp: '静かで、近くに スーパーが あれば いいです。仕事が 忙しいので、毎日 自炊するように したいです。',
        reading: 'しずかで、ちかくに スーパーが あれば いいです。しごとが いそがしいので、まいにち じすいするように したいです。',
        romaji: 'Shizuka de, chikaku ni suupaa ga areba ii desu. Shigoto ga isogashii node, mainichi jisui suru you ni shitai desu.',
        fr: 'Calme, avec un supermarché tout près ce serait parfait. Comme le travail est prenant, je veux m’efforcer de cuisiner moi-même chaque jour.',
      },
      {
        speaker: '真央 (Mao)',
        jp: '京都は 歴史のある 建物が 多く残されて いて、住みやすい 町ですよ。',
        reading: 'きょうとは れきしのある たてものが おおくのこされて いて、すみやすい まちですよ。',
        romaji: 'Kyouto wa rekishi no aru tatemono ga ooku nokosarete ite, sumiyasui machi desu yo.',
        fr: 'À Kyoto, beaucoup de bâtiments historiques ont été préservés ; c’est une ville très agréable à vivre.',
      },
    ],
    grammarPoints: [
      {
        title: '～ことにする (Choix personnel) vs ～ことになる (Décision extérieure/aboutissement)',
        pattern: 'V-dict / V-ない + ことにする ／ ことになる',
        explanation:
          'ことにする exprime une résolution personnelle. ことになる présente un résultat décidé par l’entreprise, la règle ou les circonstances.',
        examples: [
          { jp: '健康のため、エスカレーターを 使わないことにしました。', reading: 'けんこうのため、エスカレーターを つかわないことにしました。', romaji: 'Kenkou no tame, esukareetaa wo tsukawanai koto ni shimashita.', fr: 'Pour ma santé, j’ai décidé de ne plus prendre l’escalator.' },
        ],
      },
      {
        title: '～ようにする (Effort continu) vs ～ようになる (Changement de capacité)',
        pattern: 'V-dict + ようにする ／ V-potentiel + ようになる',
        explanation:
          'ようにしています = « je veille régulièrement à… ». ようになりました = « j’ai acquis la capacité / l’habitude de… ».',
        examples: [
          { jp: '日本語の 新聞が 少し 読めるように なりました。', reading: 'にほんごの しんぶんが すこし よめるように なりました。', romaji: 'Nihongo no shinbun ga sukoshi yomeru you ni narimashita.', fr: 'Je suis devenu capable de lire un peu le journal japonais.' },
        ],
      },
    ],
    vocab: [
      { id: 'lv-b1-2-1', jp: '支社', reading: 'ししゃ', romaji: 'shisha', fr: 'succursale / filiale', level: 'B1', category: 'Travail', exampleJp: '大阪支社へ出張します。', exampleReading: 'おおさかししゃへしゅっちょうします。', exampleFr: 'Je pars en déplacement à la filiale d’Osaka.' },
      { id: 'lv-b1-2-2', jp: '条件', reading: 'じょうけん', romaji: 'jouken', fr: 'condition / critère', level: 'B1', category: 'Logement', exampleJp: '希望の条件を教えてください。', exampleReading: 'きぼうのじょうけんをおしえてください。', exampleFr: 'Indiquez-moi vos critères souhaités.' },
      { id: 'lv-b1-2-3', jp: '自炊する', reading: 'じすいする', romaji: 'jisui suru', fr: 'cuisiner soi-même', level: 'B1', category: 'Vie pratique', exampleJp: '節約のために自炊しています。', exampleReading: 'せつやくのためにじすいしています。', exampleFr: 'Je cuisine moi-même pour économiser.' },
      { id: 'lv-b1-2-4', jp: '住みやすい', reading: 'すみやすい', romaji: 'sumiyasui', fr: 'agréable / facile à vivre', level: 'B1', category: 'Logement', exampleJp: '交通が便利で住みやすいです。', exampleReading: 'こうつうがべんりですみやすいです。', exampleFr: 'Les transports sont pratiques, on y vit bien.' },
      { id: 'lv-b1-2-5', jp: '残す / 残される', reading: 'のこす / のこされる', romaji: 'nokosu / nokosareru', fr: 'laisser / être préservé', level: 'B1', category: 'Histoire', exampleJp: '古い町並みが残されています。', exampleReading: 'ふるいまちなみがのこされています。', exampleFr: 'Les rues anciennes ont été préservées.' },
      { id: 'lv-b1-2-6', jp: '～ているところ', reading: '～ているところ', romaji: '~te iru tokoro', fr: 'être justement en train de…', level: 'B1', category: 'Temps', exampleJp: 'ちょうど今、出かけるところです。', exampleReading: 'ちょうどいま、でかけるところです。', exampleFr: 'Je suis justement sur le point de sortir.' },
    ],
    quiz: [
      {
        id: 'qz-b1-2-1',
        question: 'Votre entreprise vous mute à Nagoya. Quelle formulation est la plus naturelle ?',
        options: [
          '名古屋へ 行くように なりました',
          '名古屋へ 行くことに なりました',
          '名古屋へ 行って おきました',
          '名古屋へ 行ったほうが いいです',
        ],
        correctIndex: 1,
        explanation: '～ことになりました décrit une décision prise par l’organisation ou les circonstances.',
      },
      {
        id: 'qz-b1-2-2',
        question: 'Complétez pour « Je m’efforce de dormir 7 heures par jour » :',
        options: ['七時間 寝ることに なります', '七時間 寝るように しています', '七時間 寝られて います', '七時間 寝るはずです'],
        correctIndex: 1,
        explanation: '～ようにしています exprime une discipline quotidienne volontaire.',
      },
      {
        id: 'qz-b1-2-3',
        question: 'Que signifie le suffixe ～やすい dans 住みやすい ?',
        options: ['Difficile à…', 'Facile / agréable à…', 'Trop…', 'Interdit de…'],
        correctIndex: 1,
        explanation: 'V-ます + やすい = facile/agréable à faire (ex. 読みやすい, 使いやすい, 住みやすい).',
      },
      {
        id: 'qz-b1-2-4',
        question: 'Quel est le passif du verbe 残す (nokosu · préserver/laisser) ?',
        options: ['残られる', '残される', '残させる', '残せる'],
        correctIndex: 1,
        explanation: 'Godan en す → さ + れる → 残される (être préservé).',
      },
    ],
  },

  // ==================== B1-3 ====================
  {
    id: 'b1-3',
    number: 11,
    level: 'B1',
    minatoRef: 'Marugoto A2B1-2 EN · Thèmes 6–9',
    theme: 'Imprévus en voyage, Soucis & Emploi',
    title: 'Causatif, anticipation (～ておく) & hypothèses (はずだ / かもしれない)',
    subtitle: 'Réagir à un imprévu à l’aéroport, demander conseil et préparer un entretien.',
    estimatedMinutes: 45,
    canDo: [
      { id: 'cd-b1-3-1', text: 'Demander des éclaircissements quand je ne comprends pas une annonce' },
      { id: 'cd-b1-3-2', text: 'Expliquer où j’étais et ce que je faisais lors d’un incident ou d’une perte' },
      { id: 'cd-b1-3-3', text: 'Donner et demander des conseils sur les soucis du quotidien ou la recherche d’emploi' },
      { id: 'cd-b1-3-4', text: 'Préparer des actions à l’avance (～ておく) et évaluer une probabilité (はず)' },
    ],
    culturalNote:
      'En cas de perte d’objet au Japon (portefeuille, téléphone, parapluie), rendez-vous immédiatement au poste de police de quartier (交番, kōban) ou au bureau des objets trouvés de la gare (忘れ物センター) : le taux de restitution est exceptionnel.',
    dialogue: [
      {
        speaker: 'リュカ (Lucas)',
        jp: 'すみません！さっきの アナウンスが よく 聞き取れなかったんですが、搭乗口が 変わったんでしょうか。',
        reading: 'すみません！さっきの アナウンスが よく ききとれなかったんですが、とうじょうぐちが かわったんでしょうか。',
        romaji: 'Sumimasen! Sakki no anaunsu ga yoku kikitorenakatta n desu ga, toujouguchi ga kawatta n deshou ka.',
        fr: 'Excusez-moi ! Je n’ai pas bien compris l’annonce précédente : la porte d’embarquement a-t-elle changé ?',
      },
      {
        speaker: '係員 (Agent)',
        jp: 'いいえ、変わっていませんよ。ただ、台風の影響で 二十分 遅れる かもしれません。',
        reading: 'いいえ、かわっていませんよ。ただ、たいふうのえいきょうで にじゅっぷん おくれる かもしれません。',
        romaji: 'Iie, kawatte imasen yo. Tada, taifuu no eikyou de nijuppun okureru kamoshiremasen.',
        fr: 'Non, elle n’a pas changé. Mais à cause du typhon, il y aura peut-être 20 minutes de retard.',
      },
      {
        speaker: 'リュカ (Lucas)',
        jp: 'そうですか。それなら、待っている間に 履歴書を 確認して おきます。',
        reading: 'そうですか。それなら、まっているあいだに りれきしょを 確認して おきます。',
        romaji: 'Sou desu ka. Sore nara, matte iru aida ni rirekisho wo kakunin shite okimasu.',
        fr: 'Je vois. Dans ce cas, pendant que j’attends, je vais relire mon CV à l’avance.',
      },
      {
        speaker: '同僚 (Collègue)',
        jp: '準備万端だね。リュカさんなら、明日の 面接も うまく いくはずだよ。',
        reading: 'じゅんびばんたんだね。リュカさんなら、あしたの めんせつも うまく いくはずだよ。',
        romaji: 'Junbi bantan da ne. Ryuka-san nara, ashita no mensetsu mo umaku iku hazu da yo.',
        fr: 'Tu es fin prêt ! Connaissant ton profil, ton entretien de demain devrait bien se passer.',
      },
      {
        speaker: 'リュカ (Lucas)',
        jp: 'ありがとう。ただ、まだ 専門用語が 難しくて、部長に 説明して いただく つもりです。',
        reading: 'ありがとう。ただ、まだ せんもんようごが むずかしくて、ぶちょうに せつめいして いただく つもりです。',
        romaji: 'Arigatou. Tada, mada senmon yougo ga muzukashikute, buchou ni setsumei shite itadaku tsumori desu.',
        fr: 'Merci. Cela dit, le vocabulaire technique reste difficile, donc j’ai l’intention de demander au directeur de me l’expliquer.',
      },
    ],
    grammarPoints: [
      {
        title: '～ておく (Anticipation) vs ～ている間に (Pendant que)',
        pattern: 'V-て + おきます (oral ～とく) ／ V-ている + 間に',
        explanation:
          '～ておく indique qu’on accomplit une tâche en prévision d’un moment futur (« préparer à l’avance »). 間に désigne un créneau pendant lequel on effectue une action ponctuelle.',
        examples: [
          { jp: '会議の 資料を 印刷して おきました。', reading: 'かいぎの しりょうを いんさつして おきました。', romaji: 'Kaigi no shiryou wo insatsu shite okimashita.', fr: 'J’ai imprimé les documents de la réunion à l’avance.' },
        ],
      },
      {
        title: 'はずだ (Attente logique) & Causatif (させる)',
        pattern: '[Neutre] + はずだ ／ [Personne] に V-させる',
        explanation:
          'はずだ traduit ce qui devrait logiquement arriver selon nos informations. Le causatif (食べる → 食べさせる, 行く → 行かせる) signifie « faire faire » ou « laisser faire ».',
        examples: [
          { jp: '先生は わたしたちに 好きな テーマで 発表させました。', reading: 'せんせいは わたしたちに すきな テーマで はっぴょうさせました。', romaji: 'Sensei wa watashitachi ni suki na teema de happyou sasemashita.', fr: 'Le professeur nous a fait/laissé présenter un thème de notre choix.' },
        ],
      },
    ],
    vocab: [
      { id: 'lv-b1-3-1', jp: '聞き取る', reading: 'ききとる', romaji: 'kikitoru', fr: 'saisir à l’écoute / capter', level: 'B1', category: 'Écoute', exampleJp: '早い日本語が聞き取れませんでした。', exampleReading: 'はやいにほんごがききとれませんでした。', exampleFr: 'Je n’ai pas réussi à capter le japonais rapide.' },
      { id: 'lv-b1-3-2', jp: '搭乗口', reading: 'とうじょうぐち', romaji: 'toujouguchi', fr: 'porte d’embarquement', level: 'B1', category: 'Voyage', exampleJp: 'B番の搭乗口はどこですか。', exampleReading: 'Bばんのとうじょうぐちはどこですか。', exampleFr: 'Où est la porte d’embarquement B ?' },
      { id: 'lv-b1-3-3', jp: '履歴書', reading: 'りれきしょ', romaji: 'rirekisho', fr: 'CV (curriculum vitae)', level: 'B1', category: 'Emploi', exampleJp: '履歴書をメールで送りました。', exampleReading: 'りれきしょをメールでおくりました。', exampleFr: 'J’ai envoyé mon CV par e-mail.' },
      { id: 'lv-b1-3-4', jp: 'うまくいく', reading: 'うまくいく', romaji: 'umaku iku', fr: 'bien se passer / réussir', level: 'B1', category: 'Expressions', exampleJp: 'プレゼンがうまくいきました。', exampleReading: 'プレゼンがうまくいきました。', exampleFr: 'La présentation s’est bien passée.' },
      { id: 'lv-b1-3-5', jp: '忘れ物', reading: 'わすれもの', romaji: 'wasuremono', fr: 'objet oublié / perdu', level: 'B1', category: 'Voyage', exampleJp: '電車に忘れ物をしました。', exampleReading: 'でんしゃにわすれものをしました。', exampleFr: 'J’ai oublié quelque chose dans le train.' },
      { id: 'lv-b1-3-6', jp: '専門用語', reading: 'せんもんようご', romaji: 'senmon yougo', fr: 'jargon / termes techniques', level: 'B1', category: 'Travail', exampleJp: 'ITの専門用語を覚えています。', exampleReading: 'ITのせんもんようごをおぼえています。', exampleFr: 'J’apprends les termes techniques informatiques.' },
    ],
    quiz: [
      {
        id: 'qz-b1-3-1',
        question: 'Que signifie « 部屋を 掃除して おきます » ?',
        options: ['J’ai oublié de nettoyer la chambre', 'Je nettoie la chambre à l’avance (avant une visite)', 'J’essaie de nettoyer la chambre', 'On m’a forcé à nettoyer'],
        correctIndex: 1,
        explanation: '～ておく exprime une préparation préalable.',
      },
      {
        id: 'qz-b1-3-2',
        question: 'Quelle forme exprime la quasi-certitude logique fondée sur des indices ?',
        options: ['～かもしれない', '～はずだ', '～てみる', '～ないで'],
        correctIndex: 1,
        explanation: 'はずだ exprime une attente logique (« devrait normalement… »).',
      },
      {
        id: 'qz-b1-3-3',
        question: 'Que signifie « 部長に 説明して いただく » ?',
        options: ['J’explique moi-même au directeur', 'Je reçois l’explication du directeur (poli/humble)', 'Le directeur refuse d’expliquer', 'J’interdis au directeur d’expliquer'],
        correctIndex: 1,
        explanation: 'V-て + いただく = recevoir humblement l’action d’une personne supérieure.',
      },
      {
        id: 'qz-b1-3-4',
        question: 'Quelle est la forme causative de 書く (écrire) ?',
        options: ['書かせる', '書かれる', '書ける', '書こう'],
        correctIndex: 0,
        explanation: 'Godan en く → か + せる → 書かせる.',
      },
    ],
  },

  // ==================== B1-4 ====================
  {
    id: 'b1-4',
    number: 12,
    level: 'B1',
    minatoRef: 'Minato B1 · Haïku B1 & Interviews de spécialistes B1',
    theme: 'Culture, Haïku & Interviews B1',
    title: 'Exprimer gratitude/blâme (おかげで・せいで), ouï-dire & poésie',
    subtitle: 'Comprendre une interview culturelle, résumer les moments clés et découvrir le haïku.',
    estimatedMinutes: 40,
    canDo: [
      { id: 'cd-b1-4-1', text: 'Comprendre les idées principales d’une interview parlée clairement' },
      { id: 'cd-b1-4-2', text: 'Distinguer l’attribution positive (おかげで) de la cause négative (せいで)' },
      { id: 'cd-b1-4-3', text: 'Exprimer ce que je ressens face à une œuvre culturelle ou à un haïku' },
      { id: 'cd-b1-4-4', text: 'Raconter un tournant marquant de mon parcours personnel' },
    ],
    culturalNote:
      'Sur Minato, les cours B1 dédiés aux apprenants s’appuient sur le haïku (俳句入門 B1) et sur des interviews de maîtres de cuisine, de danse et de cérémonie du thé. Le rythme 5-7-5 du haïku entraîne naturellement votre oreille aux mores japonaises !',
    dialogue: [
      {
        speaker: '聞き手 (Intervieweur)',
        jp: '先生が 日本舞踊を 始めた きっかけは 何だったんですか。',
        reading: 'せんせいが にほんぶようを はじめた きっかけは なんだったんですか。',
        romaji: 'Sensei ga nihon buyou wo hajimeta kikkake wa nan datta n desu ka.',
        fr: 'Quel a été le déclic qui vous a fait commencer la danse traditionnelle japonaise ?',
      },
      {
        speaker: 'イレネ (Irene)',
        jp: '学生時代に 見た 舞台に 感動したんです。あれが 人生の ターニングポイントでした。',
        reading: 'がくせいじだいに みた ぶたいに かんどうしたんです。あれが じんせいの ターニングポイントでした。',
        romaji: 'Gakusei jidai ni mita butai ni kandou shita n desu. Are ga jinsei no taaningupointo deshita.',
        fr: 'J’ai été émue par un spectacle vu à l’époque étudiante. Cela a été le tournant de ma vie.',
      },
      {
        speaker: '聞き手 (Intervieweur)',
        jp: '外国で 伝統文化を 教えるのは 難しく ありませんか。',
        reading: 'がいこくで でんとうぶんかを おしえるのは むずかしく ありませんか。',
        romaji: 'Gaikoku de dentou bunka wo oshieru no wa muzukashiku arimasen ka.',
        fr: 'N’est-il pas difficile d’enseigner la culture traditionnelle à l’étranger ?',
      },
      {
        speaker: 'イレネ (Irene)',
        jp: '言葉の 違いの せいで 誤解される ことも ありますが、生徒たちの 熱意の おかげで 続けられます。',
        reading: 'ことばの ちがいの せいで ごかいされる ことも ありますが、せいとたちの ねついの おかげで つづけられます。',
        romaji: 'Kotoba no chigai no sei de gokai sareru koto mo arimasu ga, seitotachi no netsui no okage de tsuzukeraremasu.',
        fr: 'Parfois il y a des malentendus à cause de la langue, mais grâce à la passion des élèves, je peux continuer.',
      },
      {
        speaker: '聞き手 (Intervieweur)',
        jp: '俳句の ように、言葉が 少なくても 心の 交流が 生まれるんですね。',
        reading: 'はいくの ように、ことばが すくなくても こころの こうりゅうが うまれるんですね。',
        romaji: 'Haiku no you ni, kotoba ga sukunakutemo kokoro no kouryuu ga umareru n desu ne.',
        fr: 'Comme dans un haïku, même avec peu de mots, une connexion sincère naît.',
      },
    ],
    grammarPoints: [
      {
        title: '～おかげで (Grâce à) vs ～せいで (À cause de)',
        pattern: '[Nom の / Neutre] + おかげで ／ せいで',
        explanation:
          'Ne confondez jamais leur polarité émotionnelle ! おかげで exprime la reconnaissance pour un résultat heureux ; せいで reproche une conséquence négative.',
        examples: [
          { jp: '毎日 音読した おかげで、発音が 良くなりました。', reading: 'まいにち おんどくした おかげで、はつおんが よくなりました。', romaji: 'Mainichi ondoku shita okage de, hatsuon ga yoku narimashita.', fr: 'Grâce à ma lecture à voix haute quotidienne, ma prononciation s’est améliorée.' },
          { jp: '渋滞の せいで、会議に 遅刻しました。', reading: 'じゅうたいの せいで、かいぎに ちこくしました。', romaji: 'Juutai no sei de, kaigi ni chikoku shimashita.', fr: 'À cause des embouteillages, je suis arrivé en retard à la réunion.' },
        ],
      },
      {
        title: 'Nominaliser une action avec ～の / ～こと',
        pattern: '[V-neutre] + の は・が・を ／ こと',
        explanation:
          'Permet de transformer un verbe en sujet ou complément (« enseigner la culture », « apprendre les kanji ») — indispensable dès B1.',
        examples: [
          { jp: '日本の 小説を 読むのが 好きです。', reading: 'にほんの しょうせつを よむのが すきです。', romaji: 'Nihon no shousetsu wo yomu no ga suki desu.', fr: 'J’aime lire des romans japonais.' },
        ],
      },
    ],
    vocab: [
      { id: 'lv-b1-4-1', jp: 'きっかけ', reading: 'きっかけ', romaji: 'kikkake', fr: 'déclic / point de départ', level: 'B1', category: 'Récit', exampleJp: '旅行がきっかけで興味を持ちました。', exampleReading: 'りょこうがきっかけできょうみをもちました。', exampleFr: 'Ce voyage a été le déclic de mon intérêt.' },
      { id: 'lv-b1-4-2', jp: '感動する', reading: 'かんどうする', romaji: 'kandou suru', fr: 'être profondément ému', level: 'B1', category: 'Émotions', exampleJp: '彼女の演奏に感動しました。', exampleReading: 'かのじょのえんそうにかんどうしました。', exampleFr: 'J’ai été très ému par sa prestation.' },
      { id: 'lv-b1-4-3', jp: '熱意', reading: 'ねつい', romaji: 'netsui', fr: 'enthousiasme / ferveur', level: 'B1', category: 'Valeurs', exampleJp: '学習者の熱意を感じます。', exampleReading: 'がくしゅうしゃのねついをかんじます。', exampleFr: 'Je ressens l’enthousiasme des apprenants.' },
      { id: 'lv-b1-4-4', jp: '交流', reading: 'こうりゅう', romaji: 'kouryuu', fr: 'échange (humain/culturel)', level: 'B1', category: 'Culture', exampleJp: '国際交流イベントに参加しました。', exampleReading: 'こくさいこうりゅうイベントにさんかしました。', exampleFr: 'J’ai participé à un événement d’échange international.' },
      { id: 'lv-b1-4-5', jp: '誤解する', reading: 'ごかいする', romaji: 'gokai suru', fr: 'se méprendre / mal interpréter', level: 'B1', category: 'Communication', exampleJp: '相手に誤解されないように説明します。', exampleReading: 'あいてにごかいされないようにせつめいします。', exampleFr: 'J’explique de façon à ne pas être mal compris.' },
      { id: 'lv-b1-4-6', jp: '伝統文化', reading: 'でんとうぶんか', romaji: 'dentou bunka', fr: 'culture traditionnelle', level: 'B1', category: 'Culture', exampleJp: '京都には伝統文化が残っています。', exampleReading: 'きょうとにはでんとうぶんかがのこっています。', exampleFr: 'La culture traditionnelle subsiste à Kyoto.' },
    ],
    quiz: [
      {
        id: 'qz-b1-4-1',
        question: 'Complétez : « 友達の（　）、いい 部屋が 見つかりました！ »',
        options: ['せいで', 'おかげで', 'ために', 'のに'],
        correctIndex: 1,
        explanation: 'Résultat positif + gratitude = おかげで (« grâce à »).',
      },
      {
        id: 'qz-b1-4-2',
        question: 'Dans « 日本語を 教えるのは 楽しい », pourquoi met-on の après 教える ?',
        options: ['Pour marquer le passé', 'Pour transformer le verbe en nom-sujet (« le fait d’enseigner »)', 'Pour demander une question', 'Pour exprimer un souhait'],
        correctIndex: 1,
        explanation: 'の nominalise la proposition verbale afin qu’elle prenne la particule は.',
      },
      {
        id: 'qz-b1-4-3',
        question: 'Que veut dire « 言葉の 違いの せいで » ?',
        options: ['Grâce aux différences linguistiques', 'À cause de la différence de langue', 'Malgré la langue', 'Pour apprendre la langue'],
        correctIndex: 1,
        explanation: 'せいで s’emploie pour une cause ayant provoqué une difficulté ou un incident.',
      },
      {
        id: 'qz-b1-4-4',
        question: 'Quel est le motif principal du choix de vie d’Irene dans l’interview ?',
        options: ['Un livre de cuisine', 'Un spectacle vu pendant ses études', 'Une offre d’emploi par hasard', 'Un voyage en train'],
        correctIndex: 1,
        explanation: '学生時代に見た舞台に感動した = émue par un spectacle vu à l’université.',
      },
    ],
  },

  // ==================== B2-1 ====================
  {
    id: 'b2-1',
    number: 13,
    level: 'B2',
    minatoRef: 'Passerelle B2 · Keigo professionnel & Correspondance (JLPT N2)',
    theme: 'Keigo & Monde Professionnel',
    title: 'Maîtriser Sonkeigo, Kenjōgo & les e-mails d’entreprise',
    subtitle: 'Distinguer verbes honorifiques et humbles dans des échanges avec des clients et supérieurs.',
    estimatedMinutes: 50,
    canDo: [
      { id: 'cd-b2-1-1', text: 'Choisir sans erreur entre Sonkeigo (client/supérieur) et Kenjōgo (moi/mon équipe)' },
      { id: 'cd-b2-1-2', text: 'Rédiger un e-mail professionnel structuré (formule d’ouverture, demande, clôture)' },
      { id: 'cd-b2-1-3', text: 'Utiliser les formules coussins (クッション言葉) pour formuler une demande délicate' },
      { id: 'cd-b2-1-4', text: 'Comprendre les annonces et présentations formelles en entreprise' },
    ],
    culturalNote:
      'En contexte B2 professionnel, on distingue l’« intérieur » (内, uchi : soi et son entreprise) de l’« extérieur » (外, soto : le client ou partenaire). En parlant à un client, on utilise le langage humble même pour son propre patron !',
    dialogue: [
      {
        speaker: 'リュカ (Lucas)',
        jp: 'お世話になっております。企画部の リュカと 申します。',
        reading: 'おせわになっております。きかくぶの リュカと もうします。',
        romaji: 'Osewa ni natte orimasu. Kikakubu no Ryuka to moushimasu.',
        fr: 'Je vous remercie pour votre collaboration continue. Je m’appelle Lucas, du service planification.',
        note: '« お世話になっております » et « ～と申します » ouvrent presque tout appel ou rendez-vous B2B.',
      },
      {
        speaker: '吉田様 (Client)',
        jp: 'こちらこそ、お世話になっております。先ほど 送って くださった 資料を 拝見しました。',
        reading: 'こちらこそ、おせわになっております。さきほど おくって くださった しりょうを はいけんしました。',
        romaji: 'Kochira koso, osewa ni natte orimasu. Sakihodo okutte kudasatta shiryou wo haiken shimashita.',
        fr: 'C’est moi qui vous remercie. J’ai bien pris connaissance du dossier que vous m’avez envoyé tout à l’heure.',
      },
      {
        speaker: 'リュカ (Lucas)',
        jp: 'ありがとうございます。恐れ入りますが、二点ほど ご確認いただけますでしょうか。',
        reading: 'ありがとうございます。おそれいりますが、にてんほど ごかくにんいただけますでしょうか。',
        romaji: 'Arigatou gozaimasu. Osoreirimasu ga, niten hodo gokakunin itadakemasu deshou ka.',
        fr: 'Merci beaucoup. Je suis désolé de vous déranger, mais pourriez-vous vérifier deux points ?',
      },
      {
        speaker: '吉田様 (Client)',
        jp: 'ええ、承知いたしました。担当の 佐藤さんも いらっしゃいますか。',
        reading: 'ええ、しょうちいたしました。たんとうの さとうさんも いらっしゃいますか。',
        romaji: 'Ee, shouchi itashimashita. Tantou no Satou-san mo irasshaimasu ka.',
        fr: 'Oui, bien entendu. Le responsable, M. Satō, est-il également présent ?',
      },
      {
        speaker: 'リュカ (Lucas)',
        jp: 'あいにく 佐藤は ただいま 外出しております。戻り次第、折り返し お電話いたします。',
        reading: 'あいにく さとうは ただいま がいしゅつしております。もどりしだい、おりかえし おでんわいたします。',
        romaji: 'Ainiku Satou wa tadaima gaishutsu shite orimasu. Modori shidai, orikaeshi odenwa itashimasu.',
        fr: 'Malheureusement, Satō est actuellement à l’extérieur. Dès son retour, il vous rappellera.',
        note: 'Même pour son collègue Satō, Lucas retire « -san » et utilise l’humble « おります » face au client !',
      },
    ],
    grammarPoints: [
      {
        title: 'Les 3 piliers du Keigo (尊敬語 · 謙譲語 · 丁寧語)',
        pattern: 'お + V-ます + になる (Honorifique) ／ お + V-ます + する・いたす (Humble)',
        explanation:
          'Pour demander poliment : お/ご + [nom d’action/V-ます] + いただけますか. Pour s’engager humblement : お/ご + [nom/V-ます] + いたします.',
        frenchTrap: 'Ne jamais dire ✕ 社長に拝見になってください ! 拝見する = regarder (humble pour MOI). Pour le client/patron = ご覧になる.',
        examples: [
          { jp: '明日、資料を お送りいたします。', reading: 'あした、しりょうを おおくりいたします。', romaji: 'Ashita, shiryou wo ookuri itashimasu.', fr: 'Je vous enverrai les documents demain.' },
          { jp: 'お忙しいところ 恐れ入りますが、よろしくお願いいたします。', reading: 'おいそがしいところ おそれいりますが、よろしくおねがいいたします。', romaji: 'Oisogashii tokoro osoreirimasu ga, yoroshiku onegai itashimasu.', fr: 'Malgré votre emploi du temps chargé, je vous remercie d’avance.' },
        ],
      },
      {
        title: '～次第 (Dès que…)',
        pattern: 'V-ます stem + 次第',
        explanation:
          'Formule professionnelle indispensable dans les réponses client (« Dès confirmation / Dès réception / Dès son retour »).',
        examples: [
          { jp: '詳細が 決まり次第、ご連絡いたします。', reading: 'しょうさいが きまりしだい、ごれんらくいたします。', romaji: 'Shousai ga kimari shidai, gorenraku itashimasu.', fr: 'Dès que les détails seront arrêtés, je vous contacterai.' },
        ],
      },
    ],
    vocab: [
      { id: 'lv-b2-1-1', jp: '拝見する', reading: 'はいけんする', romaji: 'haiken suru', fr: 'consulter / lire (humble)', level: 'B2', category: 'Keigo', exampleJp: 'メールを拝見いたしました。', exampleReading: 'メールをはいけんいたしました。', exampleFr: 'J’ai bien pris connaissance de votre e-mail.' },
      { id: 'lv-b2-1-2', jp: '恐れ入りますが', reading: 'おそれいりますが', romaji: 'osoreirimasu ga', fr: 'je vous prie de m’excuser, mais… (formule coussin)', level: 'B2', category: 'Keigo', exampleJp: '恐れ入りますが、お名前をお伺いできますか。', exampleReading: 'おそれいりますが、おなまえをおうかがいできますか。', exampleFr: 'Excusez-moi, puis-je vous demander votre nom ?' },
      { id: 'lv-b2-1-3', jp: '承知いたしました', reading: 'しょうちいたしました', romaji: 'shouchi itashimashita', fr: 'bien compris / entendu (très poli)', level: 'B2', category: 'Keigo', exampleJp: 'はい、承知いたしました。すぐに対応します。', exampleReading: 'はい、しょうちいたしました。すぐにたいおうします。', exampleFr: 'Oui, c’est bien noté. Je m’en occupe immédiatement.' },
      { id: 'lv-b2-1-4', jp: 'あいにく', reading: 'あいにく', romaji: 'ainiku', fr: 'malheureusement (contretemps)', level: 'B2', category: 'Affaires', exampleJp: 'あいにく担当者は席を外しております。', exampleReading: 'あいにくたんとうしゃはせきをはずしております。', exampleFr: 'Malheureusement, le responsable s’est absenté de son bureau.' },
      { id: 'lv-b2-1-5', jp: '折り返し', reading: 'おりかえし', romaji: 'orikaeshi', fr: 'en retour / sans délai', level: 'B2', category: 'Affaires', exampleJp: '後ほど折り返しお電話いたします。', exampleReading: 'のちほどおりかえしおでんわいたします。', exampleFr: 'Je vous rappellerai un peu plus tard.' },
      { id: 'lv-b2-1-6', jp: 'ただいま', reading: 'ただいま', romaji: 'tadaima', fr: 'en ce moment même (formel)', level: 'B2', category: 'Affaires', exampleJp: 'ただいま会議中でございます。', exampleReading: 'ただいまかいぎちゅうでございます。', exampleFr: 'Il est actuellement en réunion.' },
    ],
    quiz: [
      {
        id: 'qz-b2-1-1',
        question: 'Comment dire poliment à un client « Avez-vous vu notre catalogue ? » ?',
        options: [
          'カタログを 拝見しましたか',
          'カタログを ご覧になりましたか',
          'カタログを 申しましたか',
          'カタログを いたしましたか',
        ],
        correctIndex: 1,
        explanation: 'ご覧になる est la forme honorifique de 見る (action du client).',
      },
      {
        id: 'qz-b2-1-2',
        question: 'Pourquoi Lucas dit-il « 佐藤は 外出しております » sans « -san » devant le client ?',
        options: [
          'Parce qu’il est fâché contre Satō',
          'Parce que Satō appartient à son propre groupe (内, uchi) face au client extérieur',
          'Parce que Satō est stagiaire',
          'C’est une faute de grammaire',
        ],
        correctIndex: 1,
        explanation: 'Face à un interlocuteur externe (soto), on omet le « -san » et on utilise le registre humble pour les membres de sa propre équipe.',
      },
      {
        id: 'qz-b2-1-3',
        question: 'Complétez : « 資料が 届き（　）、確認いたします。 »',
        options: ['ばかり', '次第', 'おかげで', 'せいで'],
        correctIndex: 1,
        explanation: 'V-ます + 次第 = « dès que [action] sera faite ».',
      },
      {
        id: 'qz-b2-1-4',
        question: 'Quel rôle joue « 恐れ入りますが » au début d’une demande ?',
        options: ['Il exprime la colère', 'C’est une formule coussin qui adoucit une requête ou un refus', 'Il sert à conclure un discours', 'Il indique un doute'],
        correctIndex: 1,
        explanation: 'Les クッション言葉 (formules coussins) comme 恐れ入りますが ou 申し訳ございませんが préparent l’interlocuteur avec tact.',
      },
    ],
  },

  // ==================== B2-2 ====================
  {
    id: 'b2-2',
    number: 14,
    level: 'B2',
    minatoRef: 'Passerelle B2 · Presse, Rapports & Argumentation (JLPT N2)',
    theme: 'Presse & Connecteurs logiques',
    title: 'Nuancer un argument : ～わけではない, ～にもかかわらず & ～ざるを得ない',
    subtitle: 'Lire la presse économique/sociale et structurer une opinion analytique sans raccourcis.',
    estimatedMinutes: 50,
    canDo: [
      { id: 'cd-b2-2-1', text: 'Nuancer une généralisation avec ～わけではない et ～とは限らない' },
      { id: 'cd-b2-2-2', text: 'Exprimer une opposition soutenue avec ～にもかかわらず et ～に対して' },
      { id: 'cd-b2-2-3', text: 'Exprimer une contrainte inévitable (～ざるを得ない)' },
      { id: 'cd-b2-2-4', text: 'Dégager la thèse et les arguments d’un article d’actualité japonaise' },
    ],
    culturalNote:
      'La presse japonaise et les dissertations B2 préfèrent le style neutre en ～だ / ～である plutôt que ～です / ～ます, avec une forte concentration de mots sino-japonais (漢語) et de connecteurs logiques précis.',
    dialogue: [
      {
        speaker: '司会 (Modérateur)',
        jp: '都市部への 人口集中が 続く一方で、地方の 活性化が 大きな 課題に なっています。',
        reading: 'としぶへの じんこうしゅうちゅうが つづくいっぽうで、ちほうの かっせいかが おおきな かだいに なっています。',
        romaji: 'Toshibu e no jinkou shuuchuu ga tsuzuku ippou de, chihou no kasseika ga ookina kadai ni natte imasu.',
        fr: 'Tandis que la concentration urbaine se poursuit, la revitalisation des régions devient un enjeu majeur.',
      },
      {
        speaker: '専門家の高橋 (Expert)',
        jp: '地方に 魅力がない わけでは ないのですが、若者が 働ける 職場が 限られているのが 現実です。',
        reading: 'ちほうに みりょくがない わけでは ないのですが、わかものが はたらける しょくばが かぎられているのが げんじつです。',
        romaji: 'Chihou ni miryoku ga nai wake de wa nai no desu ga, wakamono ga hatarakeru shokuba ga kagirarete iru no ga genjitsu desu.',
        fr: 'Ce n’est pas que les régions manquent d’attraits, mais la réalité est que les emplois disponibles pour les jeunes restent limités.',
      },
      {
        speaker: 'リュカ (Lucas)',
        jp: '政府が 様々な 支援策を 出しているにもかかわらず、まだ 十分な 成果が 出ていませんね。',
        reading: 'せいふが さまざまな しえんさくを だしているにもかかわらず、まだ じゅうぶんな せいかが でていませんね。',
        romaji: 'Seifu ga samazama na shiensaku wo dashite iru nimo kakawarazu, mada juubun na seika ga dete imasen ne.',
        fr: 'Bien que le gouvernement ait lancé diverses mesures de soutien, les résultats ne sont pas encore suffisants.',
      },
      {
        speaker: '専門家の高橋 (Expert)',
        jp: 'はい。交通インフラを 含め、根本から 見直さざるを 得ない 時期に 来ています。',
        reading: 'はい。こうつうインフラを ふくめ、こんぽんから みなおさざるを えない じきに きています。',
        romaji: 'Hai. Koutsuu infura wo fukume, konpon kara minaosazaru wo enai jiki ni kite imasu.',
        fr: 'Oui. Nous sommes arrivés à un moment où nous sommes contraints de tout repenser à la racine, infrastructures comprises.',
      },
    ],
    grammarPoints: [
      {
        title: '～わけではない (Nuance partielle) & ～とは限らない (Pas toujours)',
        pattern: '[Neutre] + わけではない ／ とは限らない',
        explanation:
          'Essentiel pour débattre sans être caricatural : « ce n’est pas pour autant que… », « cela ne veut pas forcément dire que… ».',
        examples: [
          { jp: '高い 商品が 必ず 品質が いいとは 限らない。', reading: 'たかい しょうひんが かならず ひんしつが いいとは かぎらない。', romaji: 'Takai shouhin ga kanarazu hinshitsu ga ii to wa kagiranai.', fr: 'Un produit cher n’est pas nécessairement de bonne qualité.' },
        ],
      },
      {
        title: '～にもかかわらず (Malgré) & ～ざるを得ない (Contrainte)',
        pattern: '[Nom/Neutre] + にもかかわらず ／ [V-ない stem] + ざるを得ない',
        explanation:
          'にもかかわらず est le pendant soutenu de のに. Pour ～ざるを得ない, le seul verbe irrégulier notable est する → せざるを得ない.',
        examples: [
          { jp: '大雨にもかかわらず、式典は 予定通り 行われた。', reading: 'おおあめにもかかわらず、しきてんは よていどおり おこなわれた。', romaji: 'Ooame nimo kakawarazu, shikiten wa yoteidoori okonawareta.', fr: 'Malgré les fortes pluies, la cérémonie a eu lieu comme prévu.' },
        ],
      },
    ],
    vocab: [
      { id: 'lv-b2-2-1', jp: '活性化', reading: 'かっせいか', romaji: 'kasseika', fr: 'redynamisation / revitalisation', level: 'B2', category: 'Société', exampleJp: '地域の活性化に取り組んでいます。', exampleReading: 'ちいきのかっせいかにとりくんでいます。', exampleFr: 'Nous œuvrons à la redynamisation du territoire.' },
      { id: 'lv-b2-2-2', jp: '一方で', reading: 'いっぽうで', romaji: 'ippou de', fr: 'd’un autre côté / tandis que', level: 'B2', category: 'Logique', exampleJp: '便利な一方で、費用も高い。', exampleReading: 'べんりないっぽうで、ひようもたかい。', exampleFr: 'D’un côté c’est pratique, de l’autre le coût est élevé.' },
      { id: 'lv-b2-2-3', jp: '限られる', reading: 'かぎられる', romaji: 'kagirareru', fr: 'être limité / restreint', level: 'B2', category: 'Analyse', exampleJp: '時間に限りがあります。', exampleReading: 'じかんにかぎりがあります。', exampleFr: 'Le temps est limité.' },
      { id: 'lv-b2-2-4', jp: '成果', reading: 'せいか', romaji: 'seika', fr: 'résultat concret / fruit des efforts', level: 'B2', category: 'Travail', exampleJp: '長年の研究が成果を上げた。', exampleReading: 'ながねんのけんきゅうがせいかをあげた。', exampleFr: 'Les longues recherches ont porté leurs fruits.' },
      { id: 'lv-b2-2-5', jp: '根本から', reading: 'こんぽんから', romaji: 'konpon kara', fr: 'à la racine / fondamentalement', level: 'B2', category: 'Analyse', exampleJp: '仕組みを根本から見直す。', exampleReading: 'しくみをこんぽんからみなおす。', exampleFr: 'Revoir le système en profondeur.' },
      { id: 'lv-b2-2-6', jp: '見直す', reading: 'みなおす', romaji: 'minaosu', fr: 'réexaminer / réviser', level: 'B2', category: 'Actions', exampleJp: '計画を見直す必要がある。', exampleReading: 'けいかくをみなおすひつようがある。', exampleFr: 'Il est nécessaire de réviser le plan.' },
    ],
    quiz: [
      {
        id: 'qz-b2-2-1',
        question: 'Comment conjuguer する avec ～ざるを得ない (« être obligé d’accepter ») ?',
        options: ['しざるを得ない', 'すざるを得ない', 'せざるを得ない', 'さざるを得ない'],
        correctIndex: 2,
        explanation: 'Exception classique JLPT N2 : する → せざるを得ない.',
      },
      {
        id: 'qz-b2-2-2',
        question: 'Que signifie « 反対する わけでは ない » ?',
        options: ['Je suis totalement opposé', 'Ce n’est pas que je m’y oppose (mais…)', 'Je suis obligé de m’y opposer', 'Tout le monde s’y oppose'],
        correctIndex: 1,
        explanation: '～わけではない écarte une interprétation absolue ou simpliste.',
      },
      {
        id: 'qz-b2-2-3',
        question: 'Quel registre correspond à « ～にもかかわらず » ?',
        options: ['Argot familier', 'Registre écrit / soutenu équivalent à のに', 'Langage enfantin', 'Dialecte du Kansai'],
        correctIndex: 1,
        explanation: 'にもかかわらず est la forme formelle/journalistique correspondant à のに.',
      },
      {
        id: 'qz-b2-2-4',
        question: 'Complétez : « 毎日 練習すれば 必ず 勝てる（　）は 限らない。 »',
        options: ['と', 'のに', 'から', 'を'],
        correctIndex: 0,
        explanation: 'L’expression figée est ～とは限らない (« ce n’est pas toujours le cas que »).',
      },
    ],
  },

  // ==================== B2-3 ====================
  {
    id: 'b2-3',
    number: 15,
    level: 'B2',
    minatoRef: 'Minato B1/B2 · Anime & Manga (Black Jack) & Kansai A2',
    theme: 'Manga, Oral authentique & Registres',
    title: 'Décoder les contractions orales, onomatopées & registres de manga',
    subtitle: 'Passer du japonais de manuel aux dialogues vivants de manga, films et conversations réelles.',
    estimatedMinutes: 45,
    canDo: [
      { id: 'cd-b2-3-1', text: 'Reconnaître instantanément les contractions orales (～てる・～ちゃう・～とく・～なきゃ)' },
      { id: 'cd-b2-3-2', text: 'Distinguer les nuances affectives des particules finales (ぞ・ぜ・わ・かな)' },
      { id: 'cd-b2-3-3', text: 'Comprendre et employer des onomatopées fréquentes (ぎっしり・わくわく・ほっとする)' },
      { id: 'cd-b2-3-4', text: 'Convertir une réplique familière de manga en japonais standard poli' },
    ],
    culturalNote:
      'Dans le cours « Black Jack » (niveaux B1 et B2) sur Minato, la difficulté ne vient pas que des kanji médicaux : elle vient des ellipses de particules, des contractions (～てしまう → ～ちゃう) et des marques de caractère des personnages.',
    dialogue: [
      {
        speaker: '医師 (Médecin)',
        jp: 'こんな 無茶な 手術、引き受けちゃ ダメだろう。危険すぎるぞ。',
        reading: 'こんな むちゃな しゅじゅつ、ひきうけちゃ ダメだろう。きけんすぎるぞ。',
        romaji: 'Konna mucha na shujutsu, hikiukecha dame darou. Kiken sugiru zo.',
        fr: 'Tu ne devrais pas accepter une opération aussi insensée ! C’est bien trop dangereux.',
        note: '引き受けちゃ = 引き受けては ; ぞ exprime l’avertissement catégorique.',
      },
      {
        speaker: '黒男 (Chirurgien)',
        jp: '黙って見てろ。ほっといたら 患者は 助からねぇんだ。',
        reading: 'だまっていてろ。ほっといたら かんじゃは たすからねぇんだ。',
        romaji: 'Damatte mitero. Hottoitara kanja wa tasukaranee n da.',
        fr: 'Regarde en silence. Si on le laisse comme ça, le patient ne s’en sortira pas.',
        note: 'ほっといたら = ほっておいたら ; ねぇ = ない.',
      },
      {
        speaker: '助手 (Assistante)',
        jp: '先生、準備 終わっときました！でも 手が ぶるぶる 震えちゃって…。',
        reading: 'せんせい、じゅんび おわっときました！でも てが ぶるぶる ふるえちゃって…。',
        romaji: 'Sensei, junbi owattokimashita! Demo te ga buruburu furuechatte...',
        fr: 'Docteur, j’ai terminé les préparatifs d’avance ! Mais mes mains tremblent tout fort…',
      },
      {
        speaker: '黒男 (Chirurgien)',
        jp: '落ち着け。俺が 絶対 治してやる。さあ、始めるぞ。',
        reading: 'おちつけ。おれが ぜったい なおしてやる。さあ、はじめるぞ。',
        romaji: 'Ochitsuke. Ore ga zettai naoshite yaru. Saa, hajimeru zo.',
        fr: 'Calme-toi. Je vais absolument le guérir. Allez, on commence.',
      },
    ],
    grammarPoints: [
      {
        title: 'Table de décodage des contractions orales (縮約形)',
        pattern: '～ている → ～てる ／ ～てしまう → ～ちゃう ／ ～ておく → ～とく ／ ～ては → ～ちゃ',
        explanation:
          'Dans 90 % des animés, dramas et conversations entre amis, les formes composées fusionnent. Savoir les décoder vous fait passer un cap décisif en compréhension orale B1 et B2.',
        examples: [
          { jp: '宿題 忘れちゃった！ (= 忘れてしまった)', reading: 'しゅくだい わすれちゃった！', romaji: 'Shukudai wasurechatta!', fr: 'J’ai complètement oublié les devoirs !' },
          { jp: '早く 行かなきゃ！ (= 行かなければならない)', reading: 'はやく いかなきゃ！', romaji: 'Hayaku ikanakya!', fr: 'Faut que j’y aille vite !' },
        ],
      },
      {
        title: 'Impératifs & onomatopées expressives (擬音語・擬態語)',
        pattern: 'V-imperatif (落ち着け・見ろ) ／ Onomatopées doubles (わくわく・ほっと・ぶるぶる)',
        explanation:
          'Le japonais possède des milliers d’onomatopées d’état (gitaigo) : ぶるぶる (trembler), ほっとする (être soulagé), わくわくする (être excité de joie), ぎりぎり (tout juste à la limite).',
        examples: [
          { jp: '無事だと 分かって ほっとしました。', reading: 'ぶじだと わかって ほっとしました。', romaji: 'Buji da to wakatte hotto shimashita.', fr: 'J’ai poussé un soupir de soulagement en sachant qu’il était sain et sauf.' },
        ],
      },
    ],
    vocab: [
      { id: 'lv-b2-3-1', jp: '無茶な', reading: 'むちゃな', romaji: 'mucha na', fr: 'insensé / excessif / imprudent', level: 'B2', category: 'Manga', exampleJp: 'そんな無茶な計画は無理だ。', exampleReading: 'そんなむちゃなけいかくはむりだ。', exampleFr: 'Un projet aussi insensé est impossible.' },
      { id: 'lv-b2-3-2', jp: '引き受ける', reading: 'ひきうける', romaji: 'hikiukeru', fr: 'accepter une responsabilité / mission', level: 'B2', category: 'Actions', exampleJp: '大事な仕事を引き受けました。', exampleReading: 'だいじなしごとをひきうけました。', exampleFr: 'J’ai accepté une mission importante.' },
      { id: 'lv-b2-3-3', jp: 'ほっとする', reading: 'ほっとする', romaji: 'hotto suru', fr: 'pousser un soupir de soulagement', level: 'B2', category: 'Onomatopées', exampleJp: '試験が終わってほっとした。', exampleReading: 'しけんがおわってほっとした。', exampleFr: 'Une fois l’examen fini, j’ai soufflé de soulagement.' },
      { id: 'lv-b2-3-4', jp: 'ぎりぎり', reading: 'ぎりぎり', romaji: 'girigiri', fr: 'tout juste / à la toute dernière limite', level: 'B2', category: 'Onomatopées', exampleJp: '電車にぎりぎり間に合った。', exampleReading: 'でんしゃにぎりぎりまにあった。', exampleFr: 'J’ai eu le train de justesse.' },
      { id: 'lv-b2-3-5', jp: '落ち着く', reading: 'おちつく', romaji: 'ochitsuku', fr: 'se calmer / retrouver son sang-froid', level: 'B2', category: 'Émotions', exampleJp: '深呼吸して落ち着いてください。', exampleReading: 'しんこきゅうしておちついてください。', exampleFr: 'Respirez profondément et calmez-vous.' },
      { id: 'lv-b2-3-6', jp: '治す', reading: 'なおす', romaji: 'naosu', fr: 'guérir / réparer (trans.)', level: 'B2', category: 'Médecine', exampleJp: '病気を完全に治した。', exampleReading: 'びょうきをかんぜんになおした。', exampleFr: 'Il a complètement guéri la maladie.' },
    ],
    quiz: [
      {
        id: 'qz-b2-3-1',
        question: 'À quelle forme standard correspond la contraction « 言っとく » ?',
        options: ['言って いく', '言って おく', '言って しまう', '言って いる'],
        correctIndex: 1,
        explanation: '～ておく se contracte à l’oral en ～とく (言っておく → 言っとく).',
      },
      {
        id: 'qz-b2-3-2',
        question: 'Que signifie « 食べなきゃ » à l’oral ?',
        options: ['Ne mange pas !', 'Il faut manger (～なければならない)', 'J’ai trop mangé', 'Je ne peux pas manger'],
        correctIndex: 1,
        explanation: '～なければ (ならない) se contracte très fréquemment en ～なきゃ.',
      },
      {
        id: 'qz-b2-3-3',
        question: 'Quelle onomatopée exprime le fait d’arriver « de justesse » ?',
        options: ['わくわく', 'ぎりぎり', 'ぶるぶる', 'ぺこぺこ'],
        correctIndex: 1,
        explanation: 'ぎりぎり désigne la limite extrême (de temps, de place ou de note).',
      },
      {
        id: 'qz-b2-3-4',
        question: 'Quelle particule finale marque souvent un discours familier masculin ou catégorique ?',
        options: ['ぞ', 'でございます', 'でしょうか', 'ございます'],
        correctIndex: 0,
        explanation: 'ぞ (ou ぜ) exprime l’emphase ou l’affirmation musclée dans un style familier/manga.',
      },
    ],
  },

  // ==================== B2-4 ====================
  {
    id: 'b2-4',
    number: 16,
    level: 'B2',
    minatoRef: 'Passerelle B2 · Essai structuré & Société contemporaine (JLPT N2)',
    theme: 'Société, Culture & Synthèse B2',
    title: 'Connecteurs d’essai : ～をはじめ, ～に伴って, ～ばかりか & ～に違いない',
    subtitle: 'Argumenter à l’oral et à l’écrit sur des thèmes de société, culture et technologie.',
    estimatedMinutes: 50,
    canDo: [
      { id: 'cd-b2-4-1', text: 'Introduire des exemples représentatifs avec ～をはじめ' },
      { id: 'cd-b2-4-2', text: 'Relier des évolutions parallèles avec ～に伴って' },
      { id: 'cd-b2-4-3', text: 'Appuyer une démonstration graduée avec ～ばかりか (non seulement… mais encore)' },
      { id: 'cd-b2-4-4', text: 'Conclure avec conviction objective (～に違いない)' },
    ],
    culturalNote:
      'Vous atteignez ici la charnière B2 / JLPT N2 : vous savez passer d’un résumé de faits à une véritable prise de position nuancée en reliant causes, tendances et perspectives culturelles.',
    dialogue: [
      {
        speaker: '美咲 (Misaki)',
        jp: '日本文化を テーマにした 国際シンポジウムに 行ったんですが、とても 興味深かったですよ。',
        reading: 'にほんぶんかを テーマにした こくさいシンポジウムに いったんですが、とても きょうみぶかかったですよ。',
        romaji: 'Nihon bunka wo teema ni shita kokusai shinpojumu ni itta n desu ga, totemo kyoumibukakatta desu yo.',
        fr: 'Je suis allée à un symposium international sur la culture japonaise, c’était passionnant.',
      },
      {
        speaker: 'リュカ (Lucas)',
        jp: 'どんな テーマが 中心でしたか。',
        reading: 'どんな テーマが ちゅうしんでしたか。',
        romaji: 'Donna teema ga chuushin deshita ka.',
        fr: 'Quels thèmes étaient au cœur des échanges ?',
      },
      {
        speaker: '美咲 (Misaki)',
        jp: 'アニメや 和食を はじめ、日本の 伝統工芸の 海外展開に ついて 議論されました。',
        reading: 'アニメや わしょくを はじめ、にほんの でんとうこうげいの かいがいてんかいに ついて ぎろんされました。',
        romaji: 'Anime ya washoku wo hajime, nihon no dentou kougei no kaigai tenkai ni tsuite giron saremashita.',
        fr: 'À commencer par l’animation et la gastronomie washoku, on a débattu du rayonnement international de l’artisanat traditionnel.',
      },
      {
        speaker: 'リュカ (Lucas)',
        jp: 'SNSの 普及に 伴って、若い世代の 関心が 広がる ばかりか、現地での 起業も 増えていますよね。',
        reading: 'SNSの ふきゅうに ともなって、わかいせだいの かんしんが ひろがる ばかりか、げんちでの きぎょうも ふえていますよね。',
        romaji: 'SNS no fukyuu ni tomonatte, wakai sedai no kanshin ga hirogaru bakari ka, genchi de no kigyou mo fuete imasu yo ne.',
        fr: 'Avec l’essor des réseaux sociaux, non seulement l’intérêt des jeunes générations s’élargit, mais les créations d’entreprises locales augmentent aussi.',
      },
      {
        speaker: '美咲 (Misaki)',
        jp: 'ええ。言語と 文化の 両方を 学ぶことで、相互理解が さらに 深まるに 違いありません。',
        reading: 'ええ。げんごと ぶんかの りょうほうを まなぶことで、そうごりかいが さらに ふかまるに ちがいありません。',
        romaji: 'Ee. Gengo to bunka no ryouhou wo manabu koto de, sougo rikai ga sara ni fukamaru ni chigai arimasen.',
        fr: 'Oui. En apprenant à la fois la langue et la culture, la compréhension mutuelle ne peut qu’approfondir davantage.',
      },
    ],
    grammarPoints: [
      {
        title: '～をはじめ & ～に伴って (Exemples phares & évolutions liées)',
        pattern: '[Nom] をはじめ ／ [Nom / V-dict] に伴って',
        explanation:
          'をはじめ cite le représentant le plus parlant d’un ensemble. に伴って relie deux changements qui progressent en parallèle.',
        examples: [
          { jp: '京都をはじめ、関西地方の 観光地が にぎわっている。', reading: 'きょうとをはじめ、かんさいちほうの かんこうちが にぎわっている。', romaji: 'Kyouto wo hajime, Kansai chihou no kankouchi ga nigiwatte iru.', fr: 'À commencer par Kyoto, les sites touristiques du Kansai attirent les foules.' },
        ],
      },
      {
        title: '～ばかりか (Gradation) & ～に違いない (Conviction)',
        pattern: '[Neutre] + ばかりか、～も ／ [Neutre] + に違いない（に違いありません）',
        explanation:
          'ばかりか élargit de A vers un élément B encore plus frappant. に違いない conclut un raisonnement avec assurance.',
        examples: [
          { jp: 'この 経験は 将来 役に 立つに 違いない。', reading: 'この けいけんは しょうらい やくに たつに ちがいない。', romaji: 'Kono keiken wa shourai yaku ni tatsu ni chigainai.', fr: 'Cette expérience sera à coup sûr utile à l’avenir.' },
        ],
      },
    ],
    vocab: [
      { id: 'lv-b2-4-1', jp: '興味深い', reading: 'きょうみぶかい', romaji: 'kyoumibukai', fr: 'passionnant / très intéressant', level: 'B2', category: 'Appréciation', exampleJp: '非常に興味深い調査結果だ。', exampleReading: 'ひじょうにきょうみぶかいちょうさけっかだ。', exampleFr: 'C’est un résultat d’enquête extrêmement intéressant.' },
      { id: 'lv-b2-4-2', jp: '伝統工芸', reading: 'でんとうこうげい', romaji: 'dentou kougei', fr: 'artisanat traditionnel', level: 'B2', category: 'Culture', exampleJp: '伝統工芸を守る職人が減っている。', exampleReading: 'でんとうこうげいをまもるしょくにんがへっている。', exampleFr: 'Le nombre d’artisans perpétuant les métiers traditionnels diminue.' },
      { id: 'lv-b2-4-3', jp: '普及', reading: 'ふきゅう', romaji: 'fukyuu', fr: 'diffusion / généralisation', level: 'B2', category: 'Société', exampleJp: '電子書籍の普及が進んでいる。', exampleReading: 'でんししょせきのふきゅうがすすんでいる。', exampleFr: 'La diffusion du livre numérique progresse.' },
      { id: 'lv-b2-4-4', jp: '関心', reading: 'かんしん', romaji: 'kanshin', fr: 'intérêt (pour un domaine)', level: 'B2', category: 'Société', exampleJp: '環境問題に関心を持つ若者が多い。', exampleReading: 'かんきょうもんだいにかんしんをもつわかものがおおい。', exampleFr: 'Beaucoup de jeunes s’intéressent aux enjeux écologiques.' },
      { id: 'lv-b2-4-5', jp: '相互理解', reading: 'そうごりかい', romaji: 'sougo rikai', fr: 'compréhension mutuelle', level: 'B2', category: 'Culture', exampleJp: '言葉を通じて相互理解を深める。', exampleReading: 'ことばをつうじてそうごりかいをふかめる。', exampleFr: 'Approfondir la compréhension mutuelle par la langue.' },
      { id: 'lv-b2-4-6', jp: '深まる', reading: 'ふかまる', romaji: 'fukamaru', fr: 's’approfondir (intrans.)', level: 'B2', category: 'Évolution', exampleJp: '議論を通じて理解が深まった。', exampleReading: 'ぎろんをつうじてりかいがふかまった。', exampleFr: 'La compréhension s’est approfondie à travers le débat.' },
    ],
    quiz: [
      {
        id: 'qz-b2-4-1',
        question: 'Complétez : « 富士山（　）、日本には 美しい 山が 多い。 »',
        options: ['に伴って', 'をはじめ', 'ばかりか', 'にもかかわらず'],
        correctIndex: 1,
        explanation: '富士山をはじめ = « À commencer par le mont Fuji, il y a beaucoup de belles montagnes au Japon. »',
      },
      {
        id: 'qz-b2-4-2',
        question: 'Quel connecteur relie deux phénomènes qui évoluent ensemble (« Avec la hausse de…, … augmente aussi ») ?',
        options: ['～に伴って', '～おかげで', '～わけではない', '～とは限らない'],
        correctIndex: 0,
        explanation: '～に伴って décrit une évolution corrélée ou concomitante.',
      },
      {
        id: 'qz-b2-4-3',
        question: 'Que signifie « A ばかりか B も » ?',
        options: ['À cause de A, pas B', 'Non seulement A, mais en plus B', 'Plutôt A que B', 'Malgré A, sans B'],
        correctIndex: 1,
        explanation: '～ばかりか…も exprime une gradation (« non seulement… mais encore »).',
      },
      {
        id: 'qz-b2-4-4',
        question: 'Quel est le sens de « 深まるに 違いありません » ?',
        options: ['Ne peut pas s’approfondir', 'S’approfondira sans aucun doute', 'A peut-être déjà commencé', 'Est interdit d’approfondir'],
        correctIndex: 1,
        explanation: '～に違いない / ～に違いありません exprime une certitude très forte.',
      },
    ],
  },
]
