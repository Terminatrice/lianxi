/* ---------- Vocabulaire officiel des leçons du manuel ----------
   Demande de Daphnée (2026-11-11) : « analyse les supports de cours sur Google
   Drive pour bien rajouter tous les mots de chaque séance ». Listes relevées
   sur les diapositives 词汇 des supports « HSK标准教程3 第N课课件 » du dossier
   Drive « Chinois » : ce sont les mots nouveaux que le manuel introduit dans
   chaque leçon, dans l'ordre des diapositives.
   Les leçons 3 et 7 n'ont pas de support sur le Drive : la leçon 3 garde les
   mots déjà rangés dans son thème, la leçon 7 reprend les mots de la séance du
   2026-11-01 qui l'a révisée (intérêt, heure, durée).
   Ces listes vivent dans les sources et non dans vocab/*.json parce que
   l'ingestion automatique régénère les données chaque matin : elles survivent
   ainsi au prochain build. Elles servent à deux choses :
   - la révision d'une leçon (onglet Cours) prend tous ses mots, même ceux déjà
     rangés ailleurs (音乐 vu en HSK 1 reste un mot de la leçon 6 du HSK 3) ;
   - un mot sans leçon (thème « à venir » ou vide) est rangé dans la première
     leçon du manuel qui l'introduit (themeManuel, appelé par mergeEmbed). Un
     mot déjà rangé dans une leçon, ou dans Expressions, garde son thème. */
/* DONNÉES SEULEMENT (2026-12-17) : l'import du matin écrit ce fichier après avoir lu
   des documents de tiers. Le build refuse tout ce qui n'est pas un commentaire ou
   « const NOM = (du JSON); ». Le code qui exploite ces listes est dans
   02-lecons-outils.js, que l'import ne peut pas modifier. */
const LECONS_MANUEL = {
  "HSK 3 · L1": ["周末", "打算", "啊", "跟", "一直", "游戏", "作业", "着急", "复习", "南方", "北方", "面包", "带", "地图", "搬"],
  "HSK 3 · L2": ["腿", "疼", "脚", "树", "容易", "难", "太太", "秘书", "经理", "办公室", "辆", "楼", "拿", "把", "伞", "胖", "其实", "瘦"],
  "HSK 3 · L4": ["比赛", "照片", "年级", "又", "聪明", "热情", "努力", "总是", "回答", "站", "饿", "超市", "蛋糕", "年轻", "认真", "客人"],
  "HSK 3 · L5": ["发烧", "为", "照顾", "用", "感冒", "季节", "当然", "春天", "草", "夏天", "裙子", "最近", "越"],
  "HSK 3 · L6": ["眼镜", "突然", "离开", "清楚", "刚才", "帮忙", "特别", "讲", "明白", "锻炼", "音乐", "公园", "聊天", "睡着", "更"],
  "HSK 3 · L7": ["有意思", "差", "一刻", "多久", "多长时间", "迟到", "接"],
  "HSK 3 · L8": ["又", "满意", "电梯", "层", "害怕", "熊猫", "见面", "安静", "可乐", "一会儿", "马上", "洗手间", "老", "几乎", "变化", "健康", "重要"],
  "HSK 3 · L9": ["中文", "班", "一样", "最后", "放心", "一定", "担心", "比较", "了解", "先", "中间", "参加", "影响"],
  "HSK 3 · L10": ["个子", "矮", "历史", "体育", "数学", "方便", "自行车", "骑", "旧", "换", "地方", "中介", "主要", "环境", "附近"],
  "HSK 3 · L11": ["图书馆", "借", "词典", "还", "灯", "会议", "结束", "忘记", "空调", "关", "地铁", "双", "筷子", "啤酒", "口", "瓶子", "笔记本", "电脑", "电子邮件", "习惯"],
  "HSK 3 · L12": ["太阳", "西", "生气", "行李箱", "自己", "包", "发现", "护照", "起飞", "司机", "教", "画", "需要", "黑板"],
  "HSK 3 · L13": ["终于", "爷爷", "礼物", "奶奶", "遇到", "一边", "过去", "一般", "愿意", "起来", "应该", "生活", "校长", "坏", "经常"],
  "HSK 3 · L14": ["打扫", "干净", "然后", "冰箱", "洗澡", "节目", "月亮", "像", "盘子", "刮风", "叔叔", "阿姨", "故事", "声音", "菜单", "简单", "香蕉"],
  "HSK 3 · L15": ["留学", "水平", "提高", "练习", "完成", "句子", "其他", "发", "要求", "注意", "上网", "除了", "新闻", "花", "极", "节日", "举行", "世界", "街道", "各", "文化"],
  "HSK 3 · L16": ["城市", "如果", "认为", "皮鞋", "帽子", "长", "可爱", "米", "公斤", "鼻子", "头发", "检查", "刷牙", "关系", "别人", "词语"],
  "HSK 3 · L17": ["请假", "一共", "邻居", "后来", "爱好", "办法", "饱", "为了", "决定", "选择", "冬天", "必须", "根据", "情况", "口", "渴"],
  "HSK 3 · L18": ["向", "万", "只", "嘴", "动物", "段", "不但", "有名", "同意", "相信", "关于", "机会", "国家", "种", "特点", "奇怪", "地"],
  "HSK 3 · L19": ["耳朵", "脸", "短", "马", "张", "位", "蓝", "秋天", "过", "鸟", "哭", "黄河", "船", "经过"],
};
/* Titres des leçons du HSK 3, tels qu'ils figurent en tête des supports
   (leçons 3 et 7 : titres du manuel, faute de support sur le Drive). */
