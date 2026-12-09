/* 韩梓桐的单词学习工坊 —— 词根词缀知识库
 * 参考借鉴：英语词根词缀字典思路 + ECDICT(github.com/skywind3000/ecdict) 词频与词形变化思路
 */

// ============ 前缀库 ============
const PREFIXES = [
  {
    "id": "pro",
    "p": "pro-",
    "src": "拉丁语 pro = 向前、在前",
    "mean": "向前；提前；赞成",
    "core": "\"往前走\"的方向感",
    "variants": [
      "在普通字母前保持 pro",
      "无特殊变体（相对稳定）"
    ],
    "ex": [
      "process",
      "produce",
      "progress",
      "protect"
    ],
    "emoji": "➡️"
  },
  {
    "id": "re",
    "p": "re-",
    "src": "拉丁语 re = 回、再、又",
    "mean": "回；再次；相反",
    "core": "\"回头/再来一次\"",
    "variants": [
      "在元音前有时写作 re-（如 reuse），偶尔为 rhe-（极少，不用记）"
    ],
    "ex": [
      "return",
      "review",
      "rebuild",
      "recall"
    ],
    "emoji": "🔄"
  },
  {
    "id": "in",
    "p": "in-/im-/il-/ir-",
    "src": "拉丁语 in = 不；或 = 进入、向内",
    "mean": "不（否定）；或：进入、向内",
    "core": "两种身份：①否定\"不\"；②\"进到里面\"",
    "variants": [
      "在 p、b、m 前变 im：impossible, important, impatient",
      "在 l 前变 il：illegal",
      "在 r 前变 ir：irregular",
      "其他字母前保持 in：inactive, incomplete"
    ],
    "ex": [
      "important",
      "impossible",
      "indoor",
      "inform"
    ],
    "emoji": "🚪"
  },
  {
    "id": "ex",
    "p": "ex-/e-/ef-",
    "src": "拉丁语 ex = 向外",
    "mean": "向外；出；以前的",
    "core": "\"从里往外出来\"",
    "variants": [
      "在 c、s、p 等清辅音前常弱化为 e-：exit, elect, expire",
      "在 f 前变 ef-：effect"
    ],
    "ex": [
      "exit",
      "export",
      "exchange",
      "exam"
    ],
    "emoji": "📤"
  },
  {
    "id": "sub",
    "p": "sub-/suc-/suf-/sup-",
    "src": "拉丁语 sub = 在下面",
    "mean": "下；次；低于",
    "core": "\"在底下/次一等\"",
    "variants": [
      "在 c 前变 suc：succeed",
      "在 f 前变 suf：suffer",
      "在 p 前变 sup：support",
      "在 m 前变 sum：summon"
    ],
    "ex": [
      "subway",
      "submarine",
      "succeed",
      "support"
    ],
    "emoji": "⬇️"
  },
  {
    "id": "con",
    "p": "con-/com-/col-/cor-/co-",
    "src": "拉丁语 cum/con = 一起、共同",
    "mean": "共同；一起",
    "core": "\"大家凑在一起\"",
    "variants": [
      "在 l 前变 col：collect",
      "在 r 前变 cor：correct",
      "在 b、m、p 前变 com：combine, common, complete",
      "在元音和 h、gn 前常缩为 co：cooperate"
    ],
    "ex": [
      "connect",
      "collect",
      "common",
      "complete"
    ],
    "emoji": "🤝"
  },
  {
    "id": "pre",
    "p": "pre-",
    "src": "拉丁语 prae = 在前面、预先",
    "mean": "前；预先",
    "core": "\"提前站在前面\"",
    "variants": [
      "基本不变，非常稳定"
    ],
    "ex": [
      "preview",
      "predict",
      "prepare",
      "preschool"
    ],
    "emoji": "🔮"
  },
  {
    "id": "de",
    "p": "de-",
    "src": "拉丁语 de = 从上往下、去掉",
    "mean": "向下；去掉；离开",
    "core": "\"往下、往下去掉\"",
    "variants": [
      "基本不变"
    ],
    "ex": [
      "descend",
      "decrease",
      "defrost",
      "derail"
    ],
    "emoji": "📉"
  },
  {
    "id": "un",
    "p": "un-",
    "src": "古英语/拉丁 un = 不、相反动作",
    "mean": "不；打开、反做",
    "core": "\"反过来一下\"",
    "variants": [
      "加在动词前表示\"反过来做\"：undo, unlock；加在形容词前表示\"不\"：unhappy"
    ],
    "ex": [
      "unhappy",
      "unlock",
      "undo",
      "unusual"
    ],
    "emoji": "🚫"
  },
  {
    "id": "dis",
    "p": "dis-",
    "src": "拉丁语 dis = 分开、不",
    "mean": "不；分开、散开",
    "core": "\"拆开、打散\"",
    "variants": [
      "在 f 前常变 dif-：different, difficult",
      "其他基本不变"
    ],
    "ex": [
      "dislike",
      "disappear",
      "different",
      "difficult"
    ],
    "emoji": "💨"
  },
  {
    "id": "inter",
    "p": "inter-",
    "src": "拉丁语 inter = 在…之间",
    "mean": "互相；在…之间",
    "core": "两方之间架桥",
    "variants": [
      "基本不变"
    ],
    "ex": [
      "internet",
      "interact",
      "international"
    ],
    "emoji": "🌉"
  },
  {
    "id": "trans",
    "p": "trans-",
    "src": "拉丁语 trans = 越过",
    "mean": "转移；跨越",
    "core": "从这边搬到那边",
    "variants": [
      "基本不变；在 s 前可写作 tra-：tradition"
    ],
    "ex": [
      "transport",
      "translate",
      "transform"
    ],
    "emoji": "🚚"
  },
  {
    "id": "circum",
    "p": "circum-",
    "src": "拉丁语 circum = 绕圈",
    "mean": "围绕；环绕",
    "core": "围着转一圈",
    "variants": [
      "基本不变"
    ],
    "ex": [
      "circumstance",
      "circus"
    ],
    "emoji": "⭕"
  },
  {
    "id": "retro",
    "p": "retro-",
    "src": "拉丁语 retro = 向后",
    "mean": "向后；回顾",
    "core": "往身后看",
    "variants": [
      "基本不变"
    ],
    "ex": [
      "retrospect",
      "retrograde"
    ],
    "emoji": "🔙"
  },
  {
    "id": "anti",
    "p": "anti-",
    "src": "希腊语 anti = 反对",
    "mean": "反对；抵抗",
    "core": "站在对面顶回去",
    "variants": [
      "在元音前有时缩为 ant-：antique（此处不是否定）"
    ],
    "ex": [
      "antiwar",
      "antibody"
    ],
    "emoji": "🛡️"
  },
  {
    "id": "auto",
    "p": "auto-",
    "src": "希腊语 autos = 自己",
    "mean": "自己；自动",
    "core": "自己动手不用别人",
    "variants": [
      "基本不变"
    ],
    "ex": [
      "autograph",
      "automatic"
    ],
    "emoji": "🤖"
  },
  {
    "id": "micro",
    "p": "micro-",
    "src": "希腊语 mikros = 小",
    "mean": "微小；放大极小之物",
    "core": "小到看不见",
    "variants": [
      "基本不变"
    ],
    "ex": [
      "microscope",
      "microphone"
    ],
    "emoji": "🔬"
  },
  {
    "id": "multi",
    "p": "multi-",
    "src": "拉丁语 multus = 多",
    "mean": "多；许多",
    "core": "很多个凑一起",
    "variants": [
      "基本不变"
    ],
    "ex": [
      "multiply",
      "multilingual"
    ],
    "emoji": "🔢"
  },
  {
    "id": "semi",
    "p": "semi-",
    "src": "拉丁语 semi = 一半",
    "mean": "半；不完全",
    "core": "只走了一半",
    "variants": [
      "基本不变"
    ],
    "ex": [
      "semicircle",
      "semifinal"
    ],
    "emoji": "◐"
  },
  {
    "id": "bio",
    "p": "bio-",
    "src": "希腊语 bios = 生命",
    "mean": "生命；生物",
    "core": "活着的东西",
    "variants": [
      "基本不变"
    ],
    "ex": [
      "biology",
      "biography"
    ],
    "emoji": "🌱"
  }
];

// ============ 后缀库 ============
const SUFFIXES = [
  {
    "id": "tion",
    "p": "-ion / -tion / -sion",
    "src": "拉丁语 -tio，构成名词",
    "mean": "行为、过程、结果（名词标志）",
    "core": "看到它→前面多半是个动作→这个动作的结果就是名词",
    "variants": [
      "-tion 最常见：action, nation",
      "-sion 常跟在 d/s 后：decision, discussion"
    ],
    "ex": [
      "action",
      "education",
      "decision",
      "invention"
    ],
    "emoji": "📦"
  },
  {
    "id": "er",
    "p": "-er / -or / -ist",
    "src": "英语/拉丁语表\"人\"或\"物\"的后缀",
    "mean": "做…的人；做…的东西",
    "core": "谁在干活？它给答案",
    "variants": [
      "-er 用得最多：teacher, worker",
      "-or 多来自拉丁词根：actor, visitor",
      "-ist 表示某领域的专家：artist, scientist"
    ],
    "ex": [
      "teacher",
      "player",
      "visitor",
      "artist"
    ],
    "emoji": "🧑‍🏫"
  },
  {
    "id": "able",
    "p": "-able / -ible",
    "src": "拉丁语 -abilis = 能…的",
    "mean": "能…的；可以…的",
    "core": "\"能做到就加上它\"",
    "variants": [
      "-able 更常见、可加在新词后：eatable",
      "-ible 多在拉丁词根后：possible, invisible"
    ],
    "ex": [
      "eatable",
      "comfortable",
      "possible",
      "incredible"
    ],
    "emoji": "✅"
  },
  {
    "id": "ful",
    "p": "-ful",
    "src": "英语 full 的弱化，表\"充满\"",
    "mean": "充满…的",
    "core": "\"满满都是它\"",
    "variants": [
      "基本不变；注意 helpful 里只有 1 个 l"
    ],
    "ex": [
      "helpful",
      "careful",
      "beautiful",
      "colorful"
    ],
    "emoji": "🌟"
  },
  {
    "id": "ment",
    "p": "-ment",
    "src": "拉丁语 -mentum，构成名词",
    "mean": "行为的结果、状态（名词标志）",
    "core": "动作干完剩下的\"成果\"",
    "variants": [
      "基本不变"
    ],
    "ex": [
      "movement",
      "development",
      "argument",
      "excitement"
    ],
    "emoji": "🏆"
  },
  {
    "id": "ness",
    "p": "-ness",
    "src": "英语构词后缀",
    "mean": "…的性质/状态（名词标志）",
    "core": "把形容词变成\"名词\"",
    "variants": [
      "基本不变"
    ],
    "ex": [
      "happiness",
      "kindness",
      "darkness",
      "illness"
    ],
    "emoji": "💭"
  },
  {
    "id": "ly",
    "p": "-ly",
    "src": "英语 -lic 的演变",
    "mean": "以…方式（副词标志）；像…的",
    "core": "\"照它那样做\"",
    "variants": [
      "变 y 为 i 再加 ly：happy→happily"
    ],
    "ex": [
      "quickly",
      "slowly",
      "friendly",
      "lovely"
    ],
    "emoji": "🏃"
  },
  {
    "id": "ive",
    "p": "-ive",
    "src": "拉丁语 -ivus，构成形容词",
    "mean": "有…性质的、倾向于…的",
    "core": "\"天生带这个劲儿\"",
    "variants": [
      "基本不变"
    ],
    "ex": [
      "active",
      "creative",
      "attractive",
      "sportive"
    ],
    "emoji": "⚡"
  },
  {
    "id": "y",
    "p": "-y",
    "src": "英语构词后缀",
    "mean": "多…的；有…的",
    "core": "\"沾满了这些\"",
    "variants": [
      "基本不变"
    ],
    "ex": [
      "sunny",
      "rainy",
      "sleepy",
      "funny"
    ],
    "emoji": "🌤️"
  },
  {
    "id": "less",
    "p": "-less",
    "src": "英语 less（更少）弱化",
    "mean": "没有…的",
    "core": "\"-ful 的反义词\"",
    "variants": [
      "基本不变"
    ],
    "ex": [
      "helpless",
      "careless",
      "endless",
      "homeless"
    ],
    "emoji": "❌"
  },
  {
    "id": "ology",
    "p": "-ology",
    "src": "希腊语 -logia = 学问",
    "mean": "…学（学科名词）",
    "core": "研究某一类东西的学问",
    "variants": [
      "bio+logy=biology；geo+logy=geology"
    ],
    "ex": [
      "biology",
      "technology",
      "psychology"
    ],
    "emoji": "📚"
  },
  {
    "id": "ize",
    "p": "-ize / -ise",
    "src": "希腊语 -izein = 使成为",
    "mean": "使…化（动词）",
    "core": "把它变成某种样子",
    "variants": [
      "美式常用 -ize，英式常用 -ise"
    ],
    "ex": [
      "modernize",
      "realize",
      "memorize"
    ],
    "emoji": "⚙️"
  },
  {
    "id": "ify",
    "p": "-ify",
    "src": "拉丁语 -ficare = 做、使",
    "mean": "使…化（动词）",
    "core": "动手让它变成那样",
    "variants": [
      "基本不变"
    ],
    "ex": [
      "simplify",
      "identify",
      "classify"
    ],
    "emoji": "🔨"
  },
  {
    "id": "ship",
    "p": "-ship",
    "src": "英语 -scipe = 状态、身份",
    "mean": "身份；状态；关系",
    "core": "一种身份或关系",
    "variants": [
      "基本不变"
    ],
    "ex": [
      "friendship",
      "relationship"
    ],
    "emoji": "🤝"
  },
  {
    "id": "hood",
    "p": "-hood",
    "src": "古英语 -had = 状态",
    "mean": "…时期/身份",
    "core": "人生的某段状态",
    "variants": [
      "基本不变"
    ],
    "ex": [
      "childhood",
      "neighborhood"
    ],
    "emoji": "🧒"
  },
  {
    "id": "ance",
    "p": "-ance / -ence",
    "src": "拉丁语 -antia/-entia",
    "mean": "行为、状态（名词）",
    "core": "动作留下的状态",
    "variants": [
      "-ance 和 -ence 是双胞胎，记词时要成对记"
    ],
    "ex": [
      "importance",
      "difference"
    ],
    "emoji": "📌"
  },
  {
    "id": "ish",
    "p": "-ish",
    "src": "英语 -isc = 有点像",
    "mean": "有点…的；像…的",
    "core": "不是百分百，但沾点边",
    "variants": [
      "基本不变"
    ],
    "ex": [
      "childish",
      "foolish",
      " reddish"
    ],
    "emoji": "🫧"
  }
];

// ============ 词根库 ============
const ROOTS = [
  {
    "id": "cess",
    "root": "cess / ceed / cede",
    "cn": "走，行进",
    "origin": "拉丁语",
    "emoji": "🚶",
    "level": "小学",
    "freq": "高频",
    "story": "拉丁语 cedere（走、让路）的过去分词是 cessus，所以同一个\"走\"有三种长相：接前缀时是 cess，直接做动词词尾是 ceed 或 cede。就像一个人换不同衣服，心还是同一个。",
    "variants": "ceed：常做动词词尾（succeed, exceed, proceed）；cess：前面有前缀时的形态（process, success）；cede：表\"让路、让出\"（cede 割让）。",
    "tip": "一句话记住：向前走=进步，走到底=成功，能走近=通路，走不开=必要！"
  },
  {
    "id": "duce",
    "root": "duce / duct",
    "cn": "引导，带领",
    "origin": "拉丁语",
    "emoji": "🧭",
    "level": "小学",
    "freq": "高频",
    "story": "拉丁语 ducere（引导）→ 过去分词 ductus。duce 是\"领着走\"的人（如 dictator 的 duc），duct 是接后缀时的形态。指挥家 conductor 就是\"带着大家演奏的人\"。",
    "variants": "duce：直接做动词词尾（produce, introduce, reduce）；duct：接 -ion 等名词后缀时（production, introduction）。",
    "tip": "lead in = introduce（领进来=介绍），lead out = produce（带出来=生产）！"
  },
  {
    "id": "ject",
    "root": "ject",
    "cn": "投掷，扔",
    "origin": "拉丁语",
    "emoji": "🏀",
    "level": "初中",
    "freq": "高频",
    "story": "拉丁语 jacere（扔）→ 过去分词 jactus。project 就是\"向前扔出去\"——把画面\"扔\"到幕布上就是放映，把计划\"扔\"出去就是项目。",
    "variants": "ject 基本稳定，常接名词后缀变jection：injection, rejection。",
    "tip": "所有 ject 词都在\"扔\"：向前扔=投掷/项目，扔回去=拒绝，扔进去=注射。"
  },
  {
    "id": "port",
    "root": "port",
    "cn": "搬运，携带",
    "origin": "拉丁语",
    "emoji": "🚚",
    "level": "小学",
    "freq": "高频",
    "story": "拉丁语 portare（搬运）。transport 就是\"跨过港口搬运\"=运输；port（港口）本身就是船\"运货进出的地方\"。同源词 passport（护照）=过港口要用的证件。",
    "variants": "port 基本稳定；注意 import 既是动词\"进口\"也是名词\"进口货/重要性\"。",
    "tip": "portable = 可以搬着走的 = 便携的！"
  },
  {
    "id": "spect",
    "root": "spect",
    "cn": "看",
    "origin": "拉丁语",
    "emoji": "👀",
    "level": "初中",
    "freq": "高频",
    "story": "拉丁语 specere（看）→ 过去分词 spectus。spectator（观众）就是\"看的人\"，inspect 是\"往里看\"=检查。著名的世界语 Esperanto 本意\"希望者\"，也有同源的 spect 词族。",
    "variants": "spect 基本稳定；同源变体 spic（inspect→inspect 也有 despice 系：despise 蔑视）。",
    "tip": "往里看=inspect，来回看=respect（re 反复看→重视→尊敬），提前看=expect（期待）！"
  },
  {
    "id": "vis",
    "root": "vis / vid",
    "cn": "看",
    "origin": "拉丁语",
    "emoji": "📺",
    "level": "小学",
    "freq": "高频",
    "story": "拉丁语 videre（看）→ 过去分词 visus。visit 是\"去看某人\"，television 是\"从远处（tele）传来的影像（vis）\"。",
    "variants": "vid：直接做动词词尾（video, evident）；vis：接后缀时（visible, vision）。",
    "tip": "vis + able（能…的）= visible 看得见的；in（不）+ visible = invisible 看不见的！"
  },
  {
    "id": "dict",
    "root": "dict",
    "cn": "说，宣布",
    "origin": "拉丁语",
    "emoji": "🗣️",
    "level": "初中",
    "freq": "高频",
    "story": "拉丁语 dicere（说）→ dictus。dictionary 就是\"收集话语的书\"=词典；predict 是\"提前（pre）说\"=预言。",
    "variants": "dict 基本稳定；接名词后缀变 diction（发音/措辞）。",
    "tip": "提前说=predict 预言，反着说=contradict 反驳，拼命说=dictate 命令/听写！"
  },
  {
    "id": "mit",
    "root": "mit / miss",
    "cn": "送，发出",
    "origin": "拉丁语",
    "emoji": "✉️",
    "level": "初中",
    "freq": "高频",
    "story": "拉丁语 mittere（送出）→ 过去分词 missus。submit 是\"从下面（sub）送上去\"=提交；miss 是\"送走了、没了\"=错过。",
    "variants": "mit：动词形态（submit, admit, permit）；miss：接名词后缀时（submission, admission, mission）。",
    "tip": "送上去=submit 提交，送进来=admit 承认/准许进入，送走了=miss 错过！"
  },
  {
    "id": "aud",
    "root": "aud",
    "cn": "听",
    "origin": "拉丁语",
    "emoji": "👂",
    "level": "小学",
    "freq": "中频",
    "story": "拉丁语 audire（听）。audience（观众/听众）就是\"听的人\"，audio（音频）就是\"听的东西\"。",
    "variants": "aud 基本稳定；audi 是它的出名变体（audio 听觉的）。",
    "tip": "aud + itor = 听的人 audience；看+听的人都在观众席！"
  },
  {
    "id": "graph",
    "root": "graph",
    "cn": "写，画",
    "origin": "希腊语",
    "emoji": "✍️",
    "level": "小学",
    "freq": "高频",
    "story": "希腊语 graphein（写、画）。photo（光）+ graph = 用光画出来的照片 photograph；tele（远）+ graph = 远距离传送文字的电报 telegraph。",
    "variants": "graph 稳定；photo/graphy 组合超多：photography（摄影）、geography（地理=画大地）。",
    "tip": "graph 就是\"笔\"：光写=照片，大地写=地理，自己写=autograph 亲笔签名！"
  },
  {
    "id": "phon",
    "root": "phon",
    "cn": "声音",
    "origin": "希腊语",
    "emoji": "🔊",
    "level": "小学",
    "freq": "中频",
    "story": "希腊语 phone（声音）。telephone = 远处（tele）传来的声音=电话；microphone = 小（micro）声音收集器=麦克风。自然拼读 Phonics 的 phon 也是它！",
    "variants": "phon 稳定；注意 phonics（自然拼读法）与 phone（电话/音素）是亲戚。",
    "tip": "远方声音=telephone，小声音=microphone，phonics 就是\"声音的科学\"=自然拼读！"
  },
  {
    "id": "tract",
    "root": "tract",
    "cn": "拉，拖",
    "origin": "拉丁语",
    "emoji": "🚜",
    "level": "初中",
    "freq": "高频",
    "story": "拉丁语 trahere（拖）→ tractus。tractor（拖拉机）就是「拉着东西走」的机器；tractor 的 tract 和 attract 同源。",
    "variants": "tract 稳定；接 -ion 变 traction；在 attract 里前面加 ad-→at-（朝向），双写 t。",
    "tip": "往自己这边拉=attract 吸引，往外拉=extract 抽出，拖回来=contract 收缩/合同。"
  },
  {
    "id": "pos",
    "root": "pos / pon",
    "cn": "放，放置",
    "origin": "拉丁语",
    "emoji": "📦",
    "level": "初中",
    "freq": "高频",
    "story": "拉丁语 ponere（放）→ positus。position 就是「放的位置」；postpone 是「往后放」=推迟。",
    "variants": "pos 接后缀（position, compose）；pon 做动词词尾（postpone, postpone）。",
    "tip": "放前面=propose 提议，放一起=compose 组成，放后面=postpone 延期。"
  },
  {
    "id": "ven",
    "root": "ven / vent",
    "cn": "来",
    "origin": "拉丁语",
    "emoji": "🚶",
    "level": "初中",
    "freq": "高频",
    "story": "拉丁语 venire（来）→ ventus。adventure（冒险）=走向未知「要来的事」；convention=大家「一起来」的会议。",
    "variants": "ven 做动词词尾（become 中的 come 是英语词，不要混）；vent 接后缀（event, convention）。",
    "tip": "提前来=prevent 阻止（先来挡住），一起过来=convention 大会，突然来=event 事件。"
  },
  {
    "id": "vert",
    "root": "vert / vers",
    "cn": "转，旋转",
    "origin": "拉丁语",
    "emoji": "🔄",
    "level": "初中",
    "freq": "高频",
    "story": "拉丁语 vertere（转）→ versus。convert=「完全转过去」改变；universe=「全体转向一体」宇宙。",
    "variants": "vert 做动词词尾（convert, invert）；vers 接名词后缀（version, universe）。",
    "tip": "转回去=return 里没有 vert，注意区分；convert 转换，reverse 倒转，diverse 多种多样的（转法不同）。"
  },
  {
    "id": "fer",
    "root": "fer",
    "cn": "带，拿",
    "origin": "拉丁语",
    "emoji": "🧺",
    "level": "初中",
    "freq": "高频",
    "story": "拉丁语 ferre（拿、带）。transfer=「带过去」转移；prefer=「更愿意带走」更喜欢。",
    "variants": "fer 稳定；接 -ence 变ference（difference,ference）。注意 ferry（渡船）同源：把人「带过河」。",
    "tip": "带过去=transfer，带回来=refer（指向），提前带走=prefer 更喜欢。"
  },
  {
    "id": "curr",
    "root": "curr / curs",
    "cn": "跑，流动",
    "origin": "拉丁语",
    "emoji": "🏃",
    "level": "高中",
    "freq": "高频",
    "story": "拉丁语 currere（跑）→ cursus。current（水流/电流/当前的）就是「正在跑的东西」；course（课程/跑道）同源。",
    "variants": "curr 在接 -ent 时（current, occur）；curs 接 -ion（course 的旧拼法及 excursion）。",
    "tip": "一起跑=concur 同时发生；跑过去=occur 发生；跑回来=recur 复发。"
  },
  {
    "id": "flu",
    "root": "flu",
    "cn": "流",
    "origin": "拉丁语",
    "emoji": "🌊",
    "level": "高中",
    "freq": "高频",
    "story": "拉丁语 fluere（流动）。influence=「流入心里」影响；fluent=「说得流畅」像水一样。",
    "variants": "flu 稳定；接 -id 变 fluid（流体），接 -ent 变 fluent。",
    "tip": "流进来=influence 影响，流出来=affluent 富裕的（源泉流出），流得顺=fluent 流利。"
  },
  {
    "id": "struct",
    "root": "struct",
    "cn": "建造，堆起来",
    "origin": "拉丁语",
    "emoji": "🏗️",
    "level": "高中",
    "freq": "高频",
    "story": "拉丁语 struere（堆建）→ structus。structure=「建好的东西」结构；instruct=「在心里建好知识」教导。",
    "variants": "struct 稳定；接 -ion→struction（construction, instruction）。",
    "tip": "一起建=construct 建造，往下建=destruct 破坏，在心里建=instruct 指导。"
  },
  {
    "id": "scrib",
    "root": "scrib / script",
    "cn": "写",
    "origin": "拉丁语",
    "emoji": "✍️",
    "level": "高中",
    "freq": "高频",
    "story": "拉丁语 scribere（写）→ scriptus。script=写好的稿子；describe=「写下来」描述。",
    "variants": "scrib 做动词词尾（describe, subscribe）；script 做名词部分（script, manuscript）。",
    "tip": "写下来=describe 描述，写下面=subscribe 订阅/签名，写回来=prescribe 开处方。"
  },
  {
    "id": "cept",
    "root": "cap / cept / ceive",
    "cn": "拿，抓",
    "origin": "拉丁语",
    "emoji": "✋",
    "level": "初中",
    "freq": "高频",
    "story": "拉丁语 capere（抓）→ captus/ceptus。accept=「去拿过来」接受；capture=「抓住」捕获。",
    "variants": "cap 在 c 前（capture）；cept 接后缀（accept, reception）；ceive 在动词词尾（receive, perceive）。",
    "tip": "拿到手=accept 接受，接过来=receive 收到，抓牢=capture 抓住。"
  },
  {
    "id": "voc",
    "root": "voc / vok",
    "cn": "声音，叫喊",
    "origin": "拉丁语",
    "emoji": "📣",
    "level": "高中",
    "freq": "中频",
    "story": "拉丁语 vocare（叫）。vocal=「用嗓子叫的」嗓音的；vocabulary=「叫出名字的词」词汇。",
    "variants": "voc 稳定；vok 出现在 invoke 等（v/发音变化）。",
    "tip": "叫出来=vocal 发声，叫名字=vocabulary 词汇表，唤起=invoke 援引。"
  },
  {
    "id": "fid",
    "root": "fid",
    "cn": "信任， faith",
    "origin": "拉丁语",
    "emoji": "🤝",
    "level": "高中",
    "freq": "中频",
    "story": "拉丁语 fides（信任）。confident=「完全信任自己」自信；faithful=充满信任的→忠诚的。",
    "variants": "fid 稳定；接 -ence→fidence（confidence）。",
    "tip": "一起信=confident 自信，不信任=diffident 缺乏自信的。"
  },
  {
    "id": "gen",
    "root": "gen",
    "cn": "产生，种族",
    "origin": "拉丁语/希腊语",
    "emoji": "🌱",
    "level": "初中",
    "freq": "高频",
    "story": "拉丁语 gignere（生）→ genus（种族）。generate=「生出来」产生；genius=天生就有才华的人。",
    "variants": "gen 稳定；gene（基因）、genesis（起源）同源。",
    "tip": "生出来=generate 产生，天生=genius 天才，回家生的=genuine 真正的（本土生的）。"
  },
  {
    "id": "cogn",
    "root": "cogn / gno",
    "cn": "知道，认识",
    "origin": "拉丁语",
    "emoji": "🧠",
    "level": "高中",
    "freq": "中频",
    "story": "拉丁语 cognoscere（认知）= co-（完全）+ gnoscere（知道）。recognize=「再认识一次」认出。",
    "variants": "cogn 常见于 recognize/cognitive；gno 见于 know（英语同源）。",
    "tip": "再知道=recognize 认出，完全知道=cognition 认知。"
  },
  {
    "id": "mem",
    "root": "mem / mnem",
    "cn": "记忆",
    "origin": "拉丁语/希腊语",
    "emoji": "📝",
    "level": "初中",
    "freq": "高频",
    "story": "拉丁语 memor（记得）。remember=「重新放进记忆」记得；memory=记忆本身。",
    "variants": "mem 在 remember/memorial；希腊 mnem 在 mnemonic（记忆术）。",
    "tip": "再记起=remember，纪念碑=memorial（帮你记住的地方）。"
  },
  {
    "id": "man",
    "root": "man / manu",
    "cn": "手",
    "origin": "拉丁语",
    "emoji": "✋",
    "level": "高中",
    "freq": "中频",
    "story": "拉丁语 manus（手）。manual=「用手的」手工的/手册；manufacture=「用手做」制造。",
    "variants": "man 在 manual/manage；manu 在 manufacture/manuscript。",
    "tip": "手写=manuscript 手稿，用手做=manufacture 制造，管理=manage（手握缰绳）。"
  },
  {
    "id": "ped",
    "root": "ped / pod",
    "cn": "脚",
    "origin": "拉丁语/希腊语",
    "emoji": "🦶",
    "level": "高中",
    "freq": "中频",
    "story": "拉丁语 pes/pedis（脚）。pedal=用脚踩的踏板；pedestrian=「用脚走的人」行人。希腊 pod 在 tripod（三脚架）。",
    "variants": "ped 拉丁（pedal, pedestrian）；pod 希腊（tripod, podium）。",
    "tip": "脚踩=pedal，走路的人=pedestrian，三只脚=tripod。"
  },
  {
    "id": "vit",
    "root": "vit / viv",
    "cn": "生命，活着",
    "origin": "拉丁语",
    "emoji": "❤️",
    "level": "高中",
    "freq": "高频",
    "story": "拉丁语 vita（生命）/ vivus（活的）。vital=「生命的」至关重要的；survive=「活过…之后」幸存。",
    "variants": "vit 在 vital/vitamin；viv 在 vivid/survive。",
    "tip": "活下来=survive，生命=vital，活得生动=vivid。"
  },
  {
    "id": "mort",
    "root": "mort",
    "cn": "死",
    "origin": "拉丁语",
    "emoji": "🪦",
    "level": "高中",
    "freq": "中频",
    "story": "拉丁语 mors/mortis（死）。mortal=会死的；immortal=不死的。",
    "variants": "mort 稳定；mortgage（抵押）本义「死当」，字面是死+担保。",
    "tip": "不死=immortal，会死=mortal， Mortgage 抵押的历史很怪，记住即可。"
  },
  {
    "id": "aqua",
    "root": "aqua",
    "cn": "水",
    "origin": "拉丁语",
    "emoji": "💧",
    "level": "初中",
    "freq": "中频",
    "story": "拉丁语 aqua（水）。aquarium=「水族馆」；aquatic=水的。",
    "variants": "aqua 稳定；aqua+duct=aqueduct 引水渠（ duct 引导 ）。",
    "tip": "水+引导=aqueduct 渡槽，水里的=aquatic 水生的。"
  },
  {
    "id": "chron",
    "root": "chron",
    "cn": "时间",
    "origin": "希腊语",
    "emoji": "⏰",
    "level": "高中",
    "freq": "中频",
    "story": "希腊语 chronos（时间）。chronic=「时间很长的」慢性的；chronology=时间顺序学。",
    "variants": "chron 稳定；chronicle（编年史）同源。",
    "tip": "长时间的=chronic 慢性病，按时间排=chronology 年代学。"
  },
  {
    "id": "astro",
    "root": "astro",
    "cn": "星",
    "origin": "希腊语",
    "emoji": "⭐",
    "level": "高中",
    "freq": "中频",
    "story": "希腊语 astron（星）。astronomy=「星的学问」天文学；astronaut=「星航员」宇航员。",
    "variants": "astro 稳定；aster 在 asterisk（星号）。",
    "tip": "星+航海=astronaut，星+学问=astronomy。"
  },
  {
    "id": "bio",
    "root": "bio",
    "cn": "生命",
    "origin": "希腊语",
    "emoji": "🌿",
    "level": "初中",
    "freq": "高频",
    "story": "希腊语 bios（生命）。biology=生命之学；biography=「写一个人的一生」传记。",
    "variants": "bio 稳定；bio+graphy=biography，bio+logy=biology。",
    "tip": "生命+写=biography 传记，生命+学问=biology 生物。"
  },
  {
    "id": "morph",
    "root": "morph",
    "cn": "形状，形态",
    "origin": "希腊语",
    "emoji": "🦋",
    "level": "高中",
    "freq": "低频",
    "story": "希腊语 morphe（形状）。metamorphosis=「形状完全变了」蜕变；morph=变形。",
    "variants": "morph 稳定；poly- 多 + morph = polymorph 多形体。",
    "tip": "变形状=metamorphosis 变态/蜕变，多形状=polymorph。"
  },
  {
    "id": "path",
    "root": "path",
    "cn": "感受，疾病",
    "origin": "希腊语",
    "emoji": "💗",
    "level": "高中",
    "freq": "中频",
    "story": "希腊语 pathos（感受/痛苦）。sympathy=「和你一起感受」同情；pathology=研究疾病的学问。",
    "variants": "path 稳定；-pathy 表「感受」：empathy 共情。",
    "tip": "一起感受=sympathy 同情，进入别人感受=empathy 共情。"
  },
  {
    "id": "grat",
    "root": "grat",
    "cn": "感谢，喜悦",
    "origin": "拉丁语",
    "emoji": "🙏",
    "level": "高中",
    "freq": "中频",
    "story": "拉丁语 gratus（感激的）。grateful=充满感激；congratulate=「一同表达喜悦」祝贺。",
    "variants": "grat 稳定；grace（优雅/恩典）同源。",
    "tip": "感谢=grateful，一同欢喜=congratulate 祝贺。"
  },
  {
    "id": "val",
    "root": "val / vail",
    "cn": "价值，强壮",
    "origin": "拉丁语",
    "emoji": "💎",
    "level": "高中",
    "freq": "高频",
    "story": "拉丁语 valere（强壮、有价值）。value=价值；valid=有效的（站得住脚）；prevail=占上风。",
    "variants": "val 在 value/valid；vail 在 prevail/avail。",
    "tip": "有价值=value，站得住=valid 有效，胜过=prevail 获胜。"
  },
  {
    "id": "nov",
    "root": "nov",
    "cn": "新",
    "origin": "拉丁语",
    "emoji": "🆕",
    "level": "高中",
    "freq": "中频",
    "story": "拉丁语 novus（新）。novel=新颖的小说；innovate=「进入新的状态」创新；novice=新手。",
    "variants": "nov 稳定；renew 中的 new 是英语同源词。",
    "tip": "新的=novel，创新=innovate，新手=novice。"
  },
  {
    "id": "ann",
    "root": "ann / enn",
    "cn": "年",
    "origin": "拉丁语",
    "emoji": "🎂",
    "level": "高中",
    "freq": "中频",
    "story": "拉丁语 annus（年）。annual=每年的；anniversary=「一年转到」周年纪念。",
    "variants": "ann 在 annual；enn 在 anniversary 中变体。",
    "tip": "每年=annual，周年=anniversary。"
  },
  {
    "id": "log",
    "root": "log / logue",
    "cn": "说，学问",
    "origin": "希腊语",
    "emoji": "🗯️",
    "level": "高中",
    "freq": "高频",
    "story": "希腊语 logos（话/道理）。dialogue=「两人之间说话」对话；biology=生命的学问。",
    "variants": "log 在 biology/technology；logue 在 dialogue/catalogue。",
    "tip": "两人说=dialogue，学问=-logy，逻辑=logic（说话有道理）。"
  },
  {
    "id": "form",
    "root": "form",
    "cn": "形状，形成",
    "origin": "拉丁语",
    "emoji": "🧱",
    "level": "初中",
    "freq": "高频",
    "story": "拉丁语 forma（形状）。uniform=「一个形状」制服；inform=「给形状/告知」通知；reform=重新塑形=改革。",
    "variants": "form 稳定；conform（符合）、transform（变形）。",
    "tip": "统一形状=uniform，告知=inform（给想法一个形状），改造=reform。"
  },
  {
    "id": "fac",
    "root": "fac / fect / fic",
    "cn": "做，制造",
    "origin": "拉丁语",
    "emoji": "🏭",
    "level": "高中",
    "freq": "高频",
    "story": "拉丁语 facere（做）→ factus。factory=「做东西的地方」工厂；affect=「去做影响」影响。",
    "variants": "fac 在 factory；fect 在 affect/effect；fic 在 efficient（做得快）。",
    "tip": "做出=factory，影响=affect，结果=effect，做得高效=efficient。"
  },
  {
    "id": "plic",
    "root": "plic / ply",
    "cn": "折叠",
    "origin": "拉丁语",
    "emoji": "📄",
    "level": "高中",
    "freq": "中频",
    "story": "拉丁语 plicare（折叠）。complicate=「一起折起来」复杂；apply=「折过去贴上」申请/应用。",
    "variants": "plic 在前缀后（complicate）；ply 在动词词尾（apply, reply）。",
    "tip": "折一起=complicate 复杂，折过去=apply 申请，折回来=reply 回答。"
  },
  {
    "id": "pend",
    "root": "pend / pens",
    "cn": "挂；称量",
    "origin": "拉丁语",
    "emoji": "⚖️",
    "level": "高中",
    "freq": "中频",
    "story": "拉丁语 pendere（挂、称重）。depend=「挂在别人身上」依赖；expensive=花很多钱「称起来重」。",
    "variants": "pend 在 depend/suspend；pens 在 expensive/pension。",
    "tip": "挂下去=depend 依赖，挂起来=suspend 暂停/悬挂，称着贵=expensive 昂贵。"
  },
  {
    "id": "opt",
    "root": "opt",
    "cn": "选择；看",
    "origin": "希腊语/拉丁语",
    "emoji": "🔍",
    "level": "高中",
    "freq": "中频",
    "story": "希腊语 optos（可见的）/拉丁 optare（选择）。option=选项；adopt=「选来当自己的」收养/采纳。",
    "variants": "opt 稳定；optimism（最好→乐观）同源。",
    "tip": "挑选=option，选来用=adopt 采纳，往最好看=optimism 乐观。"
  },
  {
    "id": "corpor",
    "root": "corpor",
    "cn": "身体",
    "origin": "拉丁语",
    "emoji": "🧍",
    "level": "高中",
    "freq": "中频",
    "story": "拉丁语 corpus/corporis（身体）。corporation=法人团体（像一个身体）；corporal=身体的。",
    "variants": "corpor 稳定；corpse（尸体）同源。",
    "tip": "一个身体=corporation 公司/团体，身体=corporal。"
  },
  {
    "id": "terra",
    "root": "terr / terra",
    "cn": "地",
    "origin": "拉丁语",
    "emoji": "🌍",
    "level": "高中",
    "freq": "中频",
    "story": "拉丁语 terra（土地）。territory=领土；terrain=地形。注意 terrible 来自 terror（恐惧）不是 terra！",
    "variants": "terr 在 territory/terrain；terra 在 terrarium（玻璃缸花园）。",
    "tip": "地盘=territory，地形=terrain；别把 terrible 当成「地」！"
  }
];

// ============ 自然拼读规则（Phonics）============
const PHONICS = [
  { id:'csoft', rule:'c 的软硬发音', parts:[
    {txt:'cat /k/', note:'c 在 a、o、u 前 → 硬音 /k/'},
    {txt:'city /s/', note:'c 在 e、i、y 前 → 软音 /s/'},
    {txt:'cycle /s/', note:'y 也能让 c 变软'}],
    story:'"c 见到 e、i、y 就变温柔（/s/），见到 a、o、u 就硬起来（/k/）"', emoji:'🐱' },
  { id:'gmagic', rule:'神奇 e（Magic e）', parts:[
    {txt:'cap → cape /eɪ/', note:'结尾加不发音的 e，元音"喊自己的名字"'},
    {txt:'hop → hope /əʊ/', note:'o 被神奇 e 变成 /əʊ/'},
    {txt:'bit → bite /aɪ/', note:'i 被神奇 e 变成 /aɪ/'}],
    story:'神奇 e 站在最后，安静不发音，却让前面的元音变大声——这就是"开音节"', emoji:'🪄' },
  { id:'digraph', rule:'常见字母组合', parts:[
    {txt:'sh = /ʃ/（shop）', note:'嘘～小声点'},
    {txt:'ch = /tʃ/（chair）', note:'不要发成 /k/'},
    {txt:'th = /θ/（think）', note:'咬着舌尖说'},
    {txt:'oa = /əʊ/（boat）', note:'oa 组合读 /əʊ/'},
    {txt:'ee = /iː/（see）', note:'两只 e 拉长音'}],
    story:'字母手拉手，声音变一变', emoji:'🔤' },
  { id:'rcontrol', rule:'r 控制的元音', parts:[
    {txt:'ar = /ɑː/（car）', note:'r 让 a 变成 /ɑː/'},
    {txt:'er/ir/ur 都读 /ɜː/', note:'her, bird, nurse 一个音'},
    {txt:'or = /ɔː/（for）', note:'r 让 o 变成 /ɔː/'}],
    story:'r 像个小队长，专门改造元音的声音', emoji:'🅰️' },
  { id:'plural', rule:'复数的读音规律', parts:[
    {txt:'清辅音后 s 读 /s/（cats）', note:'p, k, f, t 结尾→/s/'},
    {txt:'浊辅音后 s 读 /z/（dogs）', note:'b, d, g, m, n 结尾→/z/'},
    {txt:'s/x/ch/sh 后读 /ɪz/（buses）', note:'咝音后加一个音节'}],
    story:'会拼读就会读复数——这就是"能读出来就能写出来"', emoji:'👥' }
];

// ============ 单词库 ============
// 字段：parse=拆解；senses=多义解析(每个含义都用词根词缀讲通)；forms=词形变化；
// phrases=短语搭配(why=用小品词核心义解释)；src=教材来源
const WORDS = [
  {
    "id": "process",
    "w": "process",
    "ipa": "/ˈprəʊses/ (英) /ˈprɑːses/ (美)",
    "rootId": "cess",
    "prefix": "pro- (向前)",
    "suffix": "",
    "emoji": "🚶",
    "level": "初中",
    "freq": "高频",
    "src": [
      "新概念二",
      "课本"
    ],
    "parse": "pro(向前) + cess(走) → 向前走",
    "senses": [
      {
        "pos": "n.",
        "cn": "过程；进程",
        "note": "一步步\"向前走\"，走过的路就是过程",
        "chain": "本义 → 引申义"
      },
      {
        "pos": "v.",
        "cn": "加工；处理",
        "note": "让东西像排队一样\"走\"完一道道工序",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "forms": {
      "plural": "processes",
      "past": "processed",
      "pp": "processed",
      "ing": "processing"
    },
    "phrases": [
      {
        "p": "in the process of",
        "cn": "在…的过程中",
        "why": "in(在…里) + process(进程)：正\"走\"在进程里面"
      },
      {
        "p": "process data",
        "cn": "处理数据",
        "why": "让数据\"走\"完全部流程"
      }
    ],
    "sent": "Learning a language is a step-by-step process. 学一门语言是一个循序渐进的过程。",
    "formation": "词根/前缀构词",
    "logic": "pro(向前) + cess(走) → 向前走",
    "parts": [
      {
        "seg": "pro- (向前)",
        "role": "前缀",
        "cn": "pro",
        "origin": "见「前后缀表」，语源与进入英语路径见 affixes.json"
      },
      {
        "seg": "cess / ceed / cede",
        "role": "词根",
        "cn": "走，行进",
        "origin": "拉丁语",
        "originForm": "",
        "story": "拉丁语 cedere（走、让路）的过去分词是 cessus，所以同一个\"走\"有三种长相：接前缀时是 cess，直接做动词词尾是 ceed 或 cede。就像一个人换不同衣服，心还是同一个。"
      }
    ],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "process"
    ],
    "ipaUk": "/ˈprəʊses/",
    "ipaUs": "/ˈprɑːses/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "v5 已有音标拆分",
    "stress": "首音节重读",
    "phonicsRules": [
      {
        "id": "soft-c",
        "rule": "c 在 e/i/y 前读 /s/，其他读 /k/",
        "example": "city, cent, cat"
      }
    ],
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves",
      "verbType": "规则动词（AAA/ABB 型：过去式与过去分词同形）",
      "verbRule": "规则动词加 -ed；e 结尾只加 -d；辅音+y 变 ied；重读闭音节双写末字母"
    },
    "confuse": [
      "progress"
    ],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🚶",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "success",
    "w": "success",
    "ipa": "/səkˈses/ (英) /səkˈsɛs/ (美)",
    "rootId": "cess",
    "prefix": "sub-/suc- (在下面→一直往上)",
    "suffix": "-ss",
    "emoji": "🏆",
    "level": "小学",
    "freq": "高频",
    "src": [
      "新概念一",
      "课本"
    ],
    "parse": "suc(下面) + cess(走) → 从下面一直向上走 → 走到顶",
    "senses": [
      {
        "pos": "n.",
        "cn": "成功；胜利",
        "note": "\"走到最高处\"了，就是成功",
        "chain": "本义 → 引申义"
      }
    ],
    "forms": {
      "plural": "successes"
    },
    "phrases": [
      {
        "p": "a big success",
        "cn": "巨大的成功",
        "why": "success 是可数名词，一次\"走到顶\"算一次"
      },
      {
        "p": "the key to success",
        "cn": "成功的关键",
        "why": "key(钥匙) → 打开成功之门的钥匙"
      }
    ],
    "sent": "Hard work is the key to success. 努力是成功的关键。",
    "formation": "词根/前缀构词",
    "logic": "suc(下面) + cess(走) → 从下面一直向上走 → 走到顶",
    "parts": [
      {
        "seg": "sub-/suc- (在下面→一直往上)",
        "role": "前缀",
        "cn": "sub-/suc",
        "origin": "见「前后缀表」，语源与进入英语路径见 affixes.json"
      },
      {
        "seg": "cess / ceed / cede",
        "role": "词根",
        "cn": "走，行进",
        "origin": "拉丁语",
        "originForm": "",
        "story": "拉丁语 cedere（走、让路）的过去分词是 cessus，所以同一个\"走\"有三种长相：接前缀时是 cess，直接做动词词尾是 ceed 或 cede。就像一个人换不同衣服，心还是同一个。"
      },
      {
        "seg": "-ss",
        "role": "后缀",
        "cn": "ss",
        "origin": "见「前后缀表」"
      }
    ],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "suc",
      "cess"
    ],
    "ipaUk": "/səkˈses/",
    "ipaUs": "/səkˈsɛs/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "第二音节重读",
    "phonicsRules": [
      {
        "id": "soft-c",
        "rule": "c 在 e/i/y 前读 /s/，其他读 /k/",
        "example": "city, cent, cat"
      }
    ],
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "confuse": [
      "succeed"
    ],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🏆",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "succeed",
    "w": "succeed",
    "ipa": "/səkˈsiːd/ (英) /səkˈsid/ (美)",
    "rootId": "cess",
    "prefix": "suc- (下面)",
    "suffix": "-ceed (走)",
    "emoji": "📈",
    "level": "初中",
    "freq": "高频",
    "src": [
      "新概念二"
    ],
    "parse": "suc(在下面) + ceed(走) → 跟在后面继续走 → 接着、成功",
    "senses": [
      {
        "pos": "v.",
        "cn": "成功",
        "note": "坚持\"走下去\"就成功了",
        "chain": "本义 → 引申义"
      },
      {
        "pos": "v.",
        "cn": "继承；接任",
        "note": "\"跟在后面走上来\"接替位置",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "forms": {
      "past": "succeeded",
      "pp": "succeeded",
      "ing": "succeeding",
      "s": "succeeds"
    },
    "phrases": [
      {
        "p": "succeed in doing sth",
        "cn": "成功做成某事",
        "why": "in(在…里)：在\"做某事\"这件事里走成功了"
      }
    ],
    "sent": "If you keep walking, you will succeed. 只要一直走，你就会成功。",
    "formation": "词根/前缀构词",
    "logic": "suc(在下面) + ceed(走) → 跟在后面继续走 → 接着、成功",
    "parts": [
      {
        "seg": "suc- (下面)",
        "role": "前缀",
        "cn": "suc",
        "origin": "见「前后缀表」，语源与进入英语路径见 affixes.json"
      },
      {
        "seg": "cess / ceed / cede",
        "role": "词根",
        "cn": "走，行进",
        "origin": "拉丁语",
        "originForm": "",
        "story": "拉丁语 cedere（走、让路）的过去分词是 cessus，所以同一个\"走\"有三种长相：接前缀时是 cess，直接做动词词尾是 ceed 或 cede。就像一个人换不同衣服，心还是同一个。"
      },
      {
        "seg": "-ceed (走)",
        "role": "后缀",
        "cn": "ceed",
        "origin": "见「前后缀表」"
      }
    ],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "suc",
      "ceed"
    ],
    "ipaUk": "/səkˈsiːd/",
    "ipaUs": "/səkˈsid/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "第二音节重读",
    "phonicsRules": [
      {
        "id": "soft-c",
        "rule": "c 在 e/i/y 前读 /s/，其他读 /k/",
        "example": "city, cent, cat"
      },
      {
        "id": "ee",
        "rule": "ee 读长音 /iː/",
        "example": "ee"
      }
    ],
    "formsMeta": {
      "verbType": "规则动词（AAA/ABB 型：过去式与过去分词同形）",
      "verbRule": "规则动词加 -ed；e 结尾只加 -d；辅音+y 变 ied；重读闭音节双写末字母"
    },
    "confuse": [
      "success"
    ],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": {
      "base": "sub-",
      "form": "suc-",
      "why": "b 被后面辅音同化，变成和它一样的音，省得两个不同辅音挤在一起。"
    },
    "image": "📈",
    "anim": {
      "kind": "bounce",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-bounce"
    }
  },
  {
    "id": "access",
    "w": "access",
    "ipa": "/ˈækses/ (英) /ˈækˌsɛs/ (美)",
    "rootId": "cess",
    "prefix": "ac- (=ad-, 朝向)",
    "suffix": "-ess",
    "emoji": "🚪",
    "level": "高中",
    "freq": "高频",
    "src": [
      "新概念三"
    ],
    "parse": "ac(朝向) + cess(走) → 走过去、走近",
    "senses": [
      {
        "pos": "n.",
        "cn": "通道；使用权",
        "note": "能\"走过去\"的路/权利",
        "chain": "本义 → 引申义"
      },
      {
        "pos": "v.",
        "cn": "进入；获取(信息)",
        "note": "\"走近\"并拿到它",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "forms": {
      "plural": "accesses",
      "past": "accessed",
      "pp": "accessed",
      "ing": "accessing"
    },
    "phrases": [
      {
        "p": "have access to",
        "cn": "有使用…的权利/机会",
        "why": "to 表示方向：有\"通向它\"的路"
      }
    ],
    "sent": "Every student has access to the library. 每个学生都能使用图书馆。",
    "formation": "词根/前缀构词",
    "logic": "ac(朝向) + cess(走) → 走过去、走近",
    "parts": [
      {
        "seg": "ac- (=ad-, 朝向)",
        "role": "前缀",
        "cn": "ac",
        "origin": "见「前后缀表」，语源与进入英语路径见 affixes.json"
      },
      {
        "seg": "cess / ceed / cede",
        "role": "词根",
        "cn": "走，行进",
        "origin": "拉丁语",
        "originForm": "",
        "story": "拉丁语 cedere（走、让路）的过去分词是 cessus，所以同一个\"走\"有三种长相：接前缀时是 cess，直接做动词词尾是 ceed 或 cede。就像一个人换不同衣服，心还是同一个。"
      },
      {
        "seg": "-ess",
        "role": "后缀",
        "cn": "ess",
        "origin": "见「前后缀表」"
      }
    ],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "ac",
      "cess"
    ],
    "ipaUk": "/ˈækses/",
    "ipaUs": "/ˈækˌsɛs/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "phonicsRules": [
      {
        "id": "soft-c",
        "rule": "c 在 e/i/y 前读 /s/，其他读 /k/",
        "example": "city, cent, cat"
      }
    ],
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves",
      "verbType": "规则动词（AAA/ABB 型：过去式与过去分词同形）",
      "verbRule": "规则动词加 -ed；e 结尾只加 -d；辅音+y 变 ied；重读闭音节双写末字母"
    },
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🚪",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "necessary",
    "w": "necessary",
    "ipa": "/ˈnesəsəri/ (英) /ˈnɛsəˌsɛɹi/ (美)",
    "rootId": "cess",
    "prefix": "ne- (不)",
    "suffix": "-ary (形容词)",
    "emoji": "⚠️",
    "level": "初中",
    "freq": "高频",
    "src": [
      "新概念二"
    ],
    "parse": "ne(不) + cess(走) + ary(…的) → 走不开的、离不开的",
    "senses": [
      {
        "pos": "adj.",
        "cn": "必要的；必需的",
        "note": "\"走不开\"的东西就是必需的",
        "chain": "本义 → 引申义"
      }
    ],
    "forms": {
      "comp": "more necessary",
      "sup": "most necessary"
    },
    "phrases": [
      {
        "p": "if necessary",
        "cn": "如有必要",
        "why": "如果\"走不开\"(必须)的话"
      }
    ],
    "sent": "Water is necessary for all living things. 水对一切生物都是必需的。",
    "formation": "词根/前缀构词",
    "logic": "ne(不) + cess(走) + ary(…的) → 走不开的、离不开的",
    "parts": [
      {
        "seg": "ne- (不)",
        "role": "前缀",
        "cn": "ne",
        "origin": "见「前后缀表」，语源与进入英语路径见 affixes.json"
      },
      {
        "seg": "cess / ceed / cede",
        "role": "词根",
        "cn": "走，行进",
        "origin": "拉丁语",
        "originForm": "",
        "story": "拉丁语 cedere（走、让路）的过去分词是 cessus，所以同一个\"走\"有三种长相：接前缀时是 cess，直接做动词词尾是 ceed 或 cede。就像一个人换不同衣服，心还是同一个。"
      },
      {
        "seg": "-ary (形容词)",
        "role": "后缀",
        "cn": "ary",
        "origin": "见「前后缀表」"
      }
    ],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "nec",
      "es",
      "sary"
    ],
    "ipaUk": "/ˈnesəsəri/",
    "ipaUs": "/ˈnɛsəˌsɛɹi/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "phonicsRules": [
      {
        "id": "r-controlled",
        "rule": "元音 + r 被 r 拉住，读卷舌音 /ɑr/ /ɔr/ /ɜr/",
        "example": "car, for, bird"
      },
      {
        "id": "soft-c",
        "rule": "c 在 e/i/y 前读 /s/，其他读 /k/",
        "example": "city, cent, cat"
      }
    ],
    "formsMeta": {},
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "⚠️",
    "anim": {
      "kind": "pulse",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-pulse"
    }
  },
  {
    "id": "introduce",
    "w": "introduce",
    "ipa": "/ˌɪntrəˈdjuːs/ (英) /ˌɪntɹəˈdus/ (美)",
    "rootId": "duce",
    "prefix": "intro- (向内)",
    "suffix": "-duce",
    "emoji": "🤝",
    "level": "小学",
    "freq": "高频",
    "src": [
      "新概念一",
      "课本"
    ],
    "parse": "intro(向内) + duce(引导) → 把(某人/某事)领进来",
    "senses": [
      {
        "pos": "v.",
        "cn": "介绍；引进",
        "note": "把新朋友\"领进门\"给大家认识",
        "chain": "本义 → 引申义"
      }
    ],
    "forms": {
      "past": "introduced",
      "pp": "introduced",
      "ing": "introducing",
      "s": "introduces"
    },
    "phrases": [
      {
        "p": "introduce sb to sb",
        "cn": "把某人介绍给某人",
        "why": "to(到)：\"领到\"那个人面前"
      }
    ],
    "sent": "Please introduce yourself to the class. 请向全班介绍你自己。",
    "formation": "词根/前缀构词",
    "logic": "intro(向内) + duce(引导) → 把(某人/某事)领进来",
    "parts": [
      {
        "seg": "intro- (向内)",
        "role": "前缀",
        "cn": "intro",
        "origin": "见「前后缀表」，语源与进入英语路径见 affixes.json"
      },
      {
        "seg": "duce / duct",
        "role": "词根",
        "cn": "引导，带领",
        "origin": "拉丁语",
        "originForm": "",
        "story": "拉丁语 ducere（引导）→ 过去分词 ductus。duce 是\"领着走\"的人（如 dictator 的 duc），duct 是接后缀时的形态。指挥家 conductor 就是\"带着大家演奏的人\"。"
      },
      {
        "seg": "-duce",
        "role": "后缀",
        "cn": "duce",
        "origin": "见「前后缀表」"
      }
    ],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "in",
      "tro",
      "duce"
    ],
    "ipaUk": "/ˌɪntrəˈdjuːs/",
    "ipaUs": "/ˌɪntɹəˈdus/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "第三音节重读",
    "phonicsRules": [
      {
        "id": "magic-e",
        "rule": "词尾不发音的 e（magic e）让前面的元音读字母本音",
        "example": "cake, bike, note"
      },
      {
        "id": "soft-c",
        "rule": "c 在 e/i/y 前读 /s/，其他读 /k/",
        "example": "city, cent, cat"
      }
    ],
    "formsMeta": {
      "verbType": "规则动词（AAA/ABB 型：过去式与过去分词同形）",
      "verbRule": "规则动词加 -ed；e 结尾只加 -d；辅音+y 变 ied；重读闭音节双写末字母"
    },
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🤝",
    "anim": {
      "kind": "bounce",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-bounce"
    }
  },
  {
    "id": "produce",
    "w": "produce",
    "ipa": "/prəˈdjuːs/ (英) /pɹəˈdus/ (美)",
    "rootId": "duce",
    "prefix": "pro- (向前)",
    "suffix": "-duce",
    "emoji": "🏭",
    "level": "小学",
    "freq": "高频",
    "src": [
      "新概念二",
      "课本"
    ],
    "parse": "pro(向前) + duce(引导) → 把产品\"带出来\"",
    "senses": [
      {
        "pos": "v.",
        "cn": "生产；制造",
        "note": "把东西从工厂里\"带出来\"",
        "chain": "本义 → 引申义"
      },
      {
        "pos": "n. /ˈprɒdjuːs/",
        "cn": "农产品",
        "note": "被\"生产\"出来的东西（重音变化）",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "forms": {
      "past": "produced",
      "pp": "produced",
      "ing": "producing",
      "s": "produces"
    },
    "phrases": [
      {
        "p": "produce goods",
        "cn": "生产商品",
        "why": "goods(货物)：把货物\"带出\"生产线"
      }
    ],
    "sent": "This factory produces toys. 这家工厂生产玩具。",
    "formation": "词根/前缀构词",
    "logic": "pro(向前) + duce(引导) → 把产品\"带出来\"",
    "parts": [
      {
        "seg": "pro- (向前)",
        "role": "前缀",
        "cn": "pro",
        "origin": "见「前后缀表」，语源与进入英语路径见 affixes.json"
      },
      {
        "seg": "duce / duct",
        "role": "词根",
        "cn": "引导，带领",
        "origin": "拉丁语",
        "originForm": "",
        "story": "拉丁语 ducere（引导）→ 过去分词 ductus。duce 是\"领着走\"的人（如 dictator 的 duc），duct 是接后缀时的形态。指挥家 conductor 就是\"带着大家演奏的人\"。"
      },
      {
        "seg": "-duce",
        "role": "后缀",
        "cn": "duce",
        "origin": "见「前后缀表」"
      }
    ],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "pro",
      "duce"
    ],
    "ipaUk": "/prəˈdjuːs/",
    "ipaUs": "/pɹəˈdus/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "第二音节重读",
    "phonicsRules": [
      {
        "id": "magic-e",
        "rule": "词尾不发音的 e（magic e）让前面的元音读字母本音",
        "example": "cake, bike, note"
      },
      {
        "id": "soft-c",
        "rule": "c 在 e/i/y 前读 /s/，其他读 /k/",
        "example": "city, cent, cat"
      }
    ],
    "formsMeta": {
      "verbType": "规则动词（AAA/ABB 型：过去式与过去分词同形）",
      "verbRule": "规则动词加 -ed；e 结尾只加 -d；辅音+y 变 ied；重读闭音节双写末字母"
    },
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🏭",
    "anim": {
      "kind": "bounce",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-bounce"
    }
  },
  {
    "id": "education",
    "w": "education",
    "ipa": "/ˌedʒuˈkeɪʃn/ (英) /ˌɛdʒəˈkeɪʃən/ (美)",
    "rootId": "duce",
    "prefix": "e- (向外) + -duc",
    "suffix": "-ation (名词)",
    "emoji": "🎓",
    "level": "初中",
    "freq": "高频",
    "src": [
      "新概念二",
      "课本"
    ],
    "parse": "e(向外) + duc(引导) + ation(名词) → 把人内在的才能\"引出来\"",
    "senses": [
      {
        "pos": "n.",
        "cn": "教育",
        "note": "教育的本义不是灌输，而是把智慧\"引导出来\"",
        "chain": "本义 → 引申义"
      }
    ],
    "forms": {
      "plural": "educations"
    },
    "phrases": [
      {
        "p": "get a good education",
        "cn": "接受良好教育",
        "why": "get(拿到)：像领礼物一样\"领到\"教育"
      }
    ],
    "sent": "Education opens doors to the future. 教育打开通向未来的门。",
    "formation": "词根/前缀构词",
    "logic": "e(向外) + duc(引导) + ation(名词) → 把人内在的才能\"引出来\"",
    "parts": [
      {
        "seg": "e- (向外) + -duc",
        "role": "前缀",
        "cn": "e",
        "origin": "见「前后缀表」，语源与进入英语路径见 affixes.json"
      },
      {
        "seg": "duce / duct",
        "role": "词根",
        "cn": "引导，带领",
        "origin": "拉丁语",
        "originForm": "",
        "story": "拉丁语 ducere（引导）→ 过去分词 ductus。duce 是\"领着走\"的人（如 dictator 的 duc），duct 是接后缀时的形态。指挥家 conductor 就是\"带着大家演奏的人\"。"
      },
      {
        "seg": "-ation (名词)",
        "role": "后缀",
        "cn": "ation",
        "origin": "见「前后缀表」"
      }
    ],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "ed",
      "u",
      "ca",
      "tion"
    ],
    "ipaUk": "/ˌedʒuˈkeɪʃn/",
    "ipaUs": "/ˌɛdʒəˈkeɪʃən/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "第三音节重读",
    "phonicsRules": [
      {
        "id": "tion",
        "rule": "-tion 读 /ʃən/，前面的 t 不读 /t/",
        "example": "na-tion, sta-tion"
      }
    ],
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🎓",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "reduce",
    "w": "reduce",
    "ipa": "/rɪˈdjuːs/ (英) /ɹəˈdus/ (美)",
    "rootId": "duce",
    "prefix": "re- (回、往回)",
    "suffix": "-duce",
    "emoji": "📉",
    "level": "初中",
    "freq": "高频",
    "src": [
      "新概念二"
    ],
    "parse": "re(往回) + duce(引导) → 往回带、往下压",
    "senses": [
      {
        "pos": "v.",
        "cn": "减少；降低",
        "note": "把数量\"往回拉\"就变少了",
        "chain": "本义 → 引申义"
      }
    ],
    "forms": {
      "past": "reduced",
      "pp": "reduced",
      "ing": "reducing",
      "s": "reduces"
    },
    "phrases": [
      {
        "p": "reduce waste",
        "cn": "减少浪费",
        "why": "把浪费\"往回收\""
      }
    ],
    "sent": "We should reduce plastic waste. 我们应该减少塑料垃圾。",
    "formation": "词根/前缀构词",
    "logic": "re(往回) + duce(引导) → 往回带、往下压",
    "parts": [
      {
        "seg": "re- (回、往回)",
        "role": "前缀",
        "cn": "re",
        "origin": "见「前后缀表」，语源与进入英语路径见 affixes.json"
      },
      {
        "seg": "duce / duct",
        "role": "词根",
        "cn": "引导，带领",
        "origin": "拉丁语",
        "originForm": "",
        "story": "拉丁语 ducere（引导）→ 过去分词 ductus。duce 是\"领着走\"的人（如 dictator 的 duc），duct 是接后缀时的形态。指挥家 conductor 就是\"带着大家演奏的人\"。"
      },
      {
        "seg": "-duce",
        "role": "后缀",
        "cn": "duce",
        "origin": "见「前后缀表」"
      }
    ],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "re",
      "duce"
    ],
    "ipaUk": "/rɪˈdjuːs/",
    "ipaUs": "/ɹəˈdus/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "第二音节重读",
    "phonicsRules": [
      {
        "id": "magic-e",
        "rule": "词尾不发音的 e（magic e）让前面的元音读字母本音",
        "example": "cake, bike, note"
      },
      {
        "id": "soft-c",
        "rule": "c 在 e/i/y 前读 /s/，其他读 /k/",
        "example": "city, cent, cat"
      }
    ],
    "formsMeta": {
      "verbType": "规则动词（AAA/ABB 型：过去式与过去分词同形）",
      "verbRule": "规则动词加 -ed；e 结尾只加 -d；辅音+y 变 ied；重读闭音节双写末字母"
    },
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📉",
    "anim": {
      "kind": "bounce",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-bounce"
    }
  },
  {
    "id": "conductor",
    "w": "conductor",
    "ipa": "/kənˈdʌktə/ (英) /kənˈdʌktɚ/ (美)",
    "rootId": "duce",
    "prefix": "con- (一起)",
    "suffix": "-or (…的人)",
    "emoji": "🎼",
    "level": "初中",
    "freq": "中频",
    "src": [
      "新概念二"
    ],
    "parse": "con(一起) + duct(引导) + or(的人) → 把大家\"带在一条道上\"的人",
    "senses": [
      {
        "pos": "n.",
        "cn": "指挥家",
        "note": "把整个乐队\"带\"在一起的人",
        "chain": "本义 → 引申义"
      },
      {
        "pos": "n.",
        "cn": "列车员；售票员",
        "note": "在车上\"引导\"乘客的人",
        "chain": "此义需整体记忆，不适用构词推导"
      },
      {
        "pos": "n.",
        "cn": "导体",
        "note": "电流的\"引路者\"",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "forms": {
      "plural": "conductors"
    },
    "phrases": [
      {
        "p": "a bus conductor",
        "cn": "公交车售票员",
        "why": "bus(公交车上) 做引导的那个人"
      }
    ],
    "sent": "The conductor raised his baton. 指挥家举起了指挥棒。",
    "formation": "词根/前缀构词",
    "logic": "con(一起) + duct(引导) + or(的人) → 把大家\"带在一条道上\"的人",
    "parts": [
      {
        "seg": "con- (一起)",
        "role": "前缀",
        "cn": "con",
        "origin": "见「前后缀表」，语源与进入英语路径见 affixes.json"
      },
      {
        "seg": "duce / duct",
        "role": "词根",
        "cn": "引导，带领",
        "origin": "拉丁语",
        "originForm": "",
        "story": "拉丁语 ducere（引导）→ 过去分词 ductus。duce 是\"领着走\"的人（如 dictator 的 duc），duct 是接后缀时的形态。指挥家 conductor 就是\"带着大家演奏的人\"。"
      },
      {
        "seg": "-or (…的人)",
        "role": "后缀",
        "cn": "or",
        "origin": "见「前后缀表」"
      }
    ],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "con",
      "duc",
      "tor"
    ],
    "ipaUk": "/kənˈdʌktə/",
    "ipaUs": "/kənˈdʌktɚ/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "第二音节重读",
    "phonicsRules": [
      {
        "id": "r-controlled",
        "rule": "元音 + r 被 r 拉住，读卷舌音 /ɑr/ /ɔr/ /ɜr/",
        "example": "car, for, bird"
      }
    ],
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🎼",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "project",
    "w": "project",
    "ipa": "/ˈprɒdʒekt/ (英) /prəˈdʒekt/ (美)",
    "rootId": "ject",
    "prefix": "pro- (向前)",
    "suffix": "-ject",
    "emoji": "📽️",
    "level": "初中",
    "freq": "高频",
    "src": [
      "新概念二",
      "课本"
    ],
    "parse": "pro(向前) + ject(扔) → 扔出去",
    "senses": [
      {
        "pos": "n.",
        "cn": "项目；工程",
        "note": "把想法\"扔\"出去落地的大任务",
        "chain": "本义 → 引申义"
      },
      {
        "pos": "v.",
        "cn": "投射；放映",
        "note": "把画面\"扔\"到幕布上",
        "chain": "此义需整体记忆，不适用构词推导"
      },
      {
        "pos": "n.",
        "cn": "课题；作业",
        "note": "学校里\"扔\"给你的研究任务",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "forms": {
      "plural": "projects",
      "past": "projected",
      "pp": "projected",
      "ing": "projecting"
    },
    "phrases": [
      {
        "p": "project the picture onto the screen",
        "cn": "把画面投到屏幕上",
        "why": "onto(到…上)：\"扔\"到屏幕上面"
      }
    ],
    "sent": "Our science project is about plants. 我们的科学课题是关于植物的。",
    "formation": "词根/前缀构词",
    "logic": "pro(向前) + ject(扔) → 扔出去",
    "parts": [
      {
        "seg": "pro- (向前)",
        "role": "前缀",
        "cn": "pro",
        "origin": "见「前后缀表」，语源与进入英语路径见 affixes.json"
      },
      {
        "seg": "ject",
        "role": "词根",
        "cn": "投掷，扔",
        "origin": "拉丁语",
        "originForm": "",
        "story": "拉丁语 jacere（扔）→ 过去分词 jactus。project 就是\"向前扔出去\"——把画面\"扔\"到幕布上就是放映，把计划\"扔\"出去就是项目。"
      },
      {
        "seg": "-ject",
        "role": "后缀",
        "cn": "ject",
        "origin": "见「前后缀表」"
      }
    ],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "project"
    ],
    "ipaUk": "/ˈprɒdʒekt/",
    "ipaUs": "/prəˈdʒekt/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "v5 已有音标拆分",
    "stress": "首音节重读",
    "phonicsRules": [
      {
        "id": "syllable",
        "rule": "先按音节切分，再逐节拼读；重音音节读得响一点、长一点",
        "example": "project"
      }
    ],
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves",
      "verbType": "规则动词（AAA/ABB 型：过去式与过去分词同形）",
      "verbRule": "规则动词加 -ed；e 结尾只加 -d；辅音+y 变 ied；重读闭音节双写末字母"
    },
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📽️",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "reject",
    "w": "reject",
    "ipa": "/rɪˈdʒekt/ (英) /ɹɪˈdʒɛkt/ (美)",
    "rootId": "ject",
    "prefix": "re- (回)",
    "suffix": "-ject",
    "emoji": "🙅",
    "level": "初中",
    "freq": "高频",
    "src": [
      "新概念三"
    ],
    "parse": "re(回) + ject(扔) → 扔回去、扔回来",
    "senses": [
      {
        "pos": "v.",
        "cn": "拒绝；不接受",
        "note": "把递来的东西\"扔回去\"",
        "chain": "本义 → 引申义"
      }
    ],
    "forms": {
      "past": "rejected",
      "pp": "rejected",
      "ing": "rejecting",
      "s": "rejects"
    },
    "phrases": [
      {
        "p": "reject an idea",
        "cn": "否决一个想法",
        "why": "把想法\"扔回\"提案人"
      }
    ],
    "sent": "Don't reject help from friends. 不要拒绝朋友的帮助。",
    "formation": "词根/前缀构词",
    "logic": "re(回) + ject(扔) → 扔回去、扔回来",
    "parts": [
      {
        "seg": "re- (回)",
        "role": "前缀",
        "cn": "re",
        "origin": "见「前后缀表」，语源与进入英语路径见 affixes.json"
      },
      {
        "seg": "ject",
        "role": "词根",
        "cn": "投掷，扔",
        "origin": "拉丁语",
        "originForm": "",
        "story": "拉丁语 jacere（扔）→ 过去分词 jactus。project 就是\"向前扔出去\"——把画面\"扔\"到幕布上就是放映，把计划\"扔\"出去就是项目。"
      },
      {
        "seg": "-ject",
        "role": "后缀",
        "cn": "ject",
        "origin": "见「前后缀表」"
      }
    ],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "re",
      "ject"
    ],
    "ipaUk": "/rɪˈdʒekt/",
    "ipaUs": "/ɹɪˈdʒɛkt/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "第二音节重读",
    "phonicsRules": [
      {
        "id": "syllable",
        "rule": "先按音节切分，再逐节拼读；重音音节读得响一点、长一点",
        "example": "re ject"
      }
    ],
    "formsMeta": {
      "verbType": "规则动词（AAA/ABB 型：过去式与过去分词同形）",
      "verbRule": "规则动词加 -ed；e 结尾只加 -d；辅音+y 变 ied；重读闭音节双写末字母"
    },
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🙅",
    "anim": {
      "kind": "bounce",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-bounce"
    }
  },
  {
    "id": "object",
    "w": "object",
    "ipa": "/ˈɒbdʒɪkt/ (英) /əbˈdʒekt/ (美)",
    "rootId": "ject",
    "prefix": "ob- (对面、逆着)",
    "suffix": "-ject",
    "emoji": "🧸",
    "level": "初中",
    "freq": "高频",
    "src": [
      "新概念二"
    ],
    "parse": "ob(在对面) + ject(扔) → 扔到对面 / 扔回来表示反对",
    "senses": [
      {
        "pos": "n.",
        "cn": "物体；物品",
        "note": "被\"扔\"在面前的实物",
        "chain": "本义 → 引申义"
      },
      {
        "pos": "v.",
        "cn": "反对",
        "note": "把意见\"扔回去\"",
        "chain": "此义需整体记忆，不适用构词推导"
      },
      {
        "pos": "n.",
        "cn": "宾语(语法)",
        "note": "动作\"扔过去砸中\"的对象",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "forms": {
      "plural": "objects",
      "past": "objected",
      "pp": "objected",
      "ing": "objecting"
    },
    "phrases": [
      {
        "p": "object to sth",
        "cn": "反对某事",
        "why": "to(朝着)：把反对意见\"扔向\"它"
      }
    ],
    "sent": "A bright object moved across the sky. 一个明亮的物体划过天空。",
    "formation": "词根/前缀构词",
    "logic": "ob(在对面) + ject(扔) → 扔到对面 / 扔回来表示反对",
    "parts": [
      {
        "seg": "ob- (对面、逆着)",
        "role": "前缀",
        "cn": "ob",
        "origin": "见「前后缀表」，语源与进入英语路径见 affixes.json"
      },
      {
        "seg": "ject",
        "role": "词根",
        "cn": "投掷，扔",
        "origin": "拉丁语",
        "originForm": "",
        "story": "拉丁语 jacere（扔）→ 过去分词 jactus。project 就是\"向前扔出去\"——把画面\"扔\"到幕布上就是放映，把计划\"扔\"出去就是项目。"
      },
      {
        "seg": "-ject",
        "role": "后缀",
        "cn": "ject",
        "origin": "见「前后缀表」"
      }
    ],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "ob",
      "ject"
    ],
    "ipaUk": "/ˈɒbdʒɪkt/",
    "ipaUs": "/əbˈdʒekt/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "v5 已有音标拆分",
    "stress": "首音节重读",
    "phonicsRules": [
      {
        "id": "syllable",
        "rule": "先按音节切分，再逐节拼读；重音音节读得响一点、长一点",
        "example": "ob ject"
      }
    ],
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves",
      "verbType": "规则动词（AAA/ABB 型：过去式与过去分词同形）",
      "verbRule": "规则动词加 -ed；e 结尾只加 -d；辅音+y 变 ied；重读闭音节双写末字母"
    },
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🧸",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "injection",
    "w": "injection",
    "ipa": "/ɪnˈdʒekʃn/ (英) /ˌɪnˈdʒɛkʃən/ (美)",
    "rootId": "ject",
    "prefix": "in- (向内)",
    "suffix": "-ion (名词)",
    "emoji": "💉",
    "level": "初中",
    "freq": "中频",
    "src": [
      "新概念一"
    ],
    "parse": "in(向内) + ject(扔) + ion(名词) → 把药水\"扔进\"身体里",
    "senses": [
      {
        "pos": "n.",
        "cn": "注射；打针",
        "note": "药水被\"扔进去\"的过程",
        "chain": "本义 → 引申义"
      }
    ],
    "forms": {
      "plural": "injections"
    },
    "phrases": [
      {
        "p": "have an injection",
        "cn": "打一针",
        "why": "have(经历)：接受一次\"扔进去\""
      }
    ],
    "sent": "The doctor gave me an injection. 医生给我打了一针。",
    "formation": "词根/前缀构词",
    "logic": "in(向内) + ject(扔) + ion(名词) → 把药水\"扔进\"身体里",
    "parts": [
      {
        "seg": "in- (向内)",
        "role": "前缀",
        "cn": "in",
        "origin": "见「前后缀表」，语源与进入英语路径见 affixes.json"
      },
      {
        "seg": "ject",
        "role": "词根",
        "cn": "投掷，扔",
        "origin": "拉丁语",
        "originForm": "",
        "story": "拉丁语 jacere（扔）→ 过去分词 jactus。project 就是\"向前扔出去\"——把画面\"扔\"到幕布上就是放映，把计划\"扔\"出去就是项目。"
      },
      {
        "seg": "-ion (名词)",
        "role": "后缀",
        "cn": "ion",
        "origin": "见「前后缀表」"
      }
    ],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "in",
      "jec",
      "tion"
    ],
    "ipaUk": "/ɪnˈdʒekʃn/",
    "ipaUs": "/ˌɪnˈdʒɛkʃən/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "第二音节重读",
    "phonicsRules": [
      {
        "id": "tion",
        "rule": "-tion 读 /ʃən/，前面的 t 不读 /t/",
        "example": "na-tion, sta-tion"
      }
    ],
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "💉",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "important",
    "w": "important",
    "ipa": "/ɪmˈpɔːtnt/ (英) /ˌɪmˈpɔɹtənt/ (美)",
    "rootId": "port",
    "prefix": "im- (in-变体, 进入)",
    "suffix": "-ant (形容词)",
    "emoji": "❗",
    "level": "小学",
    "freq": "高频",
    "src": [
      "新概念一",
      "课本"
    ],
    "parse": "im(进入) + port(搬运) + ant(…的) → 搬运进来、带进心里的",
    "senses": [
      {
        "pos": "adj.",
        "cn": "重要的",
        "note": "值得\"搬进心里\"记住的东西就是重要的",
        "chain": "本义 → 引申义"
      }
    ],
    "forms": {
      "comp": "more important",
      "sup": "most important"
    },
    "phrases": [
      {
        "p": "play an important part in",
        "cn": "在…中起重要作用",
        "why": "in(在…里)：在舞台上担当\"搬进来\"的重要角色"
      }
    ],
    "sent": "It is important to brush your teeth every day. 每天刷牙很重要。",
    "formation": "词根/前缀构词",
    "logic": "im(进入) + port(搬运) + ant(…的) → 搬运进来、带进心里的",
    "parts": [
      {
        "seg": "im- (in-变体, 进入)",
        "role": "前缀",
        "cn": "im",
        "origin": "见「前后缀表」，语源与进入英语路径见 affixes.json"
      },
      {
        "seg": "port",
        "role": "词根",
        "cn": "搬运，携带",
        "origin": "拉丁语",
        "originForm": "",
        "story": "拉丁语 portare（搬运）。transport 就是\"跨过港口搬运\"=运输；port（港口）本身就是船\"运货进出的地方\"。同源词 passport（护照）=过港口要用的证件。"
      },
      {
        "seg": "-ant (形容词)",
        "role": "后缀",
        "cn": "ant",
        "origin": "见「前后缀表」"
      }
    ],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "im",
      "por",
      "tant"
    ],
    "ipaUk": "/ɪmˈpɔːtnt/",
    "ipaUs": "/ˌɪmˈpɔɹtənt/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "第二音节重读",
    "phonicsRules": [
      {
        "id": "r-controlled",
        "rule": "元音 + r 被 r 拉住，读卷舌音 /ɑr/ /ɔr/ /ɜr/",
        "example": "car, for, bird"
      }
    ],
    "formsMeta": {},
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": {
      "base": "in-",
      "form": "im-",
      "why": "后一个音把前一个音「拉」过去了，为了好读：嘴巴已经准备发 p/b/m，鼻音 n 就跟着变成 m；遇到 l、r 就干脆变成 l、r。"
    },
    "image": "❗",
    "anim": {
      "kind": "pulse",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-pulse"
    }
  },
  {
    "id": "transport",
    "w": "transport",
    "ipa": "/ˈtrænspɔːt/ (英) /tɹænsˈpɔɹt/ (美)",
    "rootId": "port",
    "prefix": "trans- (跨过)",
    "suffix": "-port",
    "emoji": "🚌",
    "level": "初中",
    "freq": "高频",
    "src": [
      "新概念二"
    ],
    "parse": "trans(跨越) + port(搬运) → 搬着跨过去",
    "senses": [
      {
        "pos": "n.",
        "cn": "运输；交通工具",
        "note": "\"搬运\"的方式",
        "chain": "本义 → 引申义"
      },
      {
        "pos": "v.",
        "cn": "运输；运送",
        "note": "把人货\"搬过\"一段距离",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "forms": {
      "plural": "transports",
      "past": "transported",
      "pp": "transported",
      "ing": "transporting"
    },
    "phrases": [
      {
        "p": "public transport",
        "cn": "公共交通",
        "why": "public(公共的)：大家共同使用的\"搬运\"工具"
      }
    ],
    "sent": "I go to school by public transport. 我坐公共交通上学。",
    "formation": "词根/前缀构词",
    "logic": "trans(跨越) + port(搬运) → 搬着跨过去",
    "parts": [
      {
        "seg": "trans- (跨过)",
        "role": "前缀",
        "cn": "trans",
        "origin": "见「前后缀表」，语源与进入英语路径见 affixes.json"
      },
      {
        "seg": "port",
        "role": "词根",
        "cn": "搬运，携带",
        "origin": "拉丁语",
        "originForm": "",
        "story": "拉丁语 portare（搬运）。transport 就是\"跨过港口搬运\"=运输；port（港口）本身就是船\"运货进出的地方\"。同源词 passport（护照）=过港口要用的证件。"
      },
      {
        "seg": "-port",
        "role": "后缀",
        "cn": "port",
        "origin": "见「前后缀表」"
      }
    ],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "trans",
      "port"
    ],
    "ipaUk": "/ˈtrænspɔːt/",
    "ipaUs": "/tɹænsˈpɔɹt/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "第二音节重读",
    "phonicsRules": [
      {
        "id": "r-controlled",
        "rule": "元音 + r 被 r 拉住，读卷舌音 /ɑr/ /ɔr/ /ɜr/",
        "example": "car, for, bird"
      }
    ],
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves",
      "verbType": "规则动词（AAA/ABB 型：过去式与过去分词同形）",
      "verbRule": "规则动词加 -ed；e 结尾只加 -d；辅音+y 变 ied；重读闭音节双写末字母"
    },
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🚌",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "passport",
    "w": "passport",
    "ipa": "/ˈpɑːspɔːt/ (英) /ˈpæsˌpɔɹt/ (美)",
    "rootId": "port",
    "prefix": "pass (通过)",
    "suffix": "-port",
    "emoji": "🛂",
    "level": "小学",
    "freq": "中频",
    "src": [
      "新概念一"
    ],
    "parse": "pass(通过) + port(港口) → 让你通过港口的证件",
    "senses": [
      {
        "pos": "n.",
        "cn": "护照",
        "note": "过海关\"通过港口\"必带的证",
        "chain": "本义 → 引申义"
      }
    ],
    "forms": {
      "plural": "passports"
    },
    "phrases": [
      {
        "p": "show your passport",
        "cn": "出示护照",
        "why": "show(展示)给海关看的\"通过证\""
      }
    ],
    "sent": "You need a passport to travel abroad. 出国旅行需要护照。",
    "formation": "词根/前缀构词",
    "logic": "pass(通过) + port(港口) → 让你通过港口的证件",
    "parts": [
      {
        "seg": "pass (通过)",
        "role": "前缀",
        "cn": "pass",
        "origin": "见「前后缀表」，语源与进入英语路径见 affixes.json"
      },
      {
        "seg": "port",
        "role": "词根",
        "cn": "搬运，携带",
        "origin": "拉丁语",
        "originForm": "",
        "story": "拉丁语 portare（搬运）。transport 就是\"跨过港口搬运\"=运输；port（港口）本身就是船\"运货进出的地方\"。同源词 passport（护照）=过港口要用的证件。"
      },
      {
        "seg": "-port",
        "role": "后缀",
        "cn": "port",
        "origin": "见「前后缀表」"
      }
    ],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "pass",
      "port"
    ],
    "ipaUk": "/ˈpɑːspɔːt/",
    "ipaUs": "/ˈpæsˌpɔɹt/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "phonicsRules": [
      {
        "id": "r-controlled",
        "rule": "元音 + r 被 r 拉住，读卷舌音 /ɑr/ /ɔr/ /ɜr/",
        "example": "car, for, bird"
      }
    ],
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🛂",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "reporter",
    "w": "reporter",
    "ipa": "/rɪˈpɔːtə/ (英) /ɹɪˈpɔɹtɚ/ (美)",
    "rootId": "port",
    "prefix": "re- (回)",
    "suffix": "-er (…的人)",
    "emoji": "🎤",
    "level": "初中",
    "freq": "中频",
    "src": [
      "新概念二"
    ],
    "parse": "re(回) + port(搬运) + er(的人) → 把消息\"搬回来\"的人",
    "senses": [
      {
        "pos": "n.",
        "cn": "记者；报道员",
        "note": "把新闻从现场\"搬回\"给大众的人",
        "chain": "本义 → 引申义"
      }
    ],
    "forms": {
      "plural": "reporters"
    },
    "phrases": [
      {
        "p": "a news reporter",
        "cn": "新闻记者",
        "why": "news(新闻)：搬运新闻的人"
      }
    ],
    "sent": "The reporter is interviewing a scientist. 记者正在采访一位科学家。",
    "formation": "词根/前缀构词",
    "logic": "re(回) + port(搬运) + er(的人) → 把消息\"搬回来\"的人",
    "parts": [
      {
        "seg": "re- (回)",
        "role": "前缀",
        "cn": "re",
        "origin": "见「前后缀表」，语源与进入英语路径见 affixes.json"
      },
      {
        "seg": "port",
        "role": "词根",
        "cn": "搬运，携带",
        "origin": "拉丁语",
        "originForm": "",
        "story": "拉丁语 portare（搬运）。transport 就是\"跨过港口搬运\"=运输；port（港口）本身就是船\"运货进出的地方\"。同源词 passport（护照）=过港口要用的证件。"
      },
      {
        "seg": "-er (…的人)",
        "role": "后缀",
        "cn": "er",
        "origin": "见「前后缀表」"
      }
    ],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "re",
      "porter"
    ],
    "ipaUk": "/rɪˈpɔːtə/",
    "ipaUs": "/ɹɪˈpɔɹtɚ/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "第二音节重读",
    "phonicsRules": [
      {
        "id": "r-controlled",
        "rule": "元音 + r 被 r 拉住，读卷舌音 /ɑr/ /ɔr/ /ɜr/",
        "example": "car, for, bird"
      }
    ],
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🎤",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "inspect",
    "w": "inspect",
    "ipa": "/ɪnˈspekt/ (英) /ˌɪnsˈpɛkt/ (美)",
    "rootId": "spect",
    "prefix": "in- (向内)",
    "suffix": "-spect",
    "emoji": "🔍",
    "level": "初中",
    "freq": "中频",
    "src": [
      "新概念二"
    ],
    "parse": "in(向内) + spect(看) → 往里面看",
    "senses": [
      {
        "pos": "v.",
        "cn": "检查；查看",
        "note": "\"往里看\"仔细查",
        "chain": "本义 → 引申义"
      }
    ],
    "forms": {
      "past": "inspected",
      "pp": "inspected",
      "ing": "inspecting",
      "s": "inspects"
    },
    "phrases": [
      {
        "p": "inspect the room",
        "cn": "检查房间",
        "why": "把目光\"放进\"房间各个角落"
      }
    ],
    "sent": "The teacher inspected our homework. 老师检查了我们的作业。",
    "formation": "词根/前缀构词",
    "logic": "in(向内) + spect(看) → 往里面看",
    "parts": [
      {
        "seg": "in- (向内)",
        "role": "前缀",
        "cn": "in",
        "origin": "见「前后缀表」，语源与进入英语路径见 affixes.json"
      },
      {
        "seg": "spect",
        "role": "词根",
        "cn": "看",
        "origin": "拉丁语",
        "originForm": "",
        "story": "拉丁语 specere（看）→ 过去分词 spectus。spectator（观众）就是\"看的人\"，inspect 是\"往里看\"=检查。著名的世界语 Esperanto 本意\"希望者\"，也有同源的 spect 词族。"
      },
      {
        "seg": "-spect",
        "role": "后缀",
        "cn": "spect",
        "origin": "见「前后缀表」"
      }
    ],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "in",
      "spect"
    ],
    "ipaUk": "/ɪnˈspekt/",
    "ipaUs": "/ˌɪnsˈpɛkt/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "第二音节重读",
    "phonicsRules": [
      {
        "id": "syllable",
        "rule": "先按音节切分，再逐节拼读；重音音节读得响一点、长一点",
        "example": "in spect"
      }
    ],
    "formsMeta": {
      "verbType": "规则动词（AAA/ABB 型：过去式与过去分词同形）",
      "verbRule": "规则动词加 -ed；e 结尾只加 -d；辅音+y 变 ied；重读闭音节双写末字母"
    },
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🔍",
    "anim": {
      "kind": "bounce",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-bounce"
    }
  },
  {
    "id": "respect",
    "w": "respect",
    "ipa": "/rɪˈspekt/ (英) /ɹɪsˈpɛkt/ (美)",
    "rootId": "spect",
    "prefix": "re- (反复、回)",
    "suffix": "-spect",
    "emoji": "🙇",
    "level": "初中",
    "freq": "高频",
    "src": [
      "新概念二"
    ],
    "parse": "re(反复) + spect(看) → 反复看、抬头看 → 重视",
    "senses": [
      {
        "pos": "n.",
        "cn": "尊敬；尊重",
        "note": "值得反复注视的人",
        "chain": "本义 → 引申义"
      },
      {
        "pos": "v.",
        "cn": "尊敬；尊重",
        "note": "总是\"仰望看\"他",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "forms": {
      "past": "respected",
      "pp": "respected",
      "ing": "respecting",
      "s": "respects",
      "plural": "respects"
    },
    "phrases": [
      {
        "p": "respect the rules",
        "cn": "尊重规则",
        "why": "对规则\"反复注视\"→认真遵守"
      }
    ],
    "sent": "We should respect our teachers and parents. 我们应该尊敬老师和父母。",
    "formation": "词根/前缀构词",
    "logic": "re(反复) + spect(看) → 反复看、抬头看 → 重视",
    "parts": [
      {
        "seg": "re- (反复、回)",
        "role": "前缀",
        "cn": "re",
        "origin": "见「前后缀表」，语源与进入英语路径见 affixes.json"
      },
      {
        "seg": "spect",
        "role": "词根",
        "cn": "看",
        "origin": "拉丁语",
        "originForm": "",
        "story": "拉丁语 specere（看）→ 过去分词 spectus。spectator（观众）就是\"看的人\"，inspect 是\"往里看\"=检查。著名的世界语 Esperanto 本意\"希望者\"，也有同源的 spect 词族。"
      },
      {
        "seg": "-spect",
        "role": "后缀",
        "cn": "spect",
        "origin": "见「前后缀表」"
      }
    ],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "re",
      "spect"
    ],
    "ipaUk": "/rɪˈspekt/",
    "ipaUs": "/ɹɪsˈpɛkt/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "第二音节重读",
    "phonicsRules": [
      {
        "id": "syllable",
        "rule": "先按音节切分，再逐节拼读；重音音节读得响一点、长一点",
        "example": "re spect"
      }
    ],
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves",
      "verbType": "规则动词（AAA/ABB 型：过去式与过去分词同形）",
      "verbRule": "规则动词加 -ed；e 结尾只加 -d；辅音+y 变 ied；重读闭音节双写末字母"
    },
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🙇",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "expect",
    "w": "expect",
    "ipa": "/ɪkˈspekt/ (英) /ɪksˈpɛkt/ (美)",
    "rootId": "spect",
    "prefix": "ex- (向外) → (ex-)s-pect",
    "suffix": "",
    "emoji": "🤔",
    "level": "初中",
    "freq": "高频",
    "src": [
      "新概念二"
    ],
    "parse": "ex(向外) + (s)pect(看) → 向外望、等着看",
    "senses": [
      {
        "pos": "v.",
        "cn": "期待；预料",
        "note": "伸长脖子\"往外看\"，等着它出现",
        "chain": "本义 → 引申义"
      }
    ],
    "forms": {
      "past": "expected",
      "pp": "expected",
      "ing": "expecting",
      "s": "expects"
    },
    "phrases": [
      {
        "p": "as expected",
        "cn": "正如所料",
        "why": "as(如同)：跟\"望见\"的一样"
      }
    ],
    "sent": "I expect a letter from my pen friend. 我期待着笔友的来信。",
    "formation": "词根/前缀构词",
    "logic": "ex(向外) + (s)pect(看) → 向外望、等着看",
    "parts": [
      {
        "seg": "ex- (向外) → (ex-)s-pect",
        "role": "前缀",
        "cn": "ex",
        "origin": "见「前后缀表」，语源与进入英语路径见 affixes.json"
      },
      {
        "seg": "spect",
        "role": "词根",
        "cn": "看",
        "origin": "拉丁语",
        "originForm": "",
        "story": "拉丁语 specere（看）→ 过去分词 spectus。spectator（观众）就是\"看的人\"，inspect 是\"往里看\"=检查。著名的世界语 Esperanto 本意\"希望者\"，也有同源的 spect 词族。"
      }
    ],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "ex",
      "pect"
    ],
    "ipaUk": "/ɪkˈspekt/",
    "ipaUs": "/ɪksˈpɛkt/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "第二音节重读",
    "phonicsRules": [
      {
        "id": "syllable",
        "rule": "先按音节切分，再逐节拼读；重音音节读得响一点、长一点",
        "example": "ex pect"
      }
    ],
    "formsMeta": {
      "verbType": "规则动词（AAA/ABB 型：过去式与过去分词同形）",
      "verbRule": "规则动词加 -ed；e 结尾只加 -d；辅音+y 变 ied；重读闭音节双写末字母"
    },
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🤔",
    "anim": {
      "kind": "bounce",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-bounce"
    }
  },
  {
    "id": "visit",
    "w": "visit",
    "ipa": "/ˈvɪzɪt/ (英) /ˈvɪzɪt/ (美)",
    "rootId": "vis",
    "prefix": "",
    "suffix": "-it",
    "emoji": "🏠",
    "level": "小学",
    "freq": "高频",
    "src": [
      "新概念一",
      "课本"
    ],
    "parse": "vis(看) + it(走) → 去看看",
    "senses": [
      {
        "pos": "v.",
        "cn": "参观；拜访",
        "note": "走过去\"看一看\"",
        "chain": "本义 → 引申义"
      },
      {
        "pos": "n.",
        "cn": "参观；拜访",
        "note": "一次\"去看看\"的行动",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "forms": {
      "plural": "visits",
      "past": "visited",
      "pp": "visited",
      "ing": "visiting",
      "s": "visits"
    },
    "phrases": [
      {
        "p": "pay a visit to",
        "cn": "拜访；参观",
        "why": "pay(付出)：付出一次\"去看看\""
      }
    ],
    "sent": "We visited the Science Museum last week. 上周我们参观了科学博物馆。",
    "formation": "词根/前缀构词",
    "logic": "vis(看) + it(走) → 去看看",
    "parts": [
      {
        "seg": "vis / vid",
        "role": "词根",
        "cn": "看",
        "origin": "拉丁语",
        "originForm": "",
        "story": "拉丁语 videre（看）→ 过去分词 visus。visit 是\"去看某人\"，television 是\"从远处（tele）传来的影像（vis）\"。"
      },
      {
        "seg": "-it",
        "role": "后缀",
        "cn": "it",
        "origin": "见「前后缀表」"
      }
    ],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "vis",
      "it"
    ],
    "ipaUk": "/ˈvɪzɪt/",
    "ipaUs": "/ˈvɪzɪt/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "phonicsRules": [
      {
        "id": "closed",
        "rule": "闭音节：元音被辅音关住，读短音（a /æ/, e /ɛ/, i /ɪ/, o /ɒ/, u /ʌ/）",
        "example": "cat, bed, pig, dog, cup"
      }
    ],
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves",
      "verbType": "规则动词（AAA/ABB 型：过去式与过去分词同形）",
      "verbRule": "规则动词加 -ed；e 结尾只加 -d；辅音+y 变 ied；重读闭音节双写末字母"
    },
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🏠",
    "anim": {
      "kind": "bounce",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-bounce"
    }
  },
  {
    "id": "television",
    "w": "television",
    "ipa": "/ˈtelɪvɪʒn/ (英) /ˈtɛləˌvɪʒən/ (美)",
    "rootId": "vis",
    "prefix": "tele- (远)",
    "suffix": "-vision",
    "emoji": "📺",
    "level": "小学",
    "freq": "高频",
    "src": [
      "新概念一",
      "课本"
    ],
    "parse": "tele(远) + vis(看) + ion(名词) → 让远处的东西被看见",
    "senses": [
      {
        "pos": "n.",
        "cn": "电视",
        "note": "把远方画面\"送到眼前\"的机器",
        "chain": "本义 → 引申义"
      }
    ],
    "forms": {
      "plural": "televisions"
    },
    "phrases": [
      {
        "p": "watch television",
        "cn": "看电视",
        "why": "watch(注视)着\"远处的影像\""
      }
    ],
    "sent": "Don't watch television too long. 不要看太久电视。",
    "formation": "词根/前缀构词",
    "logic": "tele(远) + vis(看) + ion(名词) → 让远处的东西被看见",
    "parts": [
      {
        "seg": "tele- (远)",
        "role": "前缀",
        "cn": "tele",
        "origin": "见「前后缀表」，语源与进入英语路径见 affixes.json"
      },
      {
        "seg": "vis / vid",
        "role": "词根",
        "cn": "看",
        "origin": "拉丁语",
        "originForm": "",
        "story": "拉丁语 videre（看）→ 过去分词 visus。visit 是\"去看某人\"，television 是\"从远处（tele）传来的影像（vis）\"。"
      },
      {
        "seg": "-vision",
        "role": "后缀",
        "cn": "vision",
        "origin": "见「前后缀表」"
      }
    ],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "tele",
      "vi",
      "sion"
    ],
    "ipaUk": "/ˈtelɪvɪʒn/",
    "ipaUs": "/ˈtɛləˌvɪʒən/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "phonicsRules": [
      {
        "id": "syllable",
        "rule": "先按音节切分，再逐节拼读；重音音节读得响一点、长一点",
        "example": "tele vi sion"
      }
    ],
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📺",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "vision",
    "w": "vision",
    "ipa": "/ˈvɪʒn/ (英) /ˈvɪʒən/ (美)",
    "rootId": "vis",
    "prefix": "",
    "suffix": "-ion (名词)",
    "emoji": "👁️",
    "level": "高中",
    "freq": "中频",
    "src": [
      "新概念三"
    ],
    "parse": "vis(看) + ion(名词) → \"看\"的能力/所见",
    "senses": [
      {
        "pos": "n.",
        "cn": "视力；视觉",
        "note": "\"看\"的本事",
        "chain": "本义 → 引申义"
      },
      {
        "pos": "n.",
        "cn": "愿景；眼光",
        "note": "心里\"看见\"的未来",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "forms": {
      "plural": "visions"
    },
    "phrases": [
      {
        "p": "a man of vision",
        "cn": "有远见的人",
        "why": "心里能\"看见\"远方的人"
      }
    ],
    "sent": "She has poor vision and wears glasses. 她视力不好，戴着眼镜。",
    "formation": "词根/前缀构词",
    "logic": "vis(看) + ion(名词) → \"看\"的能力/所见",
    "parts": [
      {
        "seg": "vis / vid",
        "role": "词根",
        "cn": "看",
        "origin": "拉丁语",
        "originForm": "",
        "story": "拉丁语 videre（看）→ 过去分词 visus。visit 是\"去看某人\"，television 是\"从远处（tele）传来的影像（vis）\"。"
      },
      {
        "seg": "-ion (名词)",
        "role": "后缀",
        "cn": "ion",
        "origin": "见「前后缀表」"
      }
    ],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "vi",
      "sion"
    ],
    "ipaUk": "/ˈvɪʒn/",
    "ipaUs": "/ˈvɪʒən/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "phonicsRules": [
      {
        "id": "syllable",
        "rule": "先按音节切分，再逐节拼读；重音音节读得响一点、长一点",
        "example": "vi sion"
      }
    ],
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "👁️",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "invisible",
    "w": "invisible",
    "ipa": "/ɪnˈvɪzəbl/ (英) /ˌɪnˈvɪzəbəl/ (美)",
    "rootId": "vis",
    "prefix": "in- (不)",
    "suffix": "-ible (能…的)",
    "emoji": "👻",
    "level": "初中",
    "freq": "中频",
    "src": [
      "新概念二"
    ],
    "parse": "in(不) + vis(看) + ible(能…的) → 不能被看见的",
    "senses": [
      {
        "pos": "adj.",
        "cn": "看不见的；隐形的",
        "note": "\"看不了\"就是隐形的",
        "chain": "本义 → 引申义"
      }
    ],
    "forms": {
      "comp": "more invisible",
      "sup": "most invisible"
    },
    "phrases": [
      {
        "p": "an invisible friend",
        "cn": "想象中的朋友",
        "why": "\"看不见\"却\"存在\"的朋友"
      }
    ],
    "sent": "Air is invisible but real. 空气看不见但真实存在。",
    "formation": "词根/前缀构词",
    "logic": "in(不) + vis(看) + ible(能…的) → 不能被看见的",
    "parts": [
      {
        "seg": "in- (不)",
        "role": "前缀",
        "cn": "in",
        "origin": "见「前后缀表」，语源与进入英语路径见 affixes.json"
      },
      {
        "seg": "vis / vid",
        "role": "词根",
        "cn": "看",
        "origin": "拉丁语",
        "originForm": "",
        "story": "拉丁语 videre（看）→ 过去分词 visus。visit 是\"去看某人\"，television 是\"从远处（tele）传来的影像（vis）\"。"
      },
      {
        "seg": "-ible (能…的)",
        "role": "后缀",
        "cn": "ible",
        "origin": "见「前后缀表」"
      }
    ],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "in",
      "vis",
      "i",
      "ble"
    ],
    "ipaUk": "/ɪnˈvɪzəbl/",
    "ipaUs": "/ˌɪnˈvɪzəbəl/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "第二音节重读",
    "phonicsRules": [
      {
        "id": "magic-e",
        "rule": "词尾不发音的 e（magic e）让前面的元音读字母本音",
        "example": "cake, bike, note"
      }
    ],
    "formsMeta": {},
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "👻",
    "anim": {
      "kind": "pulse",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-pulse"
    }
  },
  {
    "id": "dictionary",
    "w": "dictionary",
    "ipa": "/ˈdɪkʃənri/ (英) /ˈdɪkʃəˌnɛɹi/ (美)",
    "rootId": "dict",
    "prefix": "dict (说)",
    "suffix": "-ion + -ary (名词)",
    "emoji": "📖",
    "level": "小学",
    "freq": "高频",
    "src": [
      "新概念一",
      "课本"
    ],
    "parse": "dict(说) + ion(名词) + ary(集合) → 收集\"话语\"的书",
    "senses": [
      {
        "pos": "n.",
        "cn": "词典；字典",
        "note": "把所有\"说法\"收集起来的书",
        "chain": "本义 → 引申义"
      }
    ],
    "forms": {
      "plural": "dictionaries"
    },
    "phrases": [
      {
        "p": "look up a word in the dictionary",
        "cn": "在词典里查单词",
        "why": "look up(向上看)：把词从书页里\"往上找出来\""
      }
    ],
    "sent": "When you meet a new word, look it up in the dictionary. 遇到生词就查词典。",
    "formation": "词根/前缀构词",
    "logic": "dict(说) + ion(名词) + ary(集合) → 收集\"话语\"的书",
    "parts": [
      {
        "seg": "dict (说)",
        "role": "前缀",
        "cn": "dict",
        "origin": "见「前后缀表」，语源与进入英语路径见 affixes.json"
      },
      {
        "seg": "dict",
        "role": "词根",
        "cn": "说，宣布",
        "origin": "拉丁语",
        "originForm": "",
        "story": "拉丁语 dicere（说）→ dictus。dictionary 就是\"收集话语的书\"=词典；predict 是\"提前（pre）说\"=预言。"
      },
      {
        "seg": "-ion + -ary (名词)",
        "role": "后缀",
        "cn": "ion + -ary",
        "origin": "见「前后缀表」"
      }
    ],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "dic",
      "tio",
      "nary"
    ],
    "ipaUk": "/ˈdɪkʃənri/",
    "ipaUs": "/ˈdɪkʃəˌnɛɹi/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "phonicsRules": [
      {
        "id": "r-controlled",
        "rule": "元音 + r 被 r 拉住，读卷舌音 /ɑr/ /ɔr/ /ɜr/",
        "example": "car, for, bird"
      }
    ],
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📖",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "predict",
    "w": "predict",
    "ipa": "/prɪˈdɪkt/ (英) /pɹɪˈdɪkt/ (美)",
    "rootId": "dict",
    "prefix": "pre- (提前)",
    "suffix": "-dict",
    "emoji": "🔮",
    "level": "高中",
    "freq": "高频",
    "src": [
      "新概念三"
    ],
    "parse": "pre(提前) + dict(说) → 提前说出来",
    "senses": [
      {
        "pos": "v.",
        "cn": "预言；预测",
        "note": "事情发生前\"先说\"",
        "chain": "本义 → 引申义"
      },
      {
        "pos": "n. prediction",
        "cn": "预言(名词形式)",
        "note": "pre + dict + ion：提前说的话",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "forms": {
      "past": "predicted",
      "pp": "predicted",
      "ing": "predicting",
      "s": "predicts"
    },
    "phrases": [
      {
        "p": "predict the future",
        "cn": "预测未来",
        "why": "future(还没发生的事)：提前\"说\"它"
      }
    ],
    "sent": "Scientists can predict the weather. 科学家能预测天气。",
    "formation": "词根/前缀构词",
    "logic": "pre(提前) + dict(说) → 提前说出来",
    "parts": [
      {
        "seg": "pre- (提前)",
        "role": "前缀",
        "cn": "pre",
        "origin": "见「前后缀表」，语源与进入英语路径见 affixes.json"
      },
      {
        "seg": "dict",
        "role": "词根",
        "cn": "说，宣布",
        "origin": "拉丁语",
        "originForm": "",
        "story": "拉丁语 dicere（说）→ dictus。dictionary 就是\"收集话语的书\"=词典；predict 是\"提前（pre）说\"=预言。"
      },
      {
        "seg": "-dict",
        "role": "后缀",
        "cn": "dict",
        "origin": "见「前后缀表」"
      }
    ],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "pre",
      "dict"
    ],
    "ipaUk": "/prɪˈdɪkt/",
    "ipaUs": "/pɹɪˈdɪkt/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "第二音节重读",
    "phonicsRules": [
      {
        "id": "syllable",
        "rule": "先按音节切分，再逐节拼读；重音音节读得响一点、长一点",
        "example": "pre dict"
      }
    ],
    "formsMeta": {
      "verbType": "规则动词（AAA/ABB 型：过去式与过去分词同形）",
      "verbRule": "规则动词加 -ed；e 结尾只加 -d；辅音+y 变 ied；重读闭音节双写末字母"
    },
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🔮",
    "anim": {
      "kind": "bounce",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-bounce"
    }
  },
  {
    "id": "contradict",
    "w": "contradict",
    "ipa": "/ˌkɒntrəˈdɪkt/ (英) /ˌkɑntɹəˈdɪkt/ (美)",
    "rootId": "dict",
    "prefix": "contra- (相反)",
    "suffix": "-dict",
    "emoji": "⚔️",
    "level": "高中",
    "freq": "低频",
    "src": [
      "新概念四"
    ],
    "parse": "contra(相反) + dict(说) → 反着说",
    "senses": [
      {
        "pos": "v.",
        "cn": "反驳；与…矛盾",
        "note": "\"说反话\"来顶回去",
        "chain": "本义 → 引申义"
      }
    ],
    "forms": {
      "past": "contradicted",
      "pp": "contradicted",
      "ing": "contradicting",
      "s": "contradicts"
    },
    "phrases": [
      {
        "p": "contradict oneself",
        "cn": "自相矛盾",
        "why": "oneself(自己)：跟自己\"说反话\""
      }
    ],
    "sent": "Don't contradict your teacher in class. 课堂上不要反驳老师。",
    "formation": "词根/前缀构词",
    "logic": "contra(相反) + dict(说) → 反着说",
    "parts": [
      {
        "seg": "contra- (相反)",
        "role": "前缀",
        "cn": "contra",
        "origin": "见「前后缀表」，语源与进入英语路径见 affixes.json"
      },
      {
        "seg": "dict",
        "role": "词根",
        "cn": "说，宣布",
        "origin": "拉丁语",
        "originForm": "",
        "story": "拉丁语 dicere（说）→ dictus。dictionary 就是\"收集话语的书\"=词典；predict 是\"提前（pre）说\"=预言。"
      },
      {
        "seg": "-dict",
        "role": "后缀",
        "cn": "dict",
        "origin": "见「前后缀表」"
      }
    ],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "con",
      "tra",
      "dict"
    ],
    "ipaUk": "/ˌkɒntrəˈdɪkt/",
    "ipaUs": "/ˌkɑntɹəˈdɪkt/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "第三音节重读",
    "phonicsRules": [
      {
        "id": "syllable",
        "rule": "先按音节切分，再逐节拼读；重音音节读得响一点、长一点",
        "example": "con tra dict"
      }
    ],
    "formsMeta": {
      "verbType": "规则动词（AAA/ABB 型：过去式与过去分词同形）",
      "verbRule": "规则动词加 -ed；e 结尾只加 -d；辅音+y 变 ied；重读闭音节双写末字母"
    },
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "⚔️",
    "anim": {
      "kind": "bounce",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-bounce"
    }
  },
  {
    "id": "submit",
    "w": "submit",
    "ipa": "/səbˈmɪt/ (英) /səbˈmɪt/ (美)",
    "rootId": "mit",
    "prefix": "sub- (下面→从下往上)",
    "suffix": "-mit",
    "emoji": "📤",
    "level": "高中",
    "freq": "高频",
    "src": [
      "新概念三"
    ],
    "parse": "sub(从下面) + mit(送) → 从下面送上去",
    "senses": [
      {
        "pos": "v.",
        "cn": "提交；上交",
        "note": "把作业\"从下往上送\"给老师",
        "chain": "本义 → 引申义"
      }
    ],
    "forms": {
      "past": "submitted",
      "pp": "submitted",
      "ing": "submitting",
      "s": "submits"
    },
    "phrases": [
      {
        "p": "submit homework",
        "cn": "交作业",
        "why": "把作业\"送上去\""
      }
    ],
    "sent": "Please submit your homework before Friday. 请在周五前交作业。",
    "formation": "词根/前缀构词",
    "logic": "sub(从下面) + mit(送) → 从下面送上去",
    "parts": [
      {
        "seg": "sub- (下面→从下往上)",
        "role": "前缀",
        "cn": "sub",
        "origin": "见「前后缀表」，语源与进入英语路径见 affixes.json"
      },
      {
        "seg": "mit / miss",
        "role": "词根",
        "cn": "送，发出",
        "origin": "拉丁语",
        "originForm": "",
        "story": "拉丁语 mittere（送出）→ 过去分词 missus。submit 是\"从下面（sub）送上去\"=提交；miss 是\"送走了、没了\"=错过。"
      },
      {
        "seg": "-mit",
        "role": "后缀",
        "cn": "mit",
        "origin": "见「前后缀表」"
      }
    ],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "sub",
      "mit"
    ],
    "ipaUk": "/səbˈmɪt/",
    "ipaUs": "/səbˈmɪt/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "第二音节重读",
    "phonicsRules": [
      {
        "id": "syllable",
        "rule": "先按音节切分，再逐节拼读；重音音节读得响一点、长一点",
        "example": "sub mit"
      }
    ],
    "formsMeta": {
      "verbType": "规则动词（AAA/ABB 型：过去式与过去分词同形）",
      "verbRule": "规则动词加 -ed；e 结尾只加 -d；辅音+y 变 ied；重读闭音节双写末字母"
    },
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📤",
    "anim": {
      "kind": "bounce",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-bounce"
    }
  },
  {
    "id": "admit",
    "w": "admit",
    "ipa": "/ədˈmɪt/ (英) /ədˈmɪt/ (美)",
    "rootId": "mit",
    "prefix": "ad- (朝向) + mit",
    "suffix": "",
    "emoji": "🎫",
    "level": "初中",
    "freq": "高频",
    "src": [
      "新概念二"
    ],
    "parse": "ad(朝向) + mit(送) → 送进来、放进来",
    "senses": [
      {
        "pos": "v.",
        "cn": "承认",
        "note": "把真话\"送出来\"给别人听",
        "chain": "本义 → 引申义"
      },
      {
        "pos": "v.",
        "cn": "准许进入",
        "note": "\"放进来\"",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "forms": {
      "past": "admitted",
      "pp": "admitted",
      "ing": "admitting",
      "s": "admits"
    },
    "phrases": [
      {
        "p": "admit a mistake",
        "cn": "承认错误",
        "why": "把错误\"送出来\"当众承认"
      }
    ],
    "sent": "He admitted that he was wrong. 他承认自己错了。",
    "formation": "词根/前缀构词",
    "logic": "ad(朝向) + mit(送) → 送进来、放进来",
    "parts": [
      {
        "seg": "ad- (朝向) + mit",
        "role": "前缀",
        "cn": "ad",
        "origin": "见「前后缀表」，语源与进入英语路径见 affixes.json"
      },
      {
        "seg": "mit / miss",
        "role": "词根",
        "cn": "送，发出",
        "origin": "拉丁语",
        "originForm": "",
        "story": "拉丁语 mittere（送出）→ 过去分词 missus。submit 是\"从下面（sub）送上去\"=提交；miss 是\"送走了、没了\"=错过。"
      }
    ],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "ad",
      "mit"
    ],
    "ipaUk": "/ədˈmɪt/",
    "ipaUs": "/ədˈmɪt/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "第二音节重读",
    "phonicsRules": [
      {
        "id": "closed",
        "rule": "闭音节：元音被辅音关住，读短音（a /æ/, e /ɛ/, i /ɪ/, o /ɒ/, u /ʌ/）",
        "example": "cat, bed, pig, dog, cup"
      }
    ],
    "formsMeta": {
      "verbType": "规则动词（AAA/ABB 型：过去式与过去分词同形）",
      "verbRule": "规则动词加 -ed；e 结尾只加 -d；辅音+y 变 ied；重读闭音节双写末字母"
    },
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🎫",
    "anim": {
      "kind": "bounce",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-bounce"
    }
  },
  {
    "id": "miss",
    "w": "miss",
    "ipa": "/mɪs/ (英) /mɪs/ (美)",
    "rootId": "mit",
    "prefix": "",
    "suffix": "",
    "emoji": "😢",
    "level": "小学",
    "freq": "高频",
    "src": [
      "新概念一",
      "课本"
    ],
    "parse": "miss(mit 送走) → 送走了、不在了",
    "senses": [
      {
        "pos": "v.",
        "cn": "想念",
        "note": "被\"送走\"的人，心里空落落的",
        "chain": "本义 → 引申义"
      },
      {
        "pos": "v.",
        "cn": "错过；未赶上",
        "note": "东西被\"送走\"了，没接住",
        "chain": "此义需整体记忆，不适用构词推导"
      },
      {
        "pos": "v.",
        "cn": "未击中",
        "note": "\"没送到位\"",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "forms": {
      "past": "missed",
      "pp": "missed",
      "ing": "missing",
      "s": "misses"
    },
    "phrases": [
      {
        "p": "miss the bus",
        "cn": "没赶上公交车",
        "why": "公交车被\"送走\"了，你没跟上"
      },
      {
        "p": "miss you",
        "cn": "想你",
        "why": "人被\"送走\"不在身边，所以想念"
      }
    ],
    "sent": "I missed the early bus this morning. 今天早上我错过了早班车。",
    "formation": "词根/前缀构词",
    "logic": "miss(mit 送走) → 送走了、不在了",
    "parts": [
      {
        "seg": "mit / miss",
        "role": "词根",
        "cn": "送，发出",
        "origin": "拉丁语",
        "originForm": "",
        "story": "拉丁语 mittere（送出）→ 过去分词 missus。submit 是\"从下面（sub）送上去\"=提交；miss 是\"送走了、没了\"=错过。"
      }
    ],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "miss"
    ],
    "ipaUk": "/mɪs/",
    "ipaUs": "/mɪs/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "phonicsRules": [
      {
        "id": "closed",
        "rule": "闭音节：元音被辅音关住，读短音（a /æ/, e /ɛ/, i /ɪ/, o /ɒ/, u /ʌ/）",
        "example": "cat, bed, pig, dog, cup"
      }
    ],
    "formsMeta": {
      "verbType": "规则动词（AAA/ABB 型：过去式与过去分词同形）",
      "verbRule": "规则动词加 -ed；e 结尾只加 -d；辅音+y 变 ied；重读闭音节双写末字母"
    },
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": {
      "base": "mit",
      "form": "mit",
      "why": "重音挪位或换词性时，词干会换样式（miss），意思不变——像同一件衣服换颜色。",
      "kind": "词根元音弱化"
    },
    "image": "😢",
    "anim": {
      "kind": "bounce",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-bounce"
    }
  },
  {
    "id": "mission",
    "w": "mission",
    "ipa": "/ˈmɪʃn/ (英) /ˈmɪʃən/ (美)",
    "rootId": "mit",
    "prefix": "miss(送)",
    "suffix": "-ion (名词)",
    "emoji": "🚀",
    "level": "高中",
    "freq": "中频",
    "src": [
      "新概念三"
    ],
    "parse": "miss(送) + ion(名词) → 被派送出去的任务",
    "senses": [
      {
        "pos": "n.",
        "cn": "任务；使命",
        "note": "被\"派送\"去办的大事",
        "chain": "本义 → 引申义"
      }
    ],
    "forms": {
      "plural": "missions"
    },
    "phrases": [
      {
        "p": "on a mission",
        "cn": "执行任务中",
        "why": "on(在…上)：正站在\"使命\"上"
      }
    ],
    "sent": "The astronauts finished their mission. 宇航员完成了任务。",
    "formation": "词根/前缀构词",
    "logic": "miss(送) + ion(名词) → 被派送出去的任务",
    "parts": [
      {
        "seg": "miss(送)",
        "role": "前缀",
        "cn": "miss",
        "origin": "见「前后缀表」，语源与进入英语路径见 affixes.json"
      },
      {
        "seg": "mit / miss",
        "role": "词根",
        "cn": "送，发出",
        "origin": "拉丁语",
        "originForm": "",
        "story": "拉丁语 mittere（送出）→ 过去分词 missus。submit 是\"从下面（sub）送上去\"=提交；miss 是\"送走了、没了\"=错过。"
      },
      {
        "seg": "-ion (名词)",
        "role": "后缀",
        "cn": "ion",
        "origin": "见「前后缀表」"
      }
    ],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "mis",
      "sion"
    ],
    "ipaUk": "/ˈmɪʃn/",
    "ipaUs": "/ˈmɪʃən/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "phonicsRules": [
      {
        "id": "syllable",
        "rule": "先按音节切分，再逐节拼读；重音音节读得响一点、长一点",
        "example": "mis sion"
      }
    ],
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🚀",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "audience",
    "w": "audience",
    "ipa": "/ˈɔːdiəns/ (英) /ˈɑdiəns/ (美)",
    "rootId": "aud",
    "prefix": "audi (听)",
    "suffix": "-ence (名词)",
    "emoji": "👏",
    "level": "初中",
    "freq": "中频",
    "src": [
      "新概念二"
    ],
    "parse": "audi(听) + ence(名词) → 听的人(集合)",
    "senses": [
      {
        "pos": "n.",
        "cn": "观众；听众",
        "note": "\"听的人\"组成的群体",
        "chain": "本义 → 引申义"
      }
    ],
    "forms": {
      "plural": "audiences"
    },
    "phrases": [
      {
        "p": "a large audience",
        "cn": "很多观众",
        "why": "large(大)形容\"听的人\"多"
      }
    ],
    "sent": "The magician performed for a large audience. 魔术师为很多观众表演。",
    "formation": "词根/前缀构词",
    "logic": "audi(听) + ence(名词) → 听的人(集合)",
    "parts": [
      {
        "seg": "audi (听)",
        "role": "前缀",
        "cn": "audi",
        "origin": "见「前后缀表」，语源与进入英语路径见 affixes.json"
      },
      {
        "seg": "aud",
        "role": "词根",
        "cn": "听",
        "origin": "拉丁语",
        "originForm": "",
        "story": "拉丁语 audire（听）。audience（观众/听众）就是\"听的人\"，audio（音频）就是\"听的东西\"。"
      },
      {
        "seg": "-ence (名词)",
        "role": "后缀",
        "cn": "ence",
        "origin": "见「前后缀表」"
      }
    ],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "au",
      "di",
      "ence"
    ],
    "ipaUk": "/ˈɔːdiəns/",
    "ipaUs": "/ˈɑdiəns/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "phonicsRules": [
      {
        "id": "magic-e",
        "rule": "词尾不发音的 e（magic e）让前面的元音读字母本音",
        "example": "cake, bike, note"
      },
      {
        "id": "soft-c",
        "rule": "c 在 e/i/y 前读 /s/，其他读 /k/",
        "example": "city, cent, cat"
      }
    ],
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "👏",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "audio",
    "w": "audio",
    "ipa": "/ˈɔːdiəʊ/ (英) /ˈɑdiˌoʊ/ (美)",
    "rootId": "aud",
    "prefix": "audi (听)",
    "suffix": "-o",
    "emoji": "🎧",
    "level": "初中",
    "freq": "中频",
    "src": [
      "课本"
    ],
    "parse": "audi(听) → 和\"听\"有关的东西",
    "senses": [
      {
        "pos": "n./adj.",
        "cn": "音频；声音(的)",
        "note": "能\"听\"的内容",
        "chain": "本义 → 引申义"
      }
    ],
    "forms": {
      "plural": "audioes"
    },
    "phrases": [
      {
        "p": "audio player",
        "cn": "音频播放器",
        "why": "播放\"听的东西\"的机器"
      }
    ],
    "sent": "Listen to the audio and repeat. 听录音并跟读。",
    "formation": "词根/前缀构词",
    "logic": "audi(听) → 和\"听\"有关的东西",
    "parts": [
      {
        "seg": "audi (听)",
        "role": "前缀",
        "cn": "audi",
        "origin": "见「前后缀表」，语源与进入英语路径见 affixes.json"
      },
      {
        "seg": "aud",
        "role": "词根",
        "cn": "听",
        "origin": "拉丁语",
        "originForm": "",
        "story": "拉丁语 audire（听）。audience（观众/听众）就是\"听的人\"，audio（音频）就是\"听的东西\"。"
      },
      {
        "seg": "-o",
        "role": "后缀",
        "cn": "o",
        "origin": "见「前后缀表」"
      }
    ],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "au",
      "dio"
    ],
    "ipaUk": "/ˈɔːdiəʊ/",
    "ipaUs": "/ˈɑdiˌoʊ/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "phonicsRules": [
      {
        "id": "closed",
        "rule": "闭音节：元音被辅音关住，读短音（a /æ/, e /ɛ/, i /ɪ/, o /ɒ/, u /ʌ/）",
        "example": "cat, bed, pig, dog, cup"
      }
    ],
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🎧",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "photograph",
    "w": "photograph",
    "ipa": "/ˈfəʊtəɡrɑːf/ (英) /ˈfoʊtəɡˌɹæf/ (美)",
    "rootId": "graph",
    "prefix": "photo- (光)",
    "suffix": "-graph (写/画)",
    "emoji": "📷",
    "level": "初中",
    "freq": "高频",
    "src": [
      "新概念二",
      "课本"
    ],
    "parse": "photo(光) + graph(画) → 用光画出的画",
    "senses": [
      {
        "pos": "n.",
        "cn": "照片",
        "note": "\"用光画的画\"就是照片",
        "chain": "本义 → 引申义"
      }
    ],
    "forms": {
      "plural": "photographs"
    },
    "phrases": [
      {
        "p": "take a photograph of",
        "cn": "给…拍张照片",
        "why": "take(获取)：把一束光\"拿到手\""
      }
    ],
    "sent": "Let's take a photograph of the sunset. 我们拍张日落照片吧。",
    "formation": "词根/前缀构词",
    "logic": "photo(光) + graph(画) → 用光画出的画",
    "parts": [
      {
        "seg": "photo- (光)",
        "role": "前缀",
        "cn": "photo",
        "origin": "见「前后缀表」，语源与进入英语路径见 affixes.json"
      },
      {
        "seg": "graph",
        "role": "词根",
        "cn": "写，画",
        "origin": "希腊语",
        "originForm": "",
        "story": "希腊语 graphein（写、画）。photo（光）+ graph = 用光画出来的照片 photograph；tele（远）+ graph = 远距离传送文字的电报 telegraph。"
      },
      {
        "seg": "-graph (写/画)",
        "role": "后缀",
        "cn": "graph",
        "origin": "见「前后缀表」"
      }
    ],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "pho",
      "to",
      "graph"
    ],
    "ipaUk": "/ˈfəʊtəɡrɑːf/",
    "ipaUs": "/ˈfoʊtəɡˌɹæf/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "phonicsRules": [
      {
        "id": "ph",
        "rule": "ph 一起读 /f/",
        "example": "pho-to, pho-ne"
      }
    ],
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📷",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "geography",
    "w": "geography",
    "ipa": "/dʒiˈɒɡrəfi/ (英) /dʒiˈɑɡɹəfi/ (美)",
    "rootId": "graph",
    "prefix": "geo- (大地)",
    "suffix": "-graphy (描写)",
    "emoji": "🗺️",
    "level": "初中",
    "freq": "中频",
    "src": [
      "新概念二"
    ],
    "parse": "geo(大地) + graphy(描写) → 描写大地的学问",
    "senses": [
      {
        "pos": "n.",
        "cn": "地理(学)",
        "note": "\"画写大地\"的学科",
        "chain": "本义 → 引申义"
      }
    ],
    "forms": {
      "plural": "geographies"
    },
    "phrases": [
      {
        "p": "a geography lesson",
        "cn": "一节地理课",
        "why": "lesson(课)：学\"描写大地\"的课"
      }
    ],
    "sent": "My favourite subject is geography. 我最喜欢的科目是地理。",
    "formation": "词根/前缀构词",
    "logic": "geo(大地) + graphy(描写) → 描写大地的学问",
    "parts": [
      {
        "seg": "geo- (大地)",
        "role": "前缀",
        "cn": "geo",
        "origin": "见「前后缀表」，语源与进入英语路径见 affixes.json"
      },
      {
        "seg": "graph",
        "role": "词根",
        "cn": "写，画",
        "origin": "希腊语",
        "originForm": "",
        "story": "希腊语 graphein（写、画）。photo（光）+ graph = 用光画出来的照片 photograph；tele（远）+ graph = 远距离传送文字的电报 telegraph。"
      },
      {
        "seg": "-graphy (描写)",
        "role": "后缀",
        "cn": "graphy",
        "origin": "见「前后缀表」"
      }
    ],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "ge",
      "og",
      "ra",
      "phy"
    ],
    "ipaUk": "/dʒiˈɒɡrəfi/",
    "ipaUs": "/dʒiˈɑɡɹəfi/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "第二音节重读",
    "phonicsRules": [
      {
        "id": "ph",
        "rule": "ph 一起读 /f/",
        "example": "pho-to, pho-ne"
      },
      {
        "id": "soft-g",
        "rule": "g 在 e/i/y 前常读 /dʒ/，其他读 /ɡ/",
        "example": "gym, page, go"
      }
    ],
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🗺️",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "autograph",
    "w": "autograph",
    "ipa": "/ˈɔːtəɡrɑːf/ (英) /ˈɔtəɡˌɹæf/ (美)",
    "rootId": "graph",
    "prefix": "auto- (自己)",
    "suffix": "-graph (写)",
    "emoji": "✒️",
    "level": "高中",
    "freq": "低频",
    "src": [
      "新概念三"
    ],
    "parse": "auto(自己) + graph(写) → 自己亲手写的",
    "senses": [
      {
        "pos": "n.",
        "cn": "亲笔签名",
        "note": "明星\"自己写\"的名字",
        "chain": "本义 → 引申义"
      }
    ],
    "forms": {
      "plural": "autographs"
    },
    "phrases": [
      {
        "p": "ask for an autograph",
        "cn": "索要签名",
        "why": "ask(请求)拿到那份\"自己写的字\""
      }
    ],
    "sent": "She got the star's autograph. 她拿到了那位明星的签名。",
    "formation": "词根/前缀构词",
    "logic": "auto(自己) + graph(写) → 自己亲手写的",
    "parts": [
      {
        "seg": "auto- (自己)",
        "role": "前缀",
        "cn": "auto",
        "origin": "见「前后缀表」，语源与进入英语路径见 affixes.json"
      },
      {
        "seg": "graph",
        "role": "词根",
        "cn": "写，画",
        "origin": "希腊语",
        "originForm": "",
        "story": "希腊语 graphein（写、画）。photo（光）+ graph = 用光画出来的照片 photograph；tele（远）+ graph = 远距离传送文字的电报 telegraph。"
      },
      {
        "seg": "-graph (写)",
        "role": "后缀",
        "cn": "graph",
        "origin": "见「前后缀表」"
      }
    ],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "au",
      "to",
      "graph"
    ],
    "ipaUk": "/ˈɔːtəɡrɑːf/",
    "ipaUs": "/ˈɔtəɡˌɹæf/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "phonicsRules": [
      {
        "id": "ph",
        "rule": "ph 一起读 /f/",
        "example": "pho-to, pho-ne"
      }
    ],
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "✒️",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "telephone",
    "w": "telephone",
    "ipa": "/ˈtelɪfəʊn/ (英) /ˈtɛləˌfoʊn/ (美)",
    "rootId": "phon",
    "prefix": "tele- (远)",
    "suffix": "-phone (声音)",
    "emoji": "☎️",
    "level": "小学",
    "freq": "高频",
    "src": [
      "新概念一",
      "课本"
    ],
    "parse": "tele(远) + phone(声音) → 把声音送到远处",
    "senses": [
      {
        "pos": "n.",
        "cn": "电话",
        "note": "\"远处的声音\"传到你耳边",
        "chain": "本义 → 引申义"
      }
    ],
    "forms": {
      "plural": "telephones",
      "past": "telephoned",
      "pp": "telephoned",
      "ing": "telephoning",
      "s": "telephones"
    },
    "phrases": [
      {
        "p": "answer the telephone",
        "cn": "接电话",
        "why": "answer(回应)：回应那个\"远方的声音\""
      }
    ],
    "sent": "Mum is answering the telephone. 妈妈在接电话。",
    "formation": "词根/前缀构词",
    "logic": "tele(远) + phone(声音) → 把声音送到远处",
    "parts": [
      {
        "seg": "tele- (远)",
        "role": "前缀",
        "cn": "tele",
        "origin": "见「前后缀表」，语源与进入英语路径见 affixes.json"
      },
      {
        "seg": "phon",
        "role": "词根",
        "cn": "声音",
        "origin": "希腊语",
        "originForm": "",
        "story": "希腊语 phone（声音）。telephone = 远处（tele）传来的声音=电话；microphone = 小（micro）声音收集器=麦克风。自然拼读 Phonics 的 phon 也是它！"
      },
      {
        "seg": "-phone (声音)",
        "role": "后缀",
        "cn": "phone",
        "origin": "见「前后缀表」"
      }
    ],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "tele",
      "phone"
    ],
    "ipaUk": "/ˈtelɪfəʊn/",
    "ipaUs": "/ˈtɛləˌfoʊn/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "phonicsRules": [
      {
        "id": "ph",
        "rule": "ph 一起读 /f/",
        "example": "pho-to, pho-ne"
      },
      {
        "id": "magic-e",
        "rule": "词尾不发音的 e（magic e）让前面的元音读字母本音",
        "example": "cake, bike, note"
      }
    ],
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves",
      "verbType": "规则动词（AAA/ABB 型：过去式与过去分词同形）",
      "verbRule": "规则动词加 -ed；e 结尾只加 -d；辅音+y 变 ied；重读闭音节双写末字母"
    },
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "☎️",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "microphone",
    "w": "microphone",
    "ipa": "/ˈmaɪkrəfəʊn/ (英) /ˈmaɪkɹəˌfoʊn/ (美)",
    "rootId": "phon",
    "prefix": "micro- (小)",
    "suffix": "-phone (声音)",
    "emoji": "🎙️",
    "level": "初中",
    "freq": "中频",
    "src": [
      "课本"
    ],
    "parse": "micro(小) + phone(声音) → 把小声音放大的东西",
    "senses": [
      {
        "pos": "n.",
        "cn": "麦克风；话筒",
        "note": "专收\"小声音\"的机器",
        "chain": "本义 → 引申义"
      }
    ],
    "forms": {
      "plural": "microphones"
    },
    "phrases": [
      {
        "p": "speak into the microphone",
        "cn": "对着话筒说话",
        "why": "into(进入)：声音\"进入\"话筒"
      }
    ],
    "sent": "Sing into the microphone, please. 请对着麦克风唱。",
    "formation": "词根/前缀构词",
    "logic": "micro(小) + phone(声音) → 把小声音放大的东西",
    "parts": [
      {
        "seg": "micro- (小)",
        "role": "前缀",
        "cn": "micro",
        "origin": "见「前后缀表」，语源与进入英语路径见 affixes.json"
      },
      {
        "seg": "phon",
        "role": "词根",
        "cn": "声音",
        "origin": "希腊语",
        "originForm": "",
        "story": "希腊语 phone（声音）。telephone = 远处（tele）传来的声音=电话；microphone = 小（micro）声音收集器=麦克风。自然拼读 Phonics 的 phon 也是它！"
      },
      {
        "seg": "-phone (声音)",
        "role": "后缀",
        "cn": "phone",
        "origin": "见「前后缀表」"
      }
    ],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "mi",
      "cro",
      "phone"
    ],
    "ipaUk": "/ˈmaɪkrəfəʊn/",
    "ipaUs": "/ˈmaɪkɹəˌfoʊn/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "phonicsRules": [
      {
        "id": "ph",
        "rule": "ph 一起读 /f/",
        "example": "pho-to, pho-ne"
      },
      {
        "id": "magic-e",
        "rule": "词尾不发音的 e（magic e）让前面的元音读字母本音",
        "example": "cake, bike, note"
      }
    ],
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🎙️",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "family",
    "w": "family",
    "ipa": "/ˈfæməli/ (英) /ˈfæməli/ (美)",
    "rootId": null,
    "prefix": "",
    "suffix": "",
    "emoji": "👨‍👩‍👧",
    "level": "小学",
    "freq": "高频",
    "src": [
      "PEP三年级",
      "新概念一"
    ],
    "parse": "整体记忆，不适用构词推导（英语自己的基础词，按字母和音节拼读来记，不硬编词源故事）",
    "senses": [
      {
        "pos": "n.",
        "cn": "家庭；家人",
        "note": "一起生活的人组成的\"窝\"",
        "chain": "本义 → 引申义"
      }
    ],
    "forms": {
      "plural": "families"
    },
    "phrases": [
      {
        "p": "family photo",
        "cn": "全家福",
        "why": "photo(照片)：全家人在一起的照片"
      }
    ],
    "sent": "There are four people in my family. 我家有四口人。",
    "formation": "自然拼读 / 整词记忆",
    "logic": "这个义项按音节与字母拼读来记，不适用前后缀词根构词（英语自己的基础词）。",
    "parts": [],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "fam",
      "i",
      "ly"
    ],
    "ipaUk": "/ˈfæməli/",
    "ipaUs": "/ˈfæməli/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "phonicsRules": [
      {
        "id": "syllable",
        "rule": "先按音节切分，再逐节拼读；重音音节读得响一点、长一点",
        "example": "fam i ly"
      }
    ],
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "👨‍👩‍👧",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "kitchen",
    "w": "kitchen",
    "ipa": "/ˈkɪtʃɪn/ (英) /ˈkɪtʃən/ (美)",
    "rootId": null,
    "prefix": "",
    "suffix": "",
    "emoji": "🍳",
    "level": "小学",
    "freq": "高频",
    "src": [
      "PEP四年级",
      "新概念一"
    ],
    "parse": "整体记忆，不适用构词推导（英语自己的基础词，按字母和音节拼读来记，不硬编词源故事）",
    "senses": [
      {
        "pos": "n.",
        "cn": "厨房",
        "note": "做饭的房间",
        "chain": "本义 → 引申义"
      }
    ],
    "forms": {
      "plural": "kitchens"
    },
    "phrases": [
      {
        "p": "in the kitchen",
        "cn": "在厨房里",
        "why": "in(在…里)：在厨房\"里面\""
      }
    ],
    "sent": "Mum is cooking in the kitchen. 妈妈在厨房做饭。",
    "formation": "自然拼读 / 整词记忆",
    "logic": "这个义项按音节与字母拼读来记，不适用前后缀词根构词（英语自己的基础词）。",
    "parts": [],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "kitchen"
    ],
    "ipaUk": "/ˈkɪtʃɪn/",
    "ipaUs": "/ˈkɪtʃən/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "phonicsRules": [
      {
        "id": "ch",
        "rule": "ch 常读 /tʃ/",
        "example": "ch-air, mu-ch"
      }
    ],
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🍳",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "market",
    "w": "market",
    "ipa": "/ˈmɑːkɪt/ (英) /ˈmɑɹkət/ (美)",
    "rootId": null,
    "prefix": "",
    "suffix": "",
    "emoji": "🛒",
    "level": "小学",
    "freq": "高频",
    "src": [
      "PEP三年级",
      "新概念一"
    ],
    "parse": "整体记忆，不适用构词推导（英语自己的基础词，按字母和音节拼读来记，不硬编词源故事）",
    "senses": [
      {
        "pos": "n.",
        "cn": "市场；集市",
        "note": "大家做买卖的地方",
        "chain": "本义 → 引申义"
      }
    ],
    "forms": {
      "plural": "markets"
    },
    "phrases": [
      {
        "p": "go to the market",
        "cn": "去市场",
        "why": "to(到)：走到市场去"
      }
    ],
    "sent": "Grandma buys fresh vegetables at the market. 奶奶在市场买新鲜蔬菜。",
    "formation": "自然拼读 / 整词记忆",
    "logic": "这个义项按音节与字母拼读来记，不适用前后缀词根构词（英语自己的基础词）。",
    "parts": [],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "mar",
      "ket"
    ],
    "ipaUk": "/ˈmɑːkɪt/",
    "ipaUs": "/ˈmɑɹkət/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "phonicsRules": [
      {
        "id": "r-controlled",
        "rule": "元音 + r 被 r 拉住，读卷舌音 /ɑr/ /ɔr/ /ɜr/",
        "example": "car, for, bird"
      }
    ],
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🛒",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "supermarket",
    "w": "supermarket",
    "ipa": "/ˈsuːpəmɑːkɪt/ (英) /ˈsupɚˌmɑɹkɪt/ (美)",
    "rootId": null,
    "prefix": "super- (超级)",
    "suffix": "-market",
    "emoji": "🏪",
    "level": "小学",
    "freq": "高频",
    "src": [
      "PEP四年级"
    ],
    "parse": "super(超级的) + market(市场) → 超级大的市场",
    "senses": [
      {
        "pos": "n.",
        "cn": "超市",
        "note": "\"加强版\"的市场",
        "chain": "本义 → 引申义"
      }
    ],
    "forms": {
      "plural": "supermarkets"
    },
    "phrases": [
      {
        "p": "at the supermarket",
        "cn": "在超市里",
        "why": "at(在)某个地点"
      }
    ],
    "sent": "We buy snacks at the supermarket. 我们在超市买零食。",
    "formation": "词根/前缀构词",
    "logic": "super(超级的) + market(市场) → 超级大的市场",
    "parts": [
      {
        "seg": "super- (超级)",
        "role": "前缀",
        "cn": "super",
        "origin": "见「前后缀表」，语源与进入英语路径见 affixes.json"
      },
      {
        "seg": "-market",
        "role": "后缀",
        "cn": "market",
        "origin": "见「前后缀表」"
      }
    ],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "su",
      "per",
      "mar",
      "ket"
    ],
    "ipaUk": "/ˈsuːpəmɑːkɪt/",
    "ipaUs": "/ˈsupɚˌmɑɹkɪt/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "phonicsRules": [
      {
        "id": "r-controlled",
        "rule": "元音 + r 被 r 拉住，读卷舌音 /ɑr/ /ɔr/ /ɜr/",
        "example": "car, for, bird"
      }
    ],
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🏪",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "handmade",
    "w": "handmade",
    "ipa": "/ˌhændˈmeɪd/ (英) /ˈhændˈmeɪd/ (美)",
    "rootId": null,
    "prefix": "hand (手)",
    "suffix": "-made (做的)",
    "emoji": "✂️",
    "level": "小学",
    "freq": "中频",
    "src": [
      "课本"
    ],
    "parse": "hand(手) + made(做) → 用手做的",
    "senses": [
      {
        "pos": "adj.",
        "cn": "手工制作的",
        "note": "\"用手做出来\"的",
        "chain": "本义 → 引申义"
      }
    ],
    "forms": {
      "comp": "more handmade",
      "sup": "most handmade"
    },
    "phrases": [
      {
        "p": "handmade cards",
        "cn": "手工贺卡",
        "why": "用手做的卡片"
      }
    ],
    "sent": "I made a handmade card for Mum. 我给妈妈做了一张手工贺卡。",
    "formation": "词根/前缀构词",
    "logic": "hand(手) + made(做) → 用手做的",
    "parts": [
      {
        "seg": "hand (手)",
        "role": "前缀",
        "cn": "hand",
        "origin": "见「前后缀表」，语源与进入英语路径见 affixes.json"
      },
      {
        "seg": "-made (做的)",
        "role": "后缀",
        "cn": "made",
        "origin": "见「前后缀表」"
      }
    ],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "hand",
      "made"
    ],
    "ipaUk": "/ˌhændˈmeɪd/",
    "ipaUs": "/ˈhændˈmeɪd/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "第二音节重读",
    "phonicsRules": [
      {
        "id": "magic-e",
        "rule": "词尾不发音的 e（magic e）让前面的元音读字母本音",
        "example": "cake, bike, note"
      }
    ],
    "formsMeta": {
      "compRule": "长形容词用 more / most"
    },
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "✂️",
    "anim": {
      "kind": "pulse",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-pulse"
    }
  },
  {
    "id": "attract",
    "w": "attract",
    "ipa": "/əˈtrækt/ (英) /ətˈɹækt/ (美)",
    "rootId": "tract",
    "prefix": "at-（ad- 朝向）",
    "suffix": "",
    "emoji": "🧲",
    "level": "初中",
    "freq": "高频",
    "src": [
      "新概念二"
    ],
    "parse": "at(朝向)+tract(拉)→往自己这边拉",
    "senses": [
      {
        "pos": "v.",
        "cn": "吸引",
        "note": "把人或目光拉过来",
        "chain": "本义 → 引申义"
      }
    ],
    "forms": {
      "past": "attracted",
      "pp": "attracted",
      "ing": "attracting",
      "s": "attracts"
    },
    "phrases": [
      {
        "p": "attract attention",
        "cn": "吸引注意力",
        "why": "把别人的注意力拉到自己这边"
      }
    ],
    "sent": "Bright colours attract babies. 鲜艳的颜色能吸引婴儿。",
    "formation": "词根/前缀构词",
    "logic": "at(朝向)+tract(拉)→往自己这边拉",
    "parts": [
      {
        "seg": "at-（ad- 朝向）",
        "role": "前缀",
        "cn": "at",
        "origin": "见「前后缀表」，语源与进入英语路径见 affixes.json"
      },
      {
        "seg": "tract",
        "role": "词根",
        "cn": "拉，拖",
        "origin": "拉丁语",
        "originForm": "",
        "story": "拉丁语 trahere（拖）→ tractus。tractor（拖拉机）就是「拉着东西走」的机器；tractor 的 tract 和 attract 同源。"
      }
    ],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "at",
      "tract"
    ],
    "ipaUk": "/əˈtrækt/",
    "ipaUs": "/ətˈɹækt/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "第二音节重读",
    "phonicsRules": [
      {
        "id": "syllable",
        "rule": "先按音节切分，再逐节拼读；重音音节读得响一点、长一点",
        "example": "at tract"
      }
    ],
    "formsMeta": {
      "verbType": "规则动词（AAA/ABB 型：过去式与过去分词同形）",
      "verbRule": "规则动词加 -ed；e 结尾只加 -d；辅音+y 变 ied；重读闭音节双写末字母"
    },
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": {
      "base": "ad-",
      "form": "at-",
      "why": "ad- 的 d 被后面那个辅音同化了：碰到 f 就变 f，碰到 p 就变 p，读起来不打架。"
    },
    "image": "🧲",
    "anim": {
      "kind": "bounce",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-bounce"
    }
  },
  {
    "id": "tractor",
    "w": "tractor",
    "ipa": "/ˈtræktə/ (英) /ˈtɹæktɚ/ (美)",
    "rootId": "tract",
    "prefix": "",
    "suffix": "-or（做…的物）",
    "emoji": "🚜",
    "level": "小学",
    "freq": "中频",
    "src": [
      "课本"
    ],
    "parse": "tract(拉)+or(机器)→用来拉的机器",
    "senses": [
      {
        "pos": "n.",
        "cn": "拖拉机",
        "note": "拉着农具走的车",
        "chain": "本义 → 引申义"
      }
    ],
    "forms": {
      "plural": "tractors"
    },
    "phrases": [
      {
        "p": "drive a tractor",
        "cn": "开拖拉机",
        "why": "驾驶这台“拉东西的车”"
      }
    ],
    "sent": "The farmer drives a tractor. 农民开拖拉机。",
    "formation": "词根/前缀构词",
    "logic": "tract(拉)+or(机器)→用来拉的机器",
    "parts": [
      {
        "seg": "tract",
        "role": "词根",
        "cn": "拉，拖",
        "origin": "拉丁语",
        "originForm": "",
        "story": "拉丁语 trahere（拖）→ tractus。tractor（拖拉机）就是「拉着东西走」的机器；tractor 的 tract 和 attract 同源。"
      },
      {
        "seg": "-or（做…的物）",
        "role": "后缀",
        "cn": "or",
        "origin": "见「前后缀表」"
      }
    ],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "trac",
      "tor"
    ],
    "ipaUk": "/ˈtræktə/",
    "ipaUs": "/ˈtɹæktɚ/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "phonicsRules": [
      {
        "id": "r-controlled",
        "rule": "元音 + r 被 r 拉住，读卷舌音 /ɑr/ /ɔr/ /ɜr/",
        "example": "car, for, bird"
      }
    ],
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🚜",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "extract",
    "w": "extract",
    "ipa": "/ɪkˈstrækt/ (英) /ˈɛkstˌɹækt/ (美)",
    "rootId": "tract",
    "prefix": "ex-（向外）",
    "suffix": "",
    "emoji": "🪥",
    "level": "高中",
    "freq": "中频",
    "src": [
      "课本"
    ],
    "parse": "ex(向外)+tract(拉)→往外拉出来",
    "senses": [
      {
        "pos": "v.",
        "cn": "抽出；提取",
        "note": "把东西从里面拉出来",
        "chain": "本义 → 引申义"
      },
      {
        "pos": "n.",
        "cn": "提取物",
        "note": "被拉出来的精华",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "forms": {
      "past": "extracted",
      "pp": "extracted",
      "ing": "extracting"
    },
    "phrases": [
      {
        "p": "extract a tooth",
        "cn": "拔牙",
        "why": "把牙齿从牙龈里拉出来"
      }
    ],
    "sent": "The dentist extracted his bad tooth. 牙医拔掉了他的坏牙。",
    "formation": "词根/前缀构词",
    "logic": "ex(向外)+tract(拉)→往外拉出来",
    "parts": [
      {
        "seg": "ex-（向外）",
        "role": "前缀",
        "cn": "ex",
        "origin": "见「前后缀表」，语源与进入英语路径见 affixes.json"
      },
      {
        "seg": "tract",
        "role": "词根",
        "cn": "拉，拖",
        "origin": "拉丁语",
        "originForm": "",
        "story": "拉丁语 trahere（拖）→ tractus。tractor（拖拉机）就是「拉着东西走」的机器；tractor 的 tract 和 attract 同源。"
      }
    ],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "ex",
      "tract"
    ],
    "ipaUk": "/ɪkˈstrækt/",
    "ipaUs": "/ˈɛkstˌɹækt/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "phonicsRules": [
      {
        "id": "syllable",
        "rule": "先按音节切分，再逐节拼读；重音音节读得响一点、长一点",
        "example": "ex tract"
      }
    ],
    "formsMeta": {
      "verbType": "规则动词（AAA/ABB 型：过去式与过去分词同形）",
      "verbRule": "规则动词加 -ed；e 结尾只加 -d；辅音+y 变 ied；重读闭音节双写末字母"
    },
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🪥",
    "anim": {
      "kind": "bounce",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-bounce"
    }
  },
  {
    "id": "position",
    "w": "position",
    "ipa": "/pəˈzɪʃn/ (英) /pəˈzɪʃən/ (美)",
    "rootId": "pos",
    "prefix": "",
    "suffix": "-ion（名词）",
    "emoji": "📍",
    "level": "初中",
    "freq": "高频",
    "src": [
      "课本"
    ],
    "parse": "pos(放)+ition→被放的地方",
    "senses": [
      {
        "pos": "n.",
        "cn": "位置；姿势",
        "note": "东西被放置的地方",
        "chain": "本义 → 引申义"
      },
      {
        "pos": "v.",
        "cn": "安置",
        "note": "把它放到某处",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "forms": {
      "plural": "positions",
      "past": "positioned",
      "pp": "positioned"
    },
    "phrases": [
      {
        "p": "in a good position",
        "cn": "处于有利位置",
        "why": "被放在一个好地方"
      }
    ],
    "sent": "Sit in a comfortable position. 坐得舒服一点。",
    "formation": "词根/前缀构词",
    "logic": "pos(放)+ition→被放的地方",
    "parts": [
      {
        "seg": "pos / pon",
        "role": "词根",
        "cn": "放，放置",
        "origin": "拉丁语",
        "originForm": "",
        "story": "拉丁语 ponere（放）→ positus。position 就是「放的位置」；postpone 是「往后放」=推迟。"
      },
      {
        "seg": "-ion（名词）",
        "role": "后缀",
        "cn": "ion",
        "origin": "见「前后缀表」"
      }
    ],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "po",
      "si",
      "tion"
    ],
    "ipaUk": "/pəˈzɪʃn/",
    "ipaUs": "/pəˈzɪʃən/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "第二音节重读",
    "phonicsRules": [
      {
        "id": "tion",
        "rule": "-tion 读 /ʃən/，前面的 t 不读 /t/",
        "example": "na-tion, sta-tion"
      }
    ],
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves",
      "verbType": "规则动词（AAA/ABB 型：过去式与过去分词同形）",
      "verbRule": "规则动词加 -ed；e 结尾只加 -d；辅音+y 变 ied；重读闭音节双写末字母"
    },
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📍",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "compose",
    "w": "compose",
    "ipa": "/kəmˈpəʊz/ (英) /kəmˈpoʊz/ (美)",
    "rootId": "pos",
    "prefix": "com-（一起）",
    "suffix": "",
    "emoji": "🎼",
    "level": "高中",
    "freq": "高频",
    "src": [
      "课本"
    ],
    "parse": "com(一起)+pose(放)→把音符/部分放到一起",
    "senses": [
      {
        "pos": "v.",
        "cn": "组成；作曲",
        "note": "把东西放到一起",
        "chain": "本义 → 引申义"
      }
    ],
    "forms": {
      "past": "composed",
      "pp": "composed",
      "ing": "composing"
    },
    "phrases": [
      {
        "p": "be composed of",
        "cn": "由…组成",
        "why": "放在一起的就是这些部分"
      }
    ],
    "sent": "Water is composed of hydrogen and oxygen. 水由氢和氧组成。",
    "formation": "词根/前缀构词",
    "logic": "com(一起)+pose(放)→把音符/部分放到一起",
    "parts": [
      {
        "seg": "com-（一起）",
        "role": "前缀",
        "cn": "com",
        "origin": "见「前后缀表」，语源与进入英语路径见 affixes.json"
      },
      {
        "seg": "pos / pon",
        "role": "词根",
        "cn": "放，放置",
        "origin": "拉丁语",
        "originForm": "",
        "story": "拉丁语 ponere（放）→ positus。position 就是「放的位置」；postpone 是「往后放」=推迟。"
      }
    ],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "com",
      "pose"
    ],
    "ipaUk": "/kəmˈpəʊz/",
    "ipaUs": "/kəmˈpoʊz/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "第二音节重读",
    "phonicsRules": [
      {
        "id": "magic-e",
        "rule": "词尾不发音的 e（magic e）让前面的元音读字母本音",
        "example": "cake, bike, note"
      }
    ],
    "formsMeta": {
      "verbType": "规则动词（AAA/ABB 型：过去式与过去分词同形）",
      "verbRule": "规则动词加 -ed；e 结尾只加 -d；辅音+y 变 ied；重读闭音节双写末字母"
    },
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": {
      "base": "con-",
      "form": "com-",
      "why": "n 被后面的唇音拉成 m，被 l/r 拉成 l/r，就是为了顺口。"
    },
    "image": "🎼",
    "anim": {
      "kind": "bounce",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-bounce"
    }
  },
  {
    "id": "postpone",
    "w": "postpone",
    "ipa": "/pəˈspəʊn/ (英) /poʊstˈpoʊn/ (美)",
    "rootId": "pos",
    "prefix": "post-（向后）",
    "suffix": "",
    "emoji": "📅",
    "level": "高中",
    "freq": "中频",
    "src": [
      "课本"
    ],
    "parse": "post(向后)+pone(放)→往后放",
    "senses": [
      {
        "pos": "v.",
        "cn": "推迟",
        "note": "把事情放到更晚的时间",
        "chain": "本义 → 引申义"
      }
    ],
    "forms": {
      "past": "postponed",
      "pp": "postponed",
      "ing": "postponing"
    },
    "phrases": [
      {
        "p": "postpone the meeting",
        "cn": "推迟会议",
        "why": "把会议往后放"
      }
    ],
    "sent": "We postponed the trip because of rain. 因为下雨我们推迟了旅行。",
    "formation": "词根/前缀构词",
    "logic": "post(向后)+pone(放)→往后放",
    "parts": [
      {
        "seg": "post-（向后）",
        "role": "前缀",
        "cn": "post",
        "origin": "见「前后缀表」，语源与进入英语路径见 affixes.json"
      },
      {
        "seg": "pos / pon",
        "role": "词根",
        "cn": "放，放置",
        "origin": "拉丁语",
        "originForm": "",
        "story": "拉丁语 ponere（放）→ positus。position 就是「放的位置」；postpone 是「往后放」=推迟。"
      }
    ],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "post",
      "pone"
    ],
    "ipaUk": "/pəˈspəʊn/",
    "ipaUs": "/poʊstˈpoʊn/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "第二音节重读",
    "phonicsRules": [
      {
        "id": "magic-e",
        "rule": "词尾不发音的 e（magic e）让前面的元音读字母本音",
        "example": "cake, bike, note"
      }
    ],
    "formsMeta": {
      "verbType": "规则动词（AAA/ABB 型：过去式与过去分词同形）",
      "verbRule": "规则动词加 -ed；e 结尾只加 -d；辅音+y 变 ied；重读闭音节双写末字母"
    },
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📅",
    "anim": {
      "kind": "bounce",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-bounce"
    }
  },
  {
    "id": "convention",
    "w": "convention",
    "ipa": "/kənˈvenʃn/ (英) /kənˈvɛnʃən/ (美)",
    "rootId": "ven",
    "prefix": "con-（一起）",
    "suffix": "-ion（名词）",
    "emoji": "🏛️",
    "level": "高中",
    "freq": "中频",
    "src": [
      "课本"
    ],
    "parse": "con(一起)+vent(来)+ion→大家一起来开会",
    "senses": [
      {
        "pos": "n.",
        "cn": "大会；惯例",
        "note": "大家一起来形成的规矩",
        "chain": "本义 → 引申义"
      }
    ],
    "forms": {
      "plural": "conventions"
    },
    "phrases": [
      {
        "p": "a school convention",
        "cn": "学校大会",
        "why": "大家一起来开的会"
      }
    ],
    "sent": "The convention starts tomorrow. 大会明天开始。",
    "formation": "词根/前缀构词",
    "logic": "con(一起)+vent(来)+ion→大家一起来开会",
    "parts": [
      {
        "seg": "con-（一起）",
        "role": "前缀",
        "cn": "con",
        "origin": "见「前后缀表」，语源与进入英语路径见 affixes.json"
      },
      {
        "seg": "ven / vent",
        "role": "词根",
        "cn": "来",
        "origin": "拉丁语",
        "originForm": "",
        "story": "拉丁语 venire（来）→ ventus。adventure（冒险）=走向未知「要来的事」；convention=大家「一起来」的会议。"
      },
      {
        "seg": "-ion（名词）",
        "role": "后缀",
        "cn": "ion",
        "origin": "见「前后缀表」"
      }
    ],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "con",
      "ven",
      "tion"
    ],
    "ipaUk": "/kənˈvenʃn/",
    "ipaUs": "/kənˈvɛnʃən/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "第二音节重读",
    "phonicsRules": [
      {
        "id": "tion",
        "rule": "-tion 读 /ʃən/，前面的 t 不读 /t/",
        "example": "na-tion, sta-tion"
      }
    ],
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🏛️",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "event",
    "w": "event",
    "ipa": "/ɪˈvent/ (英) /ɪˈvɛnt/ (美)",
    "rootId": "ven",
    "prefix": "e-（向外）",
    "suffix": "",
    "emoji": "📰",
    "level": "初中",
    "freq": "高频",
    "src": [
      "课本"
    ],
    "parse": "e(向外)+vent(来)→突然来到面前的事",
    "senses": [
      {
        "pos": "n.",
        "cn": "事件；比赛项目",
        "note": "来到你面前发生的事",
        "chain": "本义 → 引申义"
      }
    ],
    "forms": {
      "plural": "events"
    },
    "phrases": [
      {
        "p": "a big event",
        "cn": "大事件",
        "why": "一件很有分量的事来了"
      }
    ],
    "sent": "The school show was a big event. 学校演出是一件大事。",
    "formation": "词根/前缀构词",
    "logic": "e(向外)+vent(来)→突然来到面前的事",
    "parts": [
      {
        "seg": "e-（向外）",
        "role": "前缀",
        "cn": "e",
        "origin": "见「前后缀表」，语源与进入英语路径见 affixes.json"
      },
      {
        "seg": "ven / vent",
        "role": "词根",
        "cn": "来",
        "origin": "拉丁语",
        "originForm": "",
        "story": "拉丁语 venire（来）→ ventus。adventure（冒险）=走向未知「要来的事」；convention=大家「一起来」的会议。"
      }
    ],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "event"
    ],
    "ipaUk": "/ɪˈvent/",
    "ipaUs": "/ɪˈvɛnt/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "第二音节重读",
    "phonicsRules": [
      {
        "id": "closed",
        "rule": "闭音节：元音被辅音关住，读短音（a /æ/, e /ɛ/, i /ɪ/, o /ɒ/, u /ʌ/）",
        "example": "cat, bed, pig, dog, cup"
      }
    ],
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📰",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "prevent",
    "w": "prevent",
    "ipa": "/prɪˈvent/ (英) /pɹɪˈvɛnt/ (美)",
    "rootId": "ven",
    "prefix": "pre-（提前）",
    "suffix": "",
    "emoji": "🚧",
    "level": "初中",
    "freq": "高频",
    "src": [
      "课本"
    ],
    "parse": "pre(提前)+vent(来)→提前来挡住",
    "senses": [
      {
        "pos": "v.",
        "cn": "阻止；预防",
        "note": "赶在事情发生前来拦住",
        "chain": "本义 → 引申义"
      }
    ],
    "forms": {
      "past": "prevented",
      "pp": "prevented",
      "ing": "preventing"
    },
    "phrases": [
      {
        "p": "prevent illness",
        "cn": "预防疾病",
        "why": "提前挡住疾病到来"
      }
    ],
    "sent": "Washing hands prevents illness. 洗手能预防疾病。",
    "formation": "词根/前缀构词",
    "logic": "pre(提前)+vent(来)→提前来挡住",
    "parts": [
      {
        "seg": "pre-（提前）",
        "role": "前缀",
        "cn": "pre",
        "origin": "见「前后缀表」，语源与进入英语路径见 affixes.json"
      },
      {
        "seg": "ven / vent",
        "role": "词根",
        "cn": "来",
        "origin": "拉丁语",
        "originForm": "",
        "story": "拉丁语 venire（来）→ ventus。adventure（冒险）=走向未知「要来的事」；convention=大家「一起来」的会议。"
      }
    ],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "pre",
      "vent"
    ],
    "ipaUk": "/prɪˈvent/",
    "ipaUs": "/pɹɪˈvɛnt/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "第二音节重读",
    "phonicsRules": [
      {
        "id": "syllable",
        "rule": "先按音节切分，再逐节拼读；重音音节读得响一点、长一点",
        "example": "pre vent"
      }
    ],
    "formsMeta": {
      "verbType": "规则动词（AAA/ABB 型：过去式与过去分词同形）",
      "verbRule": "规则动词加 -ed；e 结尾只加 -d；辅音+y 变 ied；重读闭音节双写末字母"
    },
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🚧",
    "anim": {
      "kind": "bounce",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-bounce"
    }
  },
  {
    "id": "convert",
    "w": "convert",
    "ipa": "/kənˈvɜːt/ (英) /ˈkɑnvɚt/ (美)",
    "rootId": "vert",
    "prefix": "con-（完全）",
    "suffix": "",
    "emoji": "🔁",
    "level": "高中",
    "freq": "高频",
    "src": [
      "课本"
    ],
    "parse": "con(完全)+vert(转)→整个转过去",
    "senses": [
      {
        "pos": "v.",
        "cn": "转换；改造",
        "note": "完全转成另一种样子",
        "chain": "本义 → 引申义"
      }
    ],
    "forms": {
      "past": "converted",
      "pp": "converted",
      "ing": "converting"
    },
    "phrases": [
      {
        "p": "convert A into B",
        "cn": "把A变成B",
        "why": "把A整个转到B那边去"
      }
    ],
    "sent": "We can convert the box into a desk. 我们可以把这个箱子改成书桌。",
    "formation": "词根/前缀构词",
    "logic": "con(完全)+vert(转)→整个转过去",
    "parts": [
      {
        "seg": "con-（完全）",
        "role": "前缀",
        "cn": "con",
        "origin": "见「前后缀表」，语源与进入英语路径见 affixes.json"
      },
      {
        "seg": "vert / vers",
        "role": "词根",
        "cn": "转，旋转",
        "origin": "拉丁语",
        "originForm": "",
        "story": "拉丁语 vertere（转）→ versus。convert=「完全转过去」改变；universe=「全体转向一体」宇宙。"
      }
    ],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "con",
      "vert"
    ],
    "ipaUk": "/kənˈvɜːt/",
    "ipaUs": "/ˈkɑnvɚt/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "phonicsRules": [
      {
        "id": "r-controlled",
        "rule": "元音 + r 被 r 拉住，读卷舌音 /ɑr/ /ɔr/ /ɜr/",
        "example": "car, for, bird"
      }
    ],
    "formsMeta": {
      "verbType": "规则动词（AAA/ABB 型：过去式与过去分词同形）",
      "verbRule": "规则动词加 -ed；e 结尾只加 -d；辅音+y 变 ied；重读闭音节双写末字母"
    },
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🔁",
    "anim": {
      "kind": "bounce",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-bounce"
    }
  },
  {
    "id": "reverse",
    "w": "reverse",
    "ipa": "/rɪˈvɜːs/ (英) /ɹɪˈvɝs/ (美)",
    "rootId": "vert",
    "prefix": "re-（回）",
    "suffix": "",
    "emoji": "🔙",
    "level": "高中",
    "freq": "中频",
    "src": [
      "课本"
    ],
    "parse": "re(回)+vers(转)→转回去",
    "senses": [
      {
        "pos": "v.",
        "cn": "倒退；反转",
        "note": "往回转",
        "chain": "本义 → 引申义"
      },
      {
        "pos": "n.",
        "cn": "反面",
        "note": "转过去那一面",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "forms": {
      "past": "reversed",
      "pp": "reversed",
      "ing": "reversing"
    },
    "phrases": [
      {
        "p": "in reverse",
        "cn": "倒着",
        "why": "朝反方向转"
      }
    ],
    "sent": "The car reversed into the garage. 车子倒着开进车库。",
    "formation": "词根/前缀构词",
    "logic": "re(回)+vers(转)→转回去",
    "parts": [
      {
        "seg": "re-（回）",
        "role": "前缀",
        "cn": "re",
        "origin": "见「前后缀表」，语源与进入英语路径见 affixes.json"
      },
      {
        "seg": "vert / vers",
        "role": "词根",
        "cn": "转，旋转",
        "origin": "拉丁语",
        "originForm": "",
        "story": "拉丁语 vertere（转）→ versus。convert=「完全转过去」改变；universe=「全体转向一体」宇宙。"
      }
    ],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "re",
      "verse"
    ],
    "ipaUk": "/rɪˈvɜːs/",
    "ipaUs": "/ɹɪˈvɝs/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "第二音节重读",
    "phonicsRules": [
      {
        "id": "magic-e",
        "rule": "词尾不发音的 e（magic e）让前面的元音读字母本音",
        "example": "cake, bike, note"
      },
      {
        "id": "r-controlled",
        "rule": "元音 + r 被 r 拉住，读卷舌音 /ɑr/ /ɔr/ /ɜr/",
        "example": "car, for, bird"
      }
    ],
    "formsMeta": {
      "verbType": "规则动词（AAA/ABB 型：过去式与过去分词同形）",
      "verbRule": "规则动词加 -ed；e 结尾只加 -d；辅音+y 变 ied；重读闭音节双写末字母"
    },
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🔙",
    "anim": {
      "kind": "bounce",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-bounce"
    }
  },
  {
    "id": "transfer",
    "w": "transfer",
    "ipa": "/trænsˈfɜː/ (英) /tɹænsˈfɝ/ (美)",
    "rootId": "fer",
    "prefix": "trans-（跨越）",
    "suffix": "",
    "emoji": "🚚",
    "level": "高中",
    "freq": "高频",
    "src": [
      "课本"
    ],
    "parse": "trans(跨过)+fer(带)→带过那边去",
    "senses": [
      {
        "pos": "v.",
        "cn": "转移；转学",
        "note": "把人或物带过到另一边",
        "chain": "本义 → 引申义"
      }
    ],
    "forms": {
      "past": "transferred",
      "pp": "transferred",
      "ing": "transferring"
    },
    "phrases": [
      {
        "p": "transfer to another school",
        "cn": "转到另一所学校",
        "why": "把自己带到另一边"
      }
    ],
    "sent": "He transferred to a new school. 他转到了一所新学校。",
    "formation": "词根/前缀构词",
    "logic": "trans(跨过)+fer(带)→带过那边去",
    "parts": [
      {
        "seg": "trans-（跨越）",
        "role": "前缀",
        "cn": "trans",
        "origin": "见「前后缀表」，语源与进入英语路径见 affixes.json"
      },
      {
        "seg": "fer",
        "role": "词根",
        "cn": "带，拿",
        "origin": "拉丁语",
        "originForm": "",
        "story": "拉丁语 ferre（拿、带）。transfer=「带过去」转移；prefer=「更愿意带走」更喜欢。"
      }
    ],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "trans",
      "fer"
    ],
    "ipaUk": "/trænsˈfɜː/",
    "ipaUs": "/tɹænsˈfɝ/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "第二音节重读",
    "phonicsRules": [
      {
        "id": "r-controlled",
        "rule": "元音 + r 被 r 拉住，读卷舌音 /ɑr/ /ɔr/ /ɜr/",
        "example": "car, for, bird"
      }
    ],
    "formsMeta": {
      "verbType": "规则动词（AAA/ABB 型：过去式与过去分词同形）",
      "verbRule": "规则动词加 -ed；e 结尾只加 -d；辅音+y 变 ied；重读闭音节双写末字母"
    },
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🚚",
    "anim": {
      "kind": "bounce",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-bounce"
    }
  },
  {
    "id": "prefer",
    "w": "prefer",
    "ipa": "/prɪˈfɜː/ (英) /pɹəˈfɝ/ (美)",
    "rootId": "fer",
    "prefix": "pre-（提前）",
    "suffix": "",
    "emoji": "💖",
    "level": "初中",
    "freq": "高频",
    "src": [
      "课本"
    ],
    "parse": "pre(提前)+fer(拿)→提前拿走那个更想要的",
    "senses": [
      {
        "pos": "v.",
        "cn": "更喜欢",
        "note": "心里先把一个“拿走”",
        "chain": "本义 → 引申义"
      }
    ],
    "forms": {
      "past": "preferred",
      "pp": "preferred",
      "ing": "preferring"
    },
    "phrases": [
      {
        "p": "prefer A to B",
        "cn": "喜欢A胜过B",
        "why": "把A先拿走，B留下"
      }
    ],
    "sent": "I prefer tea to coffee. 相比咖啡我更喜欢茶。",
    "formation": "词根/前缀构词",
    "logic": "pre(提前)+fer(拿)→提前拿走那个更想要的",
    "parts": [
      {
        "seg": "pre-（提前）",
        "role": "前缀",
        "cn": "pre",
        "origin": "见「前后缀表」，语源与进入英语路径见 affixes.json"
      },
      {
        "seg": "fer",
        "role": "词根",
        "cn": "带，拿",
        "origin": "拉丁语",
        "originForm": "",
        "story": "拉丁语 ferre（拿、带）。transfer=「带过去」转移；prefer=「更愿意带走」更喜欢。"
      }
    ],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "pre",
      "fer"
    ],
    "ipaUk": "/prɪˈfɜː/",
    "ipaUs": "/pɹəˈfɝ/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "第二音节重读",
    "phonicsRules": [
      {
        "id": "r-controlled",
        "rule": "元音 + r 被 r 拉住，读卷舌音 /ɑr/ /ɔr/ /ɜr/",
        "example": "car, for, bird"
      }
    ],
    "formsMeta": {
      "verbType": "规则动词（AAA/ABB 型：过去式与过去分词同形）",
      "verbRule": "规则动词加 -ed；e 结尾只加 -d；辅音+y 变 ied；重读闭音节双写末字母"
    },
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "💖",
    "anim": {
      "kind": "bounce",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-bounce"
    }
  },
  {
    "id": "current",
    "w": "current",
    "ipa": "/ˈkʌrənt/ (英) /ˈkɝənt/ (美)",
    "rootId": "curr",
    "prefix": "",
    "suffix": "-ent（形容词）",
    "emoji": "⚡",
    "level": "高中",
    "freq": "高频",
    "src": [
      "课本"
    ],
    "parse": "curr(跑)+ent→正在跑的",
    "senses": [
      {
        "pos": "adj.",
        "cn": "当前的；水流/电流",
        "note": "此刻正在流动的",
        "chain": "本义 → 引申义"
      },
      {
        "pos": "n.",
        "cn": "水流；电流",
        "note": "正在流的东西",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "forms": {
      "plural": "currents",
      "comp": "more current",
      "sup": "most current"
    },
    "phrases": [
      {
        "p": "current affairs",
        "cn": "时事",
        "why": "正在发生的“跑着”的事"
      }
    ],
    "sent": "The current is strong in the river. 河里水流很急。",
    "formation": "词根/前缀构词",
    "logic": "curr(跑)+ent→正在跑的",
    "parts": [
      {
        "seg": "curr / curs",
        "role": "词根",
        "cn": "跑，流动",
        "origin": "拉丁语",
        "originForm": "",
        "story": "拉丁语 currere（跑）→ cursus。current（水流/电流/当前的）就是「正在跑的东西」；course（课程/跑道）同源。"
      },
      {
        "seg": "-ent（形容词）",
        "role": "后缀",
        "cn": "ent",
        "origin": "见「前后缀表」"
      }
    ],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "cur",
      "rent"
    ],
    "ipaUk": "/ˈkʌrənt/",
    "ipaUs": "/ˈkɝənt/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "phonicsRules": [
      {
        "id": "r-controlled",
        "rule": "元音 + r 被 r 拉住，读卷舌音 /ɑr/ /ɔr/ /ɜr/",
        "example": "car, for, bird"
      }
    ],
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves",
      "compRule": "长形容词用 more / most"
    },
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "⚡",
    "anim": {
      "kind": "pulse",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-pulse"
    }
  },
  {
    "id": "occur",
    "w": "occur",
    "ipa": "/əˈkɜː/ (英) /əˈkɝ/ (美)",
    "rootId": "curr",
    "prefix": "oc-（朝向）",
    "suffix": "",
    "emoji": "💥",
    "level": "高中",
    "freq": "高频",
    "src": [
      "课本"
    ],
    "parse": "oc(朝这边)+cur(跑)→跑到你面前",
    "senses": [
      {
        "pos": "v.",
        "cn": "发生；出现",
        "note": "事情跑到你眼前",
        "chain": "本义 → 引申义"
      }
    ],
    "forms": {
      "past": "occurred",
      "pp": "occurred",
      "ing": "occurring"
    },
    "phrases": [
      {
        "p": "occur to sb",
        "cn": "（想法）浮现在某人脑海",
        "why": "想法跑到脑子里"
      }
    ],
    "sent": "A good idea occurred to me. 我想到一个好主意。",
    "formation": "词根/前缀构词",
    "logic": "oc(朝这边)+cur(跑)→跑到你面前",
    "parts": [
      {
        "seg": "oc-（朝向）",
        "role": "前缀",
        "cn": "oc",
        "origin": "见「前后缀表」，语源与进入英语路径见 affixes.json"
      },
      {
        "seg": "curr / curs",
        "role": "词根",
        "cn": "跑，流动",
        "origin": "拉丁语",
        "originForm": "",
        "story": "拉丁语 currere（跑）→ cursus。current（水流/电流/当前的）就是「正在跑的东西」；course（课程/跑道）同源。"
      }
    ],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "oc",
      "cur"
    ],
    "ipaUk": "/əˈkɜː/",
    "ipaUs": "/əˈkɝ/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "第二音节重读",
    "phonicsRules": [
      {
        "id": "r-controlled",
        "rule": "元音 + r 被 r 拉住，读卷舌音 /ɑr/ /ɔr/ /ɜr/",
        "example": "car, for, bird"
      }
    ],
    "formsMeta": {
      "verbType": "规则动词（AAA/ABB 型：过去式与过去分词同形）",
      "verbRule": "规则动词加 -ed；e 结尾只加 -d；辅音+y 变 ied；重读闭音节双写末字母"
    },
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": {
      "base": "ob-",
      "form": "oc-",
      "why": "b 被后面的 c/f/p 拉过去，变成和它一样的音。"
    },
    "image": "💥",
    "anim": {
      "kind": "bounce",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-bounce"
    }
  },
  {
    "id": "influence",
    "w": "influence",
    "ipa": "/ˈɪnfluəns/ (英) /ˈɪnfluəns/ (美)",
    "rootId": "flu",
    "prefix": "in-（进入）",
    "suffix": "-ence（名词）",
    "emoji": "💫",
    "level": "高中",
    "freq": "高频",
    "src": [
      "课本"
    ],
    "parse": "in(进入)+flu(流)+ence→流进心里",
    "senses": [
      {
        "pos": "n./v.",
        "cn": "影响",
        "note": "像水一样流进别人心里，改变他",
        "chain": "本义 → 引申义"
      }
    ],
    "forms": {
      "past": "influenced",
      "pp": "influenced",
      "ing": "influencing",
      "plural": "influences"
    },
    "phrases": [
      {
        "p": "under the influence of",
        "cn": "在…的影响下",
        "why": "被那股“水流”流进来了"
      }
    ],
    "sent": "My teacher influenced me a lot. 老师对我影响很大。",
    "formation": "词根/前缀构词",
    "logic": "in(进入)+flu(流)+ence→流进心里",
    "parts": [
      {
        "seg": "in-（进入）",
        "role": "前缀",
        "cn": "in",
        "origin": "见「前后缀表」，语源与进入英语路径见 affixes.json"
      },
      {
        "seg": "flu",
        "role": "词根",
        "cn": "流",
        "origin": "拉丁语",
        "originForm": "",
        "story": "拉丁语 fluere（流动）。influence=「流入心里」影响；fluent=「说得流畅」像水一样。"
      },
      {
        "seg": "-ence（名词）",
        "role": "后缀",
        "cn": "ence",
        "origin": "见「前后缀表」"
      }
    ],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "in",
      "flu",
      "ence"
    ],
    "ipaUk": "/ˈɪnfluəns/",
    "ipaUs": "/ˈɪnfluəns/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "phonicsRules": [
      {
        "id": "magic-e",
        "rule": "词尾不发音的 e（magic e）让前面的元音读字母本音",
        "example": "cake, bike, note"
      },
      {
        "id": "soft-c",
        "rule": "c 在 e/i/y 前读 /s/，其他读 /k/",
        "example": "city, cent, cat"
      }
    ],
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves",
      "verbType": "规则动词（AAA/ABB 型：过去式与过去分词同形）",
      "verbRule": "规则动词加 -ed；e 结尾只加 -d；辅音+y 变 ied；重读闭音节双写末字母"
    },
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "💫",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "fluent",
    "w": "fluent",
    "ipa": "/ˈfluːənt/ (英) /ˈfluənt/ (美)",
    "rootId": "flu",
    "prefix": "",
    "suffix": "-ent（形容词）",
    "emoji": "🗣️",
    "level": "高中",
    "freq": "中频",
    "src": [
      "课本"
    ],
    "parse": "flu(流)+ent→说得像流水一样顺",
    "senses": [
      {
        "pos": "adj.",
        "cn": "流利的",
        "note": "话像水一样流出来",
        "chain": "本义 → 引申义"
      }
    ],
    "forms": {
      "comp": "more fluent",
      "sup": "most fluent"
    },
    "phrases": [
      {
        "p": "fluent English",
        "cn": "流利的英语",
        "why": "英语说得顺溜"
      }
    ],
    "sent": "She speaks fluent English. 她英语说得很流利。",
    "formation": "词根/前缀构词",
    "logic": "flu(流)+ent→说得像流水一样顺",
    "parts": [
      {
        "seg": "flu",
        "role": "词根",
        "cn": "流",
        "origin": "拉丁语",
        "originForm": "",
        "story": "拉丁语 fluere（流动）。influence=「流入心里」影响；fluent=「说得流畅」像水一样。"
      },
      {
        "seg": "-ent（形容词）",
        "role": "后缀",
        "cn": "ent",
        "origin": "见「前后缀表」"
      }
    ],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "flu",
      "ent"
    ],
    "ipaUk": "/ˈfluːənt/",
    "ipaUs": "/ˈfluənt/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "phonicsRules": [
      {
        "id": "syllable",
        "rule": "先按音节切分，再逐节拼读；重音音节读得响一点、长一点",
        "example": "flu ent"
      }
    ],
    "formsMeta": {},
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🗣️",
    "anim": {
      "kind": "pulse",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-pulse"
    }
  },
  {
    "id": "construct",
    "w": "construct",
    "ipa": "/kənˈstrʌkt/ (英) /kənstˈɹʌkt/ (美)",
    "rootId": "struct",
    "prefix": "con-（一起）",
    "suffix": "",
    "emoji": "🏗️",
    "level": "高中",
    "freq": "高频",
    "src": [
      "课本"
    ],
    "parse": "con(一起)+struct(建)→一起堆建起来",
    "senses": [
      {
        "pos": "v.",
        "cn": "建造；构建",
        "note": "把材料堆到一起",
        "chain": "本义 → 引申义"
      }
    ],
    "forms": {
      "past": "constructed",
      "pp": "constructed",
      "ing": "constructing"
    },
    "phrases": [
      {
        "p": "construct a bridge",
        "cn": "建桥",
        "why": "把材料堆成一座桥"
      }
    ],
    "sent": "They constructed a new bridge. 他们建了一座新桥。",
    "formation": "词根/前缀构词",
    "logic": "con(一起)+struct(建)→一起堆建起来",
    "parts": [
      {
        "seg": "con-（一起）",
        "role": "前缀",
        "cn": "con",
        "origin": "见「前后缀表」，语源与进入英语路径见 affixes.json"
      },
      {
        "seg": "struct",
        "role": "词根",
        "cn": "建造，堆起来",
        "origin": "拉丁语",
        "originForm": "",
        "story": "拉丁语 struere（堆建）→ structus。structure=「建好的东西」结构；instruct=「在心里建好知识」教导。"
      }
    ],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "con",
      "struct"
    ],
    "ipaUk": "/kənˈstrʌkt/",
    "ipaUs": "/kənstˈɹʌkt/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "第二音节重读",
    "phonicsRules": [
      {
        "id": "syllable",
        "rule": "先按音节切分，再逐节拼读；重音音节读得响一点、长一点",
        "example": "con struct"
      }
    ],
    "formsMeta": {
      "verbType": "规则动词（AAA/ABB 型：过去式与过去分词同形）",
      "verbRule": "规则动词加 -ed；e 结尾只加 -d；辅音+y 变 ied；重读闭音节双写末字母"
    },
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🏗️",
    "anim": {
      "kind": "bounce",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-bounce"
    }
  },
  {
    "id": "instruct",
    "w": "instruct",
    "ipa": "/ɪnˈstrʌkt/ (英) /ˌɪnstˈɹʌkt/ (美)",
    "rootId": "struct",
    "prefix": "in-（进入）",
    "suffix": "",
    "emoji": "🧑‍🏫",
    "level": "高中",
    "freq": "高频",
    "src": [
      "课本"
    ],
    "parse": "in(在里面)+struct(建)→在脑子里建好知识",
    "senses": [
      {
        "pos": "v.",
        "cn": "指导；命令",
        "note": "把知识建到学生脑子里",
        "chain": "本义 → 引申义"
      }
    ],
    "forms": {
      "past": "instructed",
      "pp": "instructed",
      "ing": "instructing"
    },
    "phrases": [
      {
        "p": "instruct sb to do",
        "cn": "指导某人做",
        "why": "把做法“建进”他脑子里"
      }
    ],
    "sent": "The coach instructed us carefully. 教练认真指导我们。",
    "formation": "词根/前缀构词",
    "logic": "in(在里面)+struct(建)→在脑子里建好知识",
    "parts": [
      {
        "seg": "in-（进入）",
        "role": "前缀",
        "cn": "in",
        "origin": "见「前后缀表」，语源与进入英语路径见 affixes.json"
      },
      {
        "seg": "struct",
        "role": "词根",
        "cn": "建造，堆起来",
        "origin": "拉丁语",
        "originForm": "",
        "story": "拉丁语 struere（堆建）→ structus。structure=「建好的东西」结构；instruct=「在心里建好知识」教导。"
      }
    ],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "in",
      "struct"
    ],
    "ipaUk": "/ɪnˈstrʌkt/",
    "ipaUs": "/ˌɪnstˈɹʌkt/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "第二音节重读",
    "phonicsRules": [
      {
        "id": "syllable",
        "rule": "先按音节切分，再逐节拼读；重音音节读得响一点、长一点",
        "example": "in struct"
      }
    ],
    "formsMeta": {
      "verbType": "规则动词（AAA/ABB 型：过去式与过去分词同形）",
      "verbRule": "规则动词加 -ed；e 结尾只加 -d；辅音+y 变 ied；重读闭音节双写末字母"
    },
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🧑‍🏫",
    "anim": {
      "kind": "bounce",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-bounce"
    }
  },
  {
    "id": "describe",
    "w": "describe",
    "ipa": "/dɪˈskraɪb/ (英) /dɪskˈɹaɪb/ (美)",
    "rootId": "scrib",
    "prefix": "de-（向下）",
    "suffix": "",
    "emoji": "🖊️",
    "level": "初中",
    "freq": "高频",
    "src": [
      "课本"
    ],
    "parse": "de(向下)+scrib(写)→写下来",
    "senses": [
      {
        "pos": "v.",
        "cn": "描述",
        "note": "把样子写成文字",
        "chain": "本义 → 引申义"
      }
    ],
    "forms": {
      "past": "described",
      "pp": "described",
      "ing": "describing"
    },
    "phrases": [
      {
        "p": "describe in words",
        "cn": "用文字描述",
        "why": "把画面“写下来”"
      }
    ],
    "sent": "Can you describe the picture? 你能描述一下这幅画吗？",
    "formation": "词根/前缀构词",
    "logic": "de(向下)+scrib(写)→写下来",
    "parts": [
      {
        "seg": "de-（向下）",
        "role": "前缀",
        "cn": "de",
        "origin": "见「前后缀表」，语源与进入英语路径见 affixes.json"
      },
      {
        "seg": "scrib / script",
        "role": "词根",
        "cn": "写",
        "origin": "拉丁语",
        "originForm": "",
        "story": "拉丁语 scribere（写）→ scriptus。script=写好的稿子；describe=「写下来」描述。"
      }
    ],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "de",
      "scribe"
    ],
    "ipaUk": "/dɪˈskraɪb/",
    "ipaUs": "/dɪskˈɹaɪb/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "第二音节重读",
    "phonicsRules": [
      {
        "id": "magic-e",
        "rule": "词尾不发音的 e（magic e）让前面的元音读字母本音",
        "example": "cake, bike, note"
      }
    ],
    "formsMeta": {
      "verbType": "规则动词（AAA/ABB 型：过去式与过去分词同形）",
      "verbRule": "规则动词加 -ed；e 结尾只加 -d；辅音+y 变 ied；重读闭音节双写末字母"
    },
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🖊️",
    "anim": {
      "kind": "bounce",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-bounce"
    }
  },
  {
    "id": "manuscript",
    "w": "manuscript",
    "ipa": "/ˈmænjuskrɪpt/ (英) /ˈmænjəskˌɹɪpt/ (美)",
    "rootId": "scrib",
    "prefix": "manu-（手）",
    "suffix": "",
    "emoji": "📜",
    "level": "高中",
    "freq": "低频",
    "src": [
      "课本"
    ],
    "parse": "manu(手)+script(写)→手写的稿子",
    "senses": [
      {
        "pos": "n.",
        "cn": "手稿；原稿",
        "note": "用手写出来的稿子",
        "chain": "本义 → 引申义"
      }
    ],
    "forms": {
      "plural": "manuscripts"
    },
    "phrases": [
      {
        "p": "an old manuscript",
        "cn": "古老的手稿",
        "why": "很久以前手写的稿子"
      }
    ],
    "sent": "The museum keeps an old manuscript. 博物馆保存着一本古手稿。",
    "formation": "词根/前缀构词",
    "logic": "manu(手)+script(写)→手写的稿子",
    "parts": [
      {
        "seg": "manu-（手）",
        "role": "前缀",
        "cn": "manu",
        "origin": "见「前后缀表」，语源与进入英语路径见 affixes.json"
      },
      {
        "seg": "scrib / script",
        "role": "词根",
        "cn": "写",
        "origin": "拉丁语",
        "originForm": "",
        "story": "拉丁语 scribere（写）→ scriptus。script=写好的稿子；describe=「写下来」描述。"
      }
    ],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "man",
      "u",
      "script"
    ],
    "ipaUk": "/ˈmænjuskrɪpt/",
    "ipaUs": "/ˈmænjəskˌɹɪpt/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "phonicsRules": [
      {
        "id": "syllable",
        "rule": "先按音节切分，再逐节拼读；重音音节读得响一点、长一点",
        "example": "man u script"
      }
    ],
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📜",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "accept",
    "w": "accept",
    "ipa": "/əkˈsept/ (英) /ækˈsɛpt/ (美)",
    "rootId": "cept",
    "prefix": "ac-（朝向）",
    "suffix": "",
    "emoji": "🤲",
    "level": "初中",
    "freq": "高频",
    "src": [
      "课本"
    ],
    "parse": "ac(朝向)+cept(拿)→朝你手里拿来",
    "senses": [
      {
        "pos": "v.",
        "cn": "接受；认可",
        "note": "把东西拿到手里",
        "chain": "本义 → 引申义"
      }
    ],
    "forms": {
      "past": "accepted",
      "pp": "accepted",
      "ing": "accepting"
    },
    "phrases": [
      {
        "p": "accept a gift",
        "cn": "收下礼物",
        "why": "把礼物拿到手里"
      }
    ],
    "sent": "She accepted my invitation. 她接受了我的邀请。",
    "formation": "词根/前缀构词",
    "logic": "ac(朝向)+cept(拿)→朝你手里拿来",
    "parts": [
      {
        "seg": "ac-（朝向）",
        "role": "前缀",
        "cn": "ac",
        "origin": "见「前后缀表」，语源与进入英语路径见 affixes.json"
      },
      {
        "seg": "cap / cept / ceive",
        "role": "词根",
        "cn": "拿，抓",
        "origin": "拉丁语",
        "originForm": "",
        "story": "拉丁语 capere（抓）→ captus/ceptus。accept=「去拿过来」接受；capture=「抓住」捕获。"
      }
    ],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "ac",
      "cept"
    ],
    "ipaUk": "/əkˈsept/",
    "ipaUs": "/ækˈsɛpt/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "第二音节重读",
    "phonicsRules": [
      {
        "id": "soft-c",
        "rule": "c 在 e/i/y 前读 /s/，其他读 /k/",
        "example": "city, cent, cat"
      }
    ],
    "formsMeta": {
      "verbType": "规则动词（AAA/ABB 型：过去式与过去分词同形）",
      "verbRule": "规则动词加 -ed；e 结尾只加 -d；辅音+y 变 ied；重读闭音节双写末字母"
    },
    "confuse": [
      "except"
    ],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🤲",
    "anim": {
      "kind": "bounce",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-bounce"
    }
  },
  {
    "id": "receive",
    "w": "receive",
    "ipa": "/rɪˈsiːv/ (英) /ɹəˈsiv/ (美)",
    "rootId": "cept",
    "prefix": "re-（回）",
    "suffix": "",
    "emoji": "📬",
    "level": "初中",
    "freq": "高频",
    "src": [
      "课本"
    ],
    "parse": "re(回)+ceive(拿)→被送回来拿到",
    "senses": [
      {
        "pos": "v.",
        "cn": "收到；接待",
        "note": "别人送来，你拿到",
        "chain": "本义 → 引申义"
      }
    ],
    "forms": {
      "past": "received",
      "pp": "received",
      "ing": "receiving"
    },
    "phrases": [
      {
        "p": "receive a letter",
        "cn": "收到信",
        "why": "信被送到你手里"
      }
    ],
    "sent": "I received a letter from Amy. 我收到了艾米的信。",
    "formation": "词根/前缀构词",
    "logic": "re(回)+ceive(拿)→被送回来拿到",
    "parts": [
      {
        "seg": "re-（回）",
        "role": "前缀",
        "cn": "re",
        "origin": "见「前后缀表」，语源与进入英语路径见 affixes.json"
      },
      {
        "seg": "cap / cept / ceive",
        "role": "词根",
        "cn": "拿，抓",
        "origin": "拉丁语",
        "originForm": "",
        "story": "拉丁语 capere（抓）→ captus/ceptus。accept=「去拿过来」接受；capture=「抓住」捕获。"
      }
    ],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "re",
      "ceive"
    ],
    "ipaUk": "/rɪˈsiːv/",
    "ipaUs": "/ɹəˈsiv/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "第二音节重读",
    "phonicsRules": [
      {
        "id": "magic-e",
        "rule": "词尾不发音的 e（magic e）让前面的元音读字母本音",
        "example": "cake, bike, note"
      },
      {
        "id": "soft-c",
        "rule": "c 在 e/i/y 前读 /s/，其他读 /k/",
        "example": "city, cent, cat"
      }
    ],
    "formsMeta": {
      "verbType": "规则动词（AAA/ABB 型：过去式与过去分词同形）",
      "verbRule": "规则动词加 -ed；e 结尾只加 -d；辅音+y 变 ied；重读闭音节双写末字母"
    },
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📬",
    "anim": {
      "kind": "bounce",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-bounce"
    }
  },
  {
    "id": "confident",
    "w": "confident",
    "ipa": "/ˈkɒnfɪdənt/ (英) /ˈkɑnfədənt/ (美)",
    "rootId": "fid",
    "prefix": "con-（完全）",
    "suffix": "-ent",
    "emoji": "💪",
    "level": "高中",
    "freq": "高频",
    "src": [
      "课本"
    ],
    "parse": "con(完全)+fid(信)+ent→完全相信自己",
    "senses": [
      {
        "pos": "adj.",
        "cn": "自信的",
        "note": "心里完全信任自己",
        "chain": "本义 → 引申义"
      }
    ],
    "forms": {
      "comp": "more confident",
      "sup": "most confident"
    },
    "phrases": [
      {
        "p": "be confident of",
        "cn": "对…有信心",
        "why": "对这件事完全信任"
      }
    ],
    "sent": "Be confident and speak loudly. 自信一点，大声说。",
    "formation": "词根/前缀构词",
    "logic": "con(完全)+fid(信)+ent→完全相信自己",
    "parts": [
      {
        "seg": "con-（完全）",
        "role": "前缀",
        "cn": "con",
        "origin": "见「前后缀表」，语源与进入英语路径见 affixes.json"
      },
      {
        "seg": "fid",
        "role": "词根",
        "cn": "信任， faith",
        "origin": "拉丁语",
        "originForm": "",
        "story": "拉丁语 fides（信任）。confident=「完全信任自己」自信；faithful=充满信任的→忠诚的。"
      },
      {
        "seg": "-ent",
        "role": "后缀",
        "cn": "ent",
        "origin": "见「前后缀表」"
      }
    ],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "con",
      "fi",
      "dent"
    ],
    "ipaUk": "/ˈkɒnfɪdənt/",
    "ipaUs": "/ˈkɑnfədənt/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "phonicsRules": [
      {
        "id": "syllable",
        "rule": "先按音节切分，再逐节拼读；重音音节读得响一点、长一点",
        "example": "con fi dent"
      }
    ],
    "formsMeta": {},
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "💪",
    "anim": {
      "kind": "pulse",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-pulse"
    }
  },
  {
    "id": "generate",
    "w": "generate",
    "ipa": "/ˈdʒenəreɪt/ (英) /ˈdʒɛnɚˌeɪt/ (美)",
    "rootId": "gen",
    "prefix": "",
    "suffix": "-ate（动词）",
    "emoji": "⚡",
    "level": "高中",
    "freq": "高频",
    "src": [
      "课本"
    ],
    "parse": "gen(生)+ate→生出来",
    "senses": [
      {
        "pos": "v.",
        "cn": "产生；发电",
        "note": "让东西生出来",
        "chain": "本义 → 引申义"
      }
    ],
    "forms": {
      "past": "generated",
      "pp": "generated",
      "ing": "generating"
    },
    "phrases": [
      {
        "p": "generate electricity",
        "cn": "发电",
        "why": "让电“生出来”"
      }
    ],
    "sent": "Wind can generate electricity. 风可以发电。",
    "formation": "词根/前缀构词",
    "logic": "gen(生)+ate→生出来",
    "parts": [
      {
        "seg": "gen",
        "role": "词根",
        "cn": "产生，种族",
        "origin": "拉丁语/希腊语",
        "originForm": "",
        "story": "拉丁语 gignere（生）→ genus（种族）。generate=「生出来」产生；genius=天生就有才华的人。"
      },
      {
        "seg": "-ate（动词）",
        "role": "后缀",
        "cn": "ate",
        "origin": "见「前后缀表」"
      }
    ],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "gen",
      "er",
      "ate"
    ],
    "ipaUk": "/ˈdʒenəreɪt/",
    "ipaUs": "/ˈdʒɛnɚˌeɪt/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "phonicsRules": [
      {
        "id": "magic-e",
        "rule": "词尾不发音的 e（magic e）让前面的元音读字母本音",
        "example": "cake, bike, note"
      },
      {
        "id": "r-controlled",
        "rule": "元音 + r 被 r 拉住，读卷舌音 /ɑr/ /ɔr/ /ɜr/",
        "example": "car, for, bird"
      },
      {
        "id": "soft-g",
        "rule": "g 在 e/i/y 前常读 /dʒ/，其他读 /ɡ/",
        "example": "gym, page, go"
      }
    ],
    "formsMeta": {
      "verbType": "规则动词（AAA/ABB 型：过去式与过去分词同形）",
      "verbRule": "规则动词加 -ed；e 结尾只加 -d；辅音+y 变 ied；重读闭音节双写末字母"
    },
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "⚡",
    "anim": {
      "kind": "bounce",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-bounce"
    }
  },
  {
    "id": "genius",
    "w": "genius",
    "ipa": "/ˈdʒiːniəs/ (英) /ˈdʒinjəs/ (美)",
    "rootId": "gen",
    "prefix": "",
    "suffix": "",
    "emoji": "🌟",
    "level": "高中",
    "freq": "中频",
    "src": [
      "课本"
    ],
    "parse": "gen(生)+ius→天生就有才华的人",
    "senses": [
      {
        "pos": "n.",
        "cn": "天才",
        "note": "生下来就特别聪明的人",
        "chain": "本义 → 引申义"
      }
    ],
    "forms": {
      "plural": "geniuses"
    },
    "phrases": [
      {
        "p": "a musical genius",
        "cn": "音乐天才",
        "why": "天生会音乐的人"
      }
    ],
    "sent": "She is a genius at maths. 她是数学天才。",
    "formation": "词根/前缀构词",
    "logic": "gen(生)+ius→天生就有才华的人",
    "parts": [
      {
        "seg": "gen",
        "role": "词根",
        "cn": "产生，种族",
        "origin": "拉丁语/希腊语",
        "originForm": "",
        "story": "拉丁语 gignere（生）→ genus（种族）。generate=「生出来」产生；genius=天生就有才华的人。"
      }
    ],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "ge",
      "nius"
    ],
    "ipaUk": "/ˈdʒiːniəs/",
    "ipaUs": "/ˈdʒinjəs/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "phonicsRules": [
      {
        "id": "soft-g",
        "rule": "g 在 e/i/y 前常读 /dʒ/，其他读 /ɡ/",
        "example": "gym, page, go"
      }
    ],
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🌟",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "remember",
    "w": "remember",
    "ipa": "/rɪˈmembə/ (英) /ɹɪˈmɛmbɚ/ (美)",
    "rootId": "mem",
    "prefix": "re-（重新）",
    "suffix": "",
    "emoji": "💭",
    "level": "小学",
    "freq": "高频",
    "src": [
      "课本"
    ],
    "parse": "re(重新)+mem(记忆)→重新想起来",
    "senses": [
      {
        "pos": "v.",
        "cn": "记得；想起",
        "note": "把记忆重新拿回来",
        "chain": "本义 → 引申义"
      }
    ],
    "forms": {
      "past": "remembered",
      "pp": "remembered",
      "ing": "remembering"
    },
    "phrases": [
      {
        "p": "remember to do",
        "cn": "记得去做",
        "why": "把“要做事”重新放回脑子"
      }
    ],
    "sent": "Remember to bring your book. 记得带书。",
    "formation": "词根/前缀构词",
    "logic": "re(重新)+mem(记忆)→重新想起来",
    "parts": [
      {
        "seg": "re-（重新）",
        "role": "前缀",
        "cn": "re",
        "origin": "见「前后缀表」，语源与进入英语路径见 affixes.json"
      },
      {
        "seg": "mem / mnem",
        "role": "词根",
        "cn": "记忆",
        "origin": "拉丁语/希腊语",
        "originForm": "",
        "story": "拉丁语 memor（记得）。remember=「重新放进记忆」记得；memory=记忆本身。"
      }
    ],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "re",
      "mem",
      "ber"
    ],
    "ipaUk": "/rɪˈmembə/",
    "ipaUs": "/ɹɪˈmɛmbɚ/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "第二音节重读",
    "phonicsRules": [
      {
        "id": "r-controlled",
        "rule": "元音 + r 被 r 拉住，读卷舌音 /ɑr/ /ɔr/ /ɜr/",
        "example": "car, for, bird"
      }
    ],
    "formsMeta": {
      "verbType": "规则动词（AAA/ABB 型：过去式与过去分词同形）",
      "verbRule": "规则动词加 -ed；e 结尾只加 -d；辅音+y 变 ied；重读闭音节双写末字母"
    },
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "💭",
    "anim": {
      "kind": "bounce",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-bounce"
    }
  },
  {
    "id": "memorial",
    "w": "memorial",
    "ipa": "/məˈmɔːriəl/ (英) /məˈmɔɹiəl/ (美)",
    "rootId": "mem",
    "prefix": "",
    "suffix": "-ial（形容词/名词）",
    "emoji": "🗿",
    "level": "高中",
    "freq": "中频",
    "src": [
      "课本"
    ],
    "parse": "mem(记忆)+orial→让人记住的东西",
    "senses": [
      {
        "pos": "n.",
        "cn": "纪念碑；纪念物",
        "note": "帮你记住人或事的东西",
        "chain": "本义 → 引申义"
      }
    ],
    "forms": {
      "plural": "memorials"
    },
    "phrases": [
      {
        "p": "a war memorial",
        "cn": "战争纪念碑",
        "why": "让人记住战争的地方"
      }
    ],
    "sent": "We visited the memorial. 我们参观了纪念碑。",
    "formation": "词根/前缀构词",
    "logic": "mem(记忆)+orial→让人记住的东西",
    "parts": [
      {
        "seg": "mem / mnem",
        "role": "词根",
        "cn": "记忆",
        "origin": "拉丁语/希腊语",
        "originForm": "",
        "story": "拉丁语 memor（记得）。remember=「重新放进记忆」记得；memory=记忆本身。"
      },
      {
        "seg": "-ial（形容词/名词）",
        "role": "后缀",
        "cn": "ial",
        "origin": "见「前后缀表」"
      }
    ],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "memo",
      "ri",
      "al"
    ],
    "ipaUk": "/məˈmɔːriəl/",
    "ipaUs": "/məˈmɔɹiəl/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "第二音节重读",
    "phonicsRules": [
      {
        "id": "r-controlled",
        "rule": "元音 + r 被 r 拉住，读卷舌音 /ɑr/ /ɔr/ /ɜr/",
        "example": "car, for, bird"
      }
    ],
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🗿",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "manual",
    "w": "manual",
    "ipa": "/ˈmænjuəl/ (英) /ˈmænjuəl/ (美)",
    "rootId": "man",
    "prefix": "",
    "suffix": "-al",
    "emoji": "📖",
    "level": "高中",
    "freq": "中频",
    "src": [
      "课本"
    ],
    "parse": "manu(手)+al→用手的",
    "senses": [
      {
        "pos": "adj.",
        "cn": "手工的",
        "note": "用手做的",
        "chain": "本义 → 引申义"
      },
      {
        "pos": "n.",
        "cn": "手册",
        "note": "拿在手里的书",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "forms": {
      "plural": "manuals",
      "comp": "more manual",
      "sup": "most manual"
    },
    "phrases": [
      {
        "p": "manual work",
        "cn": "手工活",
        "why": "用手干的活"
      }
    ],
    "sent": "This is a manual skill. 这是一项手工技能。",
    "formation": "词根/前缀构词",
    "logic": "manu(手)+al→用手的",
    "parts": [
      {
        "seg": "man / manu",
        "role": "词根",
        "cn": "手",
        "origin": "拉丁语",
        "originForm": "",
        "story": "拉丁语 manus（手）。manual=「用手的」手工的/手册；manufacture=「用手做」制造。"
      },
      {
        "seg": "-al",
        "role": "后缀",
        "cn": "al",
        "origin": "见「前后缀表」"
      }
    ],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "man",
      "u",
      "al"
    ],
    "ipaUk": "/ˈmænjuəl/",
    "ipaUs": "/ˈmænjuəl/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "phonicsRules": [
      {
        "id": "syllable",
        "rule": "先按音节切分，再逐节拼读；重音音节读得响一点、长一点",
        "example": "man u al"
      }
    ],
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves",
      "compRule": "长形容词用 more / most"
    },
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📖",
    "anim": {
      "kind": "pulse",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-pulse"
    }
  },
  {
    "id": "manufacture",
    "w": "manufacture",
    "ipa": "/ˌmænjuˈfæktʃə/ (英) /ˌmænjəˈfæktʃɚ/ (美)",
    "rootId": "man",
    "prefix": "",
    "suffix": "-ure",
    "emoji": "🏭",
    "level": "高中",
    "freq": "中频",
    "src": [
      "课本"
    ],
    "parse": "manu(手)+fact(做)+ure→用手做出来",
    "senses": [
      {
        "pos": "v./n.",
        "cn": "制造；制造业",
        "note": "用手/机器做产品",
        "chain": "本义 → 引申义"
      }
    ],
    "forms": {
      "past": "manufactured",
      "pp": "manufactured",
      "ing": "manufacturing"
    },
    "phrases": [
      {
        "p": "manufacture cars",
        "cn": "制造汽车",
        "why": "把零件做成车"
      }
    ],
    "sent": "This factory manufactures toys. 这家工厂制造玩具。",
    "formation": "词根/前缀构词",
    "logic": "manu(手)+fact(做)+ure→用手做出来",
    "parts": [
      {
        "seg": "man / manu",
        "role": "词根",
        "cn": "手",
        "origin": "拉丁语",
        "originForm": "",
        "story": "拉丁语 manus（手）。manual=「用手的」手工的/手册；manufacture=「用手做」制造。"
      },
      {
        "seg": "-ure",
        "role": "后缀",
        "cn": "ure",
        "origin": "见「前后缀表」"
      }
    ],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "man",
      "u",
      "fac",
      "ture"
    ],
    "ipaUk": "/ˌmænjuˈfæktʃə/",
    "ipaUs": "/ˌmænjəˈfæktʃɚ/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "第三音节重读",
    "phonicsRules": [
      {
        "id": "magic-e",
        "rule": "词尾不发音的 e（magic e）让前面的元音读字母本音",
        "example": "cake, bike, note"
      },
      {
        "id": "r-controlled",
        "rule": "元音 + r 被 r 拉住，读卷舌音 /ɑr/ /ɔr/ /ɜr/",
        "example": "car, for, bird"
      }
    ],
    "formsMeta": {
      "verbType": "规则动词（AAA/ABB 型：过去式与过去分词同形）",
      "verbRule": "规则动词加 -ed；e 结尾只加 -d；辅音+y 变 ied；重读闭音节双写末字母"
    },
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🏭",
    "anim": {
      "kind": "bounce",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-bounce"
    }
  },
  {
    "id": "pedal",
    "w": "pedal",
    "ipa": "/ˈpedl/ (英) /ˈpɛdəl/ (美)",
    "rootId": "ped",
    "prefix": "",
    "suffix": "",
    "emoji": "🚲",
    "level": "小学",
    "freq": "中频",
    "src": [
      "课本"
    ],
    "parse": "ped(脚)+al→用脚踩的东西",
    "senses": [
      {
        "pos": "n.",
        "cn": "踏板",
        "note": "脚踩的板子",
        "chain": "本义 → 引申义"
      },
      {
        "pos": "v.",
        "cn": "踩踏板",
        "note": "用脚蹬",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "forms": {
      "past": "pedalled",
      "pp": "pedalled",
      "ing": "pedalling",
      "plural": "pedals"
    },
    "phrases": [
      {
        "p": "press the pedal",
        "cn": "踩踏板",
        "why": "用脚压下去"
      }
    ],
    "sent": "Press the pedal to ride the bike. 踩踏板骑自行车。",
    "formation": "词根/前缀构词",
    "logic": "ped(脚)+al→用脚踩的东西",
    "parts": [
      {
        "seg": "ped / pod",
        "role": "词根",
        "cn": "脚",
        "origin": "拉丁语/希腊语",
        "originForm": "",
        "story": "拉丁语 pes/pedis（脚）。pedal=用脚踩的踏板；pedestrian=「用脚走的人」行人。希腊 pod 在 tripod（三脚架）。"
      }
    ],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "ped",
      "al"
    ],
    "ipaUk": "/ˈpedl/",
    "ipaUs": "/ˈpɛdəl/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "phonicsRules": [
      {
        "id": "closed",
        "rule": "闭音节：元音被辅音关住，读短音（a /æ/, e /ɛ/, i /ɪ/, o /ɒ/, u /ʌ/）",
        "example": "cat, bed, pig, dog, cup"
      }
    ],
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves",
      "verbType": "规则动词（AAA/ABB 型：过去式与过去分词同形）",
      "verbRule": "规则动词加 -ed；e 结尾只加 -d；辅音+y 变 ied；重读闭音节双写末字母"
    },
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🚲",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "pedestrian",
    "w": "pedestrian",
    "ipa": "/pəˈdestriən/ (英) /pəˈdɛstɹiən/ (美)",
    "rootId": "ped",
    "prefix": "",
    "suffix": "-ian（人）",
    "emoji": "🚶",
    "level": "高中",
    "freq": "中频",
    "src": [
      "课本"
    ],
    "parse": "ped(脚)+estrian→用脚走的人",
    "senses": [
      {
        "pos": "n.",
        "cn": "行人",
        "note": "靠脚走路的人",
        "chain": "本义 → 引申义"
      }
    ],
    "forms": {
      "plural": "pedestrians"
    },
    "phrases": [
      {
        "p": "pedestrian crossing",
        "cn": "人行横道",
        "why": "专门给“脚走的人”过的道"
      }
    ],
    "sent": "Look out for pedestrians. 注意行人。",
    "formation": "词根/前缀构词",
    "logic": "ped(脚)+estrian→用脚走的人",
    "parts": [
      {
        "seg": "ped / pod",
        "role": "词根",
        "cn": "脚",
        "origin": "拉丁语/希腊语",
        "originForm": "",
        "story": "拉丁语 pes/pedis（脚）。pedal=用脚踩的踏板；pedestrian=「用脚走的人」行人。希腊 pod 在 tripod（三脚架）。"
      },
      {
        "seg": "-ian（人）",
        "role": "后缀",
        "cn": "ian",
        "origin": "见「前后缀表」"
      }
    ],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "pedes",
      "tri",
      "an"
    ],
    "ipaUk": "/pəˈdestriən/",
    "ipaUs": "/pəˈdɛstɹiən/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "第二音节重读",
    "phonicsRules": [
      {
        "id": "syllable",
        "rule": "先按音节切分，再逐节拼读；重音音节读得响一点、长一点",
        "example": "pedes tri an"
      }
    ],
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🚶",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "survive",
    "w": "survive",
    "ipa": "/səˈvaɪv/ (英) /sɚˈvaɪv/ (美)",
    "rootId": "vit",
    "prefix": "sur-（超过）",
    "suffix": "",
    "emoji": "🏔️",
    "level": "高中",
    "freq": "高频",
    "src": [
      "课本"
    ],
    "parse": "sur(超过)+vive(活)→活得比…久",
    "senses": [
      {
        "pos": "v.",
        "cn": "幸存；活下来",
        "note": "从危险中活过来",
        "chain": "本义 → 引申义"
      }
    ],
    "forms": {
      "past": "survived",
      "pp": "survived",
      "ing": "surviving"
    },
    "phrases": [
      {
        "p": "survive the accident",
        "cn": "在事故中幸存",
        "why": "事故过去后还活着"
      }
    ],
    "sent": "The cat survived the fall. 那只猫从坠落中活了下来。",
    "formation": "词根/前缀构词",
    "logic": "sur(超过)+vive(活)→活得比…久",
    "parts": [
      {
        "seg": "sur-（超过）",
        "role": "前缀",
        "cn": "sur",
        "origin": "见「前后缀表」，语源与进入英语路径见 affixes.json"
      },
      {
        "seg": "vit / viv",
        "role": "词根",
        "cn": "生命，活着",
        "origin": "拉丁语",
        "originForm": "",
        "story": "拉丁语 vita（生命）/ vivus（活的）。vital=「生命的」至关重要的；survive=「活过…之后」幸存。"
      }
    ],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "sur",
      "vive"
    ],
    "ipaUk": "/səˈvaɪv/",
    "ipaUs": "/sɚˈvaɪv/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "第二音节重读",
    "phonicsRules": [
      {
        "id": "magic-e",
        "rule": "词尾不发音的 e（magic e）让前面的元音读字母本音",
        "example": "cake, bike, note"
      },
      {
        "id": "r-controlled",
        "rule": "元音 + r 被 r 拉住，读卷舌音 /ɑr/ /ɔr/ /ɜr/",
        "example": "car, for, bird"
      }
    ],
    "formsMeta": {
      "verbType": "规则动词（AAA/ABB 型：过去式与过去分词同形）",
      "verbRule": "规则动词加 -ed；e 结尾只加 -d；辅音+y 变 ied；重读闭音节双写末字母"
    },
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🏔️",
    "anim": {
      "kind": "bounce",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-bounce"
    }
  },
  {
    "id": "vivid",
    "w": "vivid",
    "ipa": "/ˈvɪvɪd/ (英) /ˈvɪvəd/ (美)",
    "rootId": "vit",
    "prefix": "",
    "suffix": "-id",
    "emoji": "🎨",
    "level": "高中",
    "freq": "中频",
    "src": [
      "课本"
    ],
    "parse": "viv(活)+id→活生生的",
    "senses": [
      {
        "pos": "adj.",
        "cn": "生动的；鲜艳的",
        "note": "像活的一样鲜明",
        "chain": "本义 → 引申义"
      }
    ],
    "forms": {
      "comp": "more vivid",
      "sup": "most vivid"
    },
    "phrases": [
      {
        "p": "a vivid dream",
        "cn": "清晰的梦",
        "why": "梦像真的一样活生生"
      }
    ],
    "sent": "She has vivid memories of China. 她对中国的记忆很鲜明。",
    "formation": "词根/前缀构词",
    "logic": "viv(活)+id→活生生的",
    "parts": [
      {
        "seg": "vit / viv",
        "role": "词根",
        "cn": "生命，活着",
        "origin": "拉丁语",
        "originForm": "",
        "story": "拉丁语 vita（生命）/ vivus（活的）。vital=「生命的」至关重要的；survive=「活过…之后」幸存。"
      },
      {
        "seg": "-id",
        "role": "后缀",
        "cn": "id",
        "origin": "见「前后缀表」"
      }
    ],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "vivid"
    ],
    "ipaUk": "/ˈvɪvɪd/",
    "ipaUs": "/ˈvɪvəd/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "phonicsRules": [
      {
        "id": "closed",
        "rule": "闭音节：元音被辅音关住，读短音（a /æ/, e /ɛ/, i /ɪ/, o /ɒ/, u /ʌ/）",
        "example": "cat, bed, pig, dog, cup"
      }
    ],
    "formsMeta": {},
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🎨",
    "anim": {
      "kind": "pulse",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-pulse"
    }
  },
  {
    "id": "immortal",
    "w": "immortal",
    "ipa": "/ɪˈmɔːtl/ (英) /ˌɪˈmɔɹtəl/ (美)",
    "rootId": "mort",
    "prefix": "im-（不）",
    "suffix": "",
    "emoji": "🐉",
    "level": "四六级",
    "freq": "低频",
    "src": [
      "课本"
    ],
    "parse": "im(不)+mort(死)+al→不死的",
    "senses": [
      {
        "pos": "adj.",
        "cn": "不朽的；不死的",
        "note": "永远不会死",
        "chain": "本义 → 引申义"
      }
    ],
    "forms": {
      "comp": "more immortal",
      "sup": "most immortal"
    },
    "phrases": [
      {
        "p": "an immortal hero",
        "cn": "不朽的英雄",
        "why": "英雄精神不死"
      }
    ],
    "sent": "The dragon is an immortal beast in stories. 龙是传说里不死的神兽。",
    "formation": "词根/前缀构词",
    "logic": "im(不)+mort(死)+al→不死的",
    "parts": [
      {
        "seg": "im-（不）",
        "role": "前缀",
        "cn": "im",
        "origin": "见「前后缀表」，语源与进入英语路径见 affixes.json"
      },
      {
        "seg": "mort",
        "role": "词根",
        "cn": "死",
        "origin": "拉丁语",
        "originForm": "",
        "story": "拉丁语 mors/mortis（死）。mortal=会死的；immortal=不死的。"
      }
    ],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "im",
      "mor",
      "tal"
    ],
    "ipaUk": "/ɪˈmɔːtl/",
    "ipaUs": "/ˌɪˈmɔɹtəl/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "第二音节重读",
    "phonicsRules": [
      {
        "id": "r-controlled",
        "rule": "元音 + r 被 r 拉住，读卷舌音 /ɑr/ /ɔr/ /ɜr/",
        "example": "car, for, bird"
      }
    ],
    "formsMeta": {
      "compRule": "长形容词用 more / most"
    },
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": {
      "base": "in-",
      "form": "im-",
      "why": "后一个音把前一个音「拉」过去了，为了好读：嘴巴已经准备发 p/b/m，鼻音 n 就跟着变成 m；遇到 l、r 就干脆变成 l、r。"
    },
    "image": "🐉",
    "anim": {
      "kind": "pulse",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-pulse"
    }
  },
  {
    "id": "aquarium",
    "w": "aquarium",
    "ipa": "/əˈkweəriəm/ (英) /əkˈwɛɹiəm/ (美)",
    "rootId": "aqua",
    "prefix": "",
    "suffix": "-arium（场所）",
    "emoji": "🐠",
    "level": "初中",
    "freq": "中频",
    "src": [
      "课本"
    ],
    "parse": "aqua(水)+arium→装水的地方",
    "senses": [
      {
        "pos": "n.",
        "cn": "水族馆；鱼缸",
        "note": "养水生动物的玻璃箱",
        "chain": "本义 → 引申义"
      }
    ],
    "forms": {
      "plural": "aquariums"
    },
    "phrases": [
      {
        "p": "visit the aquarium",
        "cn": "参观水族馆",
        "why": "去看“水的房子”"
      }
    ],
    "sent": "We saw sharks at the aquarium. 我们在水族馆看到了鲨鱼。",
    "formation": "词根/前缀构词",
    "logic": "aqua(水)+arium→装水的地方",
    "parts": [
      {
        "seg": "aqua",
        "role": "词根",
        "cn": "水",
        "origin": "拉丁语",
        "originForm": "",
        "story": "拉丁语 aqua（水）。aquarium=「水族馆」；aquatic=水的。"
      },
      {
        "seg": "-arium（场所）",
        "role": "后缀",
        "cn": "arium",
        "origin": "见「前后缀表」"
      }
    ],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "aquar",
      "i",
      "um"
    ],
    "ipaUk": "/əˈkweəriəm/",
    "ipaUs": "/əkˈwɛɹiəm/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "第二音节重读",
    "phonicsRules": [
      {
        "id": "r-controlled",
        "rule": "元音 + r 被 r 拉住，读卷舌音 /ɑr/ /ɔr/ /ɜr/",
        "example": "car, for, bird"
      }
    ],
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🐠",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "chronic",
    "w": "chronic",
    "ipa": "/ˈkrɒnɪk/ (英) /ˈkɹɑnɪk/ (美)",
    "rootId": "chron",
    "prefix": "",
    "suffix": "-ic",
    "emoji": "🩺",
    "level": "四六级",
    "freq": "低频",
    "src": [
      "课本"
    ],
    "parse": "chron(时间)+ic→时间很长的",
    "senses": [
      {
        "pos": "adj.",
        "cn": "慢性的；长期的",
        "note": "拖了很久的",
        "chain": "本义 → 引申义"
      }
    ],
    "forms": {
      "comp": "more chronic",
      "sup": "most chronic"
    },
    "phrases": [
      {
        "p": "a chronic illness",
        "cn": "慢性病",
        "why": "拖很久的病"
      }
    ],
    "sent": "His chronic illness needs long care. 他的慢性病需要长期照顾。",
    "formation": "词根/前缀构词",
    "logic": "chron(时间)+ic→时间很长的",
    "parts": [
      {
        "seg": "chron",
        "role": "词根",
        "cn": "时间",
        "origin": "希腊语",
        "originForm": "",
        "story": "希腊语 chronos（时间）。chronic=「时间很长的」慢性的；chronology=时间顺序学。"
      },
      {
        "seg": "-ic",
        "role": "后缀",
        "cn": "ic",
        "origin": "见「前后缀表」"
      }
    ],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "chron",
      "ic"
    ],
    "ipaUk": "/ˈkrɒnɪk/",
    "ipaUs": "/ˈkɹɑnɪk/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "phonicsRules": [
      {
        "id": "ch",
        "rule": "ch 常读 /tʃ/",
        "example": "ch-air, mu-ch"
      }
    ],
    "formsMeta": {
      "compRule": "长形容词用 more / most"
    },
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🩺",
    "anim": {
      "kind": "pulse",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-pulse"
    }
  },
  {
    "id": "astronaut",
    "w": "astronaut",
    "ipa": "/ˈæstrənɔːt/ (英) /ˈæstɹəˌnɑt/ (美)",
    "rootId": "astro",
    "prefix": "",
    "suffix": "-naut（航行者）",
    "emoji": "👨‍🚀",
    "level": "初中",
    "freq": "中频",
    "src": [
      "课本"
    ],
    "parse": "astro(星)+naut(航行)→到星星那里航行的人",
    "senses": [
      {
        "pos": "n.",
        "cn": "宇航员",
        "note": "飞向太空的航行者",
        "chain": "本义 → 引申义"
      }
    ],
    "forms": {
      "plural": "astronauts"
    },
    "phrases": [
      {
        "p": "become an astronaut",
        "cn": "成为宇航员",
        "why": "去做星际航行的人"
      }
    ],
    "sent": "The astronaut walked in space. 宇航员在太空行走。",
    "formation": "词根/前缀构词",
    "logic": "astro(星)+naut(航行)→到星星那里航行的人",
    "parts": [
      {
        "seg": "astro",
        "role": "词根",
        "cn": "星",
        "origin": "希腊语",
        "originForm": "",
        "story": "希腊语 astron（星）。astronomy=「星的学问」天文学；astronaut=「星航员」宇航员。"
      },
      {
        "seg": "-naut（航行者）",
        "role": "后缀",
        "cn": "naut",
        "origin": "见「前后缀表」"
      }
    ],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "as",
      "tro",
      "naut"
    ],
    "ipaUk": "/ˈæstrənɔːt/",
    "ipaUs": "/ˈæstɹəˌnɑt/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "phonicsRules": [
      {
        "id": "syllable",
        "rule": "先按音节切分，再逐节拼读；重音音节读得响一点、长一点",
        "example": "as tro naut"
      }
    ],
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "👨‍🚀",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "biology",
    "w": "biology",
    "ipa": "/baɪˈɒlədʒi/ (英) /baɪˈɑlədʒi/ (美)",
    "rootId": "bio",
    "prefix": "",
    "suffix": "-logy（学问）",
    "emoji": "🌿",
    "level": "初中",
    "freq": "高频",
    "src": [
      "课本"
    ],
    "parse": "bio(生命)+logy(学问)→研究生命的学问",
    "senses": [
      {
        "pos": "n.",
        "cn": "生物学",
        "note": "研究生命体的学科",
        "chain": "本义 → 引申义"
      }
    ],
    "forms": {
      "plural": "biologies"
    },
    "phrases": [
      {
        "p": "a biology lesson",
        "cn": "一节生物课",
        "why": "学习生命奥秘的课"
      }
    ],
    "sent": "We learn about plants in biology. 我们在生物学课上学植物。",
    "formation": "词根/前缀构词",
    "logic": "bio(生命)+logy(学问)→研究生命的学问",
    "parts": [
      {
        "seg": "bio",
        "role": "词根",
        "cn": "生命",
        "origin": "希腊语",
        "originForm": "",
        "story": "希腊语 bios（生命）。biology=生命之学；biography=「写一个人的一生」传记。"
      },
      {
        "seg": "-logy（学问）",
        "role": "后缀",
        "cn": "logy",
        "origin": "见「前后缀表」"
      }
    ],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "bi",
      "ol",
      "o",
      "gy"
    ],
    "ipaUk": "/baɪˈɒlədʒi/",
    "ipaUs": "/baɪˈɑlədʒi/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "第二音节重读",
    "phonicsRules": [
      {
        "id": "soft-g",
        "rule": "g 在 e/i/y 前常读 /dʒ/，其他读 /ɡ/",
        "example": "gym, page, go"
      }
    ],
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🌿",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "biography",
    "w": "biography",
    "ipa": "/baɪˈɒɡrəfi/ (英) /baɪˈɑɡɹəfi/ (美)",
    "rootId": "bio",
    "prefix": "",
    "suffix": "-graphy（写）",
    "emoji": "📕",
    "level": "高中",
    "freq": "中频",
    "src": [
      "课本"
    ],
    "parse": "bio(生命)+graphy(写)→写一个人的一生",
    "senses": [
      {
        "pos": "n.",
        "cn": "传记",
        "note": "写别人一生故事的书",
        "chain": "本义 → 引申义"
      }
    ],
    "forms": {
      "plural": "biographies"
    },
    "phrases": [
      {
        "p": "read a biography",
        "cn": "读传记",
        "why": "读别人的人生故事"
      }
    ],
    "sent": "I read a biography of Einstein. 我读了爱因斯坦的传记。",
    "formation": "词根/前缀构词",
    "logic": "bio(生命)+graphy(写)→写一个人的一生",
    "parts": [
      {
        "seg": "bio",
        "role": "词根",
        "cn": "生命",
        "origin": "希腊语",
        "originForm": "",
        "story": "希腊语 bios（生命）。biology=生命之学；biography=「写一个人的一生」传记。"
      },
      {
        "seg": "-graphy（写）",
        "role": "后缀",
        "cn": "graphy",
        "origin": "见「前后缀表」"
      }
    ],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "bi",
      "og",
      "ra",
      "phy"
    ],
    "ipaUk": "/baɪˈɒɡrəfi/",
    "ipaUs": "/baɪˈɑɡɹəfi/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "第二音节重读",
    "phonicsRules": [
      {
        "id": "ph",
        "rule": "ph 一起读 /f/",
        "example": "pho-to, pho-ne"
      }
    ],
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📕",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "sympathy",
    "w": "sympathy",
    "ipa": "/ˈsɪmpəθi/ (英) /ˈsɪmpəθi/ (美)",
    "rootId": "path",
    "prefix": "sym-（一起）",
    "suffix": "-y",
    "emoji": "💗",
    "level": "高中",
    "freq": "中频",
    "src": [
      "课本"
    ],
    "parse": "sym(一起)+path(感受)→和你一起感受",
    "senses": [
      {
        "pos": "n.",
        "cn": "同情",
        "note": "和别人一起难过",
        "chain": "本义 → 引申义"
      }
    ],
    "forms": {
      "plural": "sympathies"
    },
    "phrases": [
      {
        "p": "feel sympathy for",
        "cn": "对…感到同情",
        "why": "和那个人一起感受痛苦"
      }
    ],
    "sent": "She felt sympathy for the sick boy. 她同情那个生病的男孩。",
    "formation": "词根/前缀构词",
    "logic": "sym(一起)+path(感受)→和你一起感受",
    "parts": [
      {
        "seg": "sym-（一起）",
        "role": "前缀",
        "cn": "sym",
        "origin": "见「前后缀表」，语源与进入英语路径见 affixes.json"
      },
      {
        "seg": "path",
        "role": "词根",
        "cn": "感受，疾病",
        "origin": "希腊语",
        "originForm": "",
        "story": "希腊语 pathos（感受/痛苦）。sympathy=「和你一起感受」同情；pathology=研究疾病的学问。"
      },
      {
        "seg": "-y",
        "role": "后缀",
        "cn": "y",
        "origin": "见「前后缀表」"
      }
    ],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "sym",
      "pa",
      "thy"
    ],
    "ipaUk": "/ˈsɪmpəθi/",
    "ipaUs": "/ˈsɪmpəθi/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "phonicsRules": [
      {
        "id": "th",
        "rule": "th 读 /θ/ 或 /ð/",
        "example": "th-in, th-is"
      }
    ],
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": {
      "base": "syn-",
      "form": "sym-",
      "why": "希腊前缀 syn- 的 n 同样被后一个音拉过去。"
    },
    "image": "💗",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "grateful",
    "w": "grateful",
    "ipa": "/ˈɡreɪtfl/ (英) /ˈɡɹeɪtfəl/ (美)",
    "rootId": "grat",
    "prefix": "",
    "suffix": "-ful（充满）",
    "emoji": "🙏",
    "level": "初中",
    "freq": "高频",
    "src": [
      "课本"
    ],
    "parse": "grat(感谢)+ful(充满)→心里全是感谢",
    "senses": [
      {
        "pos": "adj.",
        "cn": "感激的",
        "note": "心里装满感谢",
        "chain": "本义 → 引申义"
      }
    ],
    "forms": {
      "comp": "more grateful",
      "sup": "most grateful"
    },
    "phrases": [
      {
        "p": "be grateful to",
        "cn": "感激某人",
        "why": "把感谢投向那个人"
      }
    ],
    "sent": "I am grateful to my teacher. 我很感激我的老师。",
    "formation": "词根/前缀构词",
    "logic": "grat(感谢)+ful(充满)→心里全是感谢",
    "parts": [
      {
        "seg": "grat",
        "role": "词根",
        "cn": "感谢，喜悦",
        "origin": "拉丁语",
        "originForm": "",
        "story": "拉丁语 gratus（感激的）。grateful=充满感激；congratulate=「一同表达喜悦」祝贺。"
      },
      {
        "seg": "-ful（充满）",
        "role": "后缀",
        "cn": "ful",
        "origin": "见「前后缀表」"
      }
    ],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "grate",
      "ful"
    ],
    "ipaUk": "/ˈɡreɪtfl/",
    "ipaUs": "/ˈɡɹeɪtfəl/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "phonicsRules": [
      {
        "id": "syllable",
        "rule": "先按音节切分，再逐节拼读；重音音节读得响一点、长一点",
        "example": "grate ful"
      }
    ],
    "formsMeta": {},
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🙏",
    "anim": {
      "kind": "pulse",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-pulse"
    }
  },
  {
    "id": "congratulate",
    "w": "congratulate",
    "ipa": "/kənˈɡrætʃuleɪt/ (英) /kənɡˈɹætʃəˌleɪt/ (美)",
    "rootId": "grat",
    "prefix": "con-（一起）",
    "suffix": "",
    "emoji": "🎉",
    "level": "高中",
    "freq": "中频",
    "src": [
      "课本"
    ],
    "parse": "con(一起)+grat(喜悦)→一起来高兴",
    "senses": [
      {
        "pos": "v.",
        "cn": "祝贺",
        "note": "和你一起分享喜悦",
        "chain": "本义 → 引申义"
      }
    ],
    "forms": {
      "past": "congratulated",
      "pp": "congratulated",
      "ing": "congratulating"
    },
    "phrases": [
      {
        "p": "congratulate sb on",
        "cn": "因…祝贺某人",
        "why": "为那件事一起来高兴"
      }
    ],
    "sent": "We congratulated her on her success. 我们祝贺她的成功。",
    "formation": "词根/前缀构词",
    "logic": "con(一起)+grat(喜悦)→一起来高兴",
    "parts": [
      {
        "seg": "con-（一起）",
        "role": "前缀",
        "cn": "con",
        "origin": "见「前后缀表」，语源与进入英语路径见 affixes.json"
      },
      {
        "seg": "grat",
        "role": "词根",
        "cn": "感谢，喜悦",
        "origin": "拉丁语",
        "originForm": "",
        "story": "拉丁语 gratus（感激的）。grateful=充满感激；congratulate=「一同表达喜悦」祝贺。"
      }
    ],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "con",
      "grat",
      "u",
      "late"
    ],
    "ipaUk": "/kənˈɡrætʃuleɪt/",
    "ipaUs": "/kənɡˈɹætʃəˌleɪt/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "第二音节重读",
    "phonicsRules": [
      {
        "id": "magic-e",
        "rule": "词尾不发音的 e（magic e）让前面的元音读字母本音",
        "example": "cake, bike, note"
      },
      {
        "id": "ng",
        "rule": "ng 读 /ŋ/",
        "example": "si-ng, lo-ng"
      }
    ],
    "formsMeta": {
      "verbType": "规则动词（AAA/ABB 型：过去式与过去分词同形）",
      "verbRule": "规则动词加 -ed；e 结尾只加 -d；辅音+y 变 ied；重读闭音节双写末字母"
    },
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🎉",
    "anim": {
      "kind": "bounce",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-bounce"
    }
  },
  {
    "id": "value",
    "w": "value",
    "ipa": "/ˈvæljuː/ (英) /ˈvælju/ (美)",
    "rootId": "val",
    "prefix": "",
    "suffix": "",
    "emoji": "💎",
    "level": "初中",
    "freq": "高频",
    "src": [
      "课本"
    ],
    "parse": "val(价值)→值多少钱",
    "senses": [
      {
        "pos": "n.",
        "cn": "价值；价格",
        "note": "一件东西值多少",
        "chain": "本义 → 引申义"
      },
      {
        "pos": "v.",
        "cn": "重视",
        "note": "把价值放在它身上",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "forms": {
      "plural": "values",
      "past": "valued",
      "pp": "valued",
      "ing": "valuing"
    },
    "phrases": [
      {
        "p": "value for money",
        "cn": "物有所值",
        "why": "花的钱和得到的价值相当"
      }
    ],
    "sent": "This watch is of great value. 这块表很贵重。",
    "formation": "词根/前缀构词",
    "logic": "val(价值)→值多少钱",
    "parts": [
      {
        "seg": "val / vail",
        "role": "词根",
        "cn": "价值，强壮",
        "origin": "拉丁语",
        "originForm": "",
        "story": "拉丁语 valere（强壮、有价值）。value=价值；valid=有效的（站得住脚）；prevail=占上风。"
      }
    ],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "val",
      "ue"
    ],
    "ipaUk": "/ˈvæljuː/",
    "ipaUs": "/ˈvælju/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "phonicsRules": [
      {
        "id": "closed",
        "rule": "闭音节：元音被辅音关住，读短音（a /æ/, e /ɛ/, i /ɪ/, o /ɒ/, u /ʌ/）",
        "example": "cat, bed, pig, dog, cup"
      }
    ],
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves",
      "verbType": "规则动词（AAA/ABB 型：过去式与过去分词同形）",
      "verbRule": "规则动词加 -ed；e 结尾只加 -d；辅音+y 变 ied；重读闭音节双写末字母"
    },
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "💎",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "valid",
    "w": "valid",
    "ipa": "/ˈvælɪd/ (英) /ˈvælɪd/ (美)",
    "rootId": "val",
    "prefix": "",
    "suffix": "-id",
    "emoji": "✅",
    "level": "高中",
    "freq": "高频",
    "src": [
      "课本"
    ],
    "parse": "val(强壮)+id→站得住脚的",
    "senses": [
      {
        "pos": "adj.",
        "cn": "有效的；合理的",
        "note": "理由或证件站得住脚",
        "chain": "本义 → 引申义"
      }
    ],
    "forms": {
      "comp": "valider",
      "sup": "validest"
    },
    "phrases": [
      {
        "p": "a valid ticket",
        "cn": "有效车票",
        "why": "这张票还站得住脚（没过期）"
      }
    ],
    "sent": "Your ticket is still valid. 你的票还有效。",
    "formation": "词根/前缀构词",
    "logic": "val(强壮)+id→站得住脚的",
    "parts": [
      {
        "seg": "val / vail",
        "role": "词根",
        "cn": "价值，强壮",
        "origin": "拉丁语",
        "originForm": "",
        "story": "拉丁语 valere（强壮、有价值）。value=价值；valid=有效的（站得住脚）；prevail=占上风。"
      },
      {
        "seg": "-id",
        "role": "后缀",
        "cn": "id",
        "origin": "见「前后缀表」"
      }
    ],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "valid"
    ],
    "ipaUk": "/ˈvælɪd/",
    "ipaUs": "/ˈvælɪd/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "phonicsRules": [
      {
        "id": "closed",
        "rule": "闭音节：元音被辅音关住，读短音（a /æ/, e /ɛ/, i /ɪ/, o /ɒ/, u /ʌ/）",
        "example": "cat, bed, pig, dog, cup"
      }
    ],
    "formsMeta": {
      "compRule": "短形容词加 -er / -est"
    },
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "✅",
    "anim": {
      "kind": "pulse",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-pulse"
    }
  },
  {
    "id": "innovate",
    "w": "innovate",
    "ipa": "/ˈɪnəveɪt/ (英) /ˈɪnəˌveɪt/ (美)",
    "rootId": "nov",
    "prefix": "in-（进入）",
    "suffix": "",
    "emoji": "💡",
    "level": "四六级",
    "freq": "中频",
    "src": [
      "课本"
    ],
    "parse": "in(进入)+nov(新)+ate→进入新状态",
    "senses": [
      {
        "pos": "v.",
        "cn": "创新",
        "note": "把新的东西带进来",
        "chain": "本义 → 引申义"
      }
    ],
    "forms": {
      "past": "innovated",
      "pp": "innovated",
      "ing": "innovating"
    },
    "phrases": [
      {
        "p": "innovate in technology",
        "cn": "技术创新",
        "why": "在技术里带入新东西"
      }
    ],
    "sent": "We must innovate to keep up. 我们必须创新才能跟上。",
    "formation": "词根/前缀构词",
    "logic": "in(进入)+nov(新)+ate→进入新状态",
    "parts": [
      {
        "seg": "in-（进入）",
        "role": "前缀",
        "cn": "in",
        "origin": "见「前后缀表」，语源与进入英语路径见 affixes.json"
      },
      {
        "seg": "nov",
        "role": "词根",
        "cn": "新",
        "origin": "拉丁语",
        "originForm": "",
        "story": "拉丁语 novus（新）。novel=新颖的小说；innovate=「进入新的状态」创新；novice=新手。"
      }
    ],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "in",
      "no",
      "vate"
    ],
    "ipaUk": "/ˈɪnəveɪt/",
    "ipaUs": "/ˈɪnəˌveɪt/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "phonicsRules": [
      {
        "id": "magic-e",
        "rule": "词尾不发音的 e（magic e）让前面的元音读字母本音",
        "example": "cake, bike, note"
      }
    ],
    "formsMeta": {
      "verbType": "规则动词（AAA/ABB 型：过去式与过去分词同形）",
      "verbRule": "规则动词加 -ed；e 结尾只加 -d；辅音+y 变 ied；重读闭音节双写末字母"
    },
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "💡",
    "anim": {
      "kind": "bounce",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-bounce"
    }
  },
  {
    "id": "annual",
    "w": "annual",
    "ipa": "/ˈænjuəl/ (英) /ˈænjuəl/ (美)",
    "rootId": "ann",
    "prefix": "",
    "suffix": "-al",
    "emoji": "📆",
    "level": "高中",
    "freq": "中频",
    "src": [
      "课本"
    ],
    "parse": "ann(年)+ual→每年的",
    "senses": [
      {
        "pos": "adj.",
        "cn": "每年的；年度的",
        "note": "一年一次的",
        "chain": "本义 → 引申义"
      }
    ],
    "forms": {
      "comp": "more annual",
      "sup": "most annual"
    },
    "phrases": [
      {
        "p": "an annual trip",
        "cn": "一年一次的旅行",
        "why": "每年都走一趟"
      }
    ],
    "sent": "The annual meeting is in May. 年会在五月。",
    "formation": "词根/前缀构词",
    "logic": "ann(年)+ual→每年的",
    "parts": [
      {
        "seg": "ann / enn",
        "role": "词根",
        "cn": "年",
        "origin": "拉丁语",
        "originForm": "",
        "story": "拉丁语 annus（年）。annual=每年的；anniversary=「一年转到」周年纪念。"
      },
      {
        "seg": "-al",
        "role": "后缀",
        "cn": "al",
        "origin": "见「前后缀表」"
      }
    ],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "an",
      "nu",
      "al"
    ],
    "ipaUk": "/ˈænjuəl/",
    "ipaUs": "/ˈænjuəl/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "phonicsRules": [
      {
        "id": "syllable",
        "rule": "先按音节切分，再逐节拼读；重音音节读得响一点、长一点",
        "example": "an nu al"
      }
    ],
    "formsMeta": {
      "compRule": "长形容词用 more / most"
    },
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📆",
    "anim": {
      "kind": "pulse",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-pulse"
    }
  },
  {
    "id": "dialogue",
    "w": "dialogue",
    "ipa": "/ˈdaɪəlɒɡ/ (英) /ˈdaɪəˌlɔɡ/ (美)",
    "rootId": "log",
    "prefix": "dia-（穿过/两者）",
    "suffix": "",
    "emoji": "💬",
    "level": "初中",
    "freq": "高频",
    "src": [
      "课本"
    ],
    "parse": "dia(两者之间)+logue(说)→两人对话",
    "senses": [
      {
        "pos": "n.",
        "cn": "对话",
        "note": "两个人之间说话",
        "chain": "本义 → 引申义"
      }
    ],
    "forms": {
      "plural": "dialogues"
    },
    "phrases": [
      {
        "p": "have a dialogue",
        "cn": "进行对话",
        "why": "两个人你一句我一句"
      }
    ],
    "sent": "Read the dialogue aloud. 大声朗读这段对话。",
    "formation": "词根/前缀构词",
    "logic": "dia(两者之间)+logue(说)→两人对话",
    "parts": [
      {
        "seg": "dia-（穿过/两者）",
        "role": "前缀",
        "cn": "dia",
        "origin": "见「前后缀表」，语源与进入英语路径见 affixes.json"
      },
      {
        "seg": "log / logue",
        "role": "词根",
        "cn": "说，学问",
        "origin": "希腊语",
        "originForm": "",
        "story": "希腊语 logos（话/道理）。dialogue=「两人之间说话」对话；biology=生命的学问。"
      }
    ],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "di",
      "a",
      "logue"
    ],
    "ipaUk": "/ˈdaɪəlɒɡ/",
    "ipaUs": "/ˈdaɪəˌlɔɡ/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "phonicsRules": [
      {
        "id": "syllable",
        "rule": "先按音节切分，再逐节拼读；重音音节读得响一点、长一点",
        "example": "di a logue"
      }
    ],
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "💬",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "uniform",
    "w": "uniform",
    "ipa": "/ˈjuːnɪfɔːm/ (英) /ˈjunəˌfɔɹm/ (美)",
    "rootId": "form",
    "prefix": "uni-（一）",
    "suffix": "",
    "emoji": "👕",
    "level": "小学",
    "freq": "高频",
    "src": [
      "课本"
    ],
    "parse": "uni(一个)+form(形状)→形状一致的衣服",
    "senses": [
      {
        "pos": "n.",
        "cn": "制服",
        "note": "大家都穿成一个样",
        "chain": "本义 → 引申义"
      },
      {
        "pos": "adj.",
        "cn": "统一的",
        "note": "形状一致的",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "forms": {
      "plural": "uniforms"
    },
    "phrases": [
      {
        "p": "a school uniform",
        "cn": "校服",
        "why": "学校统一的衣服"
      }
    ],
    "sent": "We wear a school uniform. 我们穿校服。",
    "formation": "词根/前缀构词",
    "logic": "uni(一个)+form(形状)→形状一致的衣服",
    "parts": [
      {
        "seg": "uni-（一）",
        "role": "前缀",
        "cn": "uni",
        "origin": "见「前后缀表」，语源与进入英语路径见 affixes.json"
      },
      {
        "seg": "form",
        "role": "词根",
        "cn": "形状，形成",
        "origin": "拉丁语",
        "originForm": "",
        "story": "拉丁语 forma（形状）。uniform=「一个形状」制服；inform=「给形状/告知」通知；reform=重新塑形=改革。"
      }
    ],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "uni",
      "form"
    ],
    "ipaUk": "/ˈjuːnɪfɔːm/",
    "ipaUs": "/ˈjunəˌfɔɹm/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "phonicsRules": [
      {
        "id": "r-controlled",
        "rule": "元音 + r 被 r 拉住，读卷舌音 /ɑr/ /ɔr/ /ɜr/",
        "example": "car, for, bird"
      }
    ],
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "👕",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "reform",
    "w": "reform",
    "ipa": "/rɪˈfɔːm/ (英) /ɹəˈfɔɹm/ (美)",
    "rootId": "form",
    "prefix": "re-（重新）",
    "suffix": "",
    "emoji": "🛠️",
    "level": "高中",
    "freq": "中频",
    "src": [
      "课本"
    ],
    "parse": "re(重新)+form(形状)→重新塑形",
    "senses": [
      {
        "pos": "v./n.",
        "cn": "改革；改造",
        "note": "重新做成更好的样子",
        "chain": "本义 → 引申义"
      }
    ],
    "forms": {
      "past": "reformed",
      "pp": "reformed",
      "ing": "reforming"
    },
    "phrases": [
      {
        "p": "reform a rule",
        "cn": "改革规则",
        "why": "把规则重新做成新样子"
      }
    ],
    "sent": "The school reformed its rules. 学校改革了规则。",
    "formation": "词根/前缀构词",
    "logic": "re(重新)+form(形状)→重新塑形",
    "parts": [
      {
        "seg": "re-（重新）",
        "role": "前缀",
        "cn": "re",
        "origin": "见「前后缀表」，语源与进入英语路径见 affixes.json"
      },
      {
        "seg": "form",
        "role": "词根",
        "cn": "形状，形成",
        "origin": "拉丁语",
        "originForm": "",
        "story": "拉丁语 forma（形状）。uniform=「一个形状」制服；inform=「给形状/告知」通知；reform=重新塑形=改革。"
      }
    ],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "re",
      "form"
    ],
    "ipaUk": "/rɪˈfɔːm/",
    "ipaUs": "/ɹəˈfɔɹm/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "第二音节重读",
    "phonicsRules": [
      {
        "id": "r-controlled",
        "rule": "元音 + r 被 r 拉住，读卷舌音 /ɑr/ /ɔr/ /ɜr/",
        "example": "car, for, bird"
      }
    ],
    "formsMeta": {
      "verbType": "规则动词（AAA/ABB 型：过去式与过去分词同形）",
      "verbRule": "规则动词加 -ed；e 结尾只加 -d；辅音+y 变 ied；重读闭音节双写末字母"
    },
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🛠️",
    "anim": {
      "kind": "bounce",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-bounce"
    }
  },
  {
    "id": "factory",
    "w": "factory",
    "ipa": "/ˈfæktri/ (英) /ˈfæktɚi/ (美)",
    "rootId": "fac",
    "prefix": "",
    "suffix": "-ory（场所）",
    "emoji": "🏭",
    "level": "小学",
    "freq": "高频",
    "src": [
      "课本"
    ],
    "parse": "fact(做)+ory→做东西的地方",
    "senses": [
      {
        "pos": "n.",
        "cn": "工厂",
        "note": "生产产品的地方",
        "chain": "本义 → 引申义"
      }
    ],
    "forms": {
      "plural": "factories"
    },
    "phrases": [
      {
        "p": "a toy factory",
        "cn": "玩具厂",
        "why": "做玩具的“做工场”"
      }
    ],
    "sent": "My uncle works in a factory. 我叔叔在工厂工作。",
    "formation": "词根/前缀构词",
    "logic": "fact(做)+ory→做东西的地方",
    "parts": [
      {
        "seg": "fac / fect / fic",
        "role": "词根",
        "cn": "做，制造",
        "origin": "拉丁语",
        "originForm": "",
        "story": "拉丁语 facere（做）→ factus。factory=「做东西的地方」工厂；affect=「去做影响」影响。"
      },
      {
        "seg": "-ory（场所）",
        "role": "后缀",
        "cn": "ory",
        "origin": "见「前后缀表」"
      }
    ],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "fac",
      "to",
      "ry"
    ],
    "ipaUk": "/ˈfæktri/",
    "ipaUs": "/ˈfæktɚi/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "phonicsRules": [
      {
        "id": "r-controlled",
        "rule": "元音 + r 被 r 拉住，读卷舌音 /ɑr/ /ɔr/ /ɜr/",
        "example": "car, for, bird"
      }
    ],
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": {
      "base": "fac",
      "form": "fac",
      "why": "重音挪位或换词性时，词干会换样式（fic/fect），意思不变——像同一件衣服换颜色。",
      "kind": "词根元音弱化"
    },
    "image": "🏭",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "affect",
    "w": "affect",
    "ipa": "/əˈfekt/ (英) /əˈfɛkt/ (美)",
    "rootId": "fac",
    "prefix": "af-（朝向）",
    "suffix": "",
    "emoji": "💫",
    "level": "高中",
    "freq": "高频",
    "src": [
      "课本"
    ],
    "parse": "af(朝向)+fect(做)→去做、去作用于",
    "senses": [
      {
        "pos": "v.",
        "cn": "影响",
        "note": "对…动手产生作用",
        "chain": "本义 → 引申义"
      }
    ],
    "forms": {
      "past": "affected",
      "pp": "affected",
      "ing": "affecting"
    },
    "phrases": [
      {
        "p": "be affected by",
        "cn": "受到…影响",
        "why": "被那股作用“做”到了"
      }
    ],
    "sent": "Weather affects our plans. 天气影响我们的计划。",
    "formation": "词根/前缀构词",
    "logic": "af(朝向)+fect(做)→去做、去作用于",
    "parts": [
      {
        "seg": "af-（朝向）",
        "role": "前缀",
        "cn": "af",
        "origin": "见「前后缀表」，语源与进入英语路径见 affixes.json"
      },
      {
        "seg": "fac / fect / fic",
        "role": "词根",
        "cn": "做，制造",
        "origin": "拉丁语",
        "originForm": "",
        "story": "拉丁语 facere（做）→ factus。factory=「做东西的地方」工厂；affect=「去做影响」影响。"
      }
    ],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "af",
      "fect"
    ],
    "ipaUk": "/əˈfekt/",
    "ipaUs": "/əˈfɛkt/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "第二音节重读",
    "phonicsRules": [
      {
        "id": "syllable",
        "rule": "先按音节切分，再逐节拼读；重音音节读得响一点、长一点",
        "example": "af fect"
      }
    ],
    "formsMeta": {
      "verbType": "规则动词（AAA/ABB 型：过去式与过去分词同形）",
      "verbRule": "规则动词加 -ed；e 结尾只加 -d；辅音+y 变 ied；重读闭音节双写末字母"
    },
    "confuse": [
      "effect"
    ],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": {
      "base": "ad-",
      "form": "af-",
      "why": "ad- 的 d 被后面那个辅音同化了：碰到 f 就变 f，碰到 p 就变 p，读起来不打架。"
    },
    "image": "💫",
    "anim": {
      "kind": "bounce",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-bounce"
    }
  },
  {
    "id": "complicate",
    "w": "complicate",
    "ipa": "/ˈkɒmplɪkeɪt/ (英) /ˈkɑmpləˌkeɪt/ (美)",
    "rootId": "plic",
    "prefix": "com-（一起）",
    "suffix": "",
    "emoji": "🧶",
    "level": "高中",
    "freq": "中频",
    "src": [
      "课本"
    ],
    "parse": "com(一起)+plic(折)+ate→全折在一起",
    "senses": [
      {
        "pos": "v.",
        "cn": "使复杂",
        "note": "许多部分折成一团",
        "chain": "本义 → 引申义"
      }
    ],
    "forms": {
      "past": "complicated",
      "pp": "complicated",
      "ing": "complicating"
    },
    "phrases": [
      {
        "p": "a complicated problem",
        "cn": "复杂的问题",
        "why": "很多线头折在一起的问题"
      }
    ],
    "sent": "Don't make it complicated. 别把它弄复杂了。",
    "formation": "词根/前缀构词",
    "logic": "com(一起)+plic(折)+ate→全折在一起",
    "parts": [
      {
        "seg": "com-（一起）",
        "role": "前缀",
        "cn": "com",
        "origin": "见「前后缀表」，语源与进入英语路径见 affixes.json"
      },
      {
        "seg": "plic / ply",
        "role": "词根",
        "cn": "折叠",
        "origin": "拉丁语",
        "originForm": "",
        "story": "拉丁语 plicare（折叠）。complicate=「一起折起来」复杂；apply=「折过去贴上」申请/应用。"
      }
    ],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "com",
      "pli",
      "cate"
    ],
    "ipaUk": "/ˈkɒmplɪkeɪt/",
    "ipaUs": "/ˈkɑmpləˌkeɪt/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "phonicsRules": [
      {
        "id": "magic-e",
        "rule": "词尾不发音的 e（magic e）让前面的元音读字母本音",
        "example": "cake, bike, note"
      }
    ],
    "formsMeta": {
      "verbType": "规则动词（AAA/ABB 型：过去式与过去分词同形）",
      "verbRule": "规则动词加 -ed；e 结尾只加 -d；辅音+y 变 ied；重读闭音节双写末字母"
    },
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": {
      "base": "con-",
      "form": "com-",
      "why": "n 被后面的唇音拉成 m，被 l/r 拉成 l/r，就是为了顺口。"
    },
    "image": "🧶",
    "anim": {
      "kind": "bounce",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-bounce"
    }
  },
  {
    "id": "depend",
    "w": "depend",
    "ipa": "/dɪˈpend/ (英) /dɪˈpɛnd/ (美)",
    "rootId": "pend",
    "prefix": "de-（向下）",
    "suffix": "",
    "emoji": "🪢",
    "level": "初中",
    "freq": "高频",
    "src": [
      "课本"
    ],
    "parse": "de(向下)+pend(挂)→挂在别人身上",
    "senses": [
      {
        "pos": "v.",
        "cn": "依靠；取决于",
        "note": "像挂在那个人身上",
        "chain": "本义 → 引申义"
      }
    ],
    "forms": {
      "past": "depended",
      "pp": "depended",
      "ing": "depending"
    },
    "phrases": [
      {
        "p": "depend on",
        "cn": "依靠；取决于",
        "why": "把自己挂在它上面"
      }
    ],
    "sent": "We depend on our parents. 我们依靠父母。",
    "formation": "词根/前缀构词",
    "logic": "de(向下)+pend(挂)→挂在别人身上",
    "parts": [
      {
        "seg": "de-（向下）",
        "role": "前缀",
        "cn": "de",
        "origin": "见「前后缀表」，语源与进入英语路径见 affixes.json"
      },
      {
        "seg": "pend / pens",
        "role": "词根",
        "cn": "挂；称量",
        "origin": "拉丁语",
        "originForm": "",
        "story": "拉丁语 pendere（挂、称重）。depend=「挂在别人身上」依赖；expensive=花很多钱「称起来重」。"
      }
    ],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "de",
      "pend"
    ],
    "ipaUk": "/dɪˈpend/",
    "ipaUs": "/dɪˈpɛnd/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "第二音节重读",
    "phonicsRules": [
      {
        "id": "syllable",
        "rule": "先按音节切分，再逐节拼读；重音音节读得响一点、长一点",
        "example": "de pend"
      }
    ],
    "formsMeta": {
      "verbType": "规则动词（AAA/ABB 型：过去式与过去分词同形）",
      "verbRule": "规则动词加 -ed；e 结尾只加 -d；辅音+y 变 ied；重读闭音节双写末字母"
    },
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🪢",
    "anim": {
      "kind": "bounce",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-bounce"
    }
  },
  {
    "id": "option",
    "w": "option",
    "ipa": "/ˈɒpʃn/ (英) /ˈɑpʃən/ (美)",
    "rootId": "opt",
    "prefix": "",
    "suffix": "-ion（名词）",
    "emoji": "🍽️",
    "level": "高中",
    "freq": "高频",
    "src": [
      "课本"
    ],
    "parse": "opt(选)+ion→可以挑的东西",
    "senses": [
      {
        "pos": "n.",
        "cn": "选项；选择",
        "note": "摆在面前可以挑的",
        "chain": "本义 → 引申义"
      }
    ],
    "forms": {
      "plural": "options"
    },
    "phrases": [
      {
        "p": "have no option",
        "cn": "别无选择",
        "why": "面前没有可挑的"
      }
    ],
    "sent": "You have three options. 你有三个选项。",
    "formation": "词根/前缀构词",
    "logic": "opt(选)+ion→可以挑的东西",
    "parts": [
      {
        "seg": "opt",
        "role": "词根",
        "cn": "选择；看",
        "origin": "希腊语/拉丁语",
        "originForm": "",
        "story": "希腊语 optos（可见的）/拉丁 optare（选择）。option=选项；adopt=「选来当自己的」收养/采纳。"
      },
      {
        "seg": "-ion（名词）",
        "role": "后缀",
        "cn": "ion",
        "origin": "见「前后缀表」"
      }
    ],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "op",
      "tion"
    ],
    "ipaUk": "/ˈɒpʃn/",
    "ipaUs": "/ˈɑpʃən/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "phonicsRules": [
      {
        "id": "tion",
        "rule": "-tion 读 /ʃən/，前面的 t 不读 /t/",
        "example": "na-tion, sta-tion"
      }
    ],
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🍽️",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "corporation",
    "w": "corporation",
    "ipa": "/ˌkɔːpəˈreɪʃn/ (英) /ˌkɔɹpɚˈeɪʃən/ (美)",
    "rootId": "corpor",
    "prefix": "",
    "suffix": "-ation",
    "emoji": "🏢",
    "level": "四六级",
    "freq": "低频",
    "src": [
      "课本"
    ],
    "parse": "corpor(身体)+ation→像一个整体身体",
    "senses": [
      {
        "pos": "n.",
        "cn": "公司；法人团体",
        "note": "像一个人一样行动的组织",
        "chain": "本义 → 引申义"
      }
    ],
    "forms": {
      "plural": "corporations"
    },
    "phrases": [
      {
        "p": "a big corporation",
        "cn": "大公司",
        "why": "一个庞大的“身体”"
      }
    ],
    "sent": "He works for a large corporation. 他在一家大公司工作。",
    "formation": "词根/前缀构词",
    "logic": "corpor(身体)+ation→像一个整体身体",
    "parts": [
      {
        "seg": "corpor",
        "role": "词根",
        "cn": "身体",
        "origin": "拉丁语",
        "originForm": "",
        "story": "拉丁语 corpus/corporis（身体）。corporation=法人团体（像一个身体）；corporal=身体的。"
      },
      {
        "seg": "-ation",
        "role": "后缀",
        "cn": "ation",
        "origin": "见「前后缀表」"
      }
    ],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "cor",
      "po",
      "ra",
      "tion"
    ],
    "ipaUk": "/ˌkɔːpəˈreɪʃn/",
    "ipaUs": "/ˌkɔɹpɚˈeɪʃən/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "第三音节重读",
    "phonicsRules": [
      {
        "id": "tion",
        "rule": "-tion 读 /ʃən/，前面的 t 不读 /t/",
        "example": "na-tion, sta-tion"
      },
      {
        "id": "r-controlled",
        "rule": "元音 + r 被 r 拉住，读卷舌音 /ɑr/ /ɔr/ /ɜr/",
        "example": "car, for, bird"
      }
    ],
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🏢",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "territory",
    "w": "territory",
    "ipa": "/ˈterətri/ (英) /ˈtɛɹɪˌtɔɹi/ (美)",
    "rootId": "terra",
    "prefix": "",
    "suffix": "-ory（场所）",
    "emoji": "🗺️",
    "level": "四六级",
    "freq": "中频",
    "src": [
      "课本"
    ],
    "parse": "terr(地)+itory→属于的土地",
    "senses": [
      {
        "pos": "n.",
        "cn": "领土；地盘",
        "note": "归谁管的地面",
        "chain": "本义 → 引申义"
      }
    ],
    "forms": {
      "plural": "territories"
    },
    "phrases": [
      {
        "p": "a vast territory",
        "cn": "辽阔的领土",
        "why": "一大片地面"
      }
    ],
    "sent": "The country has a vast territory. 这个国家领土辽阔。",
    "formation": "词根/前缀构词",
    "logic": "terr(地)+itory→属于的土地",
    "parts": [
      {
        "seg": "terr / terra",
        "role": "词根",
        "cn": "地",
        "origin": "拉丁语",
        "originForm": "",
        "story": "拉丁语 terra（土地）。territory=领土；terrain=地形。注意 terrible 来自 terror（恐惧）不是 terra！"
      },
      {
        "seg": "-ory（场所）",
        "role": "后缀",
        "cn": "ory",
        "origin": "见「前后缀表」"
      }
    ],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "ter",
      "ri",
      "to",
      "ry"
    ],
    "ipaUk": "/ˈterətri/",
    "ipaUs": "/ˈtɛɹɪˌtɔɹi/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "phonicsRules": [
      {
        "id": "r-controlled",
        "rule": "元音 + r 被 r 拉住，读卷舌音 /ɑr/ /ɔr/ /ɜr/",
        "example": "car, for, bird"
      }
    ],
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🗺️",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "recognize",
    "w": "recognize",
    "ipa": "/ˈrekəɡnaɪz/ (英) /ˈɹɛkəɡˌnaɪz/ (美)",
    "rootId": "cogn",
    "prefix": "re-（再）",
    "suffix": "",
    "emoji": "🔎",
    "level": "高中",
    "freq": "高频",
    "src": [
      "课本"
    ],
    "parse": "re(再)+cogn(知道)→再认识一次",
    "senses": [
      {
        "pos": "v.",
        "cn": "认出；承认",
        "note": "以前知道，现在又认出来",
        "chain": "本义 → 引申义"
      }
    ],
    "forms": {
      "past": "recognized",
      "pp": "recognized",
      "ing": "recognizing"
    },
    "phrases": [
      {
        "p": "recognize an old friend",
        "cn": "认出老朋友",
        "why": "再次知道是他"
      }
    ],
    "sent": "I didn't recognize you! 我没认出你来！",
    "formation": "词根/前缀构词",
    "logic": "re(再)+cogn(知道)→再认识一次",
    "parts": [
      {
        "seg": "re-（再）",
        "role": "前缀",
        "cn": "re",
        "origin": "见「前后缀表」，语源与进入英语路径见 affixes.json"
      },
      {
        "seg": "cogn / gno",
        "role": "词根",
        "cn": "知道，认识",
        "origin": "拉丁语",
        "originForm": "",
        "story": "拉丁语 cognoscere（认知）= co-（完全）+ gnoscere（知道）。recognize=「再认识一次」认出。"
      }
    ],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "rec",
      "og",
      "nize"
    ],
    "ipaUk": "/ˈrekəɡnaɪz/",
    "ipaUs": "/ˈɹɛkəɡˌnaɪz/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "phonicsRules": [
      {
        "id": "magic-e",
        "rule": "词尾不发音的 e（magic e）让前面的元音读字母本音",
        "example": "cake, bike, note"
      }
    ],
    "formsMeta": {
      "verbType": "规则动词（AAA/ABB 型：过去式与过去分词同形）",
      "verbRule": "规则动词加 -ed；e 结尾只加 -d；辅音+y 变 ied；重读闭音节双写末字母"
    },
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🔎",
    "anim": {
      "kind": "bounce",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-bounce"
    }
  },
  {
    "id": "cat",
    "w": "cat",
    "ipa": "/kæt/ (英) /kæt/ (美)",
    "rootId": null,
    "prefix": "",
    "suffix": "",
    "emoji": "🐱",
    "level": "幼儿园",
    "freq": "高频",
    "src": [
      "PEP三年级起点",
      "新概念一"
    ],
    "parse": "整体记忆，不适用构词推导（英语自己的基础词，按字母和音节拼读来记，不硬编词源故事）",
    "senses": [
      {
        "pos": "n.",
        "cn": "猫",
        "note": "喵喵叫的小动物",
        "chain": "本义 → 引申义"
      }
    ],
    "forms": {
      "plural": "cats"
    },
    "phrases": [
      {
        "p": "a little cat",
        "cn": "一只小猫",
        "why": "little=小的，放在猫前面"
      }
    ],
    "sent": "The cat is sleeping. 猫正在睡觉。",
    "formation": "自然拼读 / 整词记忆",
    "logic": "这个义项按音节与字母拼读来记，不适用前后缀词根构词（英语自己的基础词）。",
    "parts": [],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "cat"
    ],
    "ipaUk": "/kæt/",
    "ipaUs": "/kæt/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "phonicsRules": [
      {
        "id": "closed",
        "rule": "闭音节：元音被辅音关住，读短音（a /æ/, e /ɛ/, i /ɪ/, o /ɒ/, u /ʌ/）",
        "example": "cat, bed, pig, dog, cup"
      }
    ],
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🐱",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "dog",
    "w": "dog",
    "ipa": "/dɒɡ/ (英) /dɔɡ/ (美)",
    "rootId": null,
    "prefix": "",
    "suffix": "",
    "emoji": "🐶",
    "level": "幼儿园",
    "freq": "高频",
    "src": [
      "PEP三年级起点",
      "新概念一"
    ],
    "parse": "整体记忆，不适用构词推导（英语自己的基础词，按字母和音节拼读来记，不硬编词源故事）",
    "senses": [
      {
        "pos": "n.",
        "cn": "狗",
        "note": "会看家的小动物",
        "chain": "本义 → 引申义"
      }
    ],
    "forms": {
      "plural": "dogs"
    },
    "phrases": [
      {
        "p": "a big dog",
        "cn": "一只大狗",
        "why": "big=大的，放在狗前面"
      }
    ],
    "sent": "The dog can run fast. 这只狗跑得快。",
    "formation": "自然拼读 / 整词记忆",
    "logic": "这个义项按音节与字母拼读来记，不适用前后缀词根构词（英语自己的基础词）。",
    "parts": [],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "dog"
    ],
    "ipaUk": "/dɒɡ/",
    "ipaUs": "/dɔɡ/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "phonicsRules": [
      {
        "id": "closed",
        "rule": "闭音节：元音被辅音关住，读短音（a /æ/, e /ɛ/, i /ɪ/, o /ɒ/, u /ʌ/）",
        "example": "cat, bed, pig, dog, cup"
      }
    ],
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🐶",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "apple",
    "w": "apple",
    "ipa": "/ˈæpl/ (英) /ˈæpəl/ (美)",
    "rootId": null,
    "prefix": "",
    "suffix": "",
    "emoji": "🍎",
    "level": "幼儿园",
    "freq": "高频",
    "src": [
      "PEP三年级起点"
    ],
    "parse": "整体记忆，不适用构词推导（英语自己的基础词，按字母和音节拼读来记，不硬编词源故事）",
    "senses": [
      {
        "pos": "n.",
        "cn": "苹果",
        "note": "圆圆的水果",
        "chain": "本义 → 引申义"
      }
    ],
    "forms": {
      "plural": "apples"
    },
    "phrases": [
      {
        "p": "an apple",
        "cn": "一个苹果",
        "why": "元音开头的词前面用 an"
      }
    ],
    "sent": "I eat an apple every day. 我每天吃一个苹果。",
    "formation": "自然拼读 / 整词记忆",
    "logic": "这个义项按音节与字母拼读来记，不适用前后缀词根构词（英语自己的基础词）。",
    "parts": [],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "ap",
      "ple"
    ],
    "ipaUk": "/ˈæpl/",
    "ipaUs": "/ˈæpəl/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "phonicsRules": [
      {
        "id": "magic-e",
        "rule": "词尾不发音的 e（magic e）让前面的元音读字母本音",
        "example": "cake, bike, note"
      }
    ],
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🍎",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "ball",
    "w": "ball",
    "ipa": "/bɔːl/ (英) /bɔl/ (美)",
    "rootId": null,
    "prefix": "",
    "suffix": "",
    "emoji": "⚽",
    "level": "幼儿园",
    "freq": "高频",
    "src": [
      "PEP三年级起点"
    ],
    "parse": "整体记忆，不适用构词推导（英语自己的基础词，按字母和音节拼读来记，不硬编词源故事）",
    "senses": [
      {
        "pos": "n.",
        "cn": "球",
        "note": "圆圆的、能拍能踢的东西",
        "chain": "本义 → 引申义"
      }
    ],
    "forms": {
      "plural": "balls"
    },
    "phrases": [
      {
        "p": "play with a ball",
        "cn": "玩球",
        "why": "和一个球一起玩（with=一起）"
      }
    ],
    "sent": "Let's play with the ball. 我们一起玩球吧。",
    "formation": "自然拼读 / 整词记忆",
    "logic": "这个义项按音节与字母拼读来记，不适用前后缀词根构词（英语自己的基础词）。",
    "parts": [],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "ball"
    ],
    "ipaUk": "/bɔːl/",
    "ipaUs": "/bɔl/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "phonicsRules": [
      {
        "id": "closed",
        "rule": "闭音节：元音被辅音关住，读短音（a /æ/, e /ɛ/, i /ɪ/, o /ɒ/, u /ʌ/）",
        "example": "cat, bed, pig, dog, cup"
      }
    ],
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "⚽",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "milk",
    "w": "milk",
    "ipa": "/mɪlk/ (英) /mɪlk/ (美)",
    "rootId": null,
    "prefix": "",
    "suffix": "",
    "emoji": "🥛",
    "level": "幼儿园",
    "freq": "高频",
    "src": [
      "PEP三年级起点",
      "新概念一"
    ],
    "parse": "整体记忆，不适用构词推导（英语自己的基础词，按字母和音节拼读来记，不硬编词源故事）",
    "senses": [
      {
        "pos": "n.",
        "cn": "牛奶",
        "note": "白色的饮品",
        "chain": "本义 → 引申义"
      }
    ],
    "forms": {
      "plural": "milks"
    },
    "phrases": [
      {
        "p": "a glass of milk",
        "cn": "一杯牛奶",
        "why": "用玻璃杯装着的牛奶"
      }
    ],
    "sent": "Drink a glass of milk. 喝一杯牛奶。",
    "formation": "自然拼读 / 整词记忆",
    "logic": "这个义项按音节与字母拼读来记，不适用前后缀词根构词（英语自己的基础词）。",
    "parts": [],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "milk"
    ],
    "ipaUk": "/mɪlk/",
    "ipaUs": "/mɪlk/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "phonicsRules": [
      {
        "id": "closed",
        "rule": "闭音节：元音被辅音关住，读短音（a /æ/, e /ɛ/, i /ɪ/, o /ɒ/, u /ʌ/）",
        "example": "cat, bed, pig, dog, cup"
      }
    ],
    "formsMeta": {
      "countability": "不可数名词（通常没有复数）",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🥛",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "egg",
    "w": "egg",
    "ipa": "/eɡ/ (英) /ɛɡ/ (美)",
    "rootId": null,
    "prefix": "",
    "suffix": "",
    "emoji": "🥚",
    "level": "幼儿园",
    "freq": "高频",
    "src": [
      "PEP三年级起点"
    ],
    "parse": "整体记忆，不适用构词推导（英语自己的基础词，按字母和音节拼读来记，不硬编词源故事）",
    "senses": [
      {
        "pos": "n.",
        "cn": "蛋；鸡蛋",
        "note": "圆圆的、能孵小鸡的东西",
        "chain": "本义 → 引申义"
      }
    ],
    "forms": {
      "plural": "eggs"
    },
    "phrases": [
      {
        "p": "an egg",
        "cn": "一个鸡蛋",
        "why": "元音开头用 an"
      }
    ],
    "sent": "I have an egg for breakfast. 我早餐吃一个鸡蛋。",
    "formation": "自然拼读 / 整词记忆",
    "logic": "这个义项按音节与字母拼读来记，不适用前后缀词根构词（英语自己的基础词）。",
    "parts": [],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "egg"
    ],
    "ipaUk": "/eɡ/",
    "ipaUs": "/ɛɡ/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "phonicsRules": [
      {
        "id": "closed",
        "rule": "闭音节：元音被辅音关住，读短音（a /æ/, e /ɛ/, i /ɪ/, o /ɒ/, u /ʌ/）",
        "example": "cat, bed, pig, dog, cup"
      }
    ],
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🥚",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "sun",
    "w": "sun",
    "ipa": "/sʌn/ (英) /sʌn/ (美)",
    "rootId": null,
    "prefix": "",
    "suffix": "",
    "emoji": "☀️",
    "level": "幼儿园",
    "freq": "高频",
    "src": [
      "PEP三年级起点"
    ],
    "parse": "整体记忆，不适用构词推导（英语自己的基础词，按字母和音节拼读来记，不硬编词源故事）",
    "senses": [
      {
        "pos": "n.",
        "cn": "太阳",
        "note": "白天发光的大火球",
        "chain": "本义 → 引申义"
      }
    ],
    "forms": {
      "plural": "suns"
    },
    "phrases": [
      {
        "p": "in the sun",
        "cn": "在阳光下",
        "why": "站在太阳的光里面"
      }
    ],
    "sent": "The sun is bright. 太阳很明亮。",
    "formation": "自然拼读 / 整词记忆",
    "logic": "这个义项按音节与字母拼读来记，不适用前后缀词根构词（英语自己的基础词）。",
    "parts": [],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "sun"
    ],
    "ipaUk": "/sʌn/",
    "ipaUs": "/sʌn/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "phonicsRules": [
      {
        "id": "closed",
        "rule": "闭音节：元音被辅音关住，读短音（a /æ/, e /ɛ/, i /ɪ/, o /ɒ/, u /ʌ/）",
        "example": "cat, bed, pig, dog, cup"
      }
    ],
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "☀️",
    "anim": {
      "kind": "glow",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-glow"
    }
  },
  {
    "id": "book",
    "w": "book",
    "ipa": "/bʊk/ (英) /bʊk/ (美)",
    "rootId": null,
    "prefix": "",
    "suffix": "",
    "emoji": "📖",
    "level": "幼儿园",
    "freq": "高频",
    "src": [
      "PEP三年级起点",
      "新概念一"
    ],
    "parse": "整体记忆，不适用构词推导（英语自己的基础词，按字母和音节拼读来记，不硬编词源故事）",
    "senses": [
      {
        "pos": "n.",
        "cn": "书",
        "note": "装订起来给人读的东西",
        "chain": "本义 → 引申义"
      }
    ],
    "forms": {
      "plural": "books"
    },
    "phrases": [
      {
        "p": "read a book",
        "cn": "读书",
        "why": "把书上的字读出来"
      }
    ],
    "sent": "I read a book every night. 我每晚读一本书。",
    "formation": "自然拼读 / 整词记忆",
    "logic": "这个义项按音节与字母拼读来记，不适用前后缀词根构词（英语自己的基础词）。",
    "parts": [],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "book"
    ],
    "ipaUk": "/bʊk/",
    "ipaUs": "/bʊk/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "phonicsRules": [
      {
        "id": "oo",
        "rule": "oo 读 /uː/ 或 /ʊ/",
        "example": "oo"
      }
    ],
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📖",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "hand",
    "w": "hand",
    "ipa": "/hænd/ (英) /hænd/ (美)",
    "rootId": null,
    "prefix": "",
    "suffix": "",
    "emoji": "✋",
    "level": "幼儿园",
    "freq": "高频",
    "src": [
      "PEP三年级起点"
    ],
    "parse": "整体记忆，不适用构词推导（英语自己的基础词，按字母和音节拼读来记，不硬编词源故事）",
    "senses": [
      {
        "pos": "n.",
        "cn": "手",
        "note": "用来拿东西的身体部位",
        "chain": "本义 → 引申义"
      }
    ],
    "forms": {
      "plural": "hands"
    },
    "phrases": [
      {
        "p": "wash your hands",
        "cn": "洗手",
        "why": "把手洗干净（复数 hands，因为有两只）"
      }
    ],
    "sent": "Wash your hands before dinner. 饭前洗手。",
    "formation": "自然拼读 / 整词记忆",
    "logic": "这个义项按音节与字母拼读来记，不适用前后缀词根构词（英语自己的基础词）。",
    "parts": [],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "hand"
    ],
    "ipaUk": "/hænd/",
    "ipaUs": "/hænd/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "phonicsRules": [
      {
        "id": "closed",
        "rule": "闭音节：元音被辅音关住，读短音（a /æ/, e /ɛ/, i /ɪ/, o /ɒ/, u /ʌ/）",
        "example": "cat, bed, pig, dog, cup"
      }
    ],
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "✋",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "particle_on",
    "w": "on",
    "ipa": "/ɒn/ (英) /ɑn/ (美)",
    "rootId": null,
    "prefix": "",
    "suffix": "",
    "emoji": "📍",
    "level": "幼儿园",
    "freq": "高频",
    "src": [
      "生活高频小词"
    ],
    "parse": "整体记忆，不适用构词推导（英语自己的基础词，按字母和音节拼读来记，不硬编词源故事）",
    "senses": [
      {
        "pos": "adv./prep.",
        "cn": "接触并停在上面",
        "note": "物体贴着某个面 → 引申为「持续进行」「穿着」「开着」",
        "chain": "本义 → 引申义"
      }
    ],
    "forms": {},
    "phrases": [
      {
        "p": "put on your coat",
        "cn": "穿上外套",
        "why": "on=贴到身体表面上→衣服盖在身上"
      },
      {
        "p": "turn on the light",
        "cn": "打开灯",
        "why": "on=从关的状态「贴到通电路上」→灯亮着"
      },
      {
        "p": "work on",
        "cn": "从事于；致力于",
        "why": "把精力「放在」这件事上面持续做"
      }
    ],
    "sent": "put on your coat —— 穿上外套",
    "formation": "自然拼读 / 整词记忆",
    "logic": "这个义项按音节与字母拼读来记，不适用前后缀词根构词（英语自己的基础词）。",
    "parts": [],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "on"
    ],
    "ipaUk": "/ɒn/",
    "ipaUs": "/ɑn/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "phonicsRules": [
      {
        "id": "closed",
        "rule": "闭音节：元音被辅音关住，读短音（a /æ/, e /ɛ/, i /ɪ/, o /ɒ/, u /ʌ/）",
        "example": "cat, bed, pig, dog, cup"
      }
    ],
    "formsMeta": {},
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📍",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "particle_over",
    "w": "over",
    "ipa": "/ˈəʊvə/ (英) /ˈoʊvɚ/ (美)",
    "rootId": null,
    "prefix": "",
    "suffix": "",
    "emoji": "🌉",
    "level": "小学",
    "freq": "高频",
    "src": [
      "生活高频小词"
    ],
    "parse": "整体记忆，不适用构词推导（英语自己的基础词，按字母和音节拼读来记，不硬编词源故事）",
    "senses": [
      {
        "pos": "adv./prep.",
        "cn": "从一边越过到另一边；在上方覆盖",
        "note": "越过 → 结束；覆盖 → 再看一遍；从高处往下 → 俯视",
        "chain": "本义 → 引申义"
      }
    ],
    "forms": {},
    "phrases": [
      {
        "p": "come over",
        "cn": "过来（到说话人这边）",
        "why": "从对面「越过来」到你这边"
      },
      {
        "p": "get over it",
        "cn": "克服；从…走出来",
        "why": "从困难的「上面跨过去」→翻篇了"
      },
      {
        "p": "go over your notes",
        "cn": "复习笔记",
        "why": "目光「从笔记上方扫过一遍」→再看一次"
      },
      {
        "p": "over and over",
        "cn": "一遍又一遍",
        "why": "一次「越过」之后又来一次→重复"
      }
    ],
    "sent": "come over —— 过来（到说话人这边）",
    "formation": "自然拼读 / 整词记忆",
    "logic": "这个义项按音节与字母拼读来记，不适用前后缀词根构词（英语自己的基础词）。",
    "parts": [],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "over"
    ],
    "ipaUk": "/ˈəʊvə/",
    "ipaUs": "/ˈoʊvɚ/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "phonicsRules": [
      {
        "id": "r-controlled",
        "rule": "元音 + r 被 r 拉住，读卷舌音 /ɑr/ /ɔr/ /ɜr/",
        "example": "car, for, bird"
      }
    ],
    "formsMeta": {},
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🌉",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "particle_up",
    "w": "up",
    "ipa": "/ʌp/ (英) /ʌp/ (美)",
    "rootId": null,
    "prefix": "",
    "suffix": "",
    "emoji": "⬆️",
    "level": "幼儿园",
    "freq": "高频",
    "src": [
      "生活高频小词"
    ],
    "parse": "整体记忆，不适用构词推导（英语自己的基础词，按字母和音节拼读来记，不硬编词源故事）",
    "senses": [
      {
        "pos": "adv./prep.",
        "cn": "向上；离开地面；彻底完成",
        "note": "低处到高处 → 起床/上升；由下到顶 → 做完了",
        "chain": "本义 → 引申义"
      }
    ],
    "forms": {},
    "phrases": [
      {
        "p": "get up",
        "cn": "起床；起身",
        "why": "从躺/坐的「低处」到「高处」站着"
      },
      {
        "p": "give up",
        "cn": "放弃",
        "why": "把手「向上举起来」表示投降/认输"
      },
      {
        "p": "eat up",
        "cn": "吃光",
        "why": "从盘底一路吃到「上面」→全吃完了"
      },
      {
        "p": "look up a word",
        "cn": "查单词",
        "why": "目光「向上抬」去找书上的词（向上→离开当前页去查）"
      }
    ],
    "sent": "get up —— 起床；起身",
    "formation": "自然拼读 / 整词记忆",
    "logic": "这个义项按音节与字母拼读来记，不适用前后缀词根构词（英语自己的基础词）。",
    "parts": [],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "up"
    ],
    "ipaUk": "/ʌp/",
    "ipaUs": "/ʌp/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "phonicsRules": [
      {
        "id": "closed",
        "rule": "闭音节：元音被辅音关住，读短音（a /æ/, e /ɛ/, i /ɪ/, o /ɒ/, u /ʌ/）",
        "example": "cat, bed, pig, dog, cup"
      }
    ],
    "formsMeta": {},
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "⬆️",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "particle_out",
    "w": "out",
    "ipa": "/aʊt/ (英) /aʊt/ (美)",
    "rootId": null,
    "prefix": "",
    "suffix": "",
    "emoji": "📤",
    "level": "幼儿园",
    "freq": "高频",
    "src": [
      "生活高频小词"
    ],
    "parse": "整体记忆，不适用构词推导（英语自己的基础词，按字母和音节拼读来记，不硬编词源故事）",
    "senses": [
      {
        "pos": "adv./prep.",
        "cn": "从里面到外面；不在里面",
        "note": "出圈 → 消失/用完/公开发布",
        "chain": "本义 → 引申义"
      }
    ],
    "forms": {},
    "phrases": [
      {
        "p": "go out",
        "cn": "出去",
        "why": "从屋里「到外面」"
      },
      {
        "p": "run out of",
        "cn": "用完",
        "why": "东西从手里「跑出去了」→没有了"
      },
      {
        "p": "find out",
        "cn": "查明真相",
        "why": "把隐藏的信息「从暗处带出来」→公开了"
      }
    ],
    "sent": "go out —— 出去",
    "formation": "自然拼读 / 整词记忆",
    "logic": "这个义项按音节与字母拼读来记，不适用前后缀词根构词（英语自己的基础词）。",
    "parts": [],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "out"
    ],
    "ipaUk": "/aʊt/",
    "ipaUs": "/aʊt/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "phonicsRules": [
      {
        "id": "ou",
        "rule": "ou 常读 /aʊ/",
        "example": "ou"
      }
    ],
    "formsMeta": {},
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📤",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "particle_off",
    "w": "off",
    "ipa": "/ɒf/ (英) /ɔf/ (美)",
    "rootId": null,
    "prefix": "",
    "suffix": "",
    "emoji": "🔌",
    "level": "小学",
    "freq": "高频",
    "src": [
      "生活高频小词"
    ],
    "parse": "整体记忆，不适用构词推导（英语自己的基础词，按字母和音节拼读来记，不硬编词源故事）",
    "senses": [
      {
        "pos": "adv./prep.",
        "cn": "从附着处离开；脱离",
        "note": "原本贴着→分开 → 关掉/离开/中断",
        "chain": "本义 → 引申义"
      }
    ],
    "forms": {},
    "phrases": [
      {
        "p": "turn off the TV",
        "cn": "关电视",
        "why": "电路「脱离」通的状态→不工作了"
      },
      {
        "p": "take off your shoes",
        "cn": "脱鞋",
        "why": "鞋「离开」脚"
      },
      {
        "p": "The plane took off.",
        "cn": "飞机起飞",
        "why": "机身「离开」地面"
      }
    ],
    "sent": "turn off the TV —— 关电视",
    "formation": "自然拼读 / 整词记忆",
    "logic": "这个义项按音节与字母拼读来记，不适用前后缀词根构词（英语自己的基础词）。",
    "parts": [],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "off"
    ],
    "ipaUk": "/ɒf/",
    "ipaUs": "/ɔf/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "phonicsRules": [
      {
        "id": "closed",
        "rule": "闭音节：元音被辅音关住，读短音（a /æ/, e /ɛ/, i /ɪ/, o /ɒ/, u /ʌ/）",
        "example": "cat, bed, pig, dog, cup"
      }
    ],
    "formsMeta": {},
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🔌",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "particle_about",
    "w": "about",
    "ipa": "/əˈbaʊt/ (英) /əˈbaʊt/ (美)",
    "rootId": null,
    "prefix": "",
    "suffix": "",
    "emoji": "🔄",
    "level": "小学",
    "freq": "高频",
    "src": [
      "生活高频小词"
    ],
    "parse": "整体记忆，不适用构词推导（英语自己的基础词，按字母和音节拼读来记，不硬编词源故事）",
    "senses": [
      {
        "pos": "adv./prep.",
        "cn": "在…周围；到处；大约",
        "note": "围着一个中心转 → 与它相关；转来转去 → 大约",
        "chain": "本义 → 引申义"
      }
    ],
    "forms": {},
    "phrases": [
      {
        "p": "talk about",
        "cn": "谈论…",
        "why": "话「围着」这个主题转，不跑题"
      },
      {
        "p": "think about",
        "cn": "思考…",
        "why": "脑子「围着」这件事转"
      },
      {
        "p": "about 10 o'clock",
        "cn": "大约十点",
        "why": "在十点「前后转悠」→不精确"
      }
    ],
    "sent": "talk about —— 谈论…",
    "formation": "自然拼读 / 整词记忆",
    "logic": "这个义项按音节与字母拼读来记，不适用前后缀词根构词（英语自己的基础词）。",
    "parts": [],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "about"
    ],
    "ipaUk": "/əˈbaʊt/",
    "ipaUs": "/əˈbaʊt/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "第二音节重读",
    "phonicsRules": [
      {
        "id": "ou",
        "rule": "ou 常读 /aʊ/",
        "example": "ou"
      }
    ],
    "formsMeta": {},
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🔄",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "particle_in",
    "w": "in",
    "ipa": "/ɪn/ (英) /ɪn/ (美)",
    "rootId": null,
    "prefix": "",
    "suffix": "",
    "emoji": "📥",
    "level": "幼儿园",
    "freq": "高频",
    "src": [
      "生活高频小词"
    ],
    "parse": "整体记忆，不适用构词推导（英语自己的基础词，按字母和音节拼读来记，不硬编词源故事）",
    "senses": [
      {
        "pos": "adv./prep.",
        "cn": "在里面；进入某个范围",
        "note": "进入容器/范围 → 加入、在…方面",
        "chain": "本义 → 引申义"
      }
    ],
    "forms": {},
    "phrases": [
      {
        "p": "come in",
        "cn": "进来",
        "why": "从外「进入」屋里"
      },
      {
        "p": "in the kitchen",
        "cn": "在厨房里",
        "why": "位于厨房这个「容器」内部"
      },
      {
        "p": "be interested in",
        "cn": "对…感兴趣",
        "why": "兴趣「进入」那件事里面"
      }
    ],
    "sent": "come in —— 进来",
    "formation": "自然拼读 / 整词记忆",
    "logic": "这个义项按音节与字母拼读来记，不适用前后缀词根构词（英语自己的基础词）。",
    "parts": [],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "in"
    ],
    "ipaUk": "/ɪn/",
    "ipaUs": "/ɪn/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "phonicsRules": [
      {
        "id": "closed",
        "rule": "闭音节：元音被辅音关住，读短音（a /æ/, e /ɛ/, i /ɪ/, o /ɒ/, u /ʌ/）",
        "example": "cat, bed, pig, dog, cup"
      }
    ],
    "formsMeta": {},
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📥",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "particle_down",
    "w": "down",
    "ipa": "/daʊn/ (英) /daʊn/ (美)",
    "rootId": null,
    "prefix": "",
    "suffix": "",
    "emoji": "⬇️",
    "level": "幼儿园",
    "freq": "高频",
    "src": [
      "生活高频小词"
    ],
    "parse": "整体记忆，不适用构词推导（英语自己的基础词，按字母和音节拼读来记，不硬编词源故事）",
    "senses": [
      {
        "pos": "adv./prep.",
        "cn": "向下；倒下；情绪低落",
        "note": "高处到低处 → 坐下/下降/沮丧",
        "chain": "本义 → 引申义"
      }
    ],
    "forms": {},
    "phrases": [
      {
        "p": "sit down",
        "cn": "坐下",
        "why": "身体从站着的「高处」到椅子的「低处」"
      },
      {
        "p": "write down",
        "cn": "写下",
        "why": "把脑子里的想法「落到纸上（低处）」"
      },
      {
        "p": "feel down",
        "cn": "情绪低落",
        "why": "心情像掉到「低处」"
      }
    ],
    "sent": "sit down —— 坐下",
    "formation": "自然拼读 / 整词记忆",
    "logic": "这个义项按音节与字母拼读来记，不适用前后缀词根构词（英语自己的基础词）。",
    "parts": [],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "down"
    ],
    "ipaUk": "/daʊn/",
    "ipaUs": "/daʊn/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "phonicsRules": [
      {
        "id": "ow",
        "rule": "ow 读 /oʊ/ 或 /aʊ/",
        "example": "ow"
      }
    ],
    "formsMeta": {},
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "⬇️",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "particle_with",
    "w": "with",
    "ipa": "/wɪð/ (英) /wɪð/ (美)",
    "rootId": null,
    "prefix": "",
    "suffix": "",
    "emoji": "🤝",
    "level": "幼儿园",
    "freq": "高频",
    "src": [
      "生活高频小词"
    ],
    "parse": "整体记忆，不适用构词推导（英语自己的基础词，按字母和音节拼读来记，不硬编词源故事）",
    "senses": [
      {
        "pos": "adv./prep.",
        "cn": "和…一起；用…（工具）",
        "note": "两样东西相伴 → 陪同；工具「陪着」动作完成",
        "chain": "本义 → 引申义"
      }
    ],
    "forms": {},
    "phrases": [
      {
        "p": "play with friends",
        "cn": "和朋友一起玩",
        "why": "朋友「和」你在一起"
      },
      {
        "p": "cut with a knife",
        "cn": "用小刀切",
        "why": "小刀「陪着」完成切的动作"
      }
    ],
    "sent": "play with friends —— 和朋友一起玩",
    "formation": "自然拼读 / 整词记忆",
    "logic": "这个义项按音节与字母拼读来记，不适用前后缀词根构词（英语自己的基础词）。",
    "parts": [],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "with"
    ],
    "ipaUk": "/wɪð/",
    "ipaUs": "/wɪð/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "phonicsRules": [
      {
        "id": "th",
        "rule": "th 读 /θ/ 或 /ð/",
        "example": "th-in, th-is"
      }
    ],
    "formsMeta": {},
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🤝",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "particle_for",
    "w": "for",
    "ipa": "/fɔː/ (英) /fɔɹ/ (美)",
    "rootId": null,
    "prefix": "",
    "suffix": "",
    "emoji": "🎯",
    "level": "幼儿园",
    "freq": "高频",
    "src": [
      "生活高频小词"
    ],
    "parse": "整体记忆，不适用构词推导（英语自己的基础词，按字母和音节拼读来记，不硬编词源故事）",
    "senses": [
      {
        "pos": "adv./prep.",
        "cn": "朝向；为了；持续一段时间",
        "note": "目标在前方 → 为了；时间向前延伸 → 持续",
        "chain": "本义 → 引申义"
      }
    ],
    "forms": {},
    "phrases": [
      {
        "p": "a gift for you",
        "cn": "给你的礼物",
        "why": "礼物「朝向」你而去"
      },
      {
        "p": "wait for",
        "cn": "等待",
        "why": "心思「朝向」要等的人"
      },
      {
        "p": "for two hours",
        "cn": "长达两小时",
        "why": "时间「向前延伸」了两小时"
      }
    ],
    "sent": "a gift for you —— 给你的礼物",
    "formation": "自然拼读 / 整词记忆",
    "logic": "这个义项按音节与字母拼读来记，不适用前后缀词根构词（英语自己的基础词）。",
    "parts": [],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "for"
    ],
    "ipaUk": "/fɔː/",
    "ipaUs": "/fɔɹ/",
    "ipaUkBasis": "v5 已有音标拆分",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "phonicsRules": [
      {
        "id": "r-controlled",
        "rule": "元音 + r 被 r 拉住，读卷舌音 /ɑr/ /ɔr/ /ɜr/",
        "example": "car, for, bird"
      }
    ],
    "formsMeta": {},
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🎯",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "import",
    "w": "import",
    "emoji": "📘",
    "level": "小学",
    "freq": "高频",
    "src": [
      "变体专项·in-→im-"
    ],
    "prefix": "im-(=in-，p 前变 m) ",
    "rootId": "port",
    "suffix": "",
    "senses": [
      {
        "pos": "v.",
        "cn": "进口",
        "note": "",
        "chain": "本义 → 引申义"
      }
    ],
    "parse": "im-(=in-，p 前变 m) + port(搬运) → 把货搬进来 → 进口",
    "formation": "词根/前缀构词",
    "parts": [
      {
        "seg": "im-(=in-，p 前变 m) ",
        "role": "前缀",
        "cn": "im",
        "origin": "见「前后缀表」，语源与进入英语路径见 affixes.json"
      },
      {
        "seg": "port",
        "role": "词根",
        "cn": "搬运，携带",
        "origin": "拉丁语",
        "originForm": "",
        "story": "拉丁语 portare（搬运）。transport 就是\"跨过港口搬运\"=运输；port（港口）本身就是船\"运货进出的地方\"。同源词 passport（护照）=过港口要用的证件。"
      }
    ],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "im",
      "port"
    ],
    "ipaUk": "/ˌɪmˈpɔːt/",
    "ipaUs": "/ˌɪmˈpɔɹt/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "第二音节重读",
    "ipa": "/ˌɪmˈpɔːt/ (英) /ˌɪmˈpɔɹt/ (美)",
    "phonicsRules": [
      {
        "id": "r-controlled",
        "rule": "元音 + r 被 r 拉住，读卷舌音 /ɑr/ /ɔr/ /ɜr/",
        "example": "car, for, bird"
      }
    ],
    "forms": {
      "past": "imported",
      "pp": "imported",
      "s": "imports",
      "ing": "importing"
    },
    "formsMeta": {
      "verbType": "规则（ABB 型，过去式与过去分词同形）",
      "verbRule": "规则动词加 -ed；e 结尾只加 -d；辅音+y 变 ied；重读闭音节双写末字母"
    },
    "phrases": [],
    "sent": "I learn the word import today. 今天我学了 import，意思是「进口」。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [
      "export"
    ],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": {
      "base": "in-",
      "form": "im-",
      "why": "后一个音把前一个音「拉」过去了，为了好读：嘴巴已经准备发 p/b/m，鼻音 n 就跟着变成 m；遇到 l、r 就干脆变成 l、r。"
    },
    "image": "📘",
    "anim": {
      "kind": "bounce",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-bounce"
    }
  },
  {
    "id": "support",
    "w": "support",
    "emoji": "📘",
    "level": "小学",
    "freq": "高频",
    "src": [
      "变体专项·sub-→sup-"
    ],
    "prefix": "sup-(=sub-，p 前变 p) ",
    "rootId": "port",
    "suffix": "",
    "senses": [
      {
        "pos": "v.",
        "cn": "支撑；支持",
        "note": "",
        "chain": "本义 → 引申义"
      }
    ],
    "parse": "sup-(=sub-，p 前变 p) + port(搬运) → 从下面扛住 → 支撑",
    "formation": "词根/前缀构词",
    "parts": [
      {
        "seg": "sup-(=sub-，p 前变 p) ",
        "role": "前缀",
        "cn": "sup",
        "origin": "见「前后缀表」，语源与进入英语路径见 affixes.json"
      },
      {
        "seg": "port",
        "role": "词根",
        "cn": "搬运，携带",
        "origin": "拉丁语",
        "originForm": "",
        "story": "拉丁语 portare（搬运）。transport 就是\"跨过港口搬运\"=运输；port（港口）本身就是船\"运货进出的地方\"。同源词 passport（护照）=过港口要用的证件。"
      }
    ],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "sup",
      "port"
    ],
    "ipaUk": "/səˈpɔːt/",
    "ipaUs": "/səˈpɔɹt/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "第二音节重读",
    "ipa": "/səˈpɔːt/ (英) /səˈpɔɹt/ (美)",
    "phonicsRules": [
      {
        "id": "r-controlled",
        "rule": "元音 + r 被 r 拉住，读卷舌音 /ɑr/ /ɔr/ /ɜr/",
        "example": "car, for, bird"
      }
    ],
    "forms": {
      "past": "supported",
      "pp": "supported",
      "s": "supports",
      "ing": "supporting"
    },
    "formsMeta": {
      "verbType": "规则（ABB 型，过去式与过去分词同形）",
      "verbRule": "规则动词加 -ed；e 结尾只加 -d；辅音+y 变 ied；重读闭音节双写末字母"
    },
    "phrases": [],
    "sent": "I learn the word support today. 今天我学了 support，意思是「支撑；支持」。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": {
      "base": "sub-",
      "form": "sup-",
      "why": "b 被后面辅音同化，变成和它一样的音，省得两个不同辅音挤在一起。"
    },
    "image": "📘",
    "anim": {
      "kind": "bounce",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-bounce"
    }
  },
  {
    "id": "collect",
    "w": "collect",
    "emoji": "📘",
    "level": "小学",
    "freq": "高频",
    "src": [
      "变体专项·con-→col-"
    ],
    "prefix": "col-(=con-，l 前变 l) ",
    "rootId": "",
    "suffix": "",
    "senses": [
      {
        "pos": "v.",
        "cn": "收集",
        "note": "",
        "chain": "本义 → 引申义"
      }
    ],
    "parse": "col-(=con-，l 前变 l) + lect(挑、收) → 把东西挑到一起 → 收集",
    "formation": "词根/前缀构词",
    "parts": [
      {
        "seg": "col-(=con-，l 前变 l) ",
        "role": "前缀",
        "cn": "col",
        "origin": "见「前后缀表」，语源与进入英语路径见 affixes.json"
      },
      {
        "seg": "lect",
        "role": "词根",
        "cn": "挑、收",
        "origin": "拉丁语 legere（挑选、读）的过去分词词干 lectus",
        "originForm": "legere / lectus",
        "story": "「把东西挑到一起」就是 collect；elect（选出来）、select（挑出来）是同一家族。"
      }
    ],
    "etymologyStatus": "教学整理：拉丁语原形与进入路径见 parts；故事化表述为助记，不作学术词源结论",
    "syllables": [
      "col",
      "lect"
    ],
    "ipaUk": "/kəˈlɛkt/",
    "ipaUs": "/kəˈlɛkt/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "第二音节重读",
    "ipa": "/kəˈlɛkt/ (英) /kəˈlɛkt/ (美)",
    "phonicsRules": [
      {
        "id": "syllable",
        "rule": "先按音节切分，再逐节拼读；重音音节读得响一点、长一点",
        "example": "col lect"
      }
    ],
    "forms": {
      "past": "collected",
      "pp": "collected",
      "s": "collects",
      "ing": "collecting"
    },
    "formsMeta": {
      "verbType": "规则（ABB 型，过去式与过去分词同形）",
      "verbRule": "规则动词加 -ed；e 结尾只加 -d；辅音+y 变 ied；重读闭音节双写末字母"
    },
    "phrases": [],
    "sent": "I learn the word collect today. 今天我学了 collect，意思是「收集」。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [
      "correct"
    ],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": {
      "base": "con-",
      "form": "col-",
      "why": "n 被后面的唇音拉成 m，被 l/r 拉成 l/r，就是为了顺口。"
    },
    "image": "📘",
    "anim": {
      "kind": "bounce",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-bounce"
    }
  },
  {
    "id": "assess",
    "w": "assess",
    "emoji": "📘",
    "level": "小学",
    "freq": "高频",
    "src": [
      "变体专项·ad-→as-"
    ],
    "prefix": "as-(=ad-，s 前变 s) ",
    "rootId": "",
    "suffix": "",
    "senses": [
      {
        "pos": "v.",
        "cn": "评估",
        "note": "",
        "chain": "本义 → 引申义"
      }
    ],
    "parse": "as-(=ad-，s 前变 s) + sess(坐) → 坐下来估量 → 评估",
    "formation": "词根/前缀构词",
    "parts": [
      {
        "seg": "as-(=ad-，s 前变 s) ",
        "role": "前缀",
        "cn": "as",
        "origin": "见「前后缀表」，语源与进入英语路径见 affixes.json"
      },
      {
        "seg": "sess",
        "role": "词根",
        "cn": "坐",
        "origin": "拉丁语 sedere（坐）的过去分词词干 sessus",
        "originForm": "sedere / sessus",
        "story": "古时估税的人坐下来算，assess 就从「坐在旁边估量」变成「评估」。"
      }
    ],
    "etymologyStatus": "教学整理：拉丁语原形与进入路径见 parts；故事化表述为助记，不作学术词源结论",
    "syllables": [
      "as",
      "sess"
    ],
    "ipaUk": "/əˈsɛs/",
    "ipaUs": "/əˈsɛs/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "第二音节重读",
    "ipa": "/əˈsɛs/ (英) /əˈsɛs/ (美)",
    "phonicsRules": [
      {
        "id": "syllable",
        "rule": "先按音节切分，再逐节拼读；重音音节读得响一点、长一点",
        "example": "as sess"
      }
    ],
    "forms": {
      "past": "assessed",
      "pp": "assessed",
      "s": "assesses",
      "ing": "assessing"
    },
    "formsMeta": {
      "verbType": "规则（ABB 型，过去式与过去分词同形）",
      "verbRule": "规则动词加 -ed；e 结尾只加 -d；辅音+y 变 ied；重读闭音节双写末字母"
    },
    "phrases": [],
    "sent": "I learn the word assess today. 今天我学了 assess，意思是「评估」。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": {
      "base": "ad-",
      "form": "as-",
      "why": "ad- 的 d 被后面那个辅音同化了：碰到 f 就变 f，碰到 p 就变 p，读起来不打架。"
    },
    "image": "📘",
    "anim": {
      "kind": "bounce",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-bounce"
    }
  },
  {
    "id": "good",
    "w": "good",
    "emoji": "📘",
    "level": "小学",
    "freq": "高频",
    "src": [
      "词形专项·不规则比较级"
    ],
    "prefix": "",
    "rootId": "",
    "suffix": "",
    "senses": [
      {
        "pos": "adj.",
        "cn": "好的",
        "note": "",
        "chain": "本义 → 引申义"
      }
    ],
    "parse": "整体记忆，不适用构词推导",
    "formation": "词根/前缀构词",
    "parts": [],
    "etymologyStatus": "教学整理：词根语源见 roots.json；故事化表述为助记，不作学术词源结论。",
    "syllables": [
      "good"
    ],
    "ipaUk": "/ɡʊd/",
    "ipaUs": "/ɡʊd/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/ɡʊd/ (英) /ɡʊd/ (美)",
    "phonicsRules": [
      {
        "id": "oo",
        "rule": "oo 读 /uː/ 或 /ʊ/",
        "example": "oo"
      }
    ],
    "forms": {
      "comp": "better",
      "sup": "best"
    },
    "formsMeta": {
      "compRule": "不规则变化，需单独记忆（good/better/best 类）"
    },
    "phrases": [],
    "sent": "I learn the word good today. 今天我学了 good，意思是「好的」。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📘",
    "anim": {
      "kind": "pulse",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-pulse"
    }
  },
  {
    "id": "ruler",
    "w": "ruler",
    "emoji": "📏",
    "level": "幼儿园",
    "freq": "高频",
    "src": [
      "PEP三上·Unit 1 Hello"
    ],
    "senses": [
      {
        "pos": "n.",
        "cn": "尺子",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "ruler"
    ],
    "ipaUk": "/ˈɹulə/",
    "ipaUs": "/ˈɹulɚ/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/ˈɹulə/ (英) /ˈɹulɚ/ (美)",
    "phonicsRules": [
      {
        "id": "r-controlled",
        "rule": "元音 + r 被 r 拉住，读卷舌音 /ɑr/ /ɔr/ /ɜr/",
        "example": "car, for, bird"
      }
    ],
    "forms": {
      "plural": "rulers"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "The cat plays with my ruler. 小猫在玩我的尺子。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📏",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "pencil",
    "w": "pencil",
    "emoji": "✏️",
    "level": "幼儿园",
    "freq": "高频",
    "src": [
      "PEP三上·Unit 1 Hello"
    ],
    "senses": [
      {
        "pos": "n.",
        "cn": "铅笔",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "pen",
      "cil"
    ],
    "ipaUk": "/ˈpɛnsəl/",
    "ipaUs": "/ˈpɛnsəl/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/ˈpɛnsəl/ (英) /ˈpɛnsəl/ (美)",
    "phonicsRules": [
      {
        "id": "soft-c",
        "rule": "c 在 e/i/y 前读 /s/，其他读 /k/",
        "example": "city, cent, cat"
      }
    ],
    "forms": {
      "plural": "pencils"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "We buy a pencil at the supermarket. 我们在超市买了铅笔。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "✏️",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "eraser",
    "w": "eraser",
    "emoji": "🧽",
    "level": "幼儿园",
    "freq": "高频",
    "src": [
      "PEP三上·Unit 1 Hello"
    ],
    "senses": [
      {
        "pos": "n.",
        "cn": "橡皮",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "eras",
      "er"
    ],
    "ipaUk": "/ɪˈɹeɪsə/",
    "ipaUs": "/ɪˈɹeɪsɚ/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "第二音节重读",
    "ipa": "/ɪˈɹeɪsə/ (英) /ɪˈɹeɪsɚ/ (美)",
    "phonicsRules": [
      {
        "id": "r-controlled",
        "rule": "元音 + r 被 r 拉住，读卷舌音 /ɑr/ /ɔr/ /ɜr/",
        "example": "car, for, bird"
      }
    ],
    "forms": {
      "plural": "erasers"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "We buy an eraser at the supermarket. 我们在超市买了橡皮。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🧽",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "crayon",
    "w": "crayon",
    "emoji": "🖍️",
    "level": "幼儿园",
    "freq": "高频",
    "src": [
      "PEP三上·Unit 1 Hello"
    ],
    "senses": [
      {
        "pos": "n.",
        "cn": "蜡笔",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "cray",
      "on"
    ],
    "ipaUk": "/ˈkɹeɪˌɑn/",
    "ipaUs": "/ˈkɹeɪˌɑn/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/ˈkɹeɪˌɑn/ (英) /ˈkɹeɪˌɑn/ (美)",
    "phonicsRules": [
      {
        "id": "ay",
        "rule": "ay 在词尾读 /eɪ/",
        "example": "ay"
      }
    ],
    "forms": {
      "plural": "crayons"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "We buy a crayon at the supermarket. 我们在超市买了蜡笔。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🖍️",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "bag",
    "w": "bag",
    "emoji": "🎒",
    "level": "幼儿园",
    "freq": "高频",
    "src": [
      "PEP三上·Unit 1 Hello"
    ],
    "senses": [
      {
        "pos": "n.",
        "cn": "书包",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "bag"
    ],
    "ipaUk": "/bæɡ/",
    "ipaUs": "/bæɡ/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/bæɡ/ (英) /bæɡ/ (美)",
    "phonicsRules": [
      {
        "id": "closed",
        "rule": "闭音节：元音被辅音关住，读短音（a /æ/, e /ɛ/, i /ɪ/, o /ɒ/, u /ʌ/）",
        "example": "cat, bed, pig, dog, cup"
      }
    ],
    "forms": {
      "plural": "bags"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "Mum puts a bag in my little kitchen. 妈妈把书包放进我的小厨房。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🎒",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "pen",
    "w": "pen",
    "emoji": "🖊️",
    "level": "幼儿园",
    "freq": "高频",
    "src": [
      "PEP三上·Unit 1 Hello"
    ],
    "senses": [
      {
        "pos": "n.",
        "cn": "钢笔",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "pen"
    ],
    "ipaUk": "/pɛn/",
    "ipaUs": "/pɛn/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/pɛn/ (英) /pɛn/ (美)",
    "phonicsRules": [
      {
        "id": "closed",
        "rule": "闭音节：元音被辅音关住，读短音（a /æ/, e /ɛ/, i /ɪ/, o /ɒ/, u /ʌ/）",
        "example": "cat, bed, pig, dog, cup"
      }
    ],
    "forms": {
      "plural": "pens"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "Mum puts a pen in my little kitchen. 妈妈把钢笔放进我的小厨房。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🖊️",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "school",
    "w": "school",
    "emoji": "🏫",
    "level": "幼儿园",
    "freq": "高频",
    "src": [
      "PEP三上·Unit 1 Hello"
    ],
    "senses": [
      {
        "pos": "n.",
        "cn": "学校",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "school"
    ],
    "ipaUk": "/skul/",
    "ipaUs": "/skul/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/skul/ (英) /skul/ (美)",
    "phonicsRules": [
      {
        "id": "ch",
        "rule": "ch 常读 /tʃ/",
        "example": "ch-air, mu-ch"
      },
      {
        "id": "oo",
        "rule": "oo 读 /uː/ 或 /ʊ/",
        "example": "oo"
      }
    ],
    "forms": {
      "plural": "schools"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "I learn the word school today. 今天我学了 school，意思是「学校」。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🏫",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "hello",
    "w": "hello",
    "emoji": "📘",
    "level": "幼儿园",
    "freq": "高频",
    "src": [
      "PEP三上·Unit 1 Hello"
    ],
    "senses": [
      {
        "pos": "int.",
        "cn": "你好",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "hel",
      "lo"
    ],
    "ipaUk": "/həˈləʊ/",
    "ipaUs": "/həˈloʊ/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "第二音节重读",
    "ipa": "/həˈləʊ/ (英) /həˈloʊ/ (美)",
    "phonicsRules": [
      {
        "id": "closed",
        "rule": "闭音节：元音被辅音关住，读短音（a /æ/, e /ɛ/, i /ɪ/, o /ɒ/, u /ʌ/）",
        "example": "cat, bed, pig, dog, cup"
      }
    ],
    "forms": {},
    "formsMeta": {},
    "phrases": [],
    "sent": "I learn the word hello today. 今天我学了 hello，意思是「你好」。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📘",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "name",
    "w": "name",
    "emoji": "📘",
    "level": "幼儿园",
    "freq": "高频",
    "src": [
      "PEP三上·Unit 1 Hello"
    ],
    "senses": [
      {
        "pos": "n.",
        "cn": "名字",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "name"
    ],
    "ipaUk": "/neɪm/",
    "ipaUs": "/neɪm/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/neɪm/ (英) /neɪm/ (美)",
    "phonicsRules": [
      {
        "id": "magic-e",
        "rule": "词尾不发音的 e（magic e）让前面的元音读字母本音",
        "example": "cake, bike, note"
      }
    ],
    "forms": {
      "plural": "names"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "I learn the word name today. 今天我学了 name，意思是「名字」。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📘",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "red",
    "w": "red",
    "emoji": "🔴",
    "level": "幼儿园",
    "freq": "高频",
    "src": [
      "PEP三上·Unit 2 Colours"
    ],
    "senses": [
      {
        "pos": "n./adj.",
        "cn": "红色",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "red"
    ],
    "ipaUk": "/ɹɛd/",
    "ipaUs": "/ɹɛd/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/ɹɛd/ (英) /ɹɛd/ (美)",
    "phonicsRules": [
      {
        "id": "closed",
        "rule": "闭音节：元音被辅音关住，读短音（a /æ/, e /ɛ/, i /ɪ/, o /ɒ/, u /ʌ/）",
        "example": "cat, bed, pig, dog, cup"
      }
    ],
    "forms": {
      "plural": "reds"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "Mum puts a red in my little kitchen. 妈妈把红色放进我的小厨房。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🔴",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "green",
    "w": "green",
    "emoji": "🟢",
    "level": "幼儿园",
    "freq": "高频",
    "src": [
      "PEP三上·Unit 2 Colours"
    ],
    "senses": [
      {
        "pos": "n./adj.",
        "cn": "绿色",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "green"
    ],
    "ipaUk": "/ɡɹin/",
    "ipaUs": "/ɡɹin/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/ɡɹin/ (英) /ɡɹin/ (美)",
    "phonicsRules": [
      {
        "id": "ee",
        "rule": "ee 读长音 /iː/",
        "example": "ee"
      }
    ],
    "forms": {
      "plural": "greens"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "The cat plays with my green. 小猫在玩我的绿色。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🟢",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "yellow",
    "w": "yellow",
    "emoji": "🟡",
    "level": "幼儿园",
    "freq": "高频",
    "src": [
      "PEP三上·Unit 2 Colours"
    ],
    "senses": [
      {
        "pos": "n./adj.",
        "cn": "黄色",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "yel",
      "low"
    ],
    "ipaUk": "/ˈjɛləʊ/",
    "ipaUs": "/ˈjɛloʊ/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/ˈjɛləʊ/ (英) /ˈjɛloʊ/ (美)",
    "phonicsRules": [
      {
        "id": "ow",
        "rule": "ow 读 /oʊ/ 或 /aʊ/",
        "example": "ow"
      }
    ],
    "forms": {
      "plural": "yellows"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "We buy a yellow at the supermarket. 我们在超市买了黄色。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🟡",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "blue",
    "w": "blue",
    "emoji": "🔵",
    "level": "幼儿园",
    "freq": "高频",
    "src": [
      "PEP三上·Unit 2 Colours"
    ],
    "senses": [
      {
        "pos": "n./adj.",
        "cn": "蓝色",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "blue"
    ],
    "ipaUk": "/blu/",
    "ipaUs": "/blu/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/blu/ (英) /blu/ (美)",
    "phonicsRules": [
      {
        "id": "closed",
        "rule": "闭音节：元音被辅音关住，读短音（a /æ/, e /ɛ/, i /ɪ/, o /ɒ/, u /ʌ/）",
        "example": "cat, bed, pig, dog, cup"
      }
    ],
    "forms": {
      "plural": "blues"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "I draw a blue on the craft table. 我在手工桌上画了蓝色。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🔵",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "black",
    "w": "black",
    "emoji": "⚫",
    "level": "幼儿园",
    "freq": "高频",
    "src": [
      "PEP三上·Unit 2 Colours"
    ],
    "senses": [
      {
        "pos": "n./adj.",
        "cn": "黑色",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "black"
    ],
    "ipaUk": "/blæk/",
    "ipaUs": "/blæk/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/blæk/ (英) /blæk/ (美)",
    "phonicsRules": [
      {
        "id": "ck",
        "rule": "ck 读 /k/，只出现在短元音后",
        "example": "du-ck, bla-ck"
      }
    ],
    "forms": {
      "plural": "blacks"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "The cat plays with my black. 小猫在玩我的黑色。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "⚫",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "brown",
    "w": "brown",
    "emoji": "🤎",
    "level": "幼儿园",
    "freq": "高频",
    "src": [
      "PEP三上·Unit 2 Colours"
    ],
    "senses": [
      {
        "pos": "n./adj.",
        "cn": "棕色",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "brown"
    ],
    "ipaUk": "/bɹaʊn/",
    "ipaUs": "/bɹaʊn/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/bɹaʊn/ (英) /bɹaʊn/ (美)",
    "phonicsRules": [
      {
        "id": "ow",
        "rule": "ow 读 /oʊ/ 或 /aʊ/",
        "example": "ow"
      }
    ],
    "forms": {
      "plural": "browns"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "The cat plays with my brown. 小猫在玩我的棕色。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🤎",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "white",
    "w": "white",
    "emoji": "⚪",
    "level": "幼儿园",
    "freq": "高频",
    "src": [
      "PEP三上·Unit 2 Colours"
    ],
    "senses": [
      {
        "pos": "n./adj.",
        "cn": "白色",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "white"
    ],
    "ipaUk": "/waɪt/",
    "ipaUs": "/waɪt/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/waɪt/ (英) /waɪt/ (美)",
    "phonicsRules": [
      {
        "id": "magic-e",
        "rule": "词尾不发音的 e（magic e）让前面的元音读字母本音",
        "example": "cake, bike, note"
      }
    ],
    "forms": {
      "plural": "whites"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "The cat plays with my white. 小猫在玩我的白色。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "⚪",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "orange",
    "w": "orange",
    "emoji": "🟠",
    "level": "幼儿园",
    "freq": "高频",
    "src": [
      "PEP三上·Unit 2 Colours"
    ],
    "senses": [
      {
        "pos": "n./adj.",
        "cn": "橙色；橙子",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "or",
      "ange"
    ],
    "ipaUk": "/ˈɔːəndʒ/",
    "ipaUs": "/ˈɔɹəndʒ/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/ˈɔːəndʒ/ (英) /ˈɔɹəndʒ/ (美)",
    "phonicsRules": [
      {
        "id": "magic-e",
        "rule": "词尾不发音的 e（magic e）让前面的元音读字母本音",
        "example": "cake, bike, note"
      },
      {
        "id": "ng",
        "rule": "ng 读 /ŋ/",
        "example": "si-ng, lo-ng"
      },
      {
        "id": "r-controlled",
        "rule": "元音 + r 被 r 拉住，读卷舌音 /ɑr/ /ɔr/ /ɜr/",
        "example": "car, for, bird"
      }
    ],
    "forms": {
      "plural": "oranges"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "We buy an orange at the supermarket. 我们在超市买了橙色；橙子。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🟠",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "pink",
    "w": "pink",
    "emoji": "🌸",
    "level": "幼儿园",
    "freq": "高频",
    "src": [
      "PEP三上·Unit 2 Colours"
    ],
    "senses": [
      {
        "pos": "n./adj.",
        "cn": "粉色",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "pink"
    ],
    "ipaUk": "/pɪŋk/",
    "ipaUs": "/pɪŋk/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/pɪŋk/ (英) /pɪŋk/ (美)",
    "phonicsRules": [
      {
        "id": "closed",
        "rule": "闭音节：元音被辅音关住，读短音（a /æ/, e /ɛ/, i /ɪ/, o /ɒ/, u /ʌ/）",
        "example": "cat, bed, pig, dog, cup"
      }
    ],
    "forms": {
      "plural": "pinks"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "I draw a pink on the craft table. 我在手工桌上画了粉色。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🌸",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "purple",
    "w": "purple",
    "emoji": "🟣",
    "level": "幼儿园",
    "freq": "高频",
    "src": [
      "PEP三上·Unit 2 Colours"
    ],
    "senses": [
      {
        "pos": "n./adj.",
        "cn": "紫色",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "pur",
      "ple"
    ],
    "ipaUk": "/ˈpɜːpəl/",
    "ipaUs": "/ˈpɝpəl/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/ˈpɜːpəl/ (英) /ˈpɝpəl/ (美)",
    "phonicsRules": [
      {
        "id": "magic-e",
        "rule": "词尾不发音的 e（magic e）让前面的元音读字母本音",
        "example": "cake, bike, note"
      },
      {
        "id": "r-controlled",
        "rule": "元音 + r 被 r 拉住，读卷舌音 /ɑr/ /ɔr/ /ɜr/",
        "example": "car, for, bird"
      }
    ],
    "forms": {
      "plural": "purples"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "We buy a purple at the supermarket. 我们在超市买了紫色。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🟣",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "colour",
    "w": "colour",
    "emoji": "📘",
    "level": "幼儿园",
    "freq": "高频",
    "src": [
      "PEP三上·Unit 2 Colours"
    ],
    "senses": [
      {
        "pos": "n.",
        "cn": "颜色",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "colour"
    ],
    "ipaUk": "/ˈkʌlə/",
    "ipaUs": "/ˈkʌlɚ/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/ˈkʌlə/ (英) /ˈkʌlɚ/ (美)",
    "phonicsRules": [
      {
        "id": "r-controlled",
        "rule": "元音 + r 被 r 拉住，读卷舌音 /ɑr/ /ɔr/ /ɜr/",
        "example": "car, for, bird"
      },
      {
        "id": "ou",
        "rule": "ou 常读 /aʊ/",
        "example": "ou"
      }
    ],
    "forms": {
      "plural": "colours"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "I learn the word colour today. 今天我学了 colour，意思是「颜色」。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📘",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "morning",
    "w": "morning",
    "emoji": "📘",
    "level": "幼儿园",
    "freq": "高频",
    "src": [
      "PEP三上·Unit 2 Colours"
    ],
    "senses": [
      {
        "pos": "n.",
        "cn": "早晨",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "morn",
      "ing"
    ],
    "ipaUk": "/ˈmɔːnɪŋ/",
    "ipaUs": "/ˈmɔɹnɪŋ/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/ˈmɔːnɪŋ/ (英) /ˈmɔɹnɪŋ/ (美)",
    "phonicsRules": [
      {
        "id": "ng",
        "rule": "ng 读 /ŋ/",
        "example": "si-ng, lo-ng"
      },
      {
        "id": "r-controlled",
        "rule": "元音 + r 被 r 拉住，读卷舌音 /ɑr/ /ɔr/ /ɜr/",
        "example": "car, for, bird"
      }
    ],
    "forms": {
      "plural": "mornings"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "I learn the word morning today. 今天我学了 morning，意思是「早晨」。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📘",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "afternoon",
    "w": "afternoon",
    "emoji": "📘",
    "level": "幼儿园",
    "freq": "高频",
    "src": [
      "PEP三上·Unit 2 Colours"
    ],
    "senses": [
      {
        "pos": "n.",
        "cn": "下午",
        "note": "",
        "chain": "本义 → 引申义"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "after(在…之后) + noon(中午) → 中午之后 → 下午",
    "formation": "复合词（词 + 词）",
    "logic": "中午之后 → 下午",
    "parts": [],
    "etymologyStatus": "真实合成：由两个已有单词拼起来，合成逻辑可查；不涉及拉丁/希腊词根。",
    "syllables": [
      "af",
      "ter",
      "noon"
    ],
    "ipaUk": "/ˌæftəˈnun/",
    "ipaUs": "/ˌæftɚˈnun/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "第三音节重读",
    "ipa": "/ˌæftəˈnun/ (英) /ˌæftɚˈnun/ (美)",
    "phonicsRules": [
      {
        "id": "r-controlled",
        "rule": "元音 + r 被 r 拉住，读卷舌音 /ɑr/ /ɔr/ /ɜr/",
        "example": "car, for, bird"
      },
      {
        "id": "oo",
        "rule": "oo 读 /uː/ 或 /ʊ/",
        "example": "oo"
      }
    ],
    "forms": {
      "plural": "afternoons"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "I learn the word afternoon today. 今天我学了 afternoon，意思是「下午」。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📘",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "face",
    "w": "face",
    "emoji": "😀",
    "level": "幼儿园",
    "freq": "高频",
    "src": [
      "PEP三上·Unit 3 Look at me"
    ],
    "senses": [
      {
        "pos": "n.",
        "cn": "脸",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "face"
    ],
    "ipaUk": "/feɪs/",
    "ipaUs": "/feɪs/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/feɪs/ (英) /feɪs/ (美)",
    "phonicsRules": [
      {
        "id": "magic-e",
        "rule": "词尾不发音的 e（magic e）让前面的元音读字母本音",
        "example": "cake, bike, note"
      },
      {
        "id": "soft-c",
        "rule": "c 在 e/i/y 前读 /s/，其他读 /k/",
        "example": "city, cent, cat"
      }
    ],
    "forms": {
      "plural": "faces"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "I draw a face on the craft table. 我在手工桌上画了脸。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "😀",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "ear",
    "w": "ear",
    "emoji": "👂",
    "level": "幼儿园",
    "freq": "高频",
    "src": [
      "PEP三上·Unit 3 Look at me"
    ],
    "senses": [
      {
        "pos": "n.",
        "cn": "耳朵",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "ear"
    ],
    "ipaUk": "/iɹ/",
    "ipaUs": "/iɹ/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/iɹ/ (英) /iɹ/ (美)",
    "phonicsRules": [
      {
        "id": "r-controlled",
        "rule": "元音 + r 被 r 拉住，读卷舌音 /ɑr/ /ɔr/ /ɜr/",
        "example": "car, for, bird"
      },
      {
        "id": "ea",
        "rule": "ea 常读 /iː/ 或 /ɛ/",
        "example": "ea"
      }
    ],
    "forms": {
      "plural": "ears"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "Mum puts an ear in my little kitchen. 妈妈把耳朵放进我的小厨房。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "👂",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "eye",
    "w": "eye",
    "emoji": "👁️",
    "level": "幼儿园",
    "freq": "高频",
    "src": [
      "PEP三上·Unit 3 Look at me"
    ],
    "senses": [
      {
        "pos": "n.",
        "cn": "眼睛",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "eye"
    ],
    "ipaUk": "/aɪ/",
    "ipaUs": "/aɪ/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/aɪ/ (英) /aɪ/ (美)",
    "phonicsRules": [
      {
        "id": "closed",
        "rule": "闭音节：元音被辅音关住，读短音（a /æ/, e /ɛ/, i /ɪ/, o /ɒ/, u /ʌ/）",
        "example": "cat, bed, pig, dog, cup"
      }
    ],
    "forms": {
      "plural": "eyes"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "Mum puts an eye in my little kitchen. 妈妈把眼睛放进我的小厨房。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "👁️",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "nose",
    "w": "nose",
    "emoji": "👃",
    "level": "幼儿园",
    "freq": "高频",
    "src": [
      "PEP三上·Unit 3 Look at me"
    ],
    "senses": [
      {
        "pos": "n.",
        "cn": "鼻子",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "nose"
    ],
    "ipaUk": "/nəʊz/",
    "ipaUs": "/noʊz/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/nəʊz/ (英) /noʊz/ (美)",
    "phonicsRules": [
      {
        "id": "magic-e",
        "rule": "词尾不发音的 e（magic e）让前面的元音读字母本音",
        "example": "cake, bike, note"
      }
    ],
    "forms": {
      "plural": "noses"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "I draw a nose on the craft table. 我在手工桌上画了鼻子。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "👃",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "mouth",
    "w": "mouth",
    "emoji": "👄",
    "level": "幼儿园",
    "freq": "高频",
    "src": [
      "PEP三上·Unit 3 Look at me"
    ],
    "senses": [
      {
        "pos": "n.",
        "cn": "嘴",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "mouth"
    ],
    "ipaUk": "/maʊθ/",
    "ipaUs": "/maʊθ/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/maʊθ/ (英) /maʊθ/ (美)",
    "phonicsRules": [
      {
        "id": "th",
        "rule": "th 读 /θ/ 或 /ð/",
        "example": "th-in, th-is"
      },
      {
        "id": "ou",
        "rule": "ou 常读 /aʊ/",
        "example": "ou"
      }
    ],
    "forms": {
      "plural": "mouths"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "The cat plays with my mouth. 小猫在玩我的嘴。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "👄",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "arm",
    "w": "arm",
    "emoji": "💪",
    "level": "幼儿园",
    "freq": "高频",
    "src": [
      "PEP三上·Unit 3 Look at me"
    ],
    "senses": [
      {
        "pos": "n.",
        "cn": "手臂",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "arm"
    ],
    "ipaUk": "/ɑːm/",
    "ipaUs": "/ɑɹm/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/ɑːm/ (英) /ɑɹm/ (美)",
    "phonicsRules": [
      {
        "id": "r-controlled",
        "rule": "元音 + r 被 r 拉住，读卷舌音 /ɑr/ /ɔr/ /ɜr/",
        "example": "car, for, bird"
      }
    ],
    "forms": {
      "plural": "arms"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "Mum puts an arm in my little kitchen. 妈妈把手臂放进我的小厨房。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "💪",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "head",
    "w": "head",
    "emoji": "🧠",
    "level": "幼儿园",
    "freq": "高频",
    "src": [
      "PEP三上·Unit 3 Look at me"
    ],
    "senses": [
      {
        "pos": "n.",
        "cn": "头",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "head"
    ],
    "ipaUk": "/hɛd/",
    "ipaUs": "/hɛd/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/hɛd/ (英) /hɛd/ (美)",
    "phonicsRules": [
      {
        "id": "ea",
        "rule": "ea 常读 /iː/ 或 /ɛ/",
        "example": "ea"
      }
    ],
    "forms": {
      "plural": "heads"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "I draw a head on the craft table. 我在手工桌上画了头。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🧠",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "body",
    "w": "body",
    "emoji": "🧍",
    "level": "幼儿园",
    "freq": "高频",
    "src": [
      "PEP三上·Unit 3 Look at me"
    ],
    "senses": [
      {
        "pos": "n.",
        "cn": "身体",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "body"
    ],
    "ipaUk": "/ˈbɑdi/",
    "ipaUs": "/ˈbɑdi/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/ˈbɑdi/ (英) /ˈbɑdi/ (美)",
    "phonicsRules": [
      {
        "id": "closed",
        "rule": "闭音节：元音被辅音关住，读短音（a /æ/, e /ɛ/, i /ɪ/, o /ɒ/, u /ʌ/）",
        "example": "cat, bed, pig, dog, cup"
      }
    ],
    "forms": {
      "plural": "bodies"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "I draw a body on the craft table. 我在手工桌上画了身体。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🧍",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "leg",
    "w": "leg",
    "emoji": "🦵",
    "level": "幼儿园",
    "freq": "高频",
    "src": [
      "PEP三上·Unit 3 Look at me"
    ],
    "senses": [
      {
        "pos": "n.",
        "cn": "腿",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "leg"
    ],
    "ipaUk": "/lɛɡ/",
    "ipaUs": "/lɛɡ/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/lɛɡ/ (英) /lɛɡ/ (美)",
    "phonicsRules": [
      {
        "id": "closed",
        "rule": "闭音节：元音被辅音关住，读短音（a /æ/, e /ɛ/, i /ɪ/, o /ɒ/, u /ʌ/）",
        "example": "cat, bed, pig, dog, cup"
      }
    ],
    "forms": {
      "plural": "legs"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "Mum puts a leg in my little kitchen. 妈妈把腿放进我的小厨房。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🦵",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "foot",
    "w": "foot",
    "emoji": "🦶",
    "level": "幼儿园",
    "freq": "高频",
    "src": [
      "PEP三上·Unit 3 Look at me"
    ],
    "senses": [
      {
        "pos": "n.",
        "cn": "脚",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "foot"
    ],
    "ipaUk": "/fʊt/",
    "ipaUs": "/fʊt/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/fʊt/ (英) /fʊt/ (美)",
    "phonicsRules": [
      {
        "id": "oo",
        "rule": "oo 读 /uː/ 或 /ʊ/",
        "example": "oo"
      }
    ],
    "forms": {
      "plural": "feet"
    },
    "formsMeta": {
      "pluralType": "不规则复数",
      "pluralRule": "不规则变化，需单独记忆"
    },
    "phrases": [],
    "sent": "I draw a foot on the craft table. 我在手工桌上画了脚。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🦶",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "touch",
    "w": "touch",
    "emoji": "📘",
    "level": "幼儿园",
    "freq": "高频",
    "src": [
      "PEP三上·Unit 3 Look at me"
    ],
    "senses": [
      {
        "pos": "v.",
        "cn": "摸；碰",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "touch"
    ],
    "ipaUk": "/tʌtʃ/",
    "ipaUs": "/tʌtʃ/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/tʌtʃ/ (英) /tʌtʃ/ (美)",
    "phonicsRules": [
      {
        "id": "ch",
        "rule": "ch 常读 /tʃ/",
        "example": "ch-air, mu-ch"
      },
      {
        "id": "ou",
        "rule": "ou 常读 /aʊ/",
        "example": "ou"
      }
    ],
    "forms": {
      "past": "touched",
      "pp": "touched",
      "s": "touches",
      "ing": "touching"
    },
    "formsMeta": {
      "verbType": "规则（ABB 型，过去式与过去分词同形）",
      "verbRule": "规则动词加 -ed；e 结尾只加 -d；辅音+y 变 ied；重读闭音节双写末字母"
    },
    "phrases": [],
    "sent": "Let's touch together! 我们一起摸；碰吧！",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📘",
    "anim": {
      "kind": "bounce",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-bounce"
    }
  },
  {
    "id": "monkey",
    "w": "monkey",
    "emoji": "🐒",
    "level": "幼儿园",
    "freq": "高频",
    "src": [
      "PEP三上·Unit 4 We love animals"
    ],
    "senses": [
      {
        "pos": "n.",
        "cn": "猴子",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "mon",
      "key"
    ],
    "ipaUk": "/ˈmʌŋki/",
    "ipaUs": "/ˈmʌŋki/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/ˈmʌŋki/ (英) /ˈmʌŋki/ (美)",
    "phonicsRules": [
      {
        "id": "syllable",
        "rule": "先按音节切分，再逐节拼读；重音音节读得响一点、长一点",
        "example": "mon key"
      }
    ],
    "forms": {
      "plural": "monkeys"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "We buy a monkey at the supermarket. 我们在超市买了猴子。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🐒",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "panda",
    "w": "panda",
    "emoji": "🐼",
    "level": "幼儿园",
    "freq": "高频",
    "src": [
      "PEP三上·Unit 4 We love animals"
    ],
    "senses": [
      {
        "pos": "n.",
        "cn": "熊猫",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "pan",
      "da"
    ],
    "ipaUk": "/ˈpændə/",
    "ipaUs": "/ˈpændə/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/ˈpændə/ (英) /ˈpændə/ (美)",
    "phonicsRules": [
      {
        "id": "closed",
        "rule": "闭音节：元音被辅音关住，读短音（a /æ/, e /ɛ/, i /ɪ/, o /ɒ/, u /ʌ/）",
        "example": "cat, bed, pig, dog, cup"
      }
    ],
    "forms": {
      "plural": "pandas"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "The cat plays with my panda. 小猫在玩我的熊猫。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🐼",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "rabbit",
    "w": "rabbit",
    "emoji": "🐰",
    "level": "幼儿园",
    "freq": "高频",
    "src": [
      "PEP三上·Unit 4 We love animals"
    ],
    "senses": [
      {
        "pos": "n.",
        "cn": "兔子",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "rab",
      "bit"
    ],
    "ipaUk": "/ˈɹæbət/",
    "ipaUs": "/ˈɹæbət/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/ˈɹæbət/ (英) /ˈɹæbət/ (美)",
    "phonicsRules": [
      {
        "id": "syllable",
        "rule": "先按音节切分，再逐节拼读；重音音节读得响一点、长一点",
        "example": "rab bit"
      }
    ],
    "forms": {
      "plural": "rabbits"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "We buy a rabbit at the supermarket. 我们在超市买了兔子。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🐰",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "duck",
    "w": "duck",
    "emoji": "🦆",
    "level": "幼儿园",
    "freq": "高频",
    "src": [
      "PEP三上·Unit 4 We love animals"
    ],
    "senses": [
      {
        "pos": "n.",
        "cn": "鸭子",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "duck"
    ],
    "ipaUk": "/dʌk/",
    "ipaUs": "/dʌk/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/dʌk/ (英) /dʌk/ (美)",
    "phonicsRules": [
      {
        "id": "ck",
        "rule": "ck 读 /k/，只出现在短元音后",
        "example": "du-ck, bla-ck"
      }
    ],
    "forms": {
      "plural": "ducks"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "I draw a duck on the craft table. 我在手工桌上画了鸭子。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🦆",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "pig",
    "w": "pig",
    "emoji": "🐷",
    "level": "幼儿园",
    "freq": "高频",
    "src": [
      "PEP三上·Unit 4 We love animals"
    ],
    "senses": [
      {
        "pos": "n.",
        "cn": "猪",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "pig"
    ],
    "ipaUk": "/pɪɡ/",
    "ipaUs": "/pɪɡ/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/pɪɡ/ (英) /pɪɡ/ (美)",
    "phonicsRules": [
      {
        "id": "closed",
        "rule": "闭音节：元音被辅音关住，读短音（a /æ/, e /ɛ/, i /ɪ/, o /ɒ/, u /ʌ/）",
        "example": "cat, bed, pig, dog, cup"
      }
    ],
    "forms": {
      "plural": "pigs"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "Mum puts a pig in my little kitchen. 妈妈把猪放进我的小厨房。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🐷",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "bear",
    "w": "bear",
    "emoji": "🐻",
    "level": "幼儿园",
    "freq": "高频",
    "src": [
      "PEP三上·Unit 4 We love animals"
    ],
    "senses": [
      {
        "pos": "n.",
        "cn": "熊",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "bear"
    ],
    "ipaUk": "/bɛɹ/",
    "ipaUs": "/bɛɹ/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/bɛɹ/ (英) /bɛɹ/ (美)",
    "phonicsRules": [
      {
        "id": "r-controlled",
        "rule": "元音 + r 被 r 拉住，读卷舌音 /ɑr/ /ɔr/ /ɜr/",
        "example": "car, for, bird"
      },
      {
        "id": "ea",
        "rule": "ea 常读 /iː/ 或 /ɛ/",
        "example": "ea"
      }
    ],
    "forms": {
      "plural": "bears"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "I draw a bear on the craft table. 我在手工桌上画了熊。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🐻",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "bird",
    "w": "bird",
    "emoji": "🐦",
    "level": "幼儿园",
    "freq": "高频",
    "src": [
      "PEP三上·Unit 4 We love animals"
    ],
    "senses": [
      {
        "pos": "n.",
        "cn": "鸟",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "bird"
    ],
    "ipaUk": "/bɜːd/",
    "ipaUs": "/bɝd/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/bɜːd/ (英) /bɝd/ (美)",
    "phonicsRules": [
      {
        "id": "r-controlled",
        "rule": "元音 + r 被 r 拉住，读卷舌音 /ɑr/ /ɔr/ /ɜr/",
        "example": "car, for, bird"
      }
    ],
    "forms": {
      "plural": "birds"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "I draw a bird on the craft table. 我在手工桌上画了鸟。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🐦",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "tiger",
    "w": "tiger",
    "emoji": "🐯",
    "level": "幼儿园",
    "freq": "高频",
    "src": [
      "PEP三上·Unit 4 We love animals"
    ],
    "senses": [
      {
        "pos": "n.",
        "cn": "老虎",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "tiger"
    ],
    "ipaUk": "/ˈtaɪɡə/",
    "ipaUs": "/ˈtaɪɡɚ/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/ˈtaɪɡə/ (英) /ˈtaɪɡɚ/ (美)",
    "phonicsRules": [
      {
        "id": "r-controlled",
        "rule": "元音 + r 被 r 拉住，读卷舌音 /ɑr/ /ɔr/ /ɜr/",
        "example": "car, for, bird"
      },
      {
        "id": "soft-g",
        "rule": "g 在 e/i/y 前常读 /dʒ/，其他读 /ɡ/",
        "example": "gym, page, go"
      }
    ],
    "forms": {
      "plural": "tigers"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "The cat plays with my tiger. 小猫在玩我的老虎。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🐯",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "elephant",
    "w": "elephant",
    "emoji": "🐘",
    "level": "幼儿园",
    "freq": "高频",
    "src": [
      "PEP三上·Unit 4 We love animals"
    ],
    "senses": [
      {
        "pos": "n.",
        "cn": "大象",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "ele",
      "phant"
    ],
    "ipaUk": "/ˈɛləfənt/",
    "ipaUs": "/ˈɛləfənt/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/ˈɛləfənt/ (英) /ˈɛləfənt/ (美)",
    "phonicsRules": [
      {
        "id": "ph",
        "rule": "ph 一起读 /f/",
        "example": "pho-to, pho-ne"
      }
    ],
    "forms": {
      "plural": "elephants"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "I draw an elephant on the craft table. 我在手工桌上画了大象。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🐘",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "mouse",
    "w": "mouse",
    "emoji": "🐭",
    "level": "幼儿园",
    "freq": "高频",
    "src": [
      "PEP三上·Unit 4 We love animals"
    ],
    "senses": [
      {
        "pos": "n.",
        "cn": "老鼠",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "mouse"
    ],
    "ipaUk": "/maʊs/",
    "ipaUs": "/maʊs/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/maʊs/ (英) /maʊs/ (美)",
    "phonicsRules": [
      {
        "id": "magic-e",
        "rule": "词尾不发音的 e（magic e）让前面的元音读字母本音",
        "example": "cake, bike, note"
      },
      {
        "id": "ou",
        "rule": "ou 常读 /aʊ/",
        "example": "ou"
      }
    ],
    "forms": {
      "plural": "mice"
    },
    "formsMeta": {
      "pluralType": "不规则复数",
      "pluralRule": "不规则变化，需单独记忆"
    },
    "phrases": [],
    "sent": "The cat plays with my mouse. 小猫在玩我的老鼠。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🐭",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "squirrel",
    "w": "squirrel",
    "emoji": "🐿️",
    "level": "幼儿园",
    "freq": "高频",
    "src": [
      "PEP三上·Unit 4 We love animals"
    ],
    "senses": [
      {
        "pos": "n.",
        "cn": "松鼠",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "squir",
      "rel"
    ],
    "ipaUk": "/ˈskwɜːəl/",
    "ipaUs": "/ˈskwɝəl/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/ˈskwɜːəl/ (英) /ˈskwɝəl/ (美)",
    "phonicsRules": [
      {
        "id": "r-controlled",
        "rule": "元音 + r 被 r 拉住，读卷舌音 /ɑr/ /ɔr/ /ɜr/",
        "example": "car, for, bird"
      }
    ],
    "forms": {
      "plural": "squirrels"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "I draw a squirrel on the craft table. 我在手工桌上画了松鼠。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🐿️",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "zoo",
    "w": "zoo",
    "emoji": "📘",
    "level": "幼儿园",
    "freq": "高频",
    "src": [
      "PEP三上·Unit 4 We love animals"
    ],
    "senses": [
      {
        "pos": "n.",
        "cn": "动物园",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "zoo"
    ],
    "ipaUk": "/zu/",
    "ipaUs": "/zu/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/zu/ (英) /zu/ (美)",
    "phonicsRules": [
      {
        "id": "oo",
        "rule": "oo 读 /uː/ 或 /ʊ/",
        "example": "oo"
      }
    ],
    "forms": {
      "plural": "zooes"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "Mum puts a zoo in my little kitchen. 妈妈把动物园放进我的小厨房。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📘",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "bread",
    "w": "bread",
    "emoji": "🍞",
    "level": "幼儿园",
    "freq": "高频",
    "src": [
      "PEP三上·Unit 5 Let us eat"
    ],
    "senses": [
      {
        "pos": "n.",
        "cn": "面包",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "bread"
    ],
    "ipaUk": "/bɹɛd/",
    "ipaUs": "/bɹɛd/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/bɹɛd/ (英) /bɹɛd/ (美)",
    "phonicsRules": [
      {
        "id": "ea",
        "rule": "ea 常读 /iː/ 或 /ɛ/",
        "example": "ea"
      }
    ],
    "forms": {
      "plural": "breads"
    },
    "formsMeta": {
      "countability": "不可数名词（通常没有复数）",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "The cat plays with my bread. 小猫在玩我的面包。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🍞",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "juice",
    "w": "juice",
    "emoji": "🧃",
    "level": "幼儿园",
    "freq": "高频",
    "src": [
      "PEP三上·Unit 5 Let us eat"
    ],
    "senses": [
      {
        "pos": "n.",
        "cn": "果汁",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "juice"
    ],
    "ipaUk": "/dʒus/",
    "ipaUs": "/dʒus/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/dʒus/ (英) /dʒus/ (美)",
    "phonicsRules": [
      {
        "id": "magic-e",
        "rule": "词尾不发音的 e（magic e）让前面的元音读字母本音",
        "example": "cake, bike, note"
      },
      {
        "id": "soft-c",
        "rule": "c 在 e/i/y 前读 /s/，其他读 /k/",
        "example": "city, cent, cat"
      }
    ],
    "forms": {
      "plural": "juices"
    },
    "formsMeta": {
      "countability": "不可数名词（通常没有复数）",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "The cat plays with my juice. 小猫在玩我的果汁。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🧃",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "water",
    "w": "water",
    "emoji": "💧",
    "level": "幼儿园",
    "freq": "高频",
    "src": [
      "PEP三上·Unit 5 Let us eat"
    ],
    "senses": [
      {
        "pos": "n.",
        "cn": "水",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "wa",
      "ter"
    ],
    "ipaUk": "/ˈwɔtə/",
    "ipaUs": "/ˈwɔtɚ/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/ˈwɔtə/ (英) /ˈwɔtɚ/ (美)",
    "phonicsRules": [
      {
        "id": "r-controlled",
        "rule": "元音 + r 被 r 拉住，读卷舌音 /ɑr/ /ɔr/ /ɜr/",
        "example": "car, for, bird"
      }
    ],
    "forms": {
      "plural": "waters"
    },
    "formsMeta": {
      "countability": "不可数名词（通常没有复数）",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "The cat plays with my water. 小猫在玩我的水。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "💧",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "cake",
    "w": "cake",
    "emoji": "🍰",
    "level": "幼儿园",
    "freq": "高频",
    "src": [
      "PEP三上·Unit 5 Let us eat"
    ],
    "senses": [
      {
        "pos": "n.",
        "cn": "蛋糕",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "cake"
    ],
    "ipaUk": "/keɪk/",
    "ipaUs": "/keɪk/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/keɪk/ (英) /keɪk/ (美)",
    "phonicsRules": [
      {
        "id": "magic-e",
        "rule": "词尾不发音的 e（magic e）让前面的元音读字母本音",
        "example": "cake, bike, note"
      }
    ],
    "forms": {
      "plural": "cakes"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "I draw a cake on the craft table. 我在手工桌上画了蛋糕。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🍰",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "fish",
    "w": "fish",
    "emoji": "🐟",
    "level": "幼儿园",
    "freq": "高频",
    "src": [
      "PEP三上·Unit 5 Let us eat"
    ],
    "senses": [
      {
        "pos": "n.",
        "cn": "鱼；鱼肉",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "fish"
    ],
    "ipaUk": "/fɪʃ/",
    "ipaUs": "/fɪʃ/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/fɪʃ/ (英) /fɪʃ/ (美)",
    "phonicsRules": [
      {
        "id": "sh",
        "rule": "sh 读 /ʃ/",
        "example": "fi-sh, sh-ip"
      }
    ],
    "forms": {
      "plural": "fish"
    },
    "formsMeta": {
      "pluralType": "不规则复数",
      "pluralRule": "不规则变化，需单独记忆"
    },
    "phrases": [],
    "sent": "I draw a fish on the craft table. 我在手工桌上画了鱼；鱼肉。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🐟",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "rice",
    "w": "rice",
    "emoji": "🍚",
    "level": "幼儿园",
    "freq": "高频",
    "src": [
      "PEP三上·Unit 5 Let us eat"
    ],
    "senses": [
      {
        "pos": "n.",
        "cn": "米饭",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "rice"
    ],
    "ipaUk": "/ɹaɪs/",
    "ipaUs": "/ɹaɪs/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/ɹaɪs/ (英) /ɹaɪs/ (美)",
    "phonicsRules": [
      {
        "id": "magic-e",
        "rule": "词尾不发音的 e（magic e）让前面的元音读字母本音",
        "example": "cake, bike, note"
      },
      {
        "id": "soft-c",
        "rule": "c 在 e/i/y 前读 /s/，其他读 /k/",
        "example": "city, cent, cat"
      }
    ],
    "forms": {
      "plural": "rices"
    },
    "formsMeta": {
      "countability": "不可数名词（通常没有复数）",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "I draw a rice on the craft table. 我在手工桌上画了米饭。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🍚",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "hungry",
    "w": "hungry",
    "emoji": "📘",
    "level": "幼儿园",
    "freq": "高频",
    "src": [
      "PEP三上·Unit 5 Let us eat"
    ],
    "senses": [
      {
        "pos": "adj.",
        "cn": "饿的",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "hun",
      "gry"
    ],
    "ipaUk": "/ˈhʌŋɡɹi/",
    "ipaUs": "/ˈhʌŋɡɹi/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/ˈhʌŋɡɹi/ (英) /ˈhʌŋɡɹi/ (美)",
    "phonicsRules": [
      {
        "id": "ng",
        "rule": "ng 读 /ŋ/",
        "example": "si-ng, lo-ng"
      }
    ],
    "forms": {
      "comp": "more hungry",
      "sup": "most hungry"
    },
    "formsMeta": {
      "compRule": "长形容词用 more / most"
    },
    "phrases": [],
    "sent": "I learn the word hungry today. 今天我学了 hungry，意思是「饿的」。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📘",
    "anim": {
      "kind": "pulse",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-pulse"
    }
  },
  {
    "id": "one",
    "w": "one",
    "emoji": "📘",
    "level": "幼儿园",
    "freq": "高频",
    "src": [
      "PEP三上·Unit 6 Happy birthday"
    ],
    "senses": [
      {
        "pos": "num.",
        "cn": "一",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "one"
    ],
    "ipaUk": "/wʌn/",
    "ipaUs": "/wʌn/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/wʌn/ (英) /wʌn/ (美)",
    "phonicsRules": [
      {
        "id": "closed",
        "rule": "闭音节：元音被辅音关住，读短音（a /æ/, e /ɛ/, i /ɪ/, o /ɒ/, u /ʌ/）",
        "example": "cat, bed, pig, dog, cup"
      }
    ],
    "forms": {
      "plural": "ones"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "I learn the word one today. 今天我学了 one，意思是「一」。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📘",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "two",
    "w": "two",
    "emoji": "📘",
    "level": "幼儿园",
    "freq": "高频",
    "src": [
      "PEP三上·Unit 6 Happy birthday"
    ],
    "senses": [
      {
        "pos": "num.",
        "cn": "二",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "two"
    ],
    "ipaUk": "/tu/",
    "ipaUs": "/tu/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/tu/ (英) /tu/ (美)",
    "phonicsRules": [
      {
        "id": "closed",
        "rule": "闭音节：元音被辅音关住，读短音（a /æ/, e /ɛ/, i /ɪ/, o /ɒ/, u /ʌ/）",
        "example": "cat, bed, pig, dog, cup"
      }
    ],
    "forms": {
      "plural": "twoes"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "I learn the word two today. 今天我学了 two，意思是「二」。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📘",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "three",
    "w": "three",
    "emoji": "📘",
    "level": "幼儿园",
    "freq": "高频",
    "src": [
      "PEP三上·Unit 6 Happy birthday"
    ],
    "senses": [
      {
        "pos": "num.",
        "cn": "三",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "three"
    ],
    "ipaUk": "/θɹi/",
    "ipaUs": "/θɹi/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/θɹi/ (英) /θɹi/ (美)",
    "phonicsRules": [
      {
        "id": "th",
        "rule": "th 读 /θ/ 或 /ð/",
        "example": "th-in, th-is"
      },
      {
        "id": "ee",
        "rule": "ee 读长音 /iː/",
        "example": "ee"
      }
    ],
    "forms": {
      "plural": "threes"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "I learn the word three today. 今天我学了 three，意思是「三」。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📘",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "four",
    "w": "four",
    "emoji": "📘",
    "level": "幼儿园",
    "freq": "高频",
    "src": [
      "PEP三上·Unit 6 Happy birthday"
    ],
    "senses": [
      {
        "pos": "num.",
        "cn": "四",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "four"
    ],
    "ipaUk": "/fɔː/",
    "ipaUs": "/fɔɹ/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/fɔː/ (英) /fɔɹ/ (美)",
    "phonicsRules": [
      {
        "id": "r-controlled",
        "rule": "元音 + r 被 r 拉住，读卷舌音 /ɑr/ /ɔr/ /ɜr/",
        "example": "car, for, bird"
      },
      {
        "id": "ou",
        "rule": "ou 常读 /aʊ/",
        "example": "ou"
      }
    ],
    "forms": {
      "plural": "fours"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "I learn the word four today. 今天我学了 four，意思是「四」。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📘",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "five",
    "w": "five",
    "emoji": "📘",
    "level": "幼儿园",
    "freq": "高频",
    "src": [
      "PEP三上·Unit 6 Happy birthday"
    ],
    "senses": [
      {
        "pos": "num.",
        "cn": "五",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "five"
    ],
    "ipaUk": "/faɪv/",
    "ipaUs": "/faɪv/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/faɪv/ (英) /faɪv/ (美)",
    "phonicsRules": [
      {
        "id": "magic-e",
        "rule": "词尾不发音的 e（magic e）让前面的元音读字母本音",
        "example": "cake, bike, note"
      }
    ],
    "forms": {
      "plural": "fives"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "I learn the word five today. 今天我学了 five，意思是「五」。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📘",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "six",
    "w": "six",
    "emoji": "📘",
    "level": "幼儿园",
    "freq": "高频",
    "src": [
      "PEP三上·Unit 6 Happy birthday"
    ],
    "senses": [
      {
        "pos": "num.",
        "cn": "六",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "six"
    ],
    "ipaUk": "/sɪks/",
    "ipaUs": "/sɪks/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/sɪks/ (英) /sɪks/ (美)",
    "phonicsRules": [
      {
        "id": "closed",
        "rule": "闭音节：元音被辅音关住，读短音（a /æ/, e /ɛ/, i /ɪ/, o /ɒ/, u /ʌ/）",
        "example": "cat, bed, pig, dog, cup"
      }
    ],
    "forms": {
      "plural": "sixes"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "I learn the word six today. 今天我学了 six，意思是「六」。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📘",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "seven",
    "w": "seven",
    "emoji": "📘",
    "level": "幼儿园",
    "freq": "高频",
    "src": [
      "PEP三上·Unit 6 Happy birthday"
    ],
    "senses": [
      {
        "pos": "num.",
        "cn": "七",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "sev",
      "en"
    ],
    "ipaUk": "/ˈsɛvən/",
    "ipaUs": "/ˈsɛvən/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/ˈsɛvən/ (英) /ˈsɛvən/ (美)",
    "phonicsRules": [
      {
        "id": "closed",
        "rule": "闭音节：元音被辅音关住，读短音（a /æ/, e /ɛ/, i /ɪ/, o /ɒ/, u /ʌ/）",
        "example": "cat, bed, pig, dog, cup"
      }
    ],
    "forms": {
      "plural": "sevens"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "I learn the word seven today. 今天我学了 seven，意思是「七」。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📘",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "eight",
    "w": "eight",
    "emoji": "📘",
    "level": "幼儿园",
    "freq": "高频",
    "src": [
      "PEP三上·Unit 6 Happy birthday"
    ],
    "senses": [
      {
        "pos": "num.",
        "cn": "八",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "eight"
    ],
    "ipaUk": "/eɪt/",
    "ipaUs": "/eɪt/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/eɪt/ (英) /eɪt/ (美)",
    "phonicsRules": [
      {
        "id": "closed",
        "rule": "闭音节：元音被辅音关住，读短音（a /æ/, e /ɛ/, i /ɪ/, o /ɒ/, u /ʌ/）",
        "example": "cat, bed, pig, dog, cup"
      }
    ],
    "forms": {
      "plural": "eights"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "I learn the word eight today. 今天我学了 eight，意思是「八」。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📘",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "nine",
    "w": "nine",
    "emoji": "📘",
    "level": "幼儿园",
    "freq": "高频",
    "src": [
      "PEP三上·Unit 6 Happy birthday"
    ],
    "senses": [
      {
        "pos": "num.",
        "cn": "九",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "nine"
    ],
    "ipaUk": "/naɪn/",
    "ipaUs": "/naɪn/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/naɪn/ (英) /naɪn/ (美)",
    "phonicsRules": [
      {
        "id": "magic-e",
        "rule": "词尾不发音的 e（magic e）让前面的元音读字母本音",
        "example": "cake, bike, note"
      }
    ],
    "forms": {
      "plural": "nines"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "I learn the word nine today. 今天我学了 nine，意思是「九」。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📘",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "ten",
    "w": "ten",
    "emoji": "📘",
    "level": "幼儿园",
    "freq": "高频",
    "src": [
      "PEP三上·Unit 6 Happy birthday"
    ],
    "senses": [
      {
        "pos": "num.",
        "cn": "十",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "ten"
    ],
    "ipaUk": "/tɛn/",
    "ipaUs": "/tɛn/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/tɛn/ (英) /tɛn/ (美)",
    "phonicsRules": [
      {
        "id": "closed",
        "rule": "闭音节：元音被辅音关住，读短音（a /æ/, e /ɛ/, i /ɪ/, o /ɒ/, u /ʌ/）",
        "example": "cat, bed, pig, dog, cup"
      }
    ],
    "forms": {
      "plural": "tens"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "I learn the word ten today. 今天我学了 ten，意思是「十」。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📘",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "doll",
    "w": "doll",
    "emoji": "🧸",
    "level": "幼儿园",
    "freq": "高频",
    "src": [
      "PEP三上·Unit 6 Happy birthday"
    ],
    "senses": [
      {
        "pos": "n.",
        "cn": "洋娃娃",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "doll"
    ],
    "ipaUk": "/dɑl/",
    "ipaUs": "/dɑl/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/dɑl/ (英) /dɑl/ (美)",
    "phonicsRules": [
      {
        "id": "closed",
        "rule": "闭音节：元音被辅音关住，读短音（a /æ/, e /ɛ/, i /ɪ/, o /ɒ/, u /ʌ/）",
        "example": "cat, bed, pig, dog, cup"
      }
    ],
    "forms": {
      "plural": "dolls"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "I draw a doll on the craft table. 我在手工桌上画了洋娃娃。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🧸",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "boat",
    "w": "boat",
    "emoji": "⛵",
    "level": "幼儿园",
    "freq": "高频",
    "src": [
      "PEP三上·Unit 6 Happy birthday"
    ],
    "senses": [
      {
        "pos": "n.",
        "cn": "小船",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "boat"
    ],
    "ipaUk": "/bəʊt/",
    "ipaUs": "/boʊt/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/bəʊt/ (英) /boʊt/ (美)",
    "phonicsRules": [
      {
        "id": "oa",
        "rule": "oa 读 /oʊ/",
        "example": "oa"
      }
    ],
    "forms": {
      "plural": "boats"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "I draw a boat on the craft table. 我在手工桌上画了小船。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "⛵",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "balloon",
    "w": "balloon",
    "emoji": "🎈",
    "level": "幼儿园",
    "freq": "高频",
    "src": [
      "PEP三上·Unit 6 Happy birthday"
    ],
    "senses": [
      {
        "pos": "n.",
        "cn": "气球",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "bal",
      "loon"
    ],
    "ipaUk": "/bəˈlun/",
    "ipaUs": "/bəˈlun/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "第二音节重读",
    "ipa": "/bəˈlun/ (英) /bəˈlun/ (美)",
    "phonicsRules": [
      {
        "id": "oo",
        "rule": "oo 读 /uː/ 或 /ʊ/",
        "example": "oo"
      }
    ],
    "forms": {
      "plural": "balloons"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "Mum puts a balloon in my little kitchen. 妈妈把气球放进我的小厨房。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🎈",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "car",
    "w": "car",
    "emoji": "🚗",
    "level": "幼儿园",
    "freq": "高频",
    "src": [
      "PEP三上·Unit 6 Happy birthday"
    ],
    "senses": [
      {
        "pos": "n.",
        "cn": "小汽车",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "car"
    ],
    "ipaUk": "/kɑː/",
    "ipaUs": "/kɑɹ/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/kɑː/ (英) /kɑɹ/ (美)",
    "phonicsRules": [
      {
        "id": "r-controlled",
        "rule": "元音 + r 被 r 拉住，读卷舌音 /ɑr/ /ɔr/ /ɜr/",
        "example": "car, for, bird"
      }
    ],
    "forms": {
      "plural": "cars"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "Mum puts a car in my little kitchen. 妈妈把小汽车放进我的小厨房。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🚗",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "plane",
    "w": "plane",
    "emoji": "✈️",
    "level": "幼儿园",
    "freq": "高频",
    "src": [
      "PEP三上·Unit 6 Happy birthday"
    ],
    "senses": [
      {
        "pos": "n.",
        "cn": "飞机",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "plane"
    ],
    "ipaUk": "/pleɪn/",
    "ipaUs": "/pleɪn/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/pleɪn/ (英) /pleɪn/ (美)",
    "phonicsRules": [
      {
        "id": "magic-e",
        "rule": "词尾不发音的 e（magic e）让前面的元音读字母本音",
        "example": "cake, bike, note"
      }
    ],
    "forms": {
      "plural": "planes"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "The cat plays with my plane. 小猫在玩我的飞机。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "✈️",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "kite",
    "w": "kite",
    "emoji": "🪁",
    "level": "幼儿园",
    "freq": "高频",
    "src": [
      "PEP三上·Unit 6 Happy birthday"
    ],
    "senses": [
      {
        "pos": "n.",
        "cn": "风筝",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "kite"
    ],
    "ipaUk": "/kaɪt/",
    "ipaUs": "/kaɪt/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/kaɪt/ (英) /kaɪt/ (美)",
    "phonicsRules": [
      {
        "id": "magic-e",
        "rule": "词尾不发音的 e（magic e）让前面的元音读字母本音",
        "example": "cake, bike, note"
      }
    ],
    "forms": {
      "plural": "kites"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "I draw a kite on the craft table. 我在手工桌上画了风筝。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🪁",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "gift",
    "w": "gift",
    "emoji": "🎁",
    "level": "幼儿园",
    "freq": "高频",
    "src": [
      "PEP三上·Unit 6 Happy birthday"
    ],
    "senses": [
      {
        "pos": "n.",
        "cn": "礼物",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "gift"
    ],
    "ipaUk": "/ɡɪft/",
    "ipaUs": "/ɡɪft/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/ɡɪft/ (英) /ɡɪft/ (美)",
    "phonicsRules": [
      {
        "id": "soft-g",
        "rule": "g 在 e/i/y 前常读 /dʒ/，其他读 /ɡ/",
        "example": "gym, page, go"
      }
    ],
    "forms": {
      "plural": "gifts"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "I learn the word gift today. 今天我学了 gift，意思是「礼物」。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🎁",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "birthday",
    "w": "birthday",
    "emoji": "🎂",
    "level": "幼儿园",
    "freq": "高频",
    "src": [
      "PEP三上·Unit 6 Happy birthday"
    ],
    "senses": [
      {
        "pos": "n.",
        "cn": "生日",
        "note": "",
        "chain": "本义 → 引申义"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "birth(出生) + day(日子) → 出生的那一天 → 生日",
    "formation": "复合词（词 + 词）",
    "logic": "出生的那一天 → 生日",
    "parts": [],
    "etymologyStatus": "真实合成：由两个已有单词拼起来，合成逻辑可查；不涉及拉丁/希腊词根。",
    "syllables": [
      "birth",
      "day"
    ],
    "ipaUk": "/ˈbɜːθˌdeɪ/",
    "ipaUs": "/ˈbɝθˌdeɪ/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/ˈbɜːθˌdeɪ/ (英) /ˈbɝθˌdeɪ/ (美)",
    "phonicsRules": [
      {
        "id": "th",
        "rule": "th 读 /θ/ 或 /ð/",
        "example": "th-in, th-is"
      },
      {
        "id": "r-controlled",
        "rule": "元音 + r 被 r 拉住，读卷舌音 /ɑr/ /ɔr/ /ɜr/",
        "example": "car, for, bird"
      },
      {
        "id": "ay",
        "rule": "ay 在词尾读 /eɪ/",
        "example": "ay"
      }
    ],
    "forms": {
      "plural": "birthdays"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "I learn the word birthday today. 今天我学了 birthday，意思是「生日」。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🎂",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "happy",
    "w": "happy",
    "emoji": "😊",
    "level": "幼儿园",
    "freq": "高频",
    "src": [
      "PEP三上·Unit 6 Happy birthday"
    ],
    "senses": [
      {
        "pos": "adj.",
        "cn": "快乐的",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "hap",
      "py"
    ],
    "ipaUk": "/ˈhæpi/",
    "ipaUs": "/ˈhæpi/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/ˈhæpi/ (英) /ˈhæpi/ (美)",
    "phonicsRules": [
      {
        "id": "closed",
        "rule": "闭音节：元音被辅音关住，读短音（a /æ/, e /ɛ/, i /ɪ/, o /ɒ/, u /ʌ/）",
        "example": "cat, bed, pig, dog, cup"
      }
    ],
    "forms": {
      "comp": "happyer",
      "sup": "happyest"
    },
    "formsMeta": {
      "compRule": "短形容词加 -er / -est"
    },
    "phrases": [],
    "sent": "I learn the word happy today. 今天我学了 happy，意思是「快乐的」。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "😊",
    "anim": {
      "kind": "glow",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-glow"
    }
  },
  {
    "id": "boy",
    "w": "boy",
    "emoji": "📘",
    "level": "小学",
    "freq": "高频",
    "src": [
      "PEP三下·Unit 1 Welcome back to school"
    ],
    "senses": [
      {
        "pos": "n.",
        "cn": "男孩",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "boy"
    ],
    "ipaUk": "/bɔɪ/",
    "ipaUs": "/bɔɪ/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/bɔɪ/ (英) /bɔɪ/ (美)",
    "phonicsRules": [
      {
        "id": "oy",
        "rule": "oy 在词尾读 /ɔɪ/",
        "example": "oy"
      }
    ],
    "forms": {
      "plural": "boys"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "Mum puts a boy in my little kitchen. 妈妈把男孩放进我的小厨房。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📘",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "girl",
    "w": "girl",
    "emoji": "📘",
    "level": "小学",
    "freq": "高频",
    "src": [
      "PEP三下·Unit 1 Welcome back to school"
    ],
    "senses": [
      {
        "pos": "n.",
        "cn": "女孩",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "girl"
    ],
    "ipaUk": "/ɡɜːl/",
    "ipaUs": "/ɡɝl/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/ɡɜːl/ (英) /ɡɝl/ (美)",
    "phonicsRules": [
      {
        "id": "r-controlled",
        "rule": "元音 + r 被 r 拉住，读卷舌音 /ɑr/ /ɔr/ /ɜr/",
        "example": "car, for, bird"
      },
      {
        "id": "soft-g",
        "rule": "g 在 e/i/y 前常读 /dʒ/，其他读 /ɡ/",
        "example": "gym, page, go"
      }
    ],
    "forms": {
      "plural": "girls"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "I draw a girl on the craft table. 我在手工桌上画了女孩。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📘",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "teacher",
    "w": "teacher",
    "emoji": "📘",
    "level": "小学",
    "freq": "高频",
    "src": [
      "PEP三下·Unit 1 Welcome back to school"
    ],
    "senses": [
      {
        "pos": "n.",
        "cn": "老师",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "teach",
      "er"
    ],
    "ipaUk": "/ˈtitʃə/",
    "ipaUs": "/ˈtitʃɚ/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/ˈtitʃə/ (英) /ˈtitʃɚ/ (美)",
    "phonicsRules": [
      {
        "id": "ch",
        "rule": "ch 常读 /tʃ/",
        "example": "ch-air, mu-ch"
      },
      {
        "id": "r-controlled",
        "rule": "元音 + r 被 r 拉住，读卷舌音 /ɑr/ /ɔr/ /ɜr/",
        "example": "car, for, bird"
      },
      {
        "id": "ea",
        "rule": "ea 常读 /iː/ 或 /ɛ/",
        "example": "ea"
      }
    ],
    "forms": {
      "plural": "teachers"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "Mum puts a teacher in my little kitchen. 妈妈把老师放进我的小厨房。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📘",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "student",
    "w": "student",
    "emoji": "📘",
    "level": "小学",
    "freq": "高频",
    "src": [
      "PEP三下·Unit 1 Welcome back to school"
    ],
    "senses": [
      {
        "pos": "n.",
        "cn": "学生",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "stu",
      "dent"
    ],
    "ipaUk": "/ˈstudənt/",
    "ipaUs": "/ˈstudənt/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/ˈstudənt/ (英) /ˈstudənt/ (美)",
    "phonicsRules": [
      {
        "id": "syllable",
        "rule": "先按音节切分，再逐节拼读；重音音节读得响一点、长一点",
        "example": "stu dent"
      }
    ],
    "forms": {
      "plural": "students"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "Mum puts a student in my little kitchen. 妈妈把学生放进我的小厨房。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📘",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "pupil",
    "w": "pupil",
    "emoji": "📘",
    "level": "小学",
    "freq": "高频",
    "src": [
      "PEP三下·Unit 1 Welcome back to school"
    ],
    "senses": [
      {
        "pos": "n.",
        "cn": "小学生",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "pupil"
    ],
    "ipaUk": "/ˈpjupəl/",
    "ipaUs": "/ˈpjupəl/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/ˈpjupəl/ (英) /ˈpjupəl/ (美)",
    "phonicsRules": [
      {
        "id": "closed",
        "rule": "闭音节：元音被辅音关住，读短音（a /æ/, e /ɛ/, i /ɪ/, o /ɒ/, u /ʌ/）",
        "example": "cat, bed, pig, dog, cup"
      }
    ],
    "forms": {
      "plural": "pupils"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "The cat plays with my pupil. 小猫在玩我的小学生。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📘",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "friend",
    "w": "friend",
    "emoji": "📘",
    "level": "小学",
    "freq": "高频",
    "src": [
      "PEP三下·Unit 1 Welcome back to school"
    ],
    "senses": [
      {
        "pos": "n.",
        "cn": "朋友",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "friend"
    ],
    "ipaUk": "/fɹɛnd/",
    "ipaUs": "/fɹɛnd/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/fɹɛnd/ (英) /fɹɛnd/ (美)",
    "phonicsRules": [
      {
        "id": "syllable",
        "rule": "先按音节切分，再逐节拼读；重音音节读得响一点、长一点",
        "example": "friend"
      }
    ],
    "forms": {
      "plural": "friends"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "I learn the word friend today. 今天我学了 friend，意思是「朋友」。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📘",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "today",
    "w": "today",
    "emoji": "📘",
    "level": "小学",
    "freq": "高频",
    "src": [
      "PEP三下·Unit 1 Welcome back to school"
    ],
    "senses": [
      {
        "pos": "n.",
        "cn": "今天",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "to",
      "day"
    ],
    "ipaUk": "/təˈdeɪ/",
    "ipaUs": "/təˈdeɪ/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "第二音节重读",
    "ipa": "/təˈdeɪ/ (英) /təˈdeɪ/ (美)",
    "phonicsRules": [
      {
        "id": "ay",
        "rule": "ay 在词尾读 /eɪ/",
        "example": "ay"
      }
    ],
    "forms": {
      "plural": "todays"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "I learn the word today today. 今天我学了 today，意思是「今天」。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📘",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "new",
    "w": "new",
    "emoji": "📘",
    "level": "小学",
    "freq": "高频",
    "src": [
      "PEP三下·Unit 1 Welcome back to school"
    ],
    "senses": [
      {
        "pos": "adj.",
        "cn": "新的",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "new"
    ],
    "ipaUk": "/nu/",
    "ipaUs": "/nu/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/nu/ (英) /nu/ (美)",
    "phonicsRules": [
      {
        "id": "closed",
        "rule": "闭音节：元音被辅音关住，读短音（a /æ/, e /ɛ/, i /ɪ/, o /ɒ/, u /ʌ/）",
        "example": "cat, bed, pig, dog, cup"
      }
    ],
    "forms": {
      "comp": "newer",
      "sup": "newest"
    },
    "formsMeta": {
      "compRule": "短形容词加 -er / -est"
    },
    "phrases": [],
    "sent": "I learn the word new today. 今天我学了 new，意思是「新的」。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📘",
    "anim": {
      "kind": "pulse",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-pulse"
    }
  },
  {
    "id": "China",
    "w": "China",
    "emoji": "📘",
    "level": "小学",
    "freq": "高频",
    "src": [
      "PEP三下·Unit 1 Welcome back to school"
    ],
    "senses": [
      {
        "pos": "n.",
        "cn": "中国",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "Chi",
      "na"
    ],
    "ipaUk": "/ˈtʃaɪnə/",
    "ipaUs": "/ˈtʃaɪnə/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/ˈtʃaɪnə/ (英) /ˈtʃaɪnə/ (美)",
    "phonicsRules": [
      {
        "id": "ch",
        "rule": "ch 常读 /tʃ/",
        "example": "ch-air, mu-ch"
      }
    ],
    "forms": {
      "plural": "Chinas"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "The cat plays with my China. 小猫在玩我的中国。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📘",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "Canada",
    "w": "Canada",
    "emoji": "📘",
    "level": "小学",
    "freq": "高频",
    "src": [
      "PEP三下·Unit 1 Welcome back to school"
    ],
    "senses": [
      {
        "pos": "n.",
        "cn": "加拿大",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "Cana",
      "da"
    ],
    "ipaUk": "/ˈkænədə/",
    "ipaUs": "/ˈkænədə/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/ˈkænədə/ (英) /ˈkænədə/ (美)",
    "phonicsRules": [
      {
        "id": "syllable",
        "rule": "先按音节切分，再逐节拼读；重音音节读得响一点、长一点",
        "example": "cana da"
      }
    ],
    "forms": {
      "plural": "Canadas"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "We buy a Canada at the supermarket. 我们在超市买了加拿大。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📘",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "where",
    "w": "where",
    "emoji": "📘",
    "level": "小学",
    "freq": "高频",
    "src": [
      "PEP三下·Unit 1 Welcome back to school"
    ],
    "senses": [
      {
        "pos": "adv.",
        "cn": "哪里",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "where"
    ],
    "ipaUk": "/wɛɹ/",
    "ipaUs": "/wɛɹ/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/wɛɹ/ (英) /wɛɹ/ (美)",
    "phonicsRules": [
      {
        "id": "magic-e",
        "rule": "词尾不发音的 e（magic e）让前面的元音读字母本音",
        "example": "cake, bike, note"
      },
      {
        "id": "r-controlled",
        "rule": "元音 + r 被 r 拉住，读卷舌音 /ɑr/ /ɔr/ /ɜr/",
        "example": "car, for, bird"
      }
    ],
    "forms": {},
    "formsMeta": {},
    "phrases": [],
    "sent": "I learn the word where today. 今天我学了 where，意思是「哪里」。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📘",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "father",
    "w": "father",
    "emoji": "📘",
    "level": "小学",
    "freq": "高频",
    "src": [
      "PEP三下·Unit 2 My family"
    ],
    "senses": [
      {
        "pos": "n.",
        "cn": "爸爸",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "fa",
      "ther"
    ],
    "ipaUk": "/ˈfɑðə/",
    "ipaUs": "/ˈfɑðɚ/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/ˈfɑðə/ (英) /ˈfɑðɚ/ (美)",
    "phonicsRules": [
      {
        "id": "th",
        "rule": "th 读 /θ/ 或 /ð/",
        "example": "th-in, th-is"
      },
      {
        "id": "r-controlled",
        "rule": "元音 + r 被 r 拉住，读卷舌音 /ɑr/ /ɔr/ /ɜr/",
        "example": "car, for, bird"
      }
    ],
    "forms": {
      "plural": "fathers"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "We buy a father at the supermarket. 我们在超市买了爸爸。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📘",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "mother",
    "w": "mother",
    "emoji": "📘",
    "level": "小学",
    "freq": "高频",
    "src": [
      "PEP三下·Unit 2 My family"
    ],
    "senses": [
      {
        "pos": "n.",
        "cn": "妈妈",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "moth",
      "er"
    ],
    "ipaUk": "/ˈmʌðə/",
    "ipaUs": "/ˈmʌðɚ/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/ˈmʌðə/ (英) /ˈmʌðɚ/ (美)",
    "phonicsRules": [
      {
        "id": "th",
        "rule": "th 读 /θ/ 或 /ð/",
        "example": "th-in, th-is"
      },
      {
        "id": "r-controlled",
        "rule": "元音 + r 被 r 拉住，读卷舌音 /ɑr/ /ɔr/ /ɜr/",
        "example": "car, for, bird"
      }
    ],
    "forms": {
      "plural": "mothers"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "We buy a mother at the supermarket. 我们在超市买了妈妈。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📘",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "grandfather",
    "w": "grandfather",
    "emoji": "📘",
    "level": "小学",
    "freq": "高频",
    "src": [
      "PEP三下·Unit 2 My family"
    ],
    "senses": [
      {
        "pos": "n.",
        "cn": "爷爷；外公",
        "note": "",
        "chain": "本义 → 引申义"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "grand(隔一辈的) + father(爸爸) → 隔了一辈的爸爸 → 爷爷/外公",
    "formation": "复合词（词 + 词）",
    "logic": "隔了一辈的爸爸 → 爷爷/外公",
    "parts": [],
    "etymologyStatus": "真实合成：由两个已有单词拼起来，合成逻辑可查；不涉及拉丁/希腊词根。",
    "syllables": [
      "grand",
      "fa",
      "ther"
    ],
    "ipaUk": "/ˈɡɹændˌfɑðə/",
    "ipaUs": "/ˈɡɹændˌfɑðɚ/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/ˈɡɹændˌfɑðə/ (英) /ˈɡɹændˌfɑðɚ/ (美)",
    "phonicsRules": [
      {
        "id": "th",
        "rule": "th 读 /θ/ 或 /ð/",
        "example": "th-in, th-is"
      },
      {
        "id": "r-controlled",
        "rule": "元音 + r 被 r 拉住，读卷舌音 /ɑr/ /ɔr/ /ɜr/",
        "example": "car, for, bird"
      }
    ],
    "forms": {
      "plural": "grandfathers"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "Mum puts a grandfather in my little kitchen. 妈妈把爷爷；外公放进我的小厨房。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📘",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "grandmother",
    "w": "grandmother",
    "emoji": "📘",
    "level": "小学",
    "freq": "高频",
    "src": [
      "PEP三下·Unit 2 My family"
    ],
    "senses": [
      {
        "pos": "n.",
        "cn": "奶奶；外婆",
        "note": "",
        "chain": "本义 → 引申义"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "grand(隔一辈的) + mother(妈妈) → 隔了一辈的妈妈 → 奶奶/外婆",
    "formation": "复合词（词 + 词）",
    "logic": "隔了一辈的妈妈 → 奶奶/外婆",
    "parts": [],
    "etymologyStatus": "真实合成：由两个已有单词拼起来，合成逻辑可查；不涉及拉丁/希腊词根。",
    "syllables": [
      "grand",
      "moth",
      "er"
    ],
    "ipaUk": "/ˈɡɹændˌmʌðə/",
    "ipaUs": "/ˈɡɹændˌmʌðɚ/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/ˈɡɹændˌmʌðə/ (英) /ˈɡɹændˌmʌðɚ/ (美)",
    "phonicsRules": [
      {
        "id": "th",
        "rule": "th 读 /θ/ 或 /ð/",
        "example": "th-in, th-is"
      },
      {
        "id": "r-controlled",
        "rule": "元音 + r 被 r 拉住，读卷舌音 /ɑr/ /ɔr/ /ɜr/",
        "example": "car, for, bird"
      }
    ],
    "forms": {
      "plural": "grandmothers"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "Mum puts a grandmother in my little kitchen. 妈妈把奶奶；外婆放进我的小厨房。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📘",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "brother",
    "w": "brother",
    "emoji": "📘",
    "level": "小学",
    "freq": "高频",
    "src": [
      "PEP三下·Unit 2 My family"
    ],
    "senses": [
      {
        "pos": "n.",
        "cn": "兄弟",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "broth",
      "er"
    ],
    "ipaUk": "/ˈbɹʌðə/",
    "ipaUs": "/ˈbɹʌðɚ/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/ˈbɹʌðə/ (英) /ˈbɹʌðɚ/ (美)",
    "phonicsRules": [
      {
        "id": "th",
        "rule": "th 读 /θ/ 或 /ð/",
        "example": "th-in, th-is"
      },
      {
        "id": "r-controlled",
        "rule": "元音 + r 被 r 拉住，读卷舌音 /ɑr/ /ɔr/ /ɜr/",
        "example": "car, for, bird"
      }
    ],
    "forms": {
      "plural": "brothers"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "Mum puts a brother in my little kitchen. 妈妈把兄弟放进我的小厨房。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📘",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "sister",
    "w": "sister",
    "emoji": "📘",
    "level": "小学",
    "freq": "高频",
    "src": [
      "PEP三下·Unit 2 My family"
    ],
    "senses": [
      {
        "pos": "n.",
        "cn": "姐妹",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "sis",
      "ter"
    ],
    "ipaUk": "/ˈsɪstə/",
    "ipaUs": "/ˈsɪstɚ/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/ˈsɪstə/ (英) /ˈsɪstɚ/ (美)",
    "phonicsRules": [
      {
        "id": "r-controlled",
        "rule": "元音 + r 被 r 拉住，读卷舌音 /ɑr/ /ɔr/ /ɜr/",
        "example": "car, for, bird"
      }
    ],
    "forms": {
      "plural": "sisters"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "We buy a sister at the supermarket. 我们在超市买了姐妹。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📘",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "man",
    "w": "man",
    "emoji": "📘",
    "level": "小学",
    "freq": "高频",
    "src": [
      "PEP三下·Unit 2 My family"
    ],
    "senses": [
      {
        "pos": "n.",
        "cn": "男人",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "man"
    ],
    "ipaUk": "/mæn/",
    "ipaUs": "/mæn/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/mæn/ (英) /mæn/ (美)",
    "phonicsRules": [
      {
        "id": "closed",
        "rule": "闭音节：元音被辅音关住，读短音（a /æ/, e /ɛ/, i /ɪ/, o /ɒ/, u /ʌ/）",
        "example": "cat, bed, pig, dog, cup"
      }
    ],
    "forms": {
      "plural": "men"
    },
    "formsMeta": {
      "pluralType": "不规则复数",
      "pluralRule": "不规则变化，需单独记忆"
    },
    "phrases": [],
    "sent": "Mum puts a man in my little kitchen. 妈妈把男人放进我的小厨房。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📘",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "woman",
    "w": "woman",
    "emoji": "📘",
    "level": "小学",
    "freq": "高频",
    "src": [
      "PEP三下·Unit 2 My family"
    ],
    "senses": [
      {
        "pos": "n.",
        "cn": "女人",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "wom",
      "an"
    ],
    "ipaUk": "/ˈwʊmən/",
    "ipaUs": "/ˈwʊmən/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/ˈwʊmən/ (英) /ˈwʊmən/ (美)",
    "phonicsRules": [
      {
        "id": "closed",
        "rule": "闭音节：元音被辅音关住，读短音（a /æ/, e /ɛ/, i /ɪ/, o /ɒ/, u /ʌ/）",
        "example": "cat, bed, pig, dog, cup"
      }
    ],
    "forms": {
      "plural": "women"
    },
    "formsMeta": {
      "pluralType": "不规则复数",
      "pluralRule": "不规则变化，需单独记忆"
    },
    "phrases": [],
    "sent": "The cat plays with my woman. 小猫在玩我的女人。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📘",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "who",
    "w": "who",
    "emoji": "📘",
    "level": "小学",
    "freq": "高频",
    "src": [
      "PEP三下·Unit 2 My family"
    ],
    "senses": [
      {
        "pos": "pron.",
        "cn": "谁",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "who"
    ],
    "ipaUk": "/hu/",
    "ipaUs": "/hu/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/hu/ (英) /hu/ (美)",
    "phonicsRules": [
      {
        "id": "closed",
        "rule": "闭音节：元音被辅音关住，读短音（a /æ/, e /ɛ/, i /ɪ/, o /ɒ/, u /ʌ/）",
        "example": "cat, bed, pig, dog, cup"
      }
    ],
    "forms": {},
    "formsMeta": {},
    "phrases": [],
    "sent": "I learn the word who today. 今天我学了 who，意思是「谁」。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📘",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "tall",
    "w": "tall",
    "emoji": "📘",
    "level": "小学",
    "freq": "高频",
    "src": [
      "PEP三下·Unit 3 At the zoo"
    ],
    "senses": [
      {
        "pos": "adj.",
        "cn": "高的",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "tall"
    ],
    "ipaUk": "/tɔl/",
    "ipaUs": "/tɔl/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/tɔl/ (英) /tɔl/ (美)",
    "phonicsRules": [
      {
        "id": "closed",
        "rule": "闭音节：元音被辅音关住，读短音（a /æ/, e /ɛ/, i /ɪ/, o /ɒ/, u /ʌ/）",
        "example": "cat, bed, pig, dog, cup"
      }
    ],
    "forms": {
      "comp": "taller",
      "sup": "tallest"
    },
    "formsMeta": {
      "compRule": "短形容词加 -er / -est"
    },
    "phrases": [],
    "sent": "My tall little box is on the desk. 我的高的小盒子在书桌上。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📘",
    "anim": {
      "kind": "pulse",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-pulse"
    }
  },
  {
    "id": "short",
    "w": "short",
    "emoji": "📘",
    "level": "小学",
    "freq": "高频",
    "src": [
      "PEP三下·Unit 3 At the zoo"
    ],
    "senses": [
      {
        "pos": "adj.",
        "cn": "矮的；短的",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "short"
    ],
    "ipaUk": "/ʃɔːt/",
    "ipaUs": "/ʃɔɹt/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/ʃɔːt/ (英) /ʃɔɹt/ (美)",
    "phonicsRules": [
      {
        "id": "sh",
        "rule": "sh 读 /ʃ/",
        "example": "fi-sh, sh-ip"
      },
      {
        "id": "r-controlled",
        "rule": "元音 + r 被 r 拉住，读卷舌音 /ɑr/ /ɔr/ /ɜr/",
        "example": "car, for, bird"
      }
    ],
    "forms": {
      "comp": "shorter",
      "sup": "shortest"
    },
    "formsMeta": {
      "compRule": "短形容词加 -er / -est"
    },
    "phrases": [],
    "sent": "My short little box is on the desk. 我的矮的；短的小盒子在书桌上。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📘",
    "anim": {
      "kind": "pulse",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-pulse"
    }
  },
  {
    "id": "long",
    "w": "long",
    "emoji": "📘",
    "level": "小学",
    "freq": "高频",
    "src": [
      "PEP三下·Unit 3 At the zoo"
    ],
    "senses": [
      {
        "pos": "adj.",
        "cn": "长的",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "long"
    ],
    "ipaUk": "/lɔŋ/",
    "ipaUs": "/lɔŋ/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/lɔŋ/ (英) /lɔŋ/ (美)",
    "phonicsRules": [
      {
        "id": "ng",
        "rule": "ng 读 /ŋ/",
        "example": "si-ng, lo-ng"
      }
    ],
    "forms": {
      "comp": "longer",
      "sup": "longest"
    },
    "formsMeta": {
      "compRule": "短形容词加 -er / -est"
    },
    "phrases": [],
    "sent": "My long little box is on the desk. 我的长的小盒子在书桌上。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📘",
    "anim": {
      "kind": "pulse",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-pulse"
    }
  },
  {
    "id": "small",
    "w": "small",
    "emoji": "📘",
    "level": "小学",
    "freq": "高频",
    "src": [
      "PEP三下·Unit 3 At the zoo"
    ],
    "senses": [
      {
        "pos": "adj.",
        "cn": "小的",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "small"
    ],
    "ipaUk": "/smɔl/",
    "ipaUs": "/smɔl/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/smɔl/ (英) /smɔl/ (美)",
    "phonicsRules": [
      {
        "id": "closed",
        "rule": "闭音节：元音被辅音关住，读短音（a /æ/, e /ɛ/, i /ɪ/, o /ɒ/, u /ʌ/）",
        "example": "cat, bed, pig, dog, cup"
      }
    ],
    "forms": {
      "comp": "smaller",
      "sup": "smallest"
    },
    "formsMeta": {
      "compRule": "短形容词加 -er / -est"
    },
    "phrases": [],
    "sent": "My small little box is on the desk. 我的小的小盒子在书桌上。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📘",
    "anim": {
      "kind": "pulse",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-pulse"
    }
  },
  {
    "id": "big",
    "w": "big",
    "emoji": "📘",
    "level": "小学",
    "freq": "高频",
    "src": [
      "PEP三下·Unit 3 At the zoo"
    ],
    "senses": [
      {
        "pos": "adj.",
        "cn": "大的",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "big"
    ],
    "ipaUk": "/bɪɡ/",
    "ipaUs": "/bɪɡ/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/bɪɡ/ (英) /bɪɡ/ (美)",
    "phonicsRules": [
      {
        "id": "closed",
        "rule": "闭音节：元音被辅音关住，读短音（a /æ/, e /ɛ/, i /ɪ/, o /ɒ/, u /ʌ/）",
        "example": "cat, bed, pig, dog, cup"
      }
    ],
    "forms": {
      "comp": "biger",
      "sup": "bigest"
    },
    "formsMeta": {
      "compRule": "短形容词加 -er / -est"
    },
    "phrases": [],
    "sent": "My big little box is on the desk. 我的大的小盒子在书桌上。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📘",
    "anim": {
      "kind": "pulse",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-pulse"
    }
  },
  {
    "id": "thin",
    "w": "thin",
    "emoji": "📘",
    "level": "小学",
    "freq": "高频",
    "src": [
      "PEP三下·Unit 3 At the zoo"
    ],
    "senses": [
      {
        "pos": "adj.",
        "cn": "瘦的",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "thin"
    ],
    "ipaUk": "/θɪn/",
    "ipaUs": "/θɪn/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/θɪn/ (英) /θɪn/ (美)",
    "phonicsRules": [
      {
        "id": "th",
        "rule": "th 读 /θ/ 或 /ð/",
        "example": "th-in, th-is"
      }
    ],
    "forms": {
      "comp": "thiner",
      "sup": "thinest"
    },
    "formsMeta": {
      "compRule": "短形容词加 -er / -est"
    },
    "phrases": [],
    "sent": "My thin little box is on the desk. 我的瘦的小盒子在书桌上。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📘",
    "anim": {
      "kind": "pulse",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-pulse"
    }
  },
  {
    "id": "fat",
    "w": "fat",
    "emoji": "📘",
    "level": "小学",
    "freq": "高频",
    "src": [
      "PEP三下·Unit 3 At the zoo"
    ],
    "senses": [
      {
        "pos": "adj.",
        "cn": "胖的",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "fat"
    ],
    "ipaUk": "/fæt/",
    "ipaUs": "/fæt/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/fæt/ (英) /fæt/ (美)",
    "phonicsRules": [
      {
        "id": "closed",
        "rule": "闭音节：元音被辅音关住，读短音（a /æ/, e /ɛ/, i /ɪ/, o /ɒ/, u /ʌ/）",
        "example": "cat, bed, pig, dog, cup"
      }
    ],
    "forms": {
      "comp": "fater",
      "sup": "fatest"
    },
    "formsMeta": {
      "compRule": "短形容词加 -er / -est"
    },
    "phrases": [],
    "sent": "My fat little box is on the desk. 我的胖的小盒子在书桌上。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📘",
    "anim": {
      "kind": "pulse",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-pulse"
    }
  },
  {
    "id": "giraffe",
    "w": "giraffe",
    "emoji": "🦒",
    "level": "小学",
    "freq": "高频",
    "src": [
      "PEP三下·Unit 3 At the zoo"
    ],
    "senses": [
      {
        "pos": "n.",
        "cn": "长颈鹿",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "gi",
      "raffe"
    ],
    "ipaUk": "/dʒəˈæf/",
    "ipaUs": "/dʒɚˈæf/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "第二音节重读",
    "ipa": "/dʒəˈæf/ (英) /dʒɚˈæf/ (美)",
    "phonicsRules": [
      {
        "id": "magic-e",
        "rule": "词尾不发音的 e（magic e）让前面的元音读字母本音",
        "example": "cake, bike, note"
      },
      {
        "id": "r-controlled",
        "rule": "元音 + r 被 r 拉住，读卷舌音 /ɑr/ /ɔr/ /ɜr/",
        "example": "car, for, bird"
      },
      {
        "id": "soft-g",
        "rule": "g 在 e/i/y 前常读 /dʒ/，其他读 /ɡ/",
        "example": "gym, page, go"
      }
    ],
    "forms": {
      "plural": "girafves"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "Mum puts a giraffe in my little kitchen. 妈妈把长颈鹿放进我的小厨房。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🦒",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "deer",
    "w": "deer",
    "emoji": "🦌",
    "level": "小学",
    "freq": "高频",
    "src": [
      "PEP三下·Unit 3 At the zoo"
    ],
    "senses": [
      {
        "pos": "n.",
        "cn": "鹿",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "deer"
    ],
    "ipaUk": "/dɪɹ/",
    "ipaUs": "/dɪɹ/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/dɪɹ/ (英) /dɪɹ/ (美)",
    "phonicsRules": [
      {
        "id": "r-controlled",
        "rule": "元音 + r 被 r 拉住，读卷舌音 /ɑr/ /ɔr/ /ɜr/",
        "example": "car, for, bird"
      },
      {
        "id": "ee",
        "rule": "ee 读长音 /iː/",
        "example": "ee"
      }
    ],
    "forms": {
      "plural": "deer"
    },
    "formsMeta": {
      "pluralType": "不规则复数",
      "pluralRule": "不规则变化，需单独记忆"
    },
    "phrases": [],
    "sent": "I draw a deer on the craft table. 我在手工桌上画了鹿。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🦌",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "animal",
    "w": "animal",
    "emoji": "📘",
    "level": "小学",
    "freq": "高频",
    "src": [
      "PEP三下·Unit 3 At the zoo"
    ],
    "senses": [
      {
        "pos": "n.",
        "cn": "动物",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "an",
      "i",
      "mal"
    ],
    "ipaUk": "/ˈænəməl/",
    "ipaUs": "/ˈænəməl/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/ˈænəməl/ (英) /ˈænəməl/ (美)",
    "phonicsRules": [
      {
        "id": "syllable",
        "rule": "先按音节切分，再逐节拼读；重音音节读得响一点、长一点",
        "example": "an i mal"
      }
    ],
    "forms": {
      "plural": "animals"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "I learn the word animal today. 今天我学了 animal，意思是「动物」。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📘",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "tail",
    "w": "tail",
    "emoji": "📘",
    "level": "小学",
    "freq": "高频",
    "src": [
      "PEP三下·Unit 3 At the zoo"
    ],
    "senses": [
      {
        "pos": "n.",
        "cn": "尾巴",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "tail"
    ],
    "ipaUk": "/teɪl/",
    "ipaUs": "/teɪl/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/teɪl/ (英) /teɪl/ (美)",
    "phonicsRules": [
      {
        "id": "ai",
        "rule": "ai 常读 /eɪ/",
        "example": "ai"
      }
    ],
    "forms": {
      "plural": "tails"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "I draw a tail on the craft table. 我在手工桌上画了尾巴。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📘",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "under",
    "w": "under",
    "emoji": "📘",
    "level": "小学",
    "freq": "高频",
    "src": [
      "PEP三下·Unit 4 Where is my car"
    ],
    "senses": [
      {
        "pos": "prep.",
        "cn": "在…下面",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "un",
      "der"
    ],
    "ipaUk": "/ˈʌndə/",
    "ipaUs": "/ˈʌndɚ/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/ˈʌndə/ (英) /ˈʌndɚ/ (美)",
    "phonicsRules": [
      {
        "id": "r-controlled",
        "rule": "元音 + r 被 r 拉住，读卷舌音 /ɑr/ /ɔr/ /ɜr/",
        "example": "car, for, bird"
      }
    ],
    "forms": {},
    "formsMeta": {},
    "phrases": [],
    "sent": "I learn the word under today. 今天我学了 under，意思是「在…下面」。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📘",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "chair",
    "w": "chair",
    "emoji": "🪑",
    "level": "小学",
    "freq": "高频",
    "src": [
      "PEP三下·Unit 4 Where is my car"
    ],
    "senses": [
      {
        "pos": "n.",
        "cn": "椅子",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "chair"
    ],
    "ipaUk": "/tʃɛɹ/",
    "ipaUs": "/tʃɛɹ/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/tʃɛɹ/ (英) /tʃɛɹ/ (美)",
    "phonicsRules": [
      {
        "id": "ch",
        "rule": "ch 常读 /tʃ/",
        "example": "ch-air, mu-ch"
      },
      {
        "id": "r-controlled",
        "rule": "元音 + r 被 r 拉住，读卷舌音 /ɑr/ /ɔr/ /ɜr/",
        "example": "car, for, bird"
      },
      {
        "id": "ai",
        "rule": "ai 常读 /eɪ/",
        "example": "ai"
      }
    ],
    "forms": {
      "plural": "chairs"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "The cat plays with my chair. 小猫在玩我的椅子。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🪑",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "desk",
    "w": "desk",
    "emoji": "🪑",
    "level": "小学",
    "freq": "高频",
    "src": [
      "PEP三下·Unit 4 Where is my car"
    ],
    "senses": [
      {
        "pos": "n.",
        "cn": "书桌",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "desk"
    ],
    "ipaUk": "/dɛsk/",
    "ipaUs": "/dɛsk/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/dɛsk/ (英) /dɛsk/ (美)",
    "phonicsRules": [
      {
        "id": "closed",
        "rule": "闭音节：元音被辅音关住，读短音（a /æ/, e /ɛ/, i /ɪ/, o /ɒ/, u /ʌ/）",
        "example": "cat, bed, pig, dog, cup"
      }
    ],
    "forms": {
      "plural": "desks"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "I draw a desk on the craft table. 我在手工桌上画了书桌。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🪑",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "cap",
    "w": "cap",
    "emoji": "🧢",
    "level": "小学",
    "freq": "高频",
    "src": [
      "PEP三下·Unit 4 Where is my car"
    ],
    "senses": [
      {
        "pos": "n.",
        "cn": "帽子",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "cap"
    ],
    "ipaUk": "/kæp/",
    "ipaUs": "/kæp/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/kæp/ (英) /kæp/ (美)",
    "phonicsRules": [
      {
        "id": "closed",
        "rule": "闭音节：元音被辅音关住，读短音（a /æ/, e /ɛ/, i /ɪ/, o /ɒ/, u /ʌ/）",
        "example": "cat, bed, pig, dog, cup"
      }
    ],
    "forms": {
      "plural": "caps"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "Mum puts a cap in my little kitchen. 妈妈把帽子放进我的小厨房。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🧢",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "map",
    "w": "map",
    "emoji": "🗺️",
    "level": "小学",
    "freq": "高频",
    "src": [
      "PEP三下·Unit 4 Where is my car"
    ],
    "senses": [
      {
        "pos": "n.",
        "cn": "地图",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "map"
    ],
    "ipaUk": "/mæp/",
    "ipaUs": "/mæp/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/mæp/ (英) /mæp/ (美)",
    "phonicsRules": [
      {
        "id": "closed",
        "rule": "闭音节：元音被辅音关住，读短音（a /æ/, e /ɛ/, i /ɪ/, o /ɒ/, u /ʌ/）",
        "example": "cat, bed, pig, dog, cup"
      }
    ],
    "forms": {
      "plural": "maps"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "Mum puts a map in my little kitchen. 妈妈把地图放进我的小厨房。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🗺️",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "toy",
    "w": "toy",
    "emoji": "🧸",
    "level": "小学",
    "freq": "高频",
    "src": [
      "PEP三下·Unit 4 Where is my car"
    ],
    "senses": [
      {
        "pos": "n.",
        "cn": "玩具",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "toy"
    ],
    "ipaUk": "/tɔɪ/",
    "ipaUs": "/tɔɪ/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/tɔɪ/ (英) /tɔɪ/ (美)",
    "phonicsRules": [
      {
        "id": "oy",
        "rule": "oy 在词尾读 /ɔɪ/",
        "example": "oy"
      }
    ],
    "forms": {
      "plural": "toys"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "Mum puts a toy in my little kitchen. 妈妈把玩具放进我的小厨房。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🧸",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "box",
    "w": "box",
    "emoji": "📦",
    "level": "小学",
    "freq": "高频",
    "src": [
      "PEP三下·Unit 4 Where is my car"
    ],
    "senses": [
      {
        "pos": "n.",
        "cn": "盒子",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "box"
    ],
    "ipaUk": "/bɑks/",
    "ipaUs": "/bɑks/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/bɑks/ (英) /bɑks/ (美)",
    "phonicsRules": [
      {
        "id": "closed",
        "rule": "闭音节：元音被辅音关住，读短音（a /æ/, e /ɛ/, i /ɪ/, o /ɒ/, u /ʌ/）",
        "example": "cat, bed, pig, dog, cup"
      }
    ],
    "forms": {
      "plural": "boxes"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "Mum puts a box in my little kitchen. 妈妈把盒子放进我的小厨房。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📦",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "pear",
    "w": "pear",
    "emoji": "🍐",
    "level": "小学",
    "freq": "高频",
    "src": [
      "PEP三下·Unit 5 Do you like pears"
    ],
    "senses": [
      {
        "pos": "n.",
        "cn": "梨",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "pear"
    ],
    "ipaUk": "/pɛɹ/",
    "ipaUs": "/pɛɹ/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/pɛɹ/ (英) /pɛɹ/ (美)",
    "phonicsRules": [
      {
        "id": "r-controlled",
        "rule": "元音 + r 被 r 拉住，读卷舌音 /ɑr/ /ɔr/ /ɜr/",
        "example": "car, for, bird"
      },
      {
        "id": "ea",
        "rule": "ea 常读 /iː/ 或 /ɛ/",
        "example": "ea"
      }
    ],
    "forms": {
      "plural": "pears"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "I draw a pear on the craft table. 我在手工桌上画了梨。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🍐",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "banana",
    "w": "banana",
    "emoji": "🍌",
    "level": "小学",
    "freq": "高频",
    "src": [
      "PEP三下·Unit 5 Do you like pears"
    ],
    "senses": [
      {
        "pos": "n.",
        "cn": "香蕉",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "ba",
      "nana"
    ],
    "ipaUk": "/bəˈnænə/",
    "ipaUs": "/bəˈnænə/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "第二音节重读",
    "ipa": "/bəˈnænə/ (英) /bəˈnænə/ (美)",
    "phonicsRules": [
      {
        "id": "syllable",
        "rule": "先按音节切分，再逐节拼读；重音音节读得响一点、长一点",
        "example": "ba nana"
      }
    ],
    "forms": {
      "plural": "bananas"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "We buy a banana at the supermarket. 我们在超市买了香蕉。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🍌",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "watermelon",
    "w": "watermelon",
    "emoji": "🍉",
    "level": "小学",
    "freq": "高频",
    "src": [
      "PEP三下·Unit 5 Do you like pears"
    ],
    "senses": [
      {
        "pos": "n.",
        "cn": "西瓜",
        "note": "",
        "chain": "本义 → 引申义"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "water(水) + melon(瓜) → 水分很多的瓜 → 西瓜",
    "formation": "复合词（词 + 词）",
    "logic": "水分很多的瓜 → 西瓜",
    "parts": [],
    "etymologyStatus": "真实合成：由两个已有单词拼起来，合成逻辑可查；不涉及拉丁/希腊词根。",
    "syllables": [
      "wa",
      "ter",
      "mel",
      "on"
    ],
    "ipaUk": "/ˈwɔtəˌmɛlən/",
    "ipaUs": "/ˈwɔtɚˌmɛlən/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/ˈwɔtəˌmɛlən/ (英) /ˈwɔtɚˌmɛlən/ (美)",
    "phonicsRules": [
      {
        "id": "r-controlled",
        "rule": "元音 + r 被 r 拉住，读卷舌音 /ɑr/ /ɔr/ /ɜr/",
        "example": "car, for, bird"
      }
    ],
    "forms": {
      "plural": "watermelons"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "We buy a watermelon at the supermarket. 我们在超市买了西瓜。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🍉",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "strawberry",
    "w": "strawberry",
    "emoji": "🍓",
    "level": "小学",
    "freq": "高频",
    "src": [
      "PEP三下·Unit 5 Do you like pears"
    ],
    "senses": [
      {
        "pos": "n.",
        "cn": "草莓",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "straw",
      "ber",
      "ry"
    ],
    "ipaUk": "/ˈstɹɔˌbɛɹi/",
    "ipaUs": "/ˈstɹɔˌbɛɹi/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/ˈstɹɔˌbɛɹi/ (英) /ˈstɹɔˌbɛɹi/ (美)",
    "phonicsRules": [
      {
        "id": "r-controlled",
        "rule": "元音 + r 被 r 拉住，读卷舌音 /ɑr/ /ɔr/ /ɜr/",
        "example": "car, for, bird"
      }
    ],
    "forms": {
      "plural": "strawberries"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "We buy a strawberry at the supermarket. 我们在超市买了草莓。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🍓",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "grape",
    "w": "grape",
    "emoji": "🍇",
    "level": "小学",
    "freq": "高频",
    "src": [
      "PEP三下·Unit 5 Do you like pears"
    ],
    "senses": [
      {
        "pos": "n.",
        "cn": "葡萄",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "grape"
    ],
    "ipaUk": "/ɡɹeɪp/",
    "ipaUs": "/ɡɹeɪp/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/ɡɹeɪp/ (英) /ɡɹeɪp/ (美)",
    "phonicsRules": [
      {
        "id": "magic-e",
        "rule": "词尾不发音的 e（magic e）让前面的元音读字母本音",
        "example": "cake, bike, note"
      }
    ],
    "forms": {
      "plural": "grapes"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "The cat plays with my grape. 小猫在玩我的葡萄。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🍇",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "fruit",
    "w": "fruit",
    "emoji": "🍏",
    "level": "小学",
    "freq": "高频",
    "src": [
      "PEP三下·Unit 5 Do you like pears"
    ],
    "senses": [
      {
        "pos": "n.",
        "cn": "水果",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "fruit"
    ],
    "ipaUk": "/fɹut/",
    "ipaUs": "/fɹut/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/fɹut/ (英) /fɹut/ (美)",
    "phonicsRules": [
      {
        "id": "closed",
        "rule": "闭音节：元音被辅音关住，读短音（a /æ/, e /ɛ/, i /ɪ/, o /ɒ/, u /ʌ/）",
        "example": "cat, bed, pig, dog, cup"
      }
    ],
    "forms": {
      "plural": "fruits"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "I learn the word fruit today. 今天我学了 fruit，意思是「水果」。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🍏",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "buy",
    "w": "buy",
    "emoji": "📘",
    "level": "小学",
    "freq": "高频",
    "src": [
      "PEP三下·Unit 5 Do you like pears"
    ],
    "senses": [
      {
        "pos": "v.",
        "cn": "买",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "buy"
    ],
    "ipaUk": "/baɪ/",
    "ipaUs": "/baɪ/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/baɪ/ (英) /baɪ/ (美)",
    "phonicsRules": [
      {
        "id": "closed",
        "rule": "闭音节：元音被辅音关住，读短音（a /æ/, e /ɛ/, i /ɪ/, o /ɒ/, u /ʌ/）",
        "example": "cat, bed, pig, dog, cup"
      }
    ],
    "forms": {
      "past": "bought",
      "pp": "bought"
    },
    "formsMeta": {
      "verbType": "ABB",
      "verbRule": "不规则动词三态需单独记忆"
    },
    "phrases": [],
    "sent": "Let's buy together! 我们一起买吧！",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📘",
    "anim": {
      "kind": "bounce",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-bounce"
    }
  },
  {
    "id": "eleven",
    "w": "eleven",
    "emoji": "📘",
    "level": "小学",
    "freq": "高频",
    "src": [
      "PEP三下·Unit 6 How many"
    ],
    "senses": [
      {
        "pos": "num.",
        "cn": "十一",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "eleven"
    ],
    "ipaUk": "/ɪˈlɛvən/",
    "ipaUs": "/ɪˈlɛvən/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "第二音节重读",
    "ipa": "/ɪˈlɛvən/ (英) /ɪˈlɛvən/ (美)",
    "phonicsRules": [
      {
        "id": "syllable",
        "rule": "先按音节切分，再逐节拼读；重音音节读得响一点、长一点",
        "example": "eleven"
      }
    ],
    "forms": {
      "plural": "elevens"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "I learn the word eleven today. 今天我学了 eleven，意思是「十一」。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📘",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "twelve",
    "w": "twelve",
    "emoji": "📘",
    "level": "小学",
    "freq": "高频",
    "src": [
      "PEP三下·Unit 6 How many"
    ],
    "senses": [
      {
        "pos": "num.",
        "cn": "十二",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "twelve"
    ],
    "ipaUk": "/twɛlv/",
    "ipaUs": "/twɛlv/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/twɛlv/ (英) /twɛlv/ (美)",
    "phonicsRules": [
      {
        "id": "magic-e",
        "rule": "词尾不发音的 e（magic e）让前面的元音读字母本音",
        "example": "cake, bike, note"
      }
    ],
    "forms": {
      "plural": "twelves"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "I learn the word twelve today. 今天我学了 twelve，意思是「十二」。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📘",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "thirteen",
    "w": "thirteen",
    "emoji": "📘",
    "level": "小学",
    "freq": "高频",
    "src": [
      "PEP三下·Unit 6 How many"
    ],
    "senses": [
      {
        "pos": "num.",
        "cn": "十三",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "thir",
      "teen"
    ],
    "ipaUk": "/ˈθɜːˈtin/",
    "ipaUs": "/ˈθɝˈtin/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "第二音节重读",
    "ipa": "/ˈθɜːˈtin/ (英) /ˈθɝˈtin/ (美)",
    "phonicsRules": [
      {
        "id": "th",
        "rule": "th 读 /θ/ 或 /ð/",
        "example": "th-in, th-is"
      },
      {
        "id": "r-controlled",
        "rule": "元音 + r 被 r 拉住，读卷舌音 /ɑr/ /ɔr/ /ɜr/",
        "example": "car, for, bird"
      },
      {
        "id": "ee",
        "rule": "ee 读长音 /iː/",
        "example": "ee"
      }
    ],
    "forms": {
      "plural": "thirteens"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "I learn the word thirteen today. 今天我学了 thirteen，意思是「十三」。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📘",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "fourteen",
    "w": "fourteen",
    "emoji": "📘",
    "level": "小学",
    "freq": "高频",
    "src": [
      "PEP三下·Unit 6 How many"
    ],
    "senses": [
      {
        "pos": "num.",
        "cn": "十四",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "four",
      "teen"
    ],
    "ipaUk": "/ˈfɔːˈtin/",
    "ipaUs": "/ˈfɔɹˈtin/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "第二音节重读",
    "ipa": "/ˈfɔːˈtin/ (英) /ˈfɔɹˈtin/ (美)",
    "phonicsRules": [
      {
        "id": "r-controlled",
        "rule": "元音 + r 被 r 拉住，读卷舌音 /ɑr/ /ɔr/ /ɜr/",
        "example": "car, for, bird"
      },
      {
        "id": "ee",
        "rule": "ee 读长音 /iː/",
        "example": "ee"
      },
      {
        "id": "ou",
        "rule": "ou 常读 /aʊ/",
        "example": "ou"
      }
    ],
    "forms": {
      "plural": "fourteens"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "I learn the word fourteen today. 今天我学了 fourteen，意思是「十四」。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📘",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "fifteen",
    "w": "fifteen",
    "emoji": "📘",
    "level": "小学",
    "freq": "高频",
    "src": [
      "PEP三下·Unit 6 How many"
    ],
    "senses": [
      {
        "pos": "num.",
        "cn": "十五",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "fif",
      "teen"
    ],
    "ipaUk": "/fɪfˈtin/",
    "ipaUs": "/fɪfˈtin/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "第二音节重读",
    "ipa": "/fɪfˈtin/ (英) /fɪfˈtin/ (美)",
    "phonicsRules": [
      {
        "id": "ee",
        "rule": "ee 读长音 /iː/",
        "example": "ee"
      }
    ],
    "forms": {
      "plural": "fifteens"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "I learn the word fifteen today. 今天我学了 fifteen，意思是「十五」。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📘",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "sixteen",
    "w": "sixteen",
    "emoji": "📘",
    "level": "小学",
    "freq": "高频",
    "src": [
      "PEP三下·Unit 6 How many"
    ],
    "senses": [
      {
        "pos": "num.",
        "cn": "十六",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "six",
      "teen"
    ],
    "ipaUk": "/sɪksˈtin/",
    "ipaUs": "/sɪksˈtin/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "第二音节重读",
    "ipa": "/sɪksˈtin/ (英) /sɪksˈtin/ (美)",
    "phonicsRules": [
      {
        "id": "ee",
        "rule": "ee 读长音 /iː/",
        "example": "ee"
      }
    ],
    "forms": {
      "plural": "sixteens"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "I learn the word sixteen today. 今天我学了 sixteen，意思是「十六」。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📘",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "seventeen",
    "w": "seventeen",
    "emoji": "📘",
    "level": "小学",
    "freq": "高频",
    "src": [
      "PEP三下·Unit 6 How many"
    ],
    "senses": [
      {
        "pos": "num.",
        "cn": "十七",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "sev",
      "en",
      "teen"
    ],
    "ipaUk": "/ˈsɛvənˈtin/",
    "ipaUs": "/ˈsɛvənˈtin/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "第三音节重读",
    "ipa": "/ˈsɛvənˈtin/ (英) /ˈsɛvənˈtin/ (美)",
    "phonicsRules": [
      {
        "id": "ee",
        "rule": "ee 读长音 /iː/",
        "example": "ee"
      }
    ],
    "forms": {
      "plural": "seventeens"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "I learn the word seventeen today. 今天我学了 seventeen，意思是「十七」。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📘",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "eighteen",
    "w": "eighteen",
    "emoji": "📘",
    "level": "小学",
    "freq": "高频",
    "src": [
      "PEP三下·Unit 6 How many"
    ],
    "senses": [
      {
        "pos": "num.",
        "cn": "十八",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "eigh",
      "teen"
    ],
    "ipaUk": "/eɪˈtin/",
    "ipaUs": "/eɪˈtin/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "第二音节重读",
    "ipa": "/eɪˈtin/ (英) /eɪˈtin/ (美)",
    "phonicsRules": [
      {
        "id": "ee",
        "rule": "ee 读长音 /iː/",
        "example": "ee"
      }
    ],
    "forms": {
      "plural": "eighteens"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "I learn the word eighteen today. 今天我学了 eighteen，意思是「十八」。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📘",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "nineteen",
    "w": "nineteen",
    "emoji": "📘",
    "level": "小学",
    "freq": "高频",
    "src": [
      "PEP三下·Unit 6 How many"
    ],
    "senses": [
      {
        "pos": "num.",
        "cn": "十九",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "nine",
      "teen"
    ],
    "ipaUk": "/ˈnaɪnˈtin/",
    "ipaUs": "/ˈnaɪnˈtin/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "第二音节重读",
    "ipa": "/ˈnaɪnˈtin/ (英) /ˈnaɪnˈtin/ (美)",
    "phonicsRules": [
      {
        "id": "ee",
        "rule": "ee 读长音 /iː/",
        "example": "ee"
      }
    ],
    "forms": {
      "plural": "nineteens"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "I learn the word nineteen today. 今天我学了 nineteen，意思是「十九」。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📘",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "twenty",
    "w": "twenty",
    "emoji": "📘",
    "level": "小学",
    "freq": "高频",
    "src": [
      "PEP三下·Unit 6 How many"
    ],
    "senses": [
      {
        "pos": "num.",
        "cn": "二十",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "twen",
      "ty"
    ],
    "ipaUk": "/ˈtwɛnti/",
    "ipaUs": "/ˈtwɛnti/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/ˈtwɛnti/ (英) /ˈtwɛnti/ (美)",
    "phonicsRules": [
      {
        "id": "syllable",
        "rule": "先按音节切分，再逐节拼读；重音音节读得响一点、长一点",
        "example": "twen ty"
      }
    ],
    "forms": {
      "plural": "twenties"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "I learn the word twenty today. 今天我学了 twenty，意思是「二十」。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📘",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "excuse",
    "w": "excuse",
    "emoji": "📘",
    "level": "小学",
    "freq": "高频",
    "src": [
      "新概念一册·Lesson 1-10"
    ],
    "senses": [
      {
        "pos": "v.",
        "cn": "原谅",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "ex",
      "cuse"
    ],
    "ipaUk": "/ɪkskˈjus/",
    "ipaUs": "/ɪkskˈjus/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "第二音节重读",
    "ipa": "/ɪkskˈjus/ (英) /ɪkskˈjus/ (美)",
    "phonicsRules": [
      {
        "id": "magic-e",
        "rule": "词尾不发音的 e（magic e）让前面的元音读字母本音",
        "example": "cake, bike, note"
      }
    ],
    "forms": {
      "past": "excused",
      "pp": "excused",
      "s": "excuses",
      "ing": "excusing"
    },
    "formsMeta": {
      "verbType": "规则（ABB 型，过去式与过去分词同形）",
      "verbRule": "规则动词加 -ed；e 结尾只加 -d；辅音+y 变 ied；重读闭音节双写末字母"
    },
    "phrases": [],
    "sent": "I learn the word excuse today. 今天我学了 excuse，意思是「原谅」。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📘",
    "anim": {
      "kind": "bounce",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-bounce"
    }
  },
  {
    "id": "handbag",
    "w": "handbag",
    "emoji": "📘",
    "level": "小学",
    "freq": "高频",
    "src": [
      "新概念一册·Lesson 1-10"
    ],
    "senses": [
      {
        "pos": "n.",
        "cn": "手提包",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "hand",
      "bag"
    ],
    "ipaUk": "/ˈhændˌbæɡ/",
    "ipaUs": "/ˈhændˌbæɡ/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/ˈhændˌbæɡ/ (英) /ˈhændˌbæɡ/ (美)",
    "phonicsRules": [
      {
        "id": "syllable",
        "rule": "先按音节切分，再逐节拼读；重音音节读得响一点、长一点",
        "example": "hand bag"
      }
    ],
    "forms": {
      "plural": "handbags"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "Mum puts a handbag in my little kitchen. 妈妈把手提包放进我的小厨房。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📘",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "pardon",
    "w": "pardon",
    "emoji": "📘",
    "level": "小学",
    "freq": "高频",
    "src": [
      "新概念一册·Lesson 1-10"
    ],
    "senses": [
      {
        "pos": "int.",
        "cn": "原谅；再说一遍",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "par",
      "don"
    ],
    "ipaUk": "/ˈpɑːdən/",
    "ipaUs": "/ˈpɑɹdən/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/ˈpɑːdən/ (英) /ˈpɑɹdən/ (美)",
    "phonicsRules": [
      {
        "id": "r-controlled",
        "rule": "元音 + r 被 r 拉住，读卷舌音 /ɑr/ /ɔr/ /ɜr/",
        "example": "car, for, bird"
      }
    ],
    "forms": {},
    "formsMeta": {},
    "phrases": [],
    "sent": "I learn the word pardon today. 今天我学了 pardon，意思是「原谅；再说一遍」。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📘",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "watch",
    "w": "watch",
    "emoji": "⌚",
    "level": "小学",
    "freq": "高频",
    "src": [
      "新概念一册·Lesson 1-10"
    ],
    "senses": [
      {
        "pos": "n./v.",
        "cn": "手表；看",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "watch"
    ],
    "ipaUk": "/wɑtʃ/",
    "ipaUs": "/wɑtʃ/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/wɑtʃ/ (英) /wɑtʃ/ (美)",
    "phonicsRules": [
      {
        "id": "ch",
        "rule": "ch 常读 /tʃ/",
        "example": "ch-air, mu-ch"
      }
    ],
    "forms": {
      "plural": "watches"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "The cat plays with my watch. 小猫在玩我的手表；看。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "⌚",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "coat",
    "w": "coat",
    "emoji": "🧥",
    "level": "小学",
    "freq": "高频",
    "src": [
      "新概念一册·Lesson 1-10"
    ],
    "senses": [
      {
        "pos": "n.",
        "cn": "外套",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "coat"
    ],
    "ipaUk": "/kəʊt/",
    "ipaUs": "/koʊt/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/kəʊt/ (英) /koʊt/ (美)",
    "phonicsRules": [
      {
        "id": "oa",
        "rule": "oa 读 /oʊ/",
        "example": "oa"
      }
    ],
    "forms": {
      "plural": "coats"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "I draw a coat on the craft table. 我在手工桌上画了外套。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🧥",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "dress",
    "w": "dress",
    "emoji": "👗",
    "level": "小学",
    "freq": "高频",
    "src": [
      "新概念一册·Lesson 1-10"
    ],
    "senses": [
      {
        "pos": "n.",
        "cn": "连衣裙",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "dress"
    ],
    "ipaUk": "/dɹɛs/",
    "ipaUs": "/dɹɛs/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/dɹɛs/ (英) /dɹɛs/ (美)",
    "phonicsRules": [
      {
        "id": "closed",
        "rule": "闭音节：元音被辅音关住，读短音（a /æ/, e /ɛ/, i /ɪ/, o /ɒ/, u /ʌ/）",
        "example": "cat, bed, pig, dog, cup"
      }
    ],
    "forms": {
      "plural": "dresses"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "The cat plays with my dress. 小猫在玩我的连衣裙。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "👗",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "skirt",
    "w": "skirt",
    "emoji": "👗",
    "level": "小学",
    "freq": "高频",
    "src": [
      "新概念一册·Lesson 1-10"
    ],
    "senses": [
      {
        "pos": "n.",
        "cn": "裙子",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "skirt"
    ],
    "ipaUk": "/skɜːt/",
    "ipaUs": "/skɝt/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/skɜːt/ (英) /skɝt/ (美)",
    "phonicsRules": [
      {
        "id": "r-controlled",
        "rule": "元音 + r 被 r 拉住，读卷舌音 /ɑr/ /ɔr/ /ɜr/",
        "example": "car, for, bird"
      }
    ],
    "forms": {
      "plural": "skirts"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "The cat plays with my skirt. 小猫在玩我的裙子。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "👗",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "shirt",
    "w": "shirt",
    "emoji": "👕",
    "level": "小学",
    "freq": "高频",
    "src": [
      "新概念一册·Lesson 1-10"
    ],
    "senses": [
      {
        "pos": "n.",
        "cn": "衬衫",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "shirt"
    ],
    "ipaUk": "/ʃɜːt/",
    "ipaUs": "/ʃɝt/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/ʃɜːt/ (英) /ʃɝt/ (美)",
    "phonicsRules": [
      {
        "id": "sh",
        "rule": "sh 读 /ʃ/",
        "example": "fi-sh, sh-ip"
      },
      {
        "id": "r-controlled",
        "rule": "元音 + r 被 r 拉住，读卷舌音 /ɑr/ /ɔr/ /ɜr/",
        "example": "car, for, bird"
      }
    ],
    "forms": {
      "plural": "shirts"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "The cat plays with my shirt. 小猫在玩我的衬衫。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "👕",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "house",
    "w": "house",
    "emoji": "🏠",
    "level": "小学",
    "freq": "高频",
    "src": [
      "新概念一册·Lesson 1-10"
    ],
    "senses": [
      {
        "pos": "n.",
        "cn": "房子",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "house"
    ],
    "ipaUk": "/haʊs/",
    "ipaUs": "/haʊs/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/haʊs/ (英) /haʊs/ (美)",
    "phonicsRules": [
      {
        "id": "magic-e",
        "rule": "词尾不发音的 e（magic e）让前面的元音读字母本音",
        "example": "cake, bike, note"
      },
      {
        "id": "ou",
        "rule": "ou 常读 /aʊ/",
        "example": "ou"
      }
    ],
    "forms": {
      "plural": "houses"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "The cat plays with my house. 小猫在玩我的房子。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🏠",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "umbrella",
    "w": "umbrella",
    "emoji": "☂️",
    "level": "小学",
    "freq": "高频",
    "src": [
      "新概念一册·Lesson 1-10"
    ],
    "senses": [
      {
        "pos": "n.",
        "cn": "雨伞",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "um",
      "brel",
      "la"
    ],
    "ipaUk": "/əmbˈɹɛlə/",
    "ipaUs": "/əmbˈɹɛlə/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "第二音节重读",
    "ipa": "/əmbˈɹɛlə/ (英) /əmbˈɹɛlə/ (美)",
    "phonicsRules": [
      {
        "id": "syllable",
        "rule": "先按音节切分，再逐节拼读；重音音节读得响一点、长一点",
        "example": "um brel la"
      }
    ],
    "forms": {
      "plural": "umbrellas"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "I draw an umbrella on the craft table. 我在手工桌上画了雨伞。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "☂️",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "ticket",
    "w": "ticket",
    "emoji": "🎫",
    "level": "小学",
    "freq": "高频",
    "src": [
      "新概念一册·Lesson 11-20"
    ],
    "senses": [
      {
        "pos": "n.",
        "cn": "票",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "tick",
      "et"
    ],
    "ipaUk": "/ˈtɪkət/",
    "ipaUs": "/ˈtɪkət/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/ˈtɪkət/ (英) /ˈtɪkət/ (美)",
    "phonicsRules": [
      {
        "id": "ck",
        "rule": "ck 读 /k/，只出现在短元音后",
        "example": "du-ck, bla-ck"
      }
    ],
    "forms": {
      "plural": "tickets"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "I learn the word ticket today. 今天我学了 ticket，意思是「票」。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "🎫",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "number",
    "w": "number",
    "emoji": "📘",
    "level": "小学",
    "freq": "高频",
    "src": [
      "新概念一册·Lesson 11-20"
    ],
    "senses": [
      {
        "pos": "n.",
        "cn": "号码；数字",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "num",
      "ber"
    ],
    "ipaUk": "/ˈnʌmbə/",
    "ipaUs": "/ˈnʌmbɚ/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/ˈnʌmbə/ (英) /ˈnʌmbɚ/ (美)",
    "phonicsRules": [
      {
        "id": "r-controlled",
        "rule": "元音 + r 被 r 拉住，读卷舌音 /ɑr/ /ɔr/ /ɜr/",
        "example": "car, for, bird"
      }
    ],
    "forms": {
      "plural": "numbers"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "I learn the word number today. 今天我学了 number，意思是「号码；数字」。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📘",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "cloakroom",
    "w": "cloakroom",
    "emoji": "📘",
    "level": "小学",
    "freq": "高频",
    "src": [
      "新概念一册·Lesson 11-20"
    ],
    "senses": [
      {
        "pos": "n.",
        "cn": "衣帽间",
        "note": "",
        "chain": "本义 → 引申义"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "cloak(外套) + room(房间) → 放外套的房间 → 衣帽间",
    "formation": "复合词（词 + 词）",
    "logic": "放外套的房间 → 衣帽间",
    "parts": [],
    "etymologyStatus": "真实合成：由两个已有单词拼起来，合成逻辑可查；不涉及拉丁/希腊词根。",
    "syllables": [
      "cloak",
      "room"
    ],
    "ipaUk": "/ˈkləʊkˌɹum/",
    "ipaUs": "/ˈkloʊkˌɹum/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/ˈkləʊkˌɹum/ (英) /ˈkloʊkˌɹum/ (美)",
    "phonicsRules": [
      {
        "id": "oo",
        "rule": "oo 读 /uː/ 或 /ʊ/",
        "example": "oo"
      },
      {
        "id": "oa",
        "rule": "oa 读 /oʊ/",
        "example": "oa"
      }
    ],
    "forms": {
      "plural": "cloakrooms"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "The cat plays with my cloakroom. 小猫在玩我的衣帽间。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📘",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "suit",
    "w": "suit",
    "emoji": "📘",
    "level": "小学",
    "freq": "高频",
    "src": [
      "新概念一册·Lesson 11-20"
    ],
    "senses": [
      {
        "pos": "n.",
        "cn": "套装",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "suit"
    ],
    "ipaUk": "/sut/",
    "ipaUs": "/sut/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/sut/ (英) /sut/ (美)",
    "phonicsRules": [
      {
        "id": "closed",
        "rule": "闭音节：元音被辅音关住，读短音（a /æ/, e /ɛ/, i /ɪ/, o /ɒ/, u /ʌ/）",
        "example": "cat, bed, pig, dog, cup"
      }
    ],
    "forms": {
      "plural": "suits"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "I draw a suit on the craft table. 我在手工桌上画了套装。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📘",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "son",
    "w": "son",
    "emoji": "📘",
    "level": "小学",
    "freq": "高频",
    "src": [
      "新概念一册·Lesson 11-20"
    ],
    "senses": [
      {
        "pos": "n.",
        "cn": "儿子",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "son"
    ],
    "ipaUk": "/sʌn/",
    "ipaUs": "/sʌn/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/sʌn/ (英) /sʌn/ (美)",
    "phonicsRules": [
      {
        "id": "closed",
        "rule": "闭音节：元音被辅音关住，读短音（a /æ/, e /ɛ/, i /ɪ/, o /ɒ/, u /ʌ/）",
        "example": "cat, bed, pig, dog, cup"
      }
    ],
    "forms": {
      "plural": "sons"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "Mum puts a son in my little kitchen. 妈妈把儿子放进我的小厨房。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📘",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "daughter",
    "w": "daughter",
    "emoji": "📘",
    "level": "小学",
    "freq": "高频",
    "src": [
      "新概念一册·Lesson 11-20"
    ],
    "senses": [
      {
        "pos": "n.",
        "cn": "女儿",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "daugh",
      "ter"
    ],
    "ipaUk": "/ˈdɔtə/",
    "ipaUs": "/ˈdɔtɚ/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/ˈdɔtə/ (英) /ˈdɔtɚ/ (美)",
    "phonicsRules": [
      {
        "id": "r-controlled",
        "rule": "元音 + r 被 r 拉住，读卷舌音 /ɑr/ /ɔr/ /ɜr/",
        "example": "car, for, bird"
      }
    ],
    "forms": {
      "plural": "daughters"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "I draw a daughter on the craft table. 我在手工桌上画了女儿。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📘",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "meet",
    "w": "meet",
    "emoji": "📘",
    "level": "小学",
    "freq": "高频",
    "src": [
      "新概念一册·Lesson 11-20"
    ],
    "senses": [
      {
        "pos": "v.",
        "cn": "遇见",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "meet"
    ],
    "ipaUk": "/mit/",
    "ipaUs": "/mit/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/mit/ (英) /mit/ (美)",
    "phonicsRules": [
      {
        "id": "ee",
        "rule": "ee 读长音 /iː/",
        "example": "ee"
      }
    ],
    "forms": {
      "past": "meeted",
      "pp": "meeted",
      "s": "meets",
      "ing": "meeting"
    },
    "formsMeta": {
      "verbType": "规则（ABB 型，过去式与过去分词同形）",
      "verbRule": "规则动词加 -ed；e 结尾只加 -d；辅音+y 变 ied；重读闭音节双写末字母"
    },
    "phrases": [],
    "sent": "Let's meet together! 我们一起遇见吧！",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📘",
    "anim": {
      "kind": "bounce",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-bounce"
    }
  },
  {
    "id": "nationality",
    "w": "nationality",
    "emoji": "📘",
    "level": "小学",
    "freq": "高频",
    "src": [
      "新概念一册·Lesson 11-20"
    ],
    "senses": [
      {
        "pos": "n.",
        "cn": "国籍",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "na",
      "tion",
      "al",
      "i",
      "ty"
    ],
    "ipaUk": "/ˌnæʃəˈnæləti/",
    "ipaUs": "/ˌnæʃəˈnæləti/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "第三音节重读",
    "ipa": "/ˌnæʃəˈnæləti/ (英) /ˌnæʃəˈnæləti/ (美)",
    "phonicsRules": [
      {
        "id": "syllable",
        "rule": "先按音节切分，再逐节拼读；重音音节读得响一点、长一点",
        "example": "na tion al i ty"
      }
    ],
    "forms": {
      "plural": "nationalities"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "I learn the word nationality today. 今天我学了 nationality，意思是「国籍」。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📘",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "job",
    "w": "job",
    "emoji": "📘",
    "level": "小学",
    "freq": "高频",
    "src": [
      "新概念一册·Lesson 11-20"
    ],
    "senses": [
      {
        "pos": "n.",
        "cn": "工作",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "job"
    ],
    "ipaUk": "/dʒɑb/",
    "ipaUs": "/dʒɑb/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/dʒɑb/ (英) /dʒɑb/ (美)",
    "phonicsRules": [
      {
        "id": "closed",
        "rule": "闭音节：元音被辅音关住，读短音（a /æ/, e /ɛ/, i /ɪ/, o /ɒ/, u /ʌ/）",
        "example": "cat, bed, pig, dog, cup"
      }
    ],
    "forms": {
      "plural": "jobs"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "I learn the word job today. 今天我学了 job，意思是「工作」。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📘",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "keyboard",
    "w": "keyboard",
    "emoji": "⌨️",
    "level": "小学",
    "freq": "高频",
    "src": [
      "新概念一册·Lesson 11-20"
    ],
    "senses": [
      {
        "pos": "n.",
        "cn": "键盘",
        "note": "",
        "chain": "本义 → 引申义"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "key(按键) + board(板) → 装着一排按键的板 → 键盘",
    "formation": "复合词（词 + 词）",
    "logic": "装着一排按键的板 → 键盘",
    "parts": [],
    "etymologyStatus": "真实合成：由两个已有单词拼起来，合成逻辑可查；不涉及拉丁/希腊词根。",
    "syllables": [
      "key",
      "board"
    ],
    "ipaUk": "/ˈkiˌbɔːd/",
    "ipaUs": "/ˈkiˌbɔɹd/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/ˈkiˌbɔːd/ (英) /ˈkiˌbɔɹd/ (美)",
    "phonicsRules": [
      {
        "id": "r-controlled",
        "rule": "元音 + r 被 r 拉住，读卷舌音 /ɑr/ /ɔr/ /ɜr/",
        "example": "car, for, bird"
      },
      {
        "id": "oa",
        "rule": "oa 读 /oʊ/",
        "example": "oa"
      }
    ],
    "forms": {
      "plural": "keyboards"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "I draw a keyboard on the craft table. 我在手工桌上画了键盘。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "⌨️",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "operator",
    "w": "operator",
    "emoji": "📘",
    "level": "小学",
    "freq": "高频",
    "src": [
      "新概念一册·Lesson 11-20"
    ],
    "senses": [
      {
        "pos": "n.",
        "cn": "操作员",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "op",
      "er",
      "a",
      "tor"
    ],
    "ipaUk": "/ˈɑpəˌeɪtə/",
    "ipaUs": "/ˈɑpɚˌeɪtɚ/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/ˈɑpəˌeɪtə/ (英) /ˈɑpɚˌeɪtɚ/ (美)",
    "phonicsRules": [
      {
        "id": "r-controlled",
        "rule": "元音 + r 被 r 拉住，读卷舌音 /ɑr/ /ɔr/ /ɜr/",
        "example": "car, for, bird"
      }
    ],
    "forms": {
      "plural": "operators"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "I draw an operator on the craft table. 我在手工桌上画了操作员。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📘",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "engineer",
    "w": "engineer",
    "emoji": "📘",
    "level": "小学",
    "freq": "高频",
    "src": [
      "新概念一册·Lesson 11-20"
    ],
    "senses": [
      {
        "pos": "n.",
        "cn": "工程师",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "en",
      "gi",
      "neer"
    ],
    "ipaUk": "/ˈɛndʒəˈnɪɹ/",
    "ipaUs": "/ˈɛndʒəˈnɪɹ/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "第三音节重读",
    "ipa": "/ˈɛndʒəˈnɪɹ/ (英) /ˈɛndʒəˈnɪɹ/ (美)",
    "phonicsRules": [
      {
        "id": "ng",
        "rule": "ng 读 /ŋ/",
        "example": "si-ng, lo-ng"
      },
      {
        "id": "r-controlled",
        "rule": "元音 + r 被 r 拉住，读卷舌音 /ɑr/ /ɔr/ /ɜr/",
        "example": "car, for, bird"
      },
      {
        "id": "soft-g",
        "rule": "g 在 e/i/y 前常读 /dʒ/，其他读 /ɡ/",
        "example": "gym, page, go"
      }
    ],
    "forms": {
      "plural": "engineers"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "I draw an engineer on the craft table. 我在手工桌上画了工程师。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📘",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "housewife",
    "w": "housewife",
    "emoji": "📘",
    "level": "小学",
    "freq": "高频",
    "src": [
      "新概念一册·Lesson 21-30"
    ],
    "senses": [
      {
        "pos": "n.",
        "cn": "家庭主妇",
        "note": "",
        "chain": "本义 → 引申义"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "house(家) + wife(主妇) → 操持家的人 → 家庭主妇",
    "formation": "复合词（词 + 词）",
    "logic": "操持家的人 → 家庭主妇",
    "parts": [],
    "etymologyStatus": "真实合成：由两个已有单词拼起来，合成逻辑可查；不涉及拉丁/希腊词根。",
    "syllables": [
      "house",
      "wife"
    ],
    "ipaUk": "/ˈhaʊsˌwaɪf/",
    "ipaUs": "/ˈhaʊsˌwaɪf/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/ˈhaʊsˌwaɪf/ (英) /ˈhaʊsˌwaɪf/ (美)",
    "phonicsRules": [
      {
        "id": "magic-e",
        "rule": "词尾不发音的 e（magic e）让前面的元音读字母本音",
        "example": "cake, bike, note"
      },
      {
        "id": "ou",
        "rule": "ou 常读 /aʊ/",
        "example": "ou"
      }
    ],
    "forms": {
      "plural": "housewives"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "The cat plays with my housewife. 小猫在玩我的家庭主妇。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📘",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "postman",
    "w": "postman",
    "emoji": "📮",
    "level": "小学",
    "freq": "高频",
    "src": [
      "新概念一册·Lesson 21-30"
    ],
    "senses": [
      {
        "pos": "n.",
        "cn": "邮递员",
        "note": "",
        "chain": "本义 → 引申义"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "post(邮件) + man(人) → 送邮件的人 → 邮递员",
    "formation": "复合词（词 + 词）",
    "logic": "送邮件的人 → 邮递员",
    "parts": [],
    "etymologyStatus": "真实合成：由两个已有单词拼起来，合成逻辑可查；不涉及拉丁/希腊词根。",
    "syllables": [
      "post",
      "man"
    ],
    "ipaUk": "/ˈpəʊstmən/",
    "ipaUs": "/ˈpoʊstmən/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/ˈpəʊstmən/ (英) /ˈpoʊstmən/ (美)",
    "phonicsRules": [
      {
        "id": "syllable",
        "rule": "先按音节切分，再逐节拼读；重音音节读得响一点、长一点",
        "example": "post man"
      }
    ],
    "forms": {
      "plural": "postmans"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "Mum puts a postman in my little kitchen. 妈妈把邮递员放进我的小厨房。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📮",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "nurse",
    "w": "nurse",
    "emoji": "👩‍⚕️",
    "level": "小学",
    "freq": "高频",
    "src": [
      "新概念一册·Lesson 21-30"
    ],
    "senses": [
      {
        "pos": "n.",
        "cn": "护士",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "nurse"
    ],
    "ipaUk": "/nɜːs/",
    "ipaUs": "/nɝs/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/nɜːs/ (英) /nɝs/ (美)",
    "phonicsRules": [
      {
        "id": "magic-e",
        "rule": "词尾不发音的 e（magic e）让前面的元音读字母本音",
        "example": "cake, bike, note"
      },
      {
        "id": "r-controlled",
        "rule": "元音 + r 被 r 拉住，读卷舌音 /ɑr/ /ɔr/ /ɜr/",
        "example": "car, for, bird"
      }
    ],
    "forms": {
      "plural": "nurses"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "The cat plays with my nurse. 小猫在玩我的护士。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "👩‍⚕️",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "mechanic",
    "w": "mechanic",
    "emoji": "📘",
    "level": "小学",
    "freq": "高频",
    "src": [
      "新概念一册·Lesson 21-30"
    ],
    "senses": [
      {
        "pos": "n.",
        "cn": "机械师",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "me",
      "chan",
      "ic"
    ],
    "ipaUk": "/məˈkænɪk/",
    "ipaUs": "/məˈkænɪk/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "第二音节重读",
    "ipa": "/məˈkænɪk/ (英) /məˈkænɪk/ (美)",
    "phonicsRules": [
      {
        "id": "ch",
        "rule": "ch 常读 /tʃ/",
        "example": "ch-air, mu-ch"
      }
    ],
    "forms": {
      "plural": "mechanics"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "I draw a mechanic on the craft table. 我在手工桌上画了机械师。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📘",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "hairdresser",
    "w": "hairdresser",
    "emoji": "📘",
    "level": "小学",
    "freq": "高频",
    "src": [
      "新概念一册·Lesson 21-30"
    ],
    "senses": [
      {
        "pos": "n.",
        "cn": "理发师",
        "note": "",
        "chain": "本义 → 引申义"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "hair(头发) + dresser(打理的人) → 打理头发的人 → 理发师",
    "formation": "复合词（词 + 词）",
    "logic": "打理头发的人 → 理发师",
    "parts": [],
    "etymologyStatus": "真实合成：由两个已有单词拼起来，合成逻辑可查；不涉及拉丁/希腊词根。",
    "syllables": [
      "hair",
      "dress",
      "er"
    ],
    "ipaUk": "/ˈhɛɹdˌɹɛsə/",
    "ipaUs": "/ˈhɛɹdˌɹɛsɚ/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/ˈhɛɹdˌɹɛsə/ (英) /ˈhɛɹdˌɹɛsɚ/ (美)",
    "phonicsRules": [
      {
        "id": "r-controlled",
        "rule": "元音 + r 被 r 拉住，读卷舌音 /ɑr/ /ɔr/ /ɜr/",
        "example": "car, for, bird"
      },
      {
        "id": "ai",
        "rule": "ai 常读 /eɪ/",
        "example": "ai"
      }
    ],
    "forms": {
      "plural": "hairdressers"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "Mum puts a hairdresser in my little kitchen. 妈妈把理发师放进我的小厨房。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📘",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "policeman",
    "w": "policeman",
    "emoji": "👮",
    "level": "小学",
    "freq": "高频",
    "src": [
      "新概念一册·Lesson 21-30"
    ],
    "senses": [
      {
        "pos": "n.",
        "cn": "警察",
        "note": "",
        "chain": "本义 → 引申义"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "police(警察) + man(人) → 警察队伍里的人 → 警察",
    "formation": "复合词（词 + 词）",
    "logic": "警察队伍里的人 → 警察",
    "parts": [],
    "etymologyStatus": "真实合成：由两个已有单词拼起来，合成逻辑可查；不涉及拉丁/希腊词根。",
    "syllables": [
      "po",
      "lice",
      "man"
    ],
    "ipaUk": "/pəˈlismən/",
    "ipaUs": "/pəˈlismən/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "第二音节重读",
    "ipa": "/pəˈlismən/ (英) /pəˈlismən/ (美)",
    "phonicsRules": [
      {
        "id": "soft-c",
        "rule": "c 在 e/i/y 前读 /s/，其他读 /k/",
        "example": "city, cent, cat"
      }
    ],
    "forms": {
      "plural": "policemans"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "The cat plays with my policeman. 小猫在玩我的警察。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "👮",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "busy",
    "w": "busy",
    "emoji": "📘",
    "level": "小学",
    "freq": "高频",
    "src": [
      "新概念一册·Lesson 21-30"
    ],
    "senses": [
      {
        "pos": "adj.",
        "cn": "忙的",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "busy"
    ],
    "ipaUk": "/ˈbɪzi/",
    "ipaUs": "/ˈbɪzi/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/ˈbɪzi/ (英) /ˈbɪzi/ (美)",
    "phonicsRules": [
      {
        "id": "closed",
        "rule": "闭音节：元音被辅音关住，读短音（a /æ/, e /ɛ/, i /ɪ/, o /ɒ/, u /ʌ/）",
        "example": "cat, bed, pig, dog, cup"
      }
    ],
    "forms": {
      "comp": "busyer",
      "sup": "busyest"
    },
    "formsMeta": {
      "compRule": "短形容词加 -er / -est"
    },
    "phrases": [],
    "sent": "I learn the word busy today. 今天我学了 busy，意思是「忙的」。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📘",
    "anim": {
      "kind": "pulse",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-pulse"
    }
  },
  {
    "id": "lazy",
    "w": "lazy",
    "emoji": "📘",
    "level": "小学",
    "freq": "高频",
    "src": [
      "新概念一册·Lesson 21-30"
    ],
    "senses": [
      {
        "pos": "adj.",
        "cn": "懒的",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "lazy"
    ],
    "ipaUk": "/ˈleɪzi/",
    "ipaUs": "/ˈleɪzi/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/ˈleɪzi/ (英) /ˈleɪzi/ (美)",
    "phonicsRules": [
      {
        "id": "closed",
        "rule": "闭音节：元音被辅音关住，读短音（a /æ/, e /ɛ/, i /ɪ/, o /ɒ/, u /ʌ/）",
        "example": "cat, bed, pig, dog, cup"
      }
    ],
    "forms": {
      "comp": "lazyer",
      "sup": "lazyest"
    },
    "formsMeta": {
      "compRule": "短形容词加 -er / -est"
    },
    "phrases": [],
    "sent": "I learn the word lazy today. 今天我学了 lazy，意思是「懒的」。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📘",
    "anim": {
      "kind": "pulse",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-pulse"
    }
  },
  {
    "id": "clean",
    "w": "clean",
    "emoji": "📘",
    "level": "小学",
    "freq": "高频",
    "src": [
      "新概念一册·Lesson 21-30"
    ],
    "senses": [
      {
        "pos": "adj./v.",
        "cn": "干净的；打扫",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "clean"
    ],
    "ipaUk": "/klin/",
    "ipaUs": "/klin/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/klin/ (英) /klin/ (美)",
    "phonicsRules": [
      {
        "id": "ea",
        "rule": "ea 常读 /iː/ 或 /ɛ/",
        "example": "ea"
      }
    ],
    "forms": {
      "comp": "cleaner",
      "sup": "cleanest"
    },
    "formsMeta": {
      "compRule": "短形容词加 -er / -est"
    },
    "phrases": [],
    "sent": "I learn the word clean today. 今天我学了 clean，意思是「干净的；打扫」。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📘",
    "anim": {
      "kind": "pulse",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-pulse"
    }
  },
  {
    "id": "dirty",
    "w": "dirty",
    "emoji": "📘",
    "level": "小学",
    "freq": "高频",
    "src": [
      "新概念一册·Lesson 21-30"
    ],
    "senses": [
      {
        "pos": "adj.",
        "cn": "脏的",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "dirty"
    ],
    "ipaUk": "/ˈdɜːti/",
    "ipaUs": "/ˈdɝti/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/ˈdɜːti/ (英) /ˈdɝti/ (美)",
    "phonicsRules": [
      {
        "id": "r-controlled",
        "rule": "元音 + r 被 r 拉住，读卷舌音 /ɑr/ /ɔr/ /ɜr/",
        "example": "car, for, bird"
      }
    ],
    "forms": {
      "comp": "dirtyer",
      "sup": "dirtyest"
    },
    "formsMeta": {
      "compRule": "短形容词加 -er / -est"
    },
    "phrases": [],
    "sent": "I learn the word dirty today. 今天我学了 dirty，意思是「脏的」。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📘",
    "anim": {
      "kind": "pulse",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-pulse"
    }
  },
  {
    "id": "hot",
    "w": "hot",
    "emoji": "📘",
    "level": "小学",
    "freq": "高频",
    "src": [
      "新概念一册·Lesson 21-30"
    ],
    "senses": [
      {
        "pos": "adj.",
        "cn": "热的",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "hot"
    ],
    "ipaUk": "/hɑt/",
    "ipaUs": "/hɑt/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/hɑt/ (英) /hɑt/ (美)",
    "phonicsRules": [
      {
        "id": "closed",
        "rule": "闭音节：元音被辅音关住，读短音（a /æ/, e /ɛ/, i /ɪ/, o /ɒ/, u /ʌ/）",
        "example": "cat, bed, pig, dog, cup"
      }
    ],
    "forms": {
      "comp": "hoter",
      "sup": "hotest"
    },
    "formsMeta": {
      "compRule": "短形容词加 -er / -est"
    },
    "phrases": [],
    "sent": "I learn the word hot today. 今天我学了 hot，意思是「热的」。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📘",
    "anim": {
      "kind": "pulse",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-pulse"
    }
  },
  {
    "id": "cold",
    "w": "cold",
    "emoji": "📘",
    "level": "小学",
    "freq": "高频",
    "src": [
      "新概念一册·Lesson 21-30"
    ],
    "senses": [
      {
        "pos": "adj.",
        "cn": "冷的",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "cold"
    ],
    "ipaUk": "/kəʊld/",
    "ipaUs": "/koʊld/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/kəʊld/ (英) /koʊld/ (美)",
    "phonicsRules": [
      {
        "id": "closed",
        "rule": "闭音节：元音被辅音关住，读短音（a /æ/, e /ɛ/, i /ɪ/, o /ɒ/, u /ʌ/）",
        "example": "cat, bed, pig, dog, cup"
      }
    ],
    "forms": {
      "comp": "colder",
      "sup": "coldest"
    },
    "formsMeta": {
      "compRule": "短形容词加 -er / -est"
    },
    "phrases": [],
    "sent": "I learn the word cold today. 今天我学了 cold，意思是「冷的」。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📘",
    "anim": {
      "kind": "pulse",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-pulse"
    }
  },
  {
    "id": "young",
    "w": "young",
    "emoji": "📘",
    "level": "小学",
    "freq": "高频",
    "src": [
      "新概念一册·Lesson 21-30"
    ],
    "senses": [
      {
        "pos": "adj.",
        "cn": "年轻的",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "young"
    ],
    "ipaUk": "/jʌŋ/",
    "ipaUs": "/jʌŋ/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/jʌŋ/ (英) /jʌŋ/ (美)",
    "phonicsRules": [
      {
        "id": "ng",
        "rule": "ng 读 /ŋ/",
        "example": "si-ng, lo-ng"
      },
      {
        "id": "ou",
        "rule": "ou 常读 /aʊ/",
        "example": "ou"
      }
    ],
    "forms": {
      "comp": "younger",
      "sup": "youngest"
    },
    "formsMeta": {
      "compRule": "短形容词加 -er / -est"
    },
    "phrases": [],
    "sent": "I learn the word young today. 今天我学了 young，意思是「年轻的」。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📘",
    "anim": {
      "kind": "pulse",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-pulse"
    }
  },
  {
    "id": "French",
    "w": "French",
    "emoji": "📘",
    "level": "小学",
    "freq": "高频",
    "src": [
      "新概念一册·Lesson 31-40"
    ],
    "senses": [
      {
        "pos": "adj.",
        "cn": "法国的；法语",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "French"
    ],
    "ipaUk": "/fɹɛntʃ/",
    "ipaUs": "/fɹɛntʃ/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/fɹɛntʃ/ (英) /fɹɛntʃ/ (美)",
    "phonicsRules": [
      {
        "id": "ch",
        "rule": "ch 常读 /tʃ/",
        "example": "ch-air, mu-ch"
      }
    ],
    "forms": {
      "comp": "more French",
      "sup": "most French"
    },
    "formsMeta": {
      "compRule": "长形容词用 more / most"
    },
    "phrases": [],
    "sent": "I learn the word French today. 今天我学了 French，意思是「法国的；法语」。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📘",
    "anim": {
      "kind": "pulse",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-pulse"
    }
  },
  {
    "id": "German",
    "w": "German",
    "emoji": "📘",
    "level": "小学",
    "freq": "高频",
    "src": [
      "新概念一册·Lesson 31-40"
    ],
    "senses": [
      {
        "pos": "adj.",
        "cn": "德国的；德语",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "Ger",
      "man"
    ],
    "ipaUk": "/ˈdʒɜːmən/",
    "ipaUs": "/ˈdʒɝmən/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/ˈdʒɜːmən/ (英) /ˈdʒɝmən/ (美)",
    "phonicsRules": [
      {
        "id": "r-controlled",
        "rule": "元音 + r 被 r 拉住，读卷舌音 /ɑr/ /ɔr/ /ɜr/",
        "example": "car, for, bird"
      },
      {
        "id": "soft-g",
        "rule": "g 在 e/i/y 前常读 /dʒ/，其他读 /ɡ/",
        "example": "gym, page, go"
      }
    ],
    "forms": {
      "comp": "more German",
      "sup": "most German"
    },
    "formsMeta": {
      "compRule": "长形容词用 more / most"
    },
    "phrases": [],
    "sent": "I learn the word German today. 今天我学了 German，意思是「德国的；德语」。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📘",
    "anim": {
      "kind": "pulse",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-pulse"
    }
  },
  {
    "id": "Japanese",
    "w": "Japanese",
    "emoji": "📘",
    "level": "小学",
    "freq": "高频",
    "src": [
      "新概念一册·Lesson 31-40"
    ],
    "senses": [
      {
        "pos": "adj.",
        "cn": "日本的；日语",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "Ja",
      "pa",
      "nese"
    ],
    "ipaUk": "/ˌdʒæpəˈniz/",
    "ipaUs": "/ˌdʒæpəˈniz/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "第三音节重读",
    "ipa": "/ˌdʒæpəˈniz/ (英) /ˌdʒæpəˈniz/ (美)",
    "phonicsRules": [
      {
        "id": "magic-e",
        "rule": "词尾不发音的 e（magic e）让前面的元音读字母本音",
        "example": "cake, bike, note"
      }
    ],
    "forms": {
      "comp": "more Japanese",
      "sup": "most Japanese"
    },
    "formsMeta": {
      "compRule": "长形容词用 more / most"
    },
    "phrases": [],
    "sent": "I learn the word Japanese today. 今天我学了 Japanese，意思是「日本的；日语」。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📘",
    "anim": {
      "kind": "pulse",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-pulse"
    }
  },
  {
    "id": "Chinese",
    "w": "Chinese",
    "emoji": "📘",
    "level": "小学",
    "freq": "高频",
    "src": [
      "新概念一册·Lesson 31-40"
    ],
    "senses": [
      {
        "pos": "adj.",
        "cn": "中国的；汉语",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "Chi",
      "nese"
    ],
    "ipaUk": "/tʃaɪˈniz/",
    "ipaUs": "/tʃaɪˈniz/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "第二音节重读",
    "ipa": "/tʃaɪˈniz/ (英) /tʃaɪˈniz/ (美)",
    "phonicsRules": [
      {
        "id": "magic-e",
        "rule": "词尾不发音的 e（magic e）让前面的元音读字母本音",
        "example": "cake, bike, note"
      },
      {
        "id": "ch",
        "rule": "ch 常读 /tʃ/",
        "example": "ch-air, mu-ch"
      }
    ],
    "forms": {
      "comp": "more Chinese",
      "sup": "most Chinese"
    },
    "formsMeta": {
      "compRule": "长形容词用 more / most"
    },
    "phrases": [],
    "sent": "I learn the word Chinese today. 今天我学了 Chinese，意思是「中国的；汉语」。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📘",
    "anim": {
      "kind": "pulse",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-pulse"
    }
  },
  {
    "id": "English",
    "w": "English",
    "emoji": "📘",
    "level": "小学",
    "freq": "高频",
    "src": [
      "新概念一册·Lesson 31-40"
    ],
    "senses": [
      {
        "pos": "adj.",
        "cn": "英国的；英语",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "Eng",
      "lish"
    ],
    "ipaUk": "/ˈɪŋɡlɪʃ/",
    "ipaUs": "/ˈɪŋɡlɪʃ/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/ˈɪŋɡlɪʃ/ (英) /ˈɪŋɡlɪʃ/ (美)",
    "phonicsRules": [
      {
        "id": "sh",
        "rule": "sh 读 /ʃ/",
        "example": "fi-sh, sh-ip"
      },
      {
        "id": "ng",
        "rule": "ng 读 /ŋ/",
        "example": "si-ng, lo-ng"
      }
    ],
    "forms": {
      "comp": "more English",
      "sup": "most English"
    },
    "formsMeta": {
      "compRule": "长形容词用 more / most"
    },
    "phrases": [],
    "sent": "I learn the word English today. 今天我学了 English，意思是「英国的；英语」。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📘",
    "anim": {
      "kind": "pulse",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-pulse"
    }
  },
  {
    "id": "American",
    "w": "American",
    "emoji": "📘",
    "level": "小学",
    "freq": "高频",
    "src": [
      "新概念一册·Lesson 31-40"
    ],
    "senses": [
      {
        "pos": "adj.",
        "cn": "美国的",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "Amer",
      "i",
      "can"
    ],
    "ipaUk": "/əˈmɛɹəkən/",
    "ipaUs": "/əˈmɛɹəkən/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "第二音节重读",
    "ipa": "/əˈmɛɹəkən/ (英) /əˈmɛɹəkən/ (美)",
    "phonicsRules": [
      {
        "id": "r-controlled",
        "rule": "元音 + r 被 r 拉住，读卷舌音 /ɑr/ /ɔr/ /ɜr/",
        "example": "car, for, bird"
      }
    ],
    "forms": {
      "comp": "more American",
      "sup": "most American"
    },
    "formsMeta": {
      "compRule": "长形容词用 more / most"
    },
    "phrases": [],
    "sent": "I learn the word American today. 今天我学了 American，意思是「美国的」。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📘",
    "anim": {
      "kind": "pulse",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-pulse"
    }
  },
  {
    "id": "Italian",
    "w": "Italian",
    "emoji": "📘",
    "level": "小学",
    "freq": "高频",
    "src": [
      "新概念一册·Lesson 31-40"
    ],
    "senses": [
      {
        "pos": "adj.",
        "cn": "意大利的",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "Ital",
      "ian"
    ],
    "ipaUk": "/ˌɪˈtæljən/",
    "ipaUs": "/ˌɪˈtæljən/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "第二音节重读",
    "ipa": "/ˌɪˈtæljən/ (英) /ˌɪˈtæljən/ (美)",
    "phonicsRules": [
      {
        "id": "syllable",
        "rule": "先按音节切分，再逐节拼读；重音音节读得响一点、长一点",
        "example": "ital ian"
      }
    ],
    "forms": {
      "comp": "more Italian",
      "sup": "most Italian"
    },
    "formsMeta": {
      "compRule": "长形容词用 more / most"
    },
    "phrases": [],
    "sent": "I learn the word Italian today. 今天我学了 Italian，意思是「意大利的」。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📘",
    "anim": {
      "kind": "pulse",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-pulse"
    }
  },
  {
    "id": "make",
    "w": "make",
    "emoji": "📘",
    "level": "小学",
    "freq": "高频",
    "src": [
      "新概念一册·Lesson 31-40"
    ],
    "senses": [
      {
        "pos": "v.",
        "cn": "做；制造",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "make"
    ],
    "ipaUk": "/meɪk/",
    "ipaUs": "/meɪk/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/meɪk/ (英) /meɪk/ (美)",
    "phonicsRules": [
      {
        "id": "magic-e",
        "rule": "词尾不发音的 e（magic e）让前面的元音读字母本音",
        "example": "cake, bike, note"
      }
    ],
    "forms": {
      "past": "made",
      "pp": "made"
    },
    "formsMeta": {
      "verbType": "ABB",
      "verbRule": "不规则动词三态需单独记忆"
    },
    "phrases": [
      {
        "p": "make up",
        "cn": "编造；化妆",
        "why": "up=拼起来/完成 → 把零散的「拼」成一个故事或一张脸"
      },
      {
        "p": "make sure",
        "cn": "确保",
        "why": "sure=确定 → 把事情做到确定为止"
      }
    ],
    "sent": "Let's make together! 我们一起做；制造吧！",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📘",
    "anim": {
      "kind": "bounce",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-bounce"
    }
  },
  {
    "id": "model",
    "w": "model",
    "emoji": "📘",
    "level": "小学",
    "freq": "高频",
    "src": [
      "新概念一册·Lesson 31-40"
    ],
    "senses": [
      {
        "pos": "n.",
        "cn": "模型",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "mod",
      "el"
    ],
    "ipaUk": "/ˈmɑdəl/",
    "ipaUs": "/ˈmɑdəl/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/ˈmɑdəl/ (英) /ˈmɑdəl/ (美)",
    "phonicsRules": [
      {
        "id": "closed",
        "rule": "闭音节：元音被辅音关住，读短音（a /æ/, e /ɛ/, i /ɪ/, o /ɒ/, u /ʌ/）",
        "example": "cat, bed, pig, dog, cup"
      }
    ],
    "forms": {
      "plural": "models"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "I learn the word model today. 今天我学了 model，意思是「模型」。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📘",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "well",
    "w": "well",
    "emoji": "📘",
    "level": "小学",
    "freq": "高频",
    "src": [
      "新概念一册·Lesson 31-40"
    ],
    "senses": [
      {
        "pos": "adv./adj.",
        "cn": "好；健康的",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "well"
    ],
    "ipaUk": "/wɛl/",
    "ipaUs": "/wɛl/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/wɛl/ (英) /wɛl/ (美)",
    "phonicsRules": [
      {
        "id": "closed",
        "rule": "闭音节：元音被辅音关住，读短音（a /æ/, e /ɛ/, i /ɪ/, o /ɒ/, u /ʌ/）",
        "example": "cat, bed, pig, dog, cup"
      }
    ],
    "forms": {},
    "formsMeta": {},
    "phrases": [],
    "sent": "I learn the word well today. 今天我学了 well，意思是「好；健康的」。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📘",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "fine",
    "w": "fine",
    "emoji": "📘",
    "level": "小学",
    "freq": "高频",
    "src": [
      "新概念一册·Lesson 31-40"
    ],
    "senses": [
      {
        "pos": "adj.",
        "cn": "好的",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "fine"
    ],
    "ipaUk": "/faɪn/",
    "ipaUs": "/faɪn/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/faɪn/ (英) /faɪn/ (美)",
    "phonicsRules": [
      {
        "id": "magic-e",
        "rule": "词尾不发音的 e（magic e）让前面的元音读字母本音",
        "example": "cake, bike, note"
      }
    ],
    "forms": {
      "comp": "fineer",
      "sup": "fineest"
    },
    "formsMeta": {
      "compRule": "短形容词加 -er / -est"
    },
    "phrases": [],
    "sent": "I learn the word fine today. 今天我学了 fine，意思是「好的」。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📘",
    "anim": {
      "kind": "pulse",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-pulse"
    }
  },
  {
    "id": "tomorrow",
    "w": "tomorrow",
    "emoji": "📘",
    "level": "小学",
    "freq": "高频",
    "src": [
      "新概念一册·Lesson 31-40"
    ],
    "senses": [
      {
        "pos": "n.",
        "cn": "明天",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "to",
      "mor",
      "row"
    ],
    "ipaUk": "/təˈmɑˌɹəʊ/",
    "ipaUs": "/təˈmɑˌɹoʊ/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "第二音节重读",
    "ipa": "/təˈmɑˌɹəʊ/ (英) /təˈmɑˌɹoʊ/ (美)",
    "phonicsRules": [
      {
        "id": "r-controlled",
        "rule": "元音 + r 被 r 拉住，读卷舌音 /ɑr/ /ɔr/ /ɜr/",
        "example": "car, for, bird"
      },
      {
        "id": "ow",
        "rule": "ow 读 /oʊ/ 或 /aʊ/",
        "example": "ow"
      }
    ],
    "forms": {
      "plural": "tomorrows"
    },
    "formsMeta": {
      "countability": "可数名词",
      "pluralRule": "一般加 -s；s/x/ch/sh/o 结尾加 -es；辅音+y 变 ies；f/fe 变 ves"
    },
    "phrases": [],
    "sent": "I learn the word tomorrow today. 今天我学了 tomorrow，意思是「明天」。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📘",
    "anim": {
      "kind": "float",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-float"
    }
  },
  {
    "id": "nice",
    "w": "nice",
    "emoji": "📘",
    "level": "小学",
    "freq": "高频",
    "src": [
      "新概念一册·Lesson 31-40"
    ],
    "senses": [
      {
        "pos": "adj.",
        "cn": "好的；友好的",
        "note": "",
        "chain": "此义需整体记忆，不适用构词推导"
      }
    ],
    "rootId": "",
    "prefix": "",
    "suffix": "",
    "parse": "整体记忆，不适用构词推导",
    "formation": "本族语基础词",
    "logic": "这个义项来自英语自己的老词（像中文的「山」「水」），没有前缀、词根、后缀可拆，直接把声音和样子记住就好，不要硬编故事。",
    "parts": [],
    "etymologyStatus": "整体记忆，不适用构词推导：英语自己的老词，没有可拆的前后缀词根；不要硬编词源故事。",
    "syllables": [
      "nice"
    ],
    "ipaUk": "/naɪs/",
    "ipaUs": "/naɪs/",
    "ipaUkBasis": "由美音按常见英美差异规则推导，未逐词核对；请用 🇬🇧 按钮听 en-GB",
    "ipaUsBasis": "CMU 发音词典（美式）+ pyphen 连字规则",
    "stress": "首音节重读",
    "ipa": "/naɪs/ (英) /naɪs/ (美)",
    "phonicsRules": [
      {
        "id": "magic-e",
        "rule": "词尾不发音的 e（magic e）让前面的元音读字母本音",
        "example": "cake, bike, note"
      },
      {
        "id": "soft-c",
        "rule": "c 在 e/i/y 前读 /s/，其他读 /k/",
        "example": "city, cent, cat"
      }
    ],
    "forms": {
      "comp": "niceer",
      "sup": "niceest"
    },
    "formsMeta": {
      "compRule": "短形容词加 -er / -est"
    },
    "phrases": [],
    "sent": "I learn the word nice today. 今天我学了 nice，意思是「好的；友好的」。",
    "sentBasis": "按「小厨房 / 超市 / 手工 / 和猫玩」生活场景模板生成",
    "confuse": [],
    "freqBasis": "教学近似分档（参考 COCA / BNC 高频词表的教学分级思路，非逐词精确排名）；默认先推高频",
    "variant": null,
    "image": "📘",
    "anim": {
      "kind": "pulse",
      "label": "点开词条看小图动起来（可在设置里关闭动画）",
      "css": "anim-pulse"
    }
  }
];

// ============ 知识图谱 ============
const GRAPH_PREFIX_LINKS = {
  'process':'pro','success':'sub','succeed':'sub','access':'in','necessary':'in',
  'introduce':'in','produce':'pro','education':'in','reduce':'re','conductor':'con',
  'project':'pro','reject':'re','object':'in','injection':'in',
  'important':'in','transport':'in','passport':'in','reporter':'re',
  'inspect':'in','respect':'re','expect':'ex',
  'television':'in','invisible':'in',
  'predict':'pre','contradict':'con',
  'submit':'sub','admit':'in',
  'photograph':'in','geography':'in','autograph':'in',
  'telephone':'in','microphone':'in',
  'supermarket':'in'
};

// ============ 宠物体系 ============
const PETS = [
  { id:'cat', name:'小狸花', emoji:'🐱', need:0, desc:'元气满满的狸花猫，韩梓桐的第一只伙伴' },
  { id:'panda', name:'团团熊猫', emoji:'🐼', need:500, desc:'圆滚滚的大熊猫，最爱吃竹子' },
  { id:'dino', name:'豆豆恐龙', emoji:'🦖', need:1200, desc:'可爱的小恐龙，努力学习的好榜样' },
  { id:'unicorn', name:'瑞兽麒麟', emoji:'🦄', need:2200, desc:'祥瑞神兽麒麟，踏火而来带来好运' },
  { id:'dragon', name:'应龙·神兽终极', emoji:'🐲', need:3500, desc:'上古神兽应龙！狸花猫→熊猫→恐龙→麒麟→应龙，坚持学习的小勇士才能召唤' }
];
const FOODS = [
  { id:'fish', name:'小鱼干', emoji:'🐟', price:10, sat:20 },
  { id:'milk', name:'牛奶', emoji:'🥛', price:8, sat:15 },
  { id:'bamboo', name:'竹笋', emoji:'🎍', price:12, sat:25 },
  { id:'cake', name:'蛋糕', emoji:'🍰', price:20, sat:40 }
];
const CLOTHES = [
  { id:'hat', name:'小红帽', emoji:'🎩', price:30 },
  { id:'glasses', name:'学习眼镜', emoji:'👓', price:40 },
  { id:'scarf', name:'星星围巾', emoji:'🧣', price:35 }
];

// ============ 每日一句 ============
const DAILY_QUOTES = [
  { en:'Little by little, one goes far.', cn:'一步一步走，就能走很远。', rootTip:'go far —— 走得远，就像词根 cess（走）！' },
  { en:'A good book is a good friend.', cn:'好书如挚友。', rootTip:'book 是你的老朋友啦！' },
  { en:'Practice makes perfect.', cn:'熟能生巧。', rootTip:'practice 就是每天"走进"cess 词根的花园～' }
];

/* 以下常量原在 data-extra.js，v6 统一合并，避免重复追加 */
const PARTICLES = [
  {
    "id": "on",
    "w": "on",
    "ipa": "/ɒn/",
    "emoji": "📍",
    "core": "接触并停在上面",
    "why": "物体贴着某个面 → 引申为「持续进行」「穿着」「开着」",
    "scenes": "on",
    "level": "幼儿园",
    "freq": "高频",
    "uses": [
      {
        "p": "put on your coat",
        "cn": "穿上外套",
        "why": "on=贴到身体表面上→衣服盖在身上"
      },
      {
        "p": "turn on the light",
        "cn": "打开灯",
        "why": "on=从关的状态「贴到通电路上」→灯亮着"
      },
      {
        "p": "work on",
        "cn": "从事于；致力于",
        "why": "把精力「放在」这件事上面持续做"
      }
    ]
  },
  {
    "id": "over",
    "w": "over",
    "ipa": "/ˈəʊvə/",
    "emoji": "🌉",
    "core": "从一边越过到另一边；在上方覆盖",
    "why": "越过 → 结束；覆盖 → 再看一遍；从高处往下 → 俯视",
    "scenes": "over",
    "level": "小学",
    "freq": "高频",
    "uses": [
      {
        "p": "come over",
        "cn": "过来（到说话人这边）",
        "why": "从对面「越过来」到你这边"
      },
      {
        "p": "get over it",
        "cn": "克服；从…走出来",
        "why": "从困难的「上面跨过去」→翻篇了"
      },
      {
        "p": "go over your notes",
        "cn": "复习笔记",
        "why": "目光「从笔记上方扫过一遍」→再看一次"
      },
      {
        "p": "over and over",
        "cn": "一遍又一遍",
        "why": "一次「越过」之后又来一次→重复"
      }
    ]
  },
  {
    "id": "up",
    "w": "up",
    "ipa": "/ʌp/",
    "emoji": "⬆️",
    "core": "向上；离开地面；彻底完成",
    "why": "低处到高处 → 起床/上升；由下到顶 → 做完了",
    "scenes": "up",
    "level": "幼儿园",
    "freq": "高频",
    "uses": [
      {
        "p": "get up",
        "cn": "起床；起身",
        "why": "从躺/坐的「低处」到「高处」站着"
      },
      {
        "p": "give up",
        "cn": "放弃",
        "why": "把手「向上举起来」表示投降/认输"
      },
      {
        "p": "eat up",
        "cn": "吃光",
        "why": "从盘底一路吃到「上面」→全吃完了"
      },
      {
        "p": "look up a word",
        "cn": "查单词",
        "why": "目光「向上抬」去找书上的词（向上→离开当前页去查）"
      }
    ]
  },
  {
    "id": "out",
    "w": "out",
    "ipa": "/aʊt/",
    "emoji": "📤",
    "core": "从里面到外面；不在里面",
    "why": "出圈 → 消失/用完/公开发布",
    "scenes": "out",
    "level": "幼儿园",
    "freq": "高频",
    "uses": [
      {
        "p": "go out",
        "cn": "出去",
        "why": "从屋里「到外面」"
      },
      {
        "p": "run out of",
        "cn": "用完",
        "why": "东西从手里「跑出去了」→没有了"
      },
      {
        "p": "find out",
        "cn": "查明真相",
        "why": "把隐藏的信息「从暗处带出来」→公开了"
      }
    ]
  },
  {
    "id": "off",
    "w": "off",
    "ipa": "/ɒf/",
    "emoji": "🔌",
    "core": "从附着处离开；脱离",
    "why": "原本贴着→分开 → 关掉/离开/中断",
    "scenes": "off",
    "level": "小学",
    "freq": "高频",
    "uses": [
      {
        "p": "turn off the TV",
        "cn": "关电视",
        "why": "电路「脱离」通的状态→不工作了"
      },
      {
        "p": "take off your shoes",
        "cn": "脱鞋",
        "why": "鞋「离开」脚"
      },
      {
        "p": "The plane took off.",
        "cn": "飞机起飞",
        "why": "机身「离开」地面"
      }
    ]
  },
  {
    "id": "about",
    "w": "about",
    "ipa": "/əˈbaʊt/",
    "emoji": "🔄",
    "core": "在…周围；到处；大约",
    "why": "围着一个中心转 → 与它相关；转来转去 → 大约",
    "scenes": "about",
    "level": "小学",
    "freq": "高频",
    "uses": [
      {
        "p": "talk about",
        "cn": "谈论…",
        "why": "话「围着」这个主题转，不跑题"
      },
      {
        "p": "think about",
        "cn": "思考…",
        "why": "脑子「围着」这件事转"
      },
      {
        "p": "about 10 o'clock",
        "cn": "大约十点",
        "why": "在十点「前后转悠」→不精确"
      }
    ]
  },
  {
    "id": "in",
    "w": "in",
    "ipa": "/ɪn/",
    "emoji": "📥",
    "core": "在里面；进入某个范围",
    "why": "进入容器/范围 → 加入、在…方面",
    "scenes": "in",
    "level": "幼儿园",
    "freq": "高频",
    "uses": [
      {
        "p": "come in",
        "cn": "进来",
        "why": "从外「进入」屋里"
      },
      {
        "p": "in the kitchen",
        "cn": "在厨房里",
        "why": "位于厨房这个「容器」内部"
      },
      {
        "p": "be interested in",
        "cn": "对…感兴趣",
        "why": "兴趣「进入」那件事里面"
      }
    ]
  },
  {
    "id": "down",
    "w": "down",
    "ipa": "/daʊn/",
    "emoji": "⬇️",
    "core": "向下；倒下；情绪低落",
    "why": "高处到低处 → 坐下/下降/沮丧",
    "scenes": "down",
    "level": "幼儿园",
    "freq": "高频",
    "uses": [
      {
        "p": "sit down",
        "cn": "坐下",
        "why": "身体从站着的「高处」到椅子的「低处」"
      },
      {
        "p": "write down",
        "cn": "写下",
        "why": "把脑子里的想法「落到纸上（低处）」"
      },
      {
        "p": "feel down",
        "cn": "情绪低落",
        "why": "心情像掉到「低处」"
      }
    ]
  },
  {
    "id": "with",
    "w": "with",
    "ipa": "/wɪð/",
    "emoji": "🤝",
    "core": "和…一起；用…（工具）",
    "why": "两样东西相伴 → 陪同；工具「陪着」动作完成",
    "scenes": "with",
    "level": "幼儿园",
    "freq": "高频",
    "uses": [
      {
        "p": "play with friends",
        "cn": "和朋友一起玩",
        "why": "朋友「和」你在一起"
      },
      {
        "p": "cut with a knife",
        "cn": "用小刀切",
        "why": "小刀「陪着」完成切的动作"
      }
    ]
  },
  {
    "id": "for",
    "w": "for",
    "ipa": "/fɔː/",
    "emoji": "🎯",
    "core": "朝向；为了；持续一段时间",
    "why": "目标在前方 → 为了；时间向前延伸 → 持续",
    "scenes": "for",
    "level": "幼儿园",
    "freq": "高频",
    "uses": [
      {
        "p": "a gift for you",
        "cn": "给你的礼物",
        "why": "礼物「朝向」你而去"
      },
      {
        "p": "wait for",
        "cn": "等待",
        "why": "心思「朝向」要等的人"
      },
      {
        "p": "for two hours",
        "cn": "长达两小时",
        "why": "时间「向前延伸」了两小时"
      }
    ]
  }
];
Object.assign(GRAPH_PREFIX_LINKS, {
  "process": "pro",
  "success": "sub",
  "succeed": "sub",
  "access": "in",
  "necessary": "in",
  "introduce": "in",
  "produce": "pro",
  "education": "in",
  "reduce": "re",
  "conductor": "con",
  "project": "pro",
  "reject": "re",
  "object": "in",
  "injection": "in",
  "important": "in",
  "transport": "in",
  "passport": "in",
  "reporter": "re",
  "inspect": "in",
  "respect": "re",
  "expect": "ex",
  "television": "in",
  "invisible": "in",
  "predict": "pre",
  "contradict": "con",
  "submit": "sub",
  "admit": "in",
  "photograph": "in",
  "geography": "in",
  "autograph": "in",
  "telephone": "in",
  "microphone": "in",
  "supermarket": "in",
  "attract": "in",
  "extract": "ex",
  "position": "in",
  "compose": "con",
  "postpone": "in",
  "convention": "con",
  "event": "ex",
  "prevent": "pre",
  "convert": "con",
  "reverse": "re",
  "transfer": "trans",
  "prefer": "pre",
  "influence": "in",
  "construct": "con",
  "instruct": "in",
  "describe": "de",
  "accept": "in",
  "receive": "re",
  "confident": "con",
  "generate": "in",
  "remember": "re",
  "manual": "in",
  "pedal": "in",
  "survive": "in",
  "grateful": "in",
  "congratulate": "con",
  "affect": "in",
  "complicate": "con",
  "depend": "de",
  "recognize": "re",
  "reform": "re",
  "option": "in",
  "immortal": "in",
  "innovate": "in",
  "aquarium": "in"
});
