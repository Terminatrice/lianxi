/* ---------- Phrases en escalier des leçons 7 à 14 du HSK 3 ----------
   Demande de Daphnée (2026-11-14) : remettre le bouton « phrases longues »
   dans l'onglet Cours. Les leçons 7 à 10 n'avaient aucune phrase en escalier
   (vocab/escaliers.json s'arrête à la leçon 6). Celles-ci reprennent les
   dialogues des supports du Drive (leçon 7 : phrases bâties sur son
   vocabulaire, faute de support). Les leçons 11 à 14 ont été ajoutées le
   2026-12-09 (demande de Daphnée : les dernières leçons n'avaient pas le
   bouton « Construire des phrases longues »), sur les phrases de
   02-phrases-supports.js. Même format que vocab/escaliers.json : les
   blocs dans l'ordre de la phrase finale, chaque étape est une phrase correcte,
   la dernière est la phrase visée.
   Gardées dans les sources pour survivre à l'ingestion automatique ; si une
   phrase de même id arrive un jour par vocab/escaliers.json, c'est elle qui
   l'emporte. */
const ESCALIERS_MANUEL = [
  { id: "manuel-l7-renshi-wu-nian", lecon: "HSK 3 · L7",
    blocs: [["我", "wǒ", "je", "QUI"], ["跟", "gēn", "avec", "AVEC QUI"], ["她", "tā", "elle", "AVEC QUI"], ["都", "dōu", "déjà", "DEGRÉ"],
      ["认识", "rènshi", "connaître", "ACTION"], ["五年", "wǔ nián", "cinq ans", "COMBIEN"], ["了", "le", "et ça continue", "FIN"]],
    etapes: [
      { hanzi: "我认识她。", pinyin: "wǒ rènshi tā.", fr: "Je la connais.", ajout: "Le noyau : QUI + 认识 rènshi + la personne." },
      { hanzi: "我认识她五年了。", pinyin: "wǒ rènshi tā wǔ nián le.", fr: "Ça fait cinq ans que je la connais.", ajout: "COMBIEN : la durée 五年 wǔ nián après le verbe et son objet, puis 了 le à la fin : ça dure depuis cinq ans et ça continue." },
      { hanzi: "我跟她都认识五年了。", pinyin: "wǒ gēn tā dōu rènshi wǔ nián le.", fr: "Ça fait déjà cinq ans qu'on se connaît, elle et moi.", ajout: "AVEC QUI : 跟她 gēn tā devant le verbe, qui n'a plus d'objet. 都 dōu ajoute « déjà » : cinq ans, c'est long." },
    ] },
  { id: "manuel-l7-cha-yi-ke", lecon: "HSK 3 · L7",
    blocs: [["现在", "xiànzài", "maintenant", "QUAND"], ["差", "chà", "moins", "QUAND"], ["一刻", "yí kè", "un quart d'heure", "QUAND"], ["八点", "bā diǎn", "huit heures", "QUAND"],
      ["我们", "wǒmen", "nous", "QUI"], ["要", "yào", "aller (bientôt)", "QUAND"], ["迟到", "chídào", "être en retard", "ACTION"], ["了", "le", "c'est imminent", "FIN"]],
    etapes: [
      { hanzi: "我们要迟到了。", pinyin: "wǒmen yào chídào le.", fr: "On va être en retard.", ajout: "Le noyau : 要…了 yào… le encadre le verbe : ça va arriver tout de suite." },
      { hanzi: "现在八点，我们要迟到了。", pinyin: "xiànzài bā diǎn, wǒmen yào chídào le.", fr: "Il est huit heures, on va être en retard.", ajout: "QUAND : l'heure en tête de phrase, 现在八点 xiànzài bā diǎn." },
      { hanzi: "现在差一刻八点，我们要迟到了。", pinyin: "xiànzài chà yí kè bā diǎn, wǒmen yào chídào le.", fr: "Il est huit heures moins le quart, on va être en retard.", ajout: "差一刻 chà yí kè se place AVANT l'heure : « il manque un quart d'heure pour huit heures »." },
    ] },
  { id: "manuel-l7-jichang-jie", lecon: "HSK 3 · L7",
    blocs: [["明天", "míngtiān", "demain", "QUAND"], ["我", "wǒ", "je", "QUI"], ["去", "qù", "aller", "ACTION"], ["机场", "jīchǎng", "l'aéroport", "OÙ"],
      ["接", "jiē", "chercher (quelqu'un)", "ACTION"], ["你", "nǐ", "toi", "QUOI"]],
    etapes: [
      { hanzi: "我接你。", pinyin: "wǒ jiē nǐ.", fr: "Je viens te chercher.", ajout: "Le noyau : 接 jiē, aller chercher quelqu'un qui arrive." },
      { hanzi: "我去机场接你。", pinyin: "wǒ qù jīchǎng jiē nǐ.", fr: "Je vais te chercher à l'aéroport.", ajout: "Deux verbes à la suite : d'abord le déplacement 去机场 qù jīchǎng, puis le but 接你 jiē nǐ." },
      { hanzi: "明天我去机场接你。", pinyin: "míngtiān wǒ qù jīchǎng jiē nǐ.", fr: "Demain, je vais te chercher à l'aéroport.", ajout: "QUAND : 明天 míngtiān en tête, ou juste après QUI." },
    ] },
  { id: "manuel-l8-you-zai-kan", lecon: "HSK 3 · L8",
    blocs: [["昨天", "zuótiān", "hier", "QUAND"], ["去看了看", "qù kàn le kàn", "suis allée voir", "ACTION"], ["今天", "jīntiān", "aujourd'hui", "QUAND"], ["又", "yòu", "de nouveau (c'est fait)", "COMMENT"],
      ["去看了看", "qù kàn le kàn", "suis allée voir", "ACTION"], ["明天", "míngtiān", "demain", "QUAND"], ["还要", "hái yào", "vais encore", "COMMENT"], ["再", "zài", "de nouveau (à venir)", "COMMENT"], ["去看看", "qù kànkan", "aller voir", "ACTION"]],
    etapes: [
      { hanzi: "昨天去看了看。", pinyin: "zuótiān qù kàn le kàn.", fr: "Hier, je suis allée voir.", ajout: "Le noyau : 看了看 kàn le kàn, « jeter un œil », avec 了 au milieu parce que c'est fait." },
      { hanzi: "昨天去看了看，今天又去看了看。", pinyin: "zuótiān qù kàn le kàn, jīntiān yòu qù kàn le kàn.", fr: "Hier je suis allée voir, aujourd'hui j'y suis retournée.", ajout: "又 yòu devant le verbe : on a RE-fait, c'est déjà arrivé." },
      { hanzi: "昨天去看了看，今天又去看了看，明天还要再去看看。", pinyin: "zuótiān qù kàn le kàn, jīntiān yòu qù kàn le kàn, míngtiān hái yào zài qù kànkan.", fr: "Hier je suis allée voir, aujourd'hui j'y suis retournée, et demain j'y retourne encore.", ajout: "Pour demain, 再 zài et non 又 : la répétition n'a pas encore eu lieu. 还要 hái yào se met devant 再." },
    ] },
  { id: "manuel-l8-mashang-huilai", lecon: "HSK 3 · L8",
    blocs: [["你", "nǐ", "tu", "QUI"], ["等", "děng", "attendre", "ACTION"], ["我", "wǒ", "moi", "QUOI"], ["一会儿", "yíhuìr", "un moment", "COMBIEN"],
      ["我", "wǒ", "je", "QUI"], ["马上", "mǎshàng", "tout de suite", "QUAND"], ["回来", "huílai", "revenir", "ACTION"]],
    etapes: [
      { hanzi: "我回来。", pinyin: "wǒ huílai.", fr: "Je reviens.", ajout: "Le noyau : QUI + 回来 huílai." },
      { hanzi: "我马上回来。", pinyin: "wǒ mǎshàng huílai.", fr: "Je reviens tout de suite.", ajout: "QUAND : 马上 mǎshàng juste devant le verbe." },
      { hanzi: "你等我一会儿，我马上回来。", pinyin: "nǐ děng wǒ yíhuìr, wǒ mǎshàng huílai.", fr: "Attends-moi un moment, je reviens tout de suite.", ajout: "COMBIEN de temps : 一会儿 yíhuìr se place APRÈS le verbe et son objet, 等我一会儿." },
    ] },
  { id: "manuel-l8-jihu-mei-bianhua", lecon: "HSK 3 · L8",
    blocs: [["快", "kuài", "presque", "COMBIEN"], ["五年", "wǔ nián", "cinq ans", "COMBIEN"], ["了", "le", "ça fait", "FIN"],
      ["你", "nǐ", "tu", "QUI"], ["几乎", "jīhū", "presque", "DEGRÉ"], ["没", "méi", "ne pas", "NÉGATION"], ["变化", "biànhuà", "changer", "ACTION"]],
    etapes: [
      { hanzi: "你没变化。", pinyin: "nǐ méi biànhuà.", fr: "Tu n'as pas changé.", ajout: "Le noyau : 没 méi devant 变化 biànhuà, puisqu'on parle de ce qui s'est passé." },
      { hanzi: "你几乎没变化。", pinyin: "nǐ jīhū méi biànhuà.", fr: "Tu n'as presque pas changé.", ajout: "DEGRÉ : 几乎 jīhū se met devant la négation." },
      { hanzi: "快五年了，你几乎没变化。", pinyin: "kuài wǔ nián le, nǐ jīhū méi biànhuà.", fr: "Ça fait presque cinq ans, et tu n'as presque pas changé.", ajout: "En tête, 快…了 kuài… le : « bientôt cinq ans »." },
    ] },
  { id: "manuel-l9-gen-zhongguoren", lecon: "HSK 3 · L9",
    blocs: [["她的", "tā de", "son", "QUI"], ["汉语", "Hànyǔ", "chinois", "QUOI"], ["说得", "shuō de", "parlé", "ACTION"], ["跟", "gēn", "comme", "COMMENT"],
      ["中国人", "Zhōngguó rén", "un Chinois", "COMMENT"], ["一样", "yíyàng", "pareil", "COMMENT"], ["好", "hǎo", "bien", "DEGRÉ"]],
    etapes: [
      { hanzi: "她说得很好。", pinyin: "tā shuō de hěn hǎo.", fr: "Elle parle très bien.", ajout: "Le noyau : verbe + 得 de + la manière." },
      { hanzi: "她的汉语说得很好。", pinyin: "tā de Hànyǔ shuō de hěn hǎo.", fr: "Elle parle très bien chinois.", ajout: "QUOI : la langue passe en tête, 她的汉语 tā de Hànyǔ, et le verbe suit." },
      { hanzi: "她的汉语说得跟中国人一样好。", pinyin: "tā de Hànyǔ shuō de gēn Zhōngguó rén yíyàng hǎo.", fr: "Elle parle chinois aussi bien qu'une Chinoise.", ajout: "跟…一样 gēn… yíyàng remplace 很 hěn, juste devant l'adjectif : « aussi bien que »." },
    ] },
  { id: "manuel-l9-shan-yue-gao", lecon: "HSK 3 · L9",
    blocs: [["山", "shān", "la montagne", "QUI"], ["越高", "yuè gāo", "plus elle est haute", "DEGRÉ"], ["路", "lù", "le chemin", "QUI"], ["越难走", "yuè nán zǒu", "plus il est dur", "DEGRÉ"],
      ["我", "wǒ", "je", "QUI"], ["也", "yě", "aussi", "LIEN"], ["越爬越冷", "yuè pá yuè lěng", "plus je grimpe, plus j'ai froid", "DEGRÉ"]],
    etapes: [
      { hanzi: "路很难走。", pinyin: "lù hěn nán zǒu.", fr: "Le chemin est difficile.", ajout: "Le noyau : 难走 nán zǒu, « difficile à parcourir »." },
      { hanzi: "山越高，路越难走。", pinyin: "shān yuè gāo, lù yuè nán zǒu.", fr: "Plus la montagne est haute, plus le chemin est difficile.", ajout: "越…越… yuè… yuè… : chaque 越 se place devant ce qui augmente, un dans chaque moitié." },
      { hanzi: "山越高，路越难走，我也越爬越冷。", pinyin: "shān yuè gāo, lù yuè nán zǒu, wǒ yě yuè pá yuè lěng.", fr: "Plus la montagne est haute, plus le chemin est dur, et plus je grimpe, plus j'ai froid.", ajout: "越 + verbe + 越 + adjectif : 越爬越冷 yuè pá yuè lěng, avec un seul sujet." },
    ] },
  { id: "manuel-l9-xiuxi-de-yue-duo", lecon: "HSK 3 · L9",
    blocs: [["他", "tā", "il", "QUI"], ["让", "ràng", "dire de", "ACTION"], ["我", "wǒ", "moi", "À QUI"], ["多", "duō", "davantage", "DEGRÉ"], ["休息", "xiūxi", "se reposer", "ACTION"],
      ["休息得", "xiūxi de", "se reposer", "ACTION"], ["越多", "yuè duō", "plus", "DEGRÉ"], ["好得", "hǎo de", "guérir", "ACTION"], ["越快", "yuè kuài", "plus vite", "DEGRÉ"]],
    etapes: [
      { hanzi: "他让我休息。", pinyin: "tā ràng wǒ xiūxi.", fr: "Il m'a dit de me reposer.", ajout: "Le noyau : 让 ràng + la personne + ce qu'elle doit faire." },
      { hanzi: "他让我多休息。", pinyin: "tā ràng wǒ duō xiūxi.", fr: "Il m'a dit de me reposer davantage.", ajout: "DEGRÉ : 多 duō DEVANT le verbe veut dire « faire davantage »." },
      { hanzi: "他让我多休息，休息得越多，好得越快。", pinyin: "tā ràng wǒ duō xiūxi, xiūxi de yuè duō, hǎo de yuè kuài.", fr: "Il m'a dit de me reposer davantage : plus je me repose, plus je guéris vite.", ajout: "Verbe + 得越 + adjectif, deux fois : 休息得越多，好得越快 xiūxi de yuè duō, hǎo de yuè kuài." },
    ] },
  { id: "manuel-l10-shuxue-lishi", lecon: "HSK 3 · L10",
    blocs: [["数学", "shùxué", "les maths", "QUI"], ["比", "bǐ", "que", "COMMENT"], ["历史", "lìshǐ", "l'histoire", "COMMENT"], ["难", "nán", "difficile", "DEGRÉ"], ["多了", "duō le", "beaucoup plus", "DEGRÉ"]],
    etapes: [
      { hanzi: "数学很难。", pinyin: "shùxué hěn nán.", fr: "Les maths, c'est difficile.", ajout: "Le noyau : QUI + 很 hěn + adjectif." },
      { hanzi: "数学比历史难。", pinyin: "shùxué bǐ lìshǐ nán.", fr: "Les maths sont plus difficiles que l'histoire.", ajout: "A 比 B + adjectif : 比历史 bǐ lìshǐ devant l'adjectif, et 很 disparaît." },
      { hanzi: "数学比历史难多了。", pinyin: "shùxué bǐ lìshǐ nán duō le.", fr: "Les maths sont bien plus difficiles que l'histoire.", ajout: "DEGRÉ : l'écart se met APRÈS l'adjectif, 难多了 nán duō le. Jamais 很 dans une phrase avec 比." },
    ] },
  { id: "manuel-l10-bi-make-da", lecon: "HSK 3 · L10",
    blocs: [["马可", "Mǎkě", "Marco", "QUI"], ["比", "bǐ", "que", "COMMENT"], ["我", "wǒ", "moi", "COMMENT"], ["高", "gāo", "grand", "DEGRÉ"],
      ["我", "wǒ", "je", "QUI"], ["比", "bǐ", "que", "COMMENT"], ["马可", "Mǎkě", "Marco", "COMMENT"], ["大", "dà", "âgé", "DEGRÉ"], ["两岁", "liǎng suì", "de deux ans", "COMBIEN"]],
    etapes: [
      { hanzi: "我比马可大。", pinyin: "wǒ bǐ Mǎkě dà.", fr: "Je suis plus âgé que Marco.", ajout: "Le noyau : A 比 B + adjectif ; 大 dà, pour l'âge, veut dire « plus vieux »." },
      { hanzi: "我比马可大两岁。", pinyin: "wǒ bǐ Mǎkě dà liǎng suì.", fr: "J'ai deux ans de plus que Marco.", ajout: "COMBIEN : l'écart chiffré se met APRÈS l'adjectif, 大两岁 dà liǎng suì." },
      { hanzi: "马可比我高，我比马可大两岁。", pinyin: "Mǎkě bǐ wǒ gāo, wǒ bǐ Mǎkě dà liǎng suì.", fr: "Marco est plus grand que moi, j'ai deux ans de plus que lui.", ajout: "Deux comparaisons qui se répondent, chacune avec son 比 bǐ." },
    ] },
  { id: "manuel-l10-meiyou-name-anjing", lecon: "HSK 3 · L10",
    blocs: [["学校", "xuéxiào", "l'école", "OÙ"], ["里边的", "lǐbian de", "de l'intérieur", "OÙ"], ["没有", "méiyǒu", "pas autant que", "NÉGATION"], ["学校", "xuéxiào", "l'école", "OÙ"],
      ["外边的", "wàibian de", "ceux de l'extérieur", "OÙ"], ["那么", "nàme", "aussi", "DEGRÉ"], ["安静", "ānjìng", "calme", "DEGRÉ"]],
    etapes: [
      { hanzi: "学校里边的很安静。", pinyin: "xuéxiào lǐbian de hěn ānjìng.", fr: "Ceux à l'intérieur de l'école sont très calmes.", ajout: "Le noyau : 的 de tout seul remplace le nom déjà connu (les logements)." },
      { hanzi: "学校里边的没有学校外边的安静。", pinyin: "xuéxiào lǐbian de méiyǒu xuéxiào wàibian de ānjìng.", fr: "Ceux à l'intérieur de l'école sont moins calmes que ceux à l'extérieur.", ajout: "A 没有 B + adjectif : la comparaison négative, 没有 méiyǒu à la place de 比 bǐ." },
      { hanzi: "学校里边的没有学校外边的那么安静。", pinyin: "xuéxiào lǐbian de méiyǒu xuéxiào wàibian de nàme ānjìng.", fr: "Ceux à l'intérieur de l'école ne sont pas aussi calmes que ceux à l'extérieur.", ajout: "那么 nàme devant l'adjectif : « pas AUSSI calme que »." },
    ] },
  { id: "manuel-l10-yi-liang-ge-xiaoshi", lecon: "HSK 3 · L10",
    blocs: [["我", "wǒ", "je", "QUI"], ["每天", "měitiān", "chaque jour", "QUAND"], ["学习", "xuéxí", "étudier", "ACTION"], ["一两个小时", "yì liǎng ge xiǎoshí", "une heure ou deux", "COMBIEN"], ["汉语", "Hànyǔ", "le chinois", "QUOI"]],
    etapes: [
      { hanzi: "我每天学习汉语。", pinyin: "wǒ měitiān xuéxí Hànyǔ.", fr: "J'étudie le chinois tous les jours.", ajout: "Le noyau : QUI + QUAND + verbe + QUOI." },
      { hanzi: "我每天学习两个小时汉语。", pinyin: "wǒ měitiān xuéxí liǎng ge xiǎoshí Hànyǔ.", fr: "J'étudie le chinois deux heures par jour.", ajout: "COMBIEN de temps : la durée se glisse entre le verbe et la matière, 学习两个小时汉语." },
      { hanzi: "我每天学习一两个小时汉语。", pinyin: "wǒ měitiān xuéxí yì liǎng ge xiǎoshí Hànyǔ.", fr: "J'étudie le chinois une heure ou deux par jour.", ajout: "Deux chiffres qui se suivent, 一两 yì liǎng, donnent une quantité approximative." },
    ] },
  { id: "manuel-l11-ba-kongtiao-guan", lecon: "HSK 3 · L11",
    blocs: [["会议", "huìyì", "la réunion", "QUAND"], ["结束", "jiéshù", "se terminer", "QUAND"], ["后", "hòu", "après", "QUAND"], ["别", "bié", "ne pas", "NÉGATION"], ["忘了", "wàng le", "oublier", "ACTION"],
      ["把", "bǎ", "(objet devant le verbe)", "LIEN"], ["空调", "kōngtiáo", "la climatisation", "QUOI"], ["关了", "guān le", "éteindre", "ACTION"]],
    etapes: [
      { hanzi: "把空调关了。", pinyin: "bǎ kōngtiáo guān le.", fr: "Éteins la climatisation.", ajout: "Le noyau : 把 bǎ place l'objet 空调 kōngtiáo devant le verbe, et le verbe garde 了 le : l'action est menée à terme." },
      { hanzi: "别忘了把空调关了。", pinyin: "bié wàng le bǎ kōngtiáo guān le.", fr: "N'oublie pas d'éteindre la climatisation.", ajout: "NÉGATION : 别忘了 bié wàng le se met AVANT 把 bǎ, jamais entre 把 et son objet." },
      { hanzi: "会议结束后，别忘了把空调关了。", pinyin: "huìyì jiéshù hòu, bié wàng le bǎ kōngtiáo guān le.", fr: "Une fois la réunion terminée, n'oublie pas d'éteindre la climatisation.", ajout: "QUAND : 会议结束后 huìyì jiéshù hòu, « une fois la réunion terminée », ouvre la phrase." },
    ] },
  { id: "manuel-l11-zuoyou-dianhua", lecon: "HSK 3 · L11",
    blocs: [["王经理", "Wáng jīnglǐ", "le directeur Wang", "QUI"], ["两点", "liǎng diǎn", "deux heures", "QUAND"], ["左右", "zuǒyòu", "environ", "QUAND"], ["来了", "lái le", "est arrivé", "ACTION"],
      ["个", "ge", "un", "COMBIEN"], ["电话", "diànhuà", "appel", "QUOI"]],
    etapes: [
      { hanzi: "王经理来了个电话。", pinyin: "Wáng jīnglǐ lái le ge diànhuà.", fr: "Le directeur Wang a appelé.", ajout: "Le noyau : 来了个电话 lái le ge diànhuà, « un appel est arrivé », avec 个 ge entre 了 le et le nom." },
      { hanzi: "王经理两点来了个电话。", pinyin: "Wáng jīnglǐ liǎng diǎn lái le ge diànhuà.", fr: "Le directeur Wang a appelé à deux heures.", ajout: "QUAND : l'heure 两点 liǎng diǎn se place devant le verbe." },
      { hanzi: "王经理两点左右来了个电话。", pinyin: "Wáng jīnglǐ liǎng diǎn zuǒyòu lái le ge diànhuà.", fr: "Le directeur Wang a appelé vers deux heures.", ajout: "左右 zuǒyòu se colle APRÈS l'heure : 两点左右 liǎng diǎn zuǒyòu, « vers deux heures »." },
    ] },
  { id: "manuel-l11-hai-cha-kuaizi", lecon: "HSK 3 · L11",
    blocs: [["这里", "zhèlǐ", "ici", "OÙ"], ["还差", "hái chà", "il manque encore", "ACTION"], ["一双", "yì shuāng", "une paire", "COMBIEN"], ["筷子", "kuàizi", "de baguettes", "QUOI"],
      ["你", "nǐ", "toi", "QUI"], ["去拿", "qù ná", "aller chercher", "ACTION"], ["一下", "yíxià", "un instant", "COMBIEN"]],
    etapes: [
      { hanzi: "还差一双筷子。", pinyin: "hái chà yì shuāng kuàizi.", fr: "Il manque encore une paire de baguettes.", ajout: "Le noyau : 还差 hái chà + la quantité qui manque, ici 一双 yì shuāng, le classificateur des paires." },
      { hanzi: "这里还差一双筷子。", pinyin: "zhèlǐ hái chà yì shuāng kuàizi.", fr: "Ici, il manque encore une paire de baguettes.", ajout: "OÙ : 这里 zhèlǐ en tête de phrase, comme point de départ." },
      { hanzi: "这里还差一双筷子，你去拿一下。", pinyin: "zhèlǐ hái chà yì shuāng kuàizi, nǐ qù ná yíxià.", fr: "Il manque une paire de baguettes ici, va en chercher.", ajout: "Une seconde phrase donne la suite : 去拿 qù ná, « aller chercher », et 一下 yíxià adoucit la demande." },
    ] },
  { id: "manuel-l11-xiguan-diannao", lecon: "HSK 3 · L11",
    blocs: [["我", "wǒ", "je", "QUI"], ["已经", "yǐjīng", "déjà", "DEGRÉ"], ["习惯", "xíguàn", "être habitué à", "ACTION"], ["用电脑", "yòng diànnǎo", "avec l'ordinateur", "COMMENT"],
      ["学习", "xuéxí", "étudier", "ACTION"], ["和", "hé", "et", "LIEN"], ["工作", "gōngzuò", "travailler", "ACTION"], ["了", "le", "c'est acquis", "FIN"]],
    etapes: [
      { hanzi: "我习惯用电脑。", pinyin: "wǒ xíguàn yòng diànnǎo.", fr: "Je suis habitué à utiliser l'ordinateur.", ajout: "Le noyau : 习惯 xíguàn + ce à quoi on est habitué, ici le verbe 用电脑 yòng diànnǎo." },
      { hanzi: "我习惯用电脑学习和工作。", pinyin: "wǒ xíguàn yòng diànnǎo xuéxí hé gōngzuò.", fr: "Je suis habitué à étudier et à travailler sur ordinateur.", ajout: "Deux verbes reliés par 和 hé : 学习和工作 xuéxí hé gōngzuò, après 用电脑 yòng diànnǎo, « avec l'ordinateur »." },
      { hanzi: "我已经习惯用电脑学习和工作了。", pinyin: "wǒ yǐjīng xíguàn yòng diànnǎo xuéxí hé gōngzuò le.", fr: "Je suis déjà habitué à étudier et à travailler sur ordinateur.", ajout: "已经 yǐjīng devant 习惯 xíguàn et 了 le à la fin : l'habitude est déjà prise." },
    ] },
  { id: "manuel-l12-hen-rongyi-jiu-zhaodao", lecon: "HSK 3 · L12",
    blocs: [["我", "wǒ", "je", "QUI"], ["很容易", "hěn róngyì", "très facilement", "COMMENT"], ["就", "jiù", "tout de suite", "DEGRÉ"], ["找到了", "zhǎodào le", "ai trouvé", "ACTION"], ["他的家", "tā de jiā", "sa maison", "QUOI"]],
    etapes: [
      { hanzi: "我找到了他的家。", pinyin: "wǒ zhǎodào le tā de jiā.", fr: "J'ai trouvé sa maison.", ajout: "Le noyau : QUI + 找到了 zhǎodào le + ce qu'on trouve." },
      { hanzi: "我就找到了他的家。", pinyin: "wǒ jiù zhǎodào le tā de jiā.", fr: "J'ai trouvé sa maison tout de suite.", ajout: "就 jiù se met juste devant le verbe : ça s'est fait vite, sans détour." },
      { hanzi: "我很容易就找到了他的家。", pinyin: "wǒ hěn róngyì jiù zhǎodào le tā de jiā.", fr: "J'ai trouvé sa maison très facilement.", ajout: "COMMENT : 很容易 hěn róngyì se place avant 就 jiù, qui reste collé au verbe." },
    ] },
  { id: "manuel-l12-lai-jichang-cai-faxian", lecon: "HSK 3 · L12",
    blocs: [["来机场的路上", "lái jīchǎng de lùshang", "sur le chemin de l'aéroport", "QUAND"], ["我", "wǒ", "je", "QUI"], ["才", "cái", "seulement alors", "DEGRÉ"], ["发现", "fāxiàn", "m'apercevoir", "ACTION"],
      ["忘记", "wàngjì", "avoir oublié", "ACTION"], ["带", "dài", "emporter", "ACTION"], ["护照", "hùzhào", "le passeport", "QUOI"], ["了", "le", "c'est fait", "FIN"]],
    etapes: [
      { hanzi: "我忘记带护照了。", pinyin: "wǒ wàngjì dài hùzhào le.", fr: "J'ai oublié d'emporter mon passeport.", ajout: "Le noyau : 忘记 wàngjì + le verbe oublié, ici 带 dài, et 了 le à la fin." },
      { hanzi: "我才发现忘记带护照了。", pinyin: "wǒ cái fāxiàn wàngjì dài hùzhào le.", fr: "Je viens seulement de m'apercevoir que j'ai oublié mon passeport.", ajout: "才 cái devant 发现 fāxiàn : la prise de conscience arrive tard, plus tard que prévu." },
      { hanzi: "来机场的路上我才发现忘记带护照了。", pinyin: "lái jīchǎng de lùshang wǒ cái fāxiàn wàngjì dài hùzhào le.", fr: "C'est seulement en route vers l'aéroport que je me suis aperçu que j'avais oublié mon passeport.", ajout: "QUAND : 来机场的路上 lái jīchǎng de lùshang, « sur le chemin de l'aéroport », ouvre la phrase et dit à quel moment 才 cái s'applique." },
    ] },
  { id: "manuel-l12-ba-zhaopian-fang-zai", lecon: "HSK 3 · L12",
    blocs: [["我", "wǒ", "je", "QUI"], ["把", "bǎ", "(objet devant le verbe)", "LIEN"], ["照片", "zhàopiàn", "la photo", "QUOI"], ["放", "fàng", "mettre", "ACTION"], ["在你包里", "zài nǐ bāo li", "dans ton sac", "OÙ"], ["了", "le", "c'est fait", "FIN"]],
    etapes: [
      { hanzi: "我把照片放了。", pinyin: "wǒ bǎ zhàopiàn fàng le.", fr: "J'ai mis la photo.", ajout: "Le noyau : 把 bǎ + l'objet 照片 zhàopiàn + le verbe 放 fàng + 了 le." },
      { hanzi: "我把照片放在包里了。", pinyin: "wǒ bǎ zhàopiàn fàng zài bāo li le.", fr: "J'ai mis la photo dans le sac.", ajout: "OÙ : 在包里 zài bāo li se colle APRÈS le verbe 放 fàng : avec 把, le lieu d'arrivée suit toujours le verbe." },
      { hanzi: "我把照片放在你包里了。", pinyin: "wǒ bǎ zhàopiàn fàng zài nǐ bāo li le.", fr: "J'ai mis la photo dans ton sac.", ajout: "你 nǐ précise le sac : 你包里 nǐ bāo li, « dans ton sac »." },
    ] },
  { id: "manuel-l12-ba-shu-dai-gei", lecon: "HSK 3 · L12",
    blocs: [["你", "nǐ", "toi", "QUI"], ["帮我", "bāng wǒ", "aide-moi (à ma place)", "À QUI"], ["把", "bǎ", "(objet devant le verbe)", "LIEN"], ["这本书", "zhè běn shū", "ce livre", "QUOI"], ["带", "dài", "apporter", "ACTION"], ["给小刚", "gěi Xiǎogāng", "à Xiaogang", "À QUI"]],
    etapes: [
      { hanzi: "把书带给小刚。", pinyin: "bǎ shū dài gěi Xiǎogāng.", fr: "Apporte le livre à Xiaogang.", ajout: "Le noyau : 把 bǎ + l'objet + 带给 dài gěi + la personne qui reçoit : 给 gěi suit le verbe et introduit le destinataire." },
      { hanzi: "把这本书带给小刚。", pinyin: "bǎ zhè běn shū dài gěi Xiǎogāng.", fr: "Apporte ce livre à Xiaogang.", ajout: "QUOI : 这本书 zhè běn shū, avec le classificateur 本 běn, précise de quel livre il s'agit." },
      { hanzi: "你帮我把这本书带给小刚。", pinyin: "nǐ bāng wǒ bǎ zhè běn shū dài gěi Xiǎogāng.", fr: "Apporte ce livre à Xiaogang de ma part, s'il te plaît.", ajout: "À QUI : 你帮我 nǐ bāng wǒ, « rends-moi service », se place avant 把 bǎ et rend la demande polie." },
    ] },
  { id: "manuel-l13-pao-hui-jia-qu", lecon: "HSK 3 · L13",
    blocs: [["她", "tā", "elle", "QUI"], ["现在", "xiànzài", "en ce moment", "QUAND"], ["跑回家去", "pǎo huí jiā qu", "rentre en courant chez elle", "ACTION"], ["拿", "ná", "prendre", "ACTION"], ["雨伞", "yǔsǎn", "un parapluie", "QUOI"], ["了", "le", "c'est en train", "FIN"]],
    etapes: [
      { hanzi: "她回家拿雨伞了。", pinyin: "tā huí jiā ná yǔsǎn le.", fr: "Elle est rentrée chercher un parapluie.", ajout: "Le noyau : 回家 huí jiā, puis le but 拿雨伞 ná yǔsǎn, deux verbes à la suite." },
      { hanzi: "她跑回家去拿雨伞了。", pinyin: "tā pǎo huí jiā qu ná yǔsǎn le.", fr: "Elle a couru chez elle chercher un parapluie.", ajout: "跑 pǎo + 回 huí + 去 qu : le lieu 家 jiā se glisse ENTRE 回 huí et 去 qu." },
      { hanzi: "她现在跑回家去拿雨伞了。", pinyin: "tā xiànzài pǎo huí jiā qu ná yǔsǎn le.", fr: "Elle est en train de courir chez elle chercher un parapluie.", ajout: "QUAND : 现在 xiànzài juste après QUI, pour situer l'action maintenant." },
    ] },
  { id: "manuel-l13-mai-huilai-de", lecon: "HSK 3 · L13",
    blocs: [["都", "dōu", "tout", "DEGRÉ"], ["是", "shì", "c'est", "LIEN"], ["从", "cóng", "de", "OÙ"], ["那边的", "nàbiān de", "de là-bas", "OÙ"], ["商店", "shāngdiàn", "le magasin", "OÙ"], ["买回来", "mǎi huílai", "acheté et rapporté", "ACTION"], ["的", "de", "(insiste sur l'origine)", "FIN"]],
    etapes: [
      { hanzi: "都是买回来的。", pinyin: "dōu shì mǎi huílai de.", fr: "Tout a été acheté et rapporté.", ajout: "Le noyau : 是…的 shì… de met en avant la manière dont c'est arrivé : 买回来 mǎi huílai, « acheté et rapporté »." },
      { hanzi: "都是从商店买回来的。", pinyin: "dōu shì cóng shāngdiàn mǎi huílai de.", fr: "Tout vient du magasin.", ajout: "OÙ : 从商店 cóng shāngdiàn, « depuis le magasin », se place entre 是 shì et le verbe." },
      { hanzi: "都是从那边的商店买回来的。", pinyin: "dōu shì cóng nàbiān de shāngdiàn mǎi huílai de.", fr: "Tout vient du magasin là-bas.", ajout: "那边的 nàbiān de précise lequel : « celui de là-bas », devant le nom 商店 shāngdiàn." },
    ] },
  { id: "manuel-l13-yibian-he-kafei", lecon: "HSK 3 · L13",
    blocs: [["他们", "tāmen", "ils", "QUI"], ["一边", "yìbiān", "en même temps", "COMMENT"], ["喝咖啡", "hē kāfēi", "boire du café", "ACTION"], ["一边", "yìbiān", "en même temps", "COMMENT"], ["说了些", "shuō le xiē", "ont parlé de", "ACTION"], ["过去的事", "guòqù de shì", "choses du passé", "QUOI"]],
    etapes: [
      { hanzi: "他们说了些过去的事。", pinyin: "tāmen shuō le xiē guòqù de shì.", fr: "Ils ont parlé de choses du passé.", ajout: "Le noyau : 说了些 shuō le xiē + 过去的事 guòqù de shì, « quelques choses du passé »." },
      { hanzi: "他们喝了咖啡，说了些过去的事。", pinyin: "tāmen hē le kāfēi, shuō le xiē guòqù de shì.", fr: "Ils ont bu un café, puis ont parlé de choses du passé.", ajout: "Une première action 喝了咖啡 hē le kāfēi s'ajoute : ici les deux actions se suivent, l'une après l'autre." },
      { hanzi: "他们一边喝咖啡一边说了些过去的事。", pinyin: "tāmen yìbiān hē kāfēi yìbiān shuō le xiē guòqù de shì.", fr: "Ils ont bu du café en parlant de choses du passé.", ajout: "一边 yìbiān devant CHAQUE verbe : les deux actions se font en même temps, et le 了 de 喝了 disparaît." },
    ] },
  { id: "manuel-l13-bu-mingbai-yisi", lecon: "HSK 3 · L13",
    blocs: [["我", "wǒ", "je", "QUI"], ["还是", "háishi", "toujours", "DEGRÉ"], ["不", "bù", "ne pas", "NÉGATION"], ["明白", "míngbai", "comprendre", "ACTION"], ["你的意思", "nǐ de yìsi", "ce que tu veux dire", "QUOI"]],
    etapes: [
      { hanzi: "我不明白。", pinyin: "wǒ bù míngbai.", fr: "Je ne comprends pas.", ajout: "Le noyau : 不 bù devant le verbe 明白 míngbai." },
      { hanzi: "我不明白你的意思。", pinyin: "wǒ bù míngbai nǐ de yìsi.", fr: "Je ne comprends pas ce que tu veux dire.", ajout: "QUOI : 你的意思 nǐ de yìsi, « ton sens », sert d'objet après le verbe : 意思 yìsi, ici, c'est ce que quelqu'un veut dire." },
      { hanzi: "我还是不明白你的意思。", pinyin: "wǒ háishi bù míngbai nǐ de yìsi.", fr: "Je ne comprends toujours pas ce que tu veux dire.", ajout: "DEGRÉ : 还是 háishi se place avant la négation 不 bù : « toujours pas »." },
    ] },
  { id: "manuel-l14-xian-zuo-zuoye", lecon: "HSK 3 · L14",
    blocs: [["我", "wǒ", "je", "QUI"], ["先", "xiān", "d'abord", "QUAND"], ["做作业", "zuò zuòyè", "faire mes devoirs", "ACTION"], ["然后", "ránhòu", "ensuite", "QUAND"], ["再", "zài", "puis", "QUAND"], ["吃饭", "chī fàn", "manger", "ACTION"]],
    etapes: [
      { hanzi: "我先做作业。", pinyin: "wǒ xiān zuò zuòyè.", fr: "Je fais d'abord mes devoirs.", ajout: "Le noyau : 先 xiān devant le verbe annonce la première action." },
      { hanzi: "我先做作业，然后吃饭。", pinyin: "wǒ xiān zuò zuòyè, ránhòu chī fàn.", fr: "Je fais d'abord mes devoirs, ensuite je mange.", ajout: "La seconde action arrive dans une nouvelle partie de phrase, introduite par 然后 ránhòu, « ensuite »." },
      { hanzi: "我先做作业，然后再吃饭。", pinyin: "wǒ xiān zuò zuòyè, ránhòu zài chī fàn.", fr: "Je fais d'abord mes devoirs, et seulement ensuite je mange.", ajout: "再 zài se glisse après 然后 ránhòu, juste devant le verbe : « puis, une fois cela terminé »." },
    ] },
  { id: "manuel-l14-ba-fan-zuo-hao", lecon: "HSK 3 · L14",
    blocs: [["妈妈", "māma", "maman", "QUI"], ["还没", "hái méi", "pas encore", "NÉGATION"], ["把", "bǎ", "(objet devant le verbe)", "LIEN"], ["饭", "fàn", "le repas", "QUOI"], ["做好", "zuò hǎo", "préparer jusqu'au bout", "RÉSULTAT"], ["呢", "ne", "toujours en cours", "FIN"]],
    etapes: [
      { hanzi: "妈妈做饭。", pinyin: "māma zuò fàn.", fr: "Maman fait la cuisine.", ajout: "Le noyau : QUI + 做饭 zuò fàn, une action simple." },
      { hanzi: "妈妈把饭做好了。", pinyin: "māma bǎ fàn zuò hǎo le.", fr: "Maman a fini de préparer le repas.", ajout: "把 bǎ amène l'objet 饭 fàn devant le verbe, et 好 hǎo après 做 zuò dit le résultat : c'est prêt." },
      { hanzi: "妈妈还没把饭做好呢。", pinyin: "māma hái méi bǎ fàn zuò hǎo ne.", fr: "Maman n'a pas encore fini de préparer le repas.", ajout: "NÉGATION : 还没 hái méi se place AVANT 把 bǎ, et 呢 ne remplace 了 le : ce n'est pas encore fini." },
    ] },
  { id: "manuel-l14-ba-qianbi-na-chulai", lecon: "HSK 3 · L14",
    blocs: [["请", "qǐng", "s'il vous plaît", "COMMENT"], ["同学们", "tóngxuémen", "les élèves", "QUI"], ["把", "bǎ", "(objet devant le verbe)", "LIEN"], ["铅笔", "qiānbǐ", "le crayon", "QUOI"], ["拿出来", "ná chūlai", "sortir", "RÉSULTAT"]],
    etapes: [
      { hanzi: "把铅笔拿出来。", pinyin: "bǎ qiānbǐ ná chūlai.", fr: "Sortez le crayon.", ajout: "Le noyau : 把 bǎ + 铅笔 qiānbǐ + 拿出来 ná chūlai, un verbe suivi de sa direction : 出来 chūlai dit « vers l'extérieur »." },
      { hanzi: "请把铅笔拿出来。", pinyin: "qǐng bǎ qiānbǐ ná chūlai.", fr: "Sortez le crayon, s'il vous plaît.", ajout: "COMMENT : 请 qǐng devant 把 bǎ rend la consigne polie." },
      { hanzi: "请同学们把铅笔拿出来。", pinyin: "qǐng tóngxuémen bǎ qiānbǐ ná chūlai.", fr: "Sortez vos crayons, s'il vous plaît.", ajout: "QUI : 同学们 tóngxuémen, « les élèves », se place entre 请 qǐng et 把 bǎ pour dire à qui on s'adresse." },
    ] },
  { id: "manuel-l14-qu-ba-dianshi-guan", lecon: "HSK 3 · L14",
    blocs: [["你", "nǐ", "toi", "QUI"], ["先", "xiān", "d'abord", "QUAND"], ["等一下", "děng yíxià", "attends un instant", "ACTION"], ["我", "wǒ", "je", "QUI"], ["去", "qù", "aller", "ACTION"], ["把", "bǎ", "(objet devant le verbe)", "LIEN"], ["电视", "diànshì", "la télé", "QUOI"], ["关了", "guān le", "éteindre", "ACTION"]],
    etapes: [
      { hanzi: "我把电视关了。", pinyin: "wǒ bǎ diànshì guān le.", fr: "J'éteins la télé.", ajout: "Le noyau : 把 bǎ place l'objet 电视 diànshì devant le verbe 关了 guān le." },
      { hanzi: "我去把电视关了。", pinyin: "wǒ qù bǎ diànshì guān le.", fr: "Je vais éteindre la télé.", ajout: "去 qù se place AVANT 把 bǎ : « aller faire » quelque chose, puis la construction en 把." },
      { hanzi: "你先等一下，我去把电视关了。", pinyin: "nǐ xiān děng yíxià, wǒ qù bǎ diànshì guān le.", fr: "Attends un instant, je vais éteindre la télé.", ajout: "Une première demande s'ajoute : 你先等一下 nǐ xiān děng yíxià, avec 先 xiān, « d'abord », et 一下 yíxià pour adoucir." },
    ] },
];
{
  const ids = new Set(EMBED_ESCALIERS.map(e => e.id));
  ESCALIERS_MANUEL.forEach(e => { if (!ids.has(e.id)) EMBED_ESCALIERS.push(e); });
}