const LECONS_TITRES = {
  "HSK 3 · L1": ["周末你有什么打算", "Qu'est-ce que tu as prévu ce week-end ?"],
  "HSK 3 · L2": ["他什么时候回来", "Quand est-ce qu'il revient ?"],
  "HSK 3 · L3": ["桌子上放着很多饮料", "Il y a plein de boissons sur la table"],
  "HSK 3 · L4": ["她总是笑着跟客人说话", "Elle parle toujours aux clients avec le sourire"],
  "HSK 3 · L5": ["我最近越来越胖了", "Je grossis de plus en plus ces temps-ci"],
  "HSK 3 · L6": ["怎么突然找不到了", "Pourquoi je ne le trouve plus tout d'un coup ?"],
  "HSK 3 · L7": ["我跟她都认识五年了", "Ça fait cinq ans qu'on se connaît, elle et moi"],
  "HSK 3 · L8": ["你去哪儿我就去哪儿", "Où tu vas, je vais"],
  "HSK 3 · L9": ["她的汉语说得跟中国人一样好", "Elle parle chinois aussi bien qu'une Chinoise"],
  "HSK 3 · L10": ["数学比历史难多了", "Les maths sont bien plus dures que l'histoire"],
  "HSK 3 · L11": ["别忘了把空调关了", "N'oublie pas d'éteindre la climatisation"],
  "HSK 3 · L12": ["把重要的东西放在我这儿吧", "Laisse-moi les choses importantes"],
  "HSK 3 · L13": ["我是走回来的", "Je suis rentré à pied"],
  "HSK 3 · L14": ["你把水果拿过来", "Apporte les fruits par ici"],
  "HSK 3 · L15": ["其他都没什么问题", "Tout le reste ne pose aucun problème"],
  "HSK 3 · L16": ["我现在累得下了班就想睡觉", "Je suis si fatigué que je veux dormir dès la sortie du travail"],
  "HSK 3 · L17": ["谁都有办法看好你的“病”", "Tout le monde a un moyen de soigner ta « maladie »"],
  "HSK 3 · L18": ["我相信他们会同意的", "Je suis sûre qu'ils seront d'accord"],
  "HSK 3 · L19": ["你没看出来吗", "Tu ne l'as pas reconnu ?"],
};
/* ---------- Expressions du début des supports (热身) ----------
   Demande de Daphnée (2026-11-14) : « je ne passe jamais en revue les
   expressions de début de support de cours ». Chaque support s'ouvre sur un
   dicton (« 你知道这句话的意思吗？ »). Ils deviennent des fiches du thème
   Expressions, révisées comme les autres dans la session générale, et chaque
   leçon les reprend dans sa page et dans « Réviser toute la leçon ».
   Trois existaient déjà dans vocab.json ; les six autres sont ajoutées ici,
   dans les sources pour survivre à l'ingestion (si la même fiche arrive par
   vocab.json, c'est elle qui l'emporte). Leçons 3 et 7 : pas de support.
   Depuis le 2026-12-03 (leçons 11 et suivantes), les fiches des dictons
   s'écrivent dans vocab.json (thème Expressions) : seule la liste par leçon
   ci-dessous reste à compléter ici, avec LECONS_MANUEL et LECONS_TITRES. Le
   build refuse une leçon du HSK 3 relevée dans vocab/supports.json et absente
   de LECONS_MANUEL. */
const LECONS_DICTONS = {
  "HSK 3 · L1": ["大考大玩，小考小玩"],
  "HSK 3 · L2": ["上山容易下山难"],
  "HSK 3 · L4": ["友谊第一，比赛第二"],
  "HSK 3 · L5": ["身体是革命的本钱", "药到病除"],
  "HSK 3 · L6": ["万事开头难"],
  "HSK 3 · L8": ["站得高，看得远"],
  "HSK 3 · L9": ["三人行，必有我师"],
  "HSK 3 · L10": ["不可同日而语"],
  "HSK 3 · L11": ["贵人多忘事"],
  "HSK 3 · L12": ["早睡早起身体好"],
  "HSK 3 · L13": ["礼轻情意重", "相濡以沫"],
  "HSK 3 · L14": ["有朋自远方来，不亦乐乎", "志同道合", "先到先得"],
  "HSK 3 · L15": ["一是一，二是二"],
  "HSK 3 · L17": ["早睡早起身体好"],
  "HSK 3 · L18": ["见怪不怪"],
  "HSK 3 · L19": ["女大十八变", "百闻不如一见"],
};
