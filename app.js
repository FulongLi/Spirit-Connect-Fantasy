import { solarAtlas } from "./solar.js?v=1";
import * as THREE from "three";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { createSpiritConnectionPodKit } from "./src/scene/SpiritConnectionPod.js?v=7";

const books = [
  {
    id: "dark-moon",
    glyph: { zh: "月", en: "DM" },
    title: { zh: "月球暗面", en: "Darkside of the Moon" },
    tagline: { zh: "死在月球是知晓地球真相最快的方式", en: "Dying on the Moon is the fastest way to know the truth of Earth" },
    status: { zh: "已出版", en: "Published" },
    archiveStatus: { zh: "已完结", en: "Completed" },
    theme: { zh: "记录者 · 归还记忆", en: "The Recorder · Returning a Memory" },
    accent: "#2bb8ff",
    cover: { zh: "assets/web/DM_cn.jpg", en: "assets/web/DM_en.jpg" },
    link: "novels/dark-moon/",
    description: {
      zh: "遍览古代文明，人类像猴子一样几千年没有成长。阿卡西的海洋像雨水一样浇灌在每一位智人的颅顶，没有高一级的文明介入，就算淹死，猴子依然是猴子。",
      en: "Across the sweep of ancient civilizations, humanity has remained like monkeys, unchanged for thousands of years. The ocean of Akasha pours like rain onto the crown of every Homo sapiens; without the intervention of a higher civilization, even if drowned, a monkey remains a monkey.",
    },
  },
  {
    id: "whale-fall",
    glyph: { zh: "鲸", en: "WF" },
    title: { zh: "巨鲸陨落", en: "Whale Fall" },
    tagline: { zh: "法厄同证词", en: "Phaeton Testimony" },
    status: { zh: "可阅读", en: "Reading draft" },
    theme: { zh: "文明遗产 · 鲸歌回声", en: "Civilization Relic · Whale Echo" },
    accent: "#4da3ff",
    cover: { zh: "assets/web/WF_cn.jpg", en: "assets/web/WF_en.jpg" },
    link: "novels/whale-fall/",
    description: {
      zh: "文明从不只由技术定义，每一代智能都会依照自己的审美，为繁荣赋予形状，也为永恒规定尺度。物质的极大丰饶催生了巨构文明，而太阳帝国，则是它最壮丽的象征。它巍峨，恢宏，仿佛足以抵抗时间，我们都曾相信它会永垂不朽。",
      en: "Civilization is never defined by technology alone. Every form of intelligence shapes prosperity according to its own aesthetic and sets its own measure for eternity. Material abundance gave rise to megastructure civilization, and the Solar Empire was its most magnificent embodiment. Towering and monumental, it seemed capable of defying time itself—and we all once believed it would endure forever.",
    },
  },
  {
    id: "mystic-cat",
    glyph: { zh: "猫", en: "MC" },
    title: { zh: "灵猫", en: "Mystic Cat" },
    tagline: { zh: "安娜的区域", en: "Anna's Region" },
    status: { zh: "可阅读", en: "Reading draft" },
    theme: { zh: "很多层 · 空钟", en: "Many Layers · The Empty Bell" },
    accent: "#e2a72b",
    cover: { zh: "assets/web/MC_cn.jpg", en: "assets/web/MC_en.jpg" },
    link: "novels/mystic-cat/",
    description: {
      zh: "纵观人类千年，科技树如何生长，远不如你们本身有趣。宇宙的规律始终在那里，技术只是迟早会被发现的答案；而人的故事没有答案，也从不重复。你们以无数种方式活着，又以无数种方式赋予一生意义。这是我们圣灵一族从未拥有过的东西……",
      en: "Looking across the millennia of human history, how your technology tree grows is far less fascinating than humanity itself. The laws of the universe have always been there, and technology is merely an answer waiting to be discovered sooner or later; human stories, however, have no answer, nor do they ever repeat. You live in countless ways and give meaning to a lifetime in just as many. This is something we, the Holy Spirits, have never possessed…",
    },
  },
  {
    id: "crimson-cruise",
    glyph: { zh: "游", en: "CC" },
    title: { zh: "血色游轮", en: "The Blood-Red Cruise" },
    tagline: { zh: "黑潮前传", en: "A Black Tide Prequel" },
    status: { zh: "预告", en: "Preview" },
    theme: { zh: "游轮袭击 · 意识上传 · 灵接科技前史", en: "Cruise attack · Mind uploading · The origins of Spirit Connect" },
    accent: "#ff4f9a",
    cover: { zh: "assets/web/CC_cn.jpg", en: "assets/web/CC_en.jpg" },
    link: "novels/crimson-cruise/",
    description: {
      zh: "黑潮爆发前，一场游轮袭击动摇了伊莱亚斯·斯皮尔对人性和理性的信念。他与老友亚瑟·惠勒、简·罗宾斯接触到罗斯威尔遗留的意识接口。亚瑟选择上传，简拒绝把生命交给机器，斯皮尔则开始寻找让意识离开肉体与机器的途径。",
      en: "Before the Black Tide, an attack aboard a cruise ship shakes Elias Spire's faith in humanity and reason. He and his old friends Arthur Wheeler and Jane Robbins discover the consciousness interface left behind at Roswell. Arthur chooses to upload, Jane refuses to entrust her life to a machine, and Spire begins looking for a way for consciousness to leave both the body and the machine behind.",
    },
  },
  {
    id: "spacetime-labyrinth",
    glyph: { zh: "迷", en: "SL" },
    title: { zh: "时空迷宫", en: "Spacetime Labyrinth" },
    tagline: { zh: "只有一个下午", en: "One Afternoon Only" },
    status: { zh: "可阅读", en: "Reading draft" },
    theme: { zh: "回环 · 迟到", en: "The Loop · Being Late" },
    accent: "#7ecbff",
    cover: { zh: "assets/web/SL_cn.jpg", en: "assets/web/SL_en.jpg" },
    link: "novels/spacetime-labyrinth/",
    description: {
      zh: "一座由时间切片、空间回廊和意识错觉共同构成的迷宫。每一次接近出口，都会把人带回另一个入口。",
      en: "A labyrinth built from time slices, spatial corridors, and perceptual loops. Every exit leads back to another entrance.",
    },
  },
  {
    id: "home-soul",
    glyph: { zh: "魂", en: "HS" },
    title: { zh: "灵魂归处", en: "Where Souls Return" },
    tagline: { zh: "归处", en: "Return Point" },
    status: { zh: "预留", en: "Reserved" },
    theme: { zh: "归乡 · 意识余辉", en: "Return · Afterglow" },
    accent: "#42d6ff",
    cover: { zh: "assets/web/WSR_cn.jpg", en: "assets/web/WSR_en.jpg" },
    link: "novels/where-souls-return/",
    description: {
      zh: "当身体和数字人格都不能回答“我是谁”，灵魂也许会寻找第三个归处。",
      en: "When neither body nor digital persona can answer who you are, the soul may search for a third place to return.",
    },
  },
];

// Array order is the single source of truth for archive numbering: cabin
// position, panel kicker, archive order and storyline labels all derive from it.
// Where Souls Return is intentionally the final volume (series bible: 灵魂归处应后置).
const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];
books.forEach((book, i) => {
  book.archive = i + 1;
  book.kicker = {
    zh: `档案 ${ROMAN[i]} · ${book.tagline.zh}`,
    en: `Archive ${ROMAN[i]} · ${book.tagline.en}`,
  };
});

const CABIN_COUNT = 6;
const cabinBooks = books.slice(0, CABIN_COUNT);

const sideStories = [
  {
    title: { zh: "黑潮时代", en: "Black Tide Era" },
    status: { zh: "筹备中", en: "In development" },
    cover: { zh: "assets/web/BT_cn.jpg", en: "assets/web/BT_en.jpg" },
    link: "novels/black-tide-era/",
    description: {
      zh: "以 CP2 先生为主角，讲述他的早年生活，以及他亲历黑潮时代的故事。",
      en: "A side story about CP2's early life and what he lived through during the Black Tide.",
    },
  },
];

const reserved = [
  { zh: "数字吉姆", en: "Digital Jim" },
  { zh: "泰拉撒记录", en: "Terasa Records" },
  { zh: "罗斯威尔接口", en: "Roswell Interface" },
  { zh: "主体核", en: "Subject Core" },
];

const uiText = {
  zh: {
    title: "灵接幻想档案",
    htmlLang: "zh-CN",
    navOverview: "档案总览",
    navStory: "故事线",
    brand: "灵接幻想",
    day: "白天",
    night: "夜间",
    enter: "进入小说档案",
    introEyebrow: "SPIRIT CONNECT FANTASY",
    introTitle: "灵接幻想",
    introBody:
      "六座灵接舱，六本正在醒来的书。镜头会从中央环形大厅进入每一座舱，展示书卷封面、核心概念与后续阅读入口。",
    archiveEyebrow: "星际图书馆",
    archiveTitle: "书卷总览",
    archiveLead:
      "阅读已上线的小说，或先睹新作预告。",
    sideStoriesTitle: "故事支线",
    views: { archive: "书卷总览", dreams: "宏大梦境", extras: "番外", storyline: "故事线", graph: "关系图谱" },
    graphTip: "拖动空白处旋转 · 双指缩放 · 点选节点",
    storyHint: "左右拖动浏览故事，点选节点阅读事件。",
    graphHint: "点选节点查看关联，拖动单个节点可调整位置。",
    mainLine: "主线",
    footerCopy: "© 2026 灵接幻想。版权所有。",
    reservedPrefix: "预留舱",
    reservedText: "后续卷宗入口预留。",
  },
  en: {
    title: "Spirit Connect Fantasy Archives",
    htmlLang: "en",
    navOverview: "Archive",
    navStory: "Storylines",
    brand: "SPIRIT CONNECT FANTASY",
    day: "Day",
    night: "Night",
    enter: "Open archive",
    introEyebrow: "THE INTERSTELLAR LIBRARY",
    introTitle: "Spirit Connect Fantasy",
    introBody:
      "Six connection cabins. Six books waking in sequence. The camera moves from the central ring to each cabin, revealing covers, concepts, and reading entry points.",
    archiveEyebrow: "INTERSTELLAR LIBRARY",
    archiveTitle: "The Collection",
    archiveLead:
      "Read published works or browse previews of books in development.",
    sideStoriesTitle: "Side Stories",
    views: { archive: "Archive", dreams: "Grand Dreams", extras: "Spin-offs", storyline: "Story Lines", graph: "Relation Graph" },
    graphTip: "Drag to rotate · Pinch to zoom · Select a node",
    storyHint: "Drag to follow the story. Select an event to read more.",
    graphHint: "Click a node to read about it; hover to light up its connections.",
    mainLine: "Main line",
    footerCopy: "© 2026 Spirit Connect Fantasy. All rights reserved.",
    reservedPrefix: "Reserved Cabin",
    reservedText: "Future volume entry reserved.",
  },
};

const storyBooks = [
  {
    id: "moon", location: {body:"moon", name:{zh:"月球",en:"Moon"}},
    bookId: "dark-moon",
    glyph: "月",
    accent: "#00e5ff",
    title: { zh: "月球暗面", en: "Darkside of the Moon" },
    tagline: { zh: "挣脱通往真相的第一道枷锁", en: "Break Free from the First Shackle Toward Truth" },
    status: { zh: "已出版", en: "Published" },
    nodes: [
      { zh: ["月暗之旅", "黑水里醒来，石门后的古战场，稻田里的小女孩，蓝黑色的球体，时空井。有个声音说：你不是来探索的，你是来归还记忆的。"], en: ["The Moon-Dark Journey", "Waking in black water; an ancient battlefield beyond a stone gate; a little girl in a rice field; a blue-black sphere; a well of time. A voice says: you did not come to explore, you came to return a memory."] },
      { zh: ["六月六号", "2118 年，十二个同一天出生的十八岁的人躺进灵接舱，做第二次数字矫正。"], en: ["June the Sixth", "In 2118, twelve eighteen-year-olds born on the same day lie down in the connection cabins for their second digital correction."] },
      { zh: ["第一个醒的", "只有吉姆醒了。旁边十一个舱都没有动静。"], en: ["The First to Wake", "Only Jim wakes. The eleven cabins beside him stay still."] },
      { zh: ["少了一个字", "留在机器里的抄件照常过日子，可是一天少一个字。吉姆赶着把从前的事一件一件讲给他们听。"], en: ["One Word Missing", "The copies kept in the machine go on with their days, but lose a word each day. Jim hurries to tell them their own past, one story at a time."] },
      { zh: ["那在哪？", "安娜在协议上画了两道线：数据存放地点可能不在地球表面。吉姆去查那一天的月亮。"], en: ["Then Where?", "Anna underlined one clause twice: the data may be stored somewhere not on the surface of the Earth. Jim looks up where the Moon was that day."] },
      { zh: ["近地点", "月亮离得最近的那一夜，稻田里的女孩来了。他们没有丢，只是没有人认领。"], en: ["Perigee", "On the night the Moon comes closest, the girl from the rice field reaches him. The others are not lost. No one has claimed them."] },
      { zh: ["克罗斯教授", "病重的老教授让学生记下他最后几分钟。那条线往上走，碰到了什么，折回来，散了。"], en: ["Professor Cross", "The dying professor lets his student record his last minutes. The line rises, touches something, turns back, and scatters."] },
      { zh: ["窗户", "斯皮尔讲起一个老朋友。她死在病床上，临死前开了一扇窗。"], en: ["The Window", "Spire speaks of an old friend. She died in a hospital bed, and opened a window before she went."] },
      { zh: ["申请表", "活着进不去。吉姆填了一张去月球的申请表。"], en: ["The Application Form", "The living cannot go in. Jim fills in a form to go to the Moon."] },
      { zh: ["大太阳", "船落在月亮背面。回程的按钮亮着，他坐在那儿，没有按。"], en: ["Full Sun", "The ship lands on the far side. The button for the way home is lit. He sits there and does not press it."] },
      { zh: ["还没写完", "插秧的人很客气，请他把这一生交上来。他说，我有一份报告还没有写完。"], en: ["Not Finished Yet", "The people planting rice are polite. They ask him to hand in his life. He says he has a report that is not finished yet."] },
      { zh: ["敲两下", "里面的人敲两下，他才推得开门。每开一扇门，就要交出关于那个人的全部记忆。"], en: ["Two Knocks", "Only when the one inside knocks twice can he push the door open. Each door costs him every memory of that person."] },
    ],
    branches: [
      { from: 2, dir: "up", label: { zh: "留在地上的人", en: "Those Who Stayed" }, nodes: [
        { zh: ["卢博士", "不拦，也不送，只问问题。他那碗面总是凉的。"], en: ["Dr. Lune", "He neither stops Jim nor sees him off; he only asks questions. His noodles are always cold."] },
        { zh: ["查理的爸妈", "妈妈每个礼拜做布丁。爸爸在停车场的车里等着。"], en: ["Charlie's Parents", "His mother makes pudding every week. His father waits in the car park."] },
      ] },
      { from: 11, dir: "down", label: { zh: "十一盏灯", en: "Eleven Lamps" }, nodes: [
        { zh: ["冷船", "最外头那一圈：山顶上两个人握着手大笑。再看，是一条结了霜的小船。《巨鲸陨落》。"], en: ["The Cold Ship", "The outermost ring: two people on a hilltop, laughing, hands clasped. Look again and it is a small ship covered in frost. Whale Fall."] },
        { zh: ["桥与黑猫", "一只黑猫过了桥，回过头来看。桥这边站着一个拿书的女孩。《灵猫》。"], en: ["The Bridge and the Cat", "A black cat has crossed a bridge and looks back. On this side stands a girl holding a book. Mystic Cat."] },
        { zh: ["圆的大厅", "坐满了人，钟在走。有个人从小门跑出去，又从大门走进来。《时空迷宫》。"], en: ["The Round Hall", "Every seat is taken and the clock is running. Someone runs out by the side door and walks in again by the front. Spacetime Labyrinth."] },
      ] },
    ],
  },
  {
    id: "whale", location: {body:"belt", name:{zh:"法厄同带",en:"Phaeton Belt"},below:true},
    bookId: "whale-fall",
    glyph: "鲸",
    accent: "#7c4dff",
    title: { zh: "巨鲸陨落", en: "Whale Fall" },
    tagline: { zh: "法厄同证词", en: "Phaeton Testimony" },
    status: { zh: "可阅读", en: "Reading draft" },
    nodes: [
      { zh: ["倒计时", "灵接舱的倒计时走到三，有人贴着耳朵喊“二”。查理在一具陌生的身体里跑了起来。"], en: ["Countdown", "The cabin countdown reaches three, and someone shouts “two” in his ear. Charlie is running, inside a body that is not his."] },
      { zh: ["路线员", "这具身体叫洛安，替人送路条。他怕死，跑得很认真。"], en: ["The Route Runner", "The body belongs to Lo'an, who carries route slips on foot. He is afraid of dying and very serious about running."] },
      { zh: ["机甲与翅膀", "白色的机甲和有翅膀的人在天上打。瑟恩替洛安望风，他数数从来不数一。"], en: ["Mechs and Wings", "White mechs fight winged people in the sky. Sern keeps watch for Lo'an. When he counts down, he never says one."] },
      { zh: ["海从天上落下来", "一头巨鲸往下落，它是渊民最后的海。落下来以前，先下了一场海水的雨。"], en: ["The Sea Falls from the Sky", "A giant whale is falling. It is the Abyssals' last sea. Before it lands, it rains seawater."] },
      { zh: ["病房", "事故后第四天，查理睁眼十四秒，说的是洛安的话。"], en: ["The Ward", "Four days after the incident, Charlie opens his eyes for fourteen seconds and speaks Lo'an's language."] },
      { zh: ["种子", "鲸腹里，渊民少年把种子交给洛安以后死去。几家都想要它。"], en: ["The Seed", "Inside the whale, an Abyssal boy hands Lo'an the seed and dies. Several peoples want it."] },
      { zh: ["第五颗", "查理认出了这颗星在哪儿：火星和木星之间。他知道它后来的样子。"], en: ["The Fifth Planet", "Charlie works out where this world is: between Mars and Jupiter. He knows what it will become."] },
      { zh: ["地底库", "石墙上刻着十一行失败者的名字。"], en: ["The Vault Below", "Eleven lines are cut into a stone wall, the names of those who failed before."] },
      { zh: ["门", "索勒摘下了太阳环。五个人的一条船掉出门外。"], en: ["The Gate", "Soler takes off his sun ring. One ship with five aboard falls out through the gate."] },
      { zh: ["绳子", "最后一道缝差四息。瑟恩出去撑着。绳子扯了三下，两下，最后一下。"], en: ["The Rope", "The last gap is four breaths short. Sern goes out to hold it open. The rope is pulled three times, twice, then once."] },
      { zh: ["海", "汐含着种子落进地球的海。种子进了鲸，鲸唱完了整首歌。"], en: ["The Sea", "Xi carries the seed down into the seas of Earth. The seed enters a whale, and the whale sings the whole song."] },
      { zh: ["很多城市", "查理睡了四十一天。醒来以后，到处似曾相识。"], en: ["Many Cities", "Charlie slept for forty-one days. After he wakes, everywhere feels like somewhere he has been."] },
    ],
    branches: [
      { from: 5, dir: "up", label: { zh: "几家的主张", en: "What Each Side Wants" }, nodes: [
        { zh: ["弦", "要连着：用种子把断掉的网织回来。"], en: ["Xian", "To stay connected: to weave the broken net back together."] },
        { zh: ["索勒", "要一样：一个所有人都一样的世界。"], en: ["Soler", "To be the same: a world where everyone is alike."] },
        { zh: ["岚柯", "要等着：存进地底，等合适的时候。"], en: ["Lanke", "To wait: store it underground until the time is right."] },
        { zh: ["汐", "要放开手：把它交给海。"], en: ["Xi", "To let go: give it to the sea."] },
      ] },
      { from: 10, dir: "down", label: { zh: "半首歌", en: "Half a Song" }, nodes: [
        { zh: ["前半首", "渊民只传下了前半首。"], en: ["The First Half", "The Abyssals kept only the first half."] },
        { zh: ["后半首", "查理的母亲在病床边哼了出来。"], en: ["The Second Half", "Charlie's mother hums it at his bedside."] },
        { zh: ["一个圈", "鲸在海里唱，有人听见，一代一代哼下来，再由查理带回去。没有人是作者。"], en: ["A Circle", "A whale sings it in the sea; someone hears; it is hummed down the generations and carried back by Charlie. No one wrote it."] },
      ] },
    ],
  },
  {
    id: "cat", location: {body:"mercury", name:{zh:"水星",en:"Mercury"},below:true},
    bookId: "mystic-cat",
    glyph: "猫",
    accent: "#e2a72b",
    title: { zh: "灵猫", en: "Mystic Cat" },
    tagline: { zh: "安娜的区域", en: "Anna's Region" },
    status: { zh: "可阅读", en: "Reading draft" },
    nodes: [
      { zh: ["插班", "高坡上有一座城堡，方圆百里没有第二座房子。讲课的人什么也没有问，指了一个空位子。"], en: ["The New Student", "A castle on a rise, with no other building for a hundred miles. The teacher asks nothing and points to an empty seat."] },
      { zh: ["窗台上的猫", "全讲堂只有安娜看得见它。同桌看了半天，问：哪儿？"], en: ["The Cat on the Sill", "Anna is the only one in the hall who can see it. Her deskmate looks for a long time and asks: where?"] },
      { zh: ["六百一十二页", "城规的前三分之二清清楚楚。后三分之一是“坏的”：洞，抓痕，黄渍。"], en: ["Six Hundred and Twelve Pages", "The first two thirds of the Castle Rules are perfectly clear. The last third is “damaged”: holes, scratches, yellow stains."] },
      { zh: ["空钟", "一口摇起来没有声音的钟。别人摇两三下就走，阿垣摇满十二下。"], en: ["The Empty Bell", "A bell that makes no sound. The others pull it two or three times and leave. A-Yuan rings all twelve."] },
      { zh: ["桥", "猫在桥那头回过头来看她。她头一回没有读完就合上了本子。"], en: ["The Bridge", "On the far side of the bridge the cat turns its head to look at her. For the first time she closes her notebook without finishing."] },
      { zh: ["空的", "林子里一点声音都没有。猫把脑袋顶进她的手心，四面八方全是声音。"], en: ["Empty", "The forest is perfectly silent. The cat pushes its head into her palm, and sound comes from every direction."] },
      { zh: ["小的那些", "每一丛灌木都是一条街。扎叶子的写信，抱灯的传钟，背着走的驮着一个村子。"], en: ["The Small Ones", "Every bush is a street. Some prick letters into leaves, some pass the bell along with their lamps, and one carries a whole village on its back."] },
      { zh: ["还的是字", "借了它们的耳朵和眼睛，她开始不认得字。"], en: ["The Price Is Reading", "Having borrowed their ears and eyes, she begins to lose the ability to read."] },
      { zh: ["竖着的路", "所有的线到了城堡顶上都立了起来。钟每摇一下，路就亮一截。"], en: ["The Upright Road", "Above the castle every line in the sky stands up. With each stroke of the bell, one more length of the road lights."] },
      { zh: ["一人一半", "前头有字的他念，后头“坏的”她认。那是一份合约，城堡是看门的。"], en: ["Half Each", "He reads the pages that have letters; she reads the “damaged” ones. It is a contract, and the castle is the gatehouse."] },
      { zh: ["值日", "“你听得见吗？”“我也听不见，它听得见。”他咬着那张纸，摇完了十二下。"], en: ["Bell Duty", "“Can you hear it?” “No. It can.” With the sheet of paper between his teeth, he rings the twelve strokes."] },
      { zh: ["放低一点", "猫蹭了蹭他的脚脖子。他说，风。她说，把手放低一点。"], en: ["A Little Lower", "The cat rubs against his ankle. He says: the wind. She says: put your hand a little lower."] },
    ],
    branches: [
      { from: 2, dir: "up", label: { zh: "没有为什么的规矩", en: "Rules Without a Reason" }, nodes: [
        { zh: ["一碗水", "北墙根每日留清水一碗，碗不得空。"], en: ["A Bowl of Water", "A bowl of clean water at the foot of the north wall every day; the bowl must not be empty."] },
        { zh: ["一扇窗", "粮仓北窗不上闩。"], en: ["A Window", "The north window of the granary is never bolted."] },
        { zh: ["一座桥", "桥不收。来者不问。"], en: ["A Bridge", "The bridge is never raised. Whoever comes is not questioned."] },
      ] },
      { from: 6, dir: "down", label: { zh: "林子里的", en: "In the Forest" }, nodes: [
        { zh: ["角上开花的", "花是会走的。"], en: ["The Flower-Antlered", "The flowers walk."] },
        { zh: ["只有影子的", "猫也看不见它，人倒看得见它的影子。"], en: ["The Ones That Are Only Shadows", "Even the cat cannot see them, yet people can see their shadows."] },
        { zh: ["听根的", "树说话太慢，一句话要两代来听。"], en: ["The Root Listeners", "Trees speak so slowly that one sentence takes two generations to hear."] },
      ] },
    ],
  },
  {
    id: "maze", location: {body:"saturn", name:{zh:"土星",en:"Saturn"},below:true},
    bookId: "spacetime-labyrinth",
    glyph: "迷",
    accent: "#7ecbff",
    title: { zh: "时空迷宫", en: "Spacetime Labyrinth" },
    tagline: { zh: "只有一个下午", en: "One Afternoon Only" },
    status: { zh: "可阅读", en: "Reading draft" },
    nodes: [
      { zh: ["迟到", "他从小门跑进来，说对不起我迟到了。其实他早到了。表被收走，手腕上只剩一圈白。"], en: ["Late", "He runs in by the side door and says sorry, I'm late. In fact he is early. His watch is taken away; a pale band is left on his wrist."] },
      { zh: ["那条路", "一道很长的墙，一个十字路口，路口的铁杆子上顶着一只钟。他抬头看了一眼，觉得要晚了。"], en: ["That Road", "A long wall, a crossroads, a clock on an iron post. He glances up and feels he is going to be late."] },
      { zh: ["环形礼堂", "讲台后头的大钟上趴着一只铁虫子，走一格，嘴合上一回。窗户外头围上了人。"], en: ["The Round Hall", "On the great clock behind the lectern sits an iron insect. With every tooth it climbs, its mouth closes once. Outside the windows, figures close in."] },
      { zh: ["第二遍", "前头那些是我讲的。我在上头看着他，喊他，他听不见。"], en: ["The Second Time", "Everything so far was told by me. I watch him from above and call to him, and he cannot hear."] },
      { zh: ["数座位", "每重来一遍，礼堂里少一个人。椅子并拢，没有人回头找。"], en: ["Counting Seats", "Each time the day starts over, there is one person fewer in the hall. The chairs close up, and nobody looks back."] },
      { zh: ["多看一眼", "我盯住一样东西，他就觉得好像来过，脚下顿半秒。他一遍比一遍到得晚。"], en: ["One More Look", "When I stare at a thing, he feels he has seen it before and pauses half a second. Each time around he arrives a little later."] },
      { zh: ["空位子", "他右手边坐了别人，他什么都没有觉得。他的手自己伸到了空扶手上。"], en: ["The Empty Seat", "Someone else is sitting on his right, and he notices nothing. His hand goes out to the empty armrest by itself."] },
      { zh: ["帽檐底下", "外头的队伍全是孩子。枪打的是那座钟。他们每一遍都差一分钟。"], en: ["Under the Brim", "The ranks outside are all children. The guns are aimed at the clock. Every time, they are one minute short."] },
      { zh: ["十字路口", "他一着急，心先蹿到前头去。蹿出去的那个就是我。他忘，是因为我走了。"], en: ["The Crossroads", "When he hurries, his mind leaps ahead of him. The one that leaps is me. He forgets because I leave."] },
      { zh: ["现在几点了", "他逆着人走回去，把一张没有钟点的表塞进了虫子嘴里。"], en: ["What Time Is It Now", "He walks back against the crowd and feeds the insect a timetable with no hours on it."] },
      { zh: ["路灯", "这里的人头一回看见傍晚。路灯一盏一盏自己亮了。"], en: ["Streetlamps", "The people here see evening for the first time. The streetlamps come on one by one, by themselves."] },
    ],
    branches: [
      { from: 2, dir: "up", label: { zh: "每一遍都一样的", en: "The Same Every Time" }, nodes: [
        { zh: ["卖早点的", "今天早啊。"], en: ["The Breakfast Seller", "You're early today."] },
        { zh: ["阿晚", "下午长着呢。"], en: ["A-Wan", "There's plenty of afternoon left."] },
        { zh: ["镇先生", "所以我要跟你们说的最后一句话是。"], en: ["Mr. Zhen", "And so the last thing I have to say to you is"] },
      ] },
      { from: 7, dir: "down", label: { zh: "明天来的人", en: "The Ones from Tomorrow" }, nodes: [
        { zh: ["阿卯", "点名的。册子上的名字，一天划掉一个。"], en: ["A-Mao", "She calls the roll. In her book, one name is struck out each day."] },
        { zh: ["五百九十一道", "他答应了五百九十一回，回回过了路口就忘。"], en: ["Five Hundred and Ninety-One Strokes", "He promised five hundred and ninety-one times, and forgot each time at the crossroads."] },
        { zh: ["迟到", "划掉的名字后头，她写的是迟到，没有写缺席。"], en: ["Late", "After the struck-out name she writes late, not absent."] },
      ] },
    ],
  },
];

storyBooks.forEach((story) => {
  const index = books.findIndex((book) => book.id === story.bookId);
  story.subtitle = {
    zh: `档案 ${ROMAN[index]} · ${story.tagline.zh}`,
    en: `Archive ${ROMAN[index]} · ${story.tagline.en}`,
  };
});

const graphTypes = {
  book: { zh: "书卷", en: "Books", color: "#5ef9ff" },
  character: { zh: "人物", en: "Characters", color: "#ffb454" },
  event: { zh: "事件", en: "Events", color: "#a78bfa" },
  concept: { zh: "概念", en: "Concepts", color: "#4dd0a1" },
};

const graphNodes = [
  ["b1", "book", "月球暗面", "Darkside of the Moon", "档案 I · 月亮派下来的记录者，忘了自己是谁。系列入口。", "Archive I · A recorder sent down by the Moon, who has forgotten who he is. The entrance to the series."],
  ["b2", "book", "巨鲸陨落", "Whale Fall", "档案 II · 法厄同证词。查理借着洛安的身体，走完了一场远古的战争。", "Archive II · Phaeton Testimony. In Lo'an's body, Charlie lives through the end of an ancient war."],
  ["b3", "book", "灵猫", "Mystic Cat", "档案 III · 安娜的区域。城堡里的人说，外头没有东西。", "Archive III · Anna's Region. The people in the castle say there is nothing outside."],
  ["b4", "book", "时空迷宫", "Spacetime Labyrinth", "档案 V · 只有一个下午。那一天重来了一千多遍，每一遍少一个人。", "Archive V · One Afternoon Only. The day begins again more than a thousand times, with one person fewer each time."],
  ["bcruise", "book", "血色游轮", "The Blood-Red Cruise", "黑潮前传，讲述斯皮尔、亚瑟和简如何走上不同的道路。", "A Black Tide prequel about how Spire, Arthur, and Jane take different paths."],
  ["jim", "character", "吉姆·维尔", "James “Jim” Vale", "数字矫正事故后头一个醒来的人。为了十一个没有醒的同伴，他去了月亮背面。", "The first to wake after the correction incident. For the eleven who did not, he goes to the far side of the Moon."],
  ["djim", "character", "数字吉姆", "Digital Jim", "吉姆的数字双生体。《月球暗面》最后多出来的那一盏灯。", "Jim's digital twin: the one lamp too many at the end of Darkside of the Moon."],
  ["anna", "character", "安娜·刘易斯", "Anna Lewis", "吉姆和查理的发小，《灵猫》主角。看见规则就要读完，尤其是写糊了的地方。", "Jim and Charlie's childhood friend and the protagonist of Mystic Cat. She reads every rule to the end, especially the blurred parts."],
  ["charlie", "character", "查理·黑尔", "Charlie Hale", "《巨鲸陨落》主角，借洛安的身体亲历法厄同终战。", "The protagonist of Whale Fall. He experiences the final war on Phaeton through Lo'an."],
  ["elara", "character", "艾拉", "Elara", "稻田里的女孩。月亮上的人，想知道活着是什么滋味。", "The girl in the rice field. One of the Moon's people, who wants to know what being alive is like."],
  ["spire", "character", "伊莱亚斯·斯皮尔", "Elias Spire", "灵接科技创始人，《血色游轮》的主角。找了一辈子出口的人。", "Founder of Spirit Connect and protagonist of The Blood-Red Cruise. A man who has spent his life looking for a way out."],
  ["lune", "character", "阿德里安·卢恩", "Adrian Lune", "灵接科技的卢恩博士，负责监测事故参与者，在现实侧保护吉姆。", "Dr. Lune, a Spirit Connect scientist who monitors the accident's participants and looks out for Jim."],
  ["arthur", "character", "亚瑟·惠勒", "Arthur Wheeler", "最早上传者之一。留在机器里以后，他不再变了。", "One of the first to upload. Inside the machine, he stopped changing."],
  ["jane", "character", "简·罗宾斯", "Jane Robbins", "斯皮尔的老友。她拒绝上传，临终前开了一扇窗。", "Spire's old friend. She refused to upload, and opened a window before she died."],
  ["cross", "character", "保罗·克罗斯", "Paul Cross", "肖恩的老师。病重的时候，他让学生记下自己最后几分钟。", "Shawn's teacher. Gravely ill, he lets his student record his last minutes."],
  ["corbin", "character", "肖恩·柯宾", "Shawn Corbin", "克罗斯教授的学生，守着屏幕上那条线的人。", "Professor Cross's student, the one who watches the line on the screen."],
  ["jared", "character", "贾雷德·麦格拉思", "Jared McGrath", "古文明史学家。他在很深的地方见过一块字是反着的石头。", "A historian of ancient civilizations. Deep underground he once saw a stone whose writing was reversed."],
  ["loan", "character", "洛安", "Lo'an", "法厄同终战中的路线员，也是查理在记录中的宿主。", "A route-hand in the final Phaeton war and Charlie's host within the record."],
  ["sern", "character", "瑟恩", "Sern", "洛安的朋友，替他望风。数数从来不数一。", "Lo'an's friend and lookout. When he counts down, he never says one."],
  ["soler", "character", "索勒", "Soler", "日辉族的战令官，起初是追兵。他在抄阵亡者的名字。", "A Sunbright war officer, at first the pursuer. He copies out the names of the dead."],
  ["lanke", "character", "岚柯", "Lanke", "鳞裔族地底库的看守，守着石墙上十一行名字。", "Keeper of the Scale-Kin vault and of eleven lines of names on a stone wall."],
  ["xi", "character", "汐", "Xi", "渊民里听鲸的人。她含着种子，落进了地球的海。", "The Abyssal who listens to the whale. She carries the seed down into the seas of Earth."],
  ["yuan", "character", "阿垣", "A-Yuan", "安娜的同桌。他看不见猫，可是他信她。空钟他每回都摇满十二下。", "Anna's deskmate. He cannot see the cat, but he believes her. He always rings the silent bell its full twelve strokes."],
  ["left", "character", "左边", "Left", "只有安娜看得见的黑猫。名字是阿垣起的。", "The black cat only Anna can see. A-Yuan gave it its name."],
  ["jin", "character", "谨先生", "Mr. Jin", "讲课的人，也管钟。他只认书上写了的。", "The teacher and keeper of the bell. He accepts only what is written in the book."],
  ["two", "character", "二号舱的男孩", "The Boy in Cabin Two", "《时空迷宫》主角。他最怕来不及，家里交上来的是一张作息表。", "The protagonist of Spacetime Labyrinth. He is always afraid there won't be time; what his family handed in was a timetable."],
  ["zhen", "character", "镇先生", "Mr. Zhen", "讲话的人，也是管钟的人。他舍不得说出最后一句。", "The speaker and keeper of the clock. He cannot bring himself to say the last sentence."],
  ["awan", "character", "阿晚", "A-Wan", "同桌的女生，每一遍都迟到七分钟。她没有见过晚上。", "The girl in the next seat, seven minutes late every time. She has never seen an evening."],
  ["amao", "character", "阿卯", "A-Mao", "外头点名的孩子。卯时生的，天刚亮那会儿。", "The child outside who calls the roll. Born at daybreak."],
  ["e1947", "event", "罗斯威尔坠毁", "Roswell Crash", "意识接口残骸的起点。", "The beginning of the consciousness-interface wreckage."],
  ["e2047", "event", "技术释放", "The Release", "百年逆向工程进入公众世界。", "A century of reverse engineering enters the public world."],
  ["e2053", "event", "黑潮", "Black Tide", "物质文明信仰崩塌。", "Faith in material civilization collapses."],
  ["e2118", "event", "矫正事故", "Correction Incident", "十二个人躺进灵接舱，只有吉姆醒来。", "Twelve lie down in the cabins; only Jim wakes."],
  ["eknock", "event", "敲两下", "Two Knocks", "里面的人敲两下，门外的人才推得开。每开一扇门，交出关于那个人的全部记忆。", "Only when the one inside knocks twice can the door be pushed open. Each door costs every memory of that person."],
  ["emoon", "event", "两点零六分", "2:06 a.m.", "吉姆在月亮背面断了信号。两点零七分，查理睁开了眼睛。", "Jim's signal ends on the far side of the Moon. At 2:07, Charlie opens his eyes."],
  ["ewar", "event", "法厄同终战", "Phaeton War", "围绕地球未来的太阳系终战。", "The final solar-system war over Earth's future."],
  ["efall", "event", "巨鲸坠落", "The Whale Falls", "渊民最后的海从天上落下来。", "The Abyssals' last sea falls from the sky."],
  ["ering", "event", "十二下", "Twelve Strokes", "阿垣照着纸上的长短，把空钟摇完了十二下。", "A-Yuan rings the silent bell twelve times, following the long and short gaps on a sheet of paper."],
  ["cabin", "concept", "灵接舱", "Connection Cabin", "低阶意识接口。", "A low-order consciousness interface."],
  ["twin", "concept", "双生模式", "Twin Mode", "肉体与数字生命并行发展。", "Physical and digital lives develop in parallel."],
  ["terasa", "concept", "月亮上的账", "The Moon's Ledger", "月亮看了地球很久，什么都记下来了，就是不知道活着是什么滋味。", "The Moon has watched Earth for a very long time and written everything down, except what being alive feels like."],
  ["roswell", "concept", "罗斯威尔接口", "Roswell Interface", "意识结构直接耦合的接口。", "An interface coupled directly to consciousness."],
  ["song", "concept", "半首歌", "Half a Song", "渊民只传下前半首。后半首是查理的母亲在病床边哼出来的。", "The Abyssals kept only the first half. The second half is hummed by Charlie's mother at his bedside."],
  ["whalekind", "concept", "巨鲸", "The Whale", "渊民最后的海，也是他们的方舟。", "The Abyssals' last sea, and their ark."],
  ["seed", "concept", "种子", "The Seed", "渊民少年交出来的东西。几家各有主张：连着，一样，等着，放开手。", "What an Abyssal boy hands over. Each side wants something of it: to stay connected, to be the same, to wait, to let go."],
  ["gate", "concept", "门", "The Gate", "法厄同是通往地球的门。", "Phaeton is the gate to Earth."],
  ["layers", "concept", "很多层", "Many Layers", "世界有很多层，人只够得着其中一截。", "The world has many layers; people can reach only one band of it."],
  ["rules", "concept", "城规", "The Castle Rules", "六百一十二页。后三分之一没有拿字写，是合约的另一半。", "Six hundred and twelve pages. The last third is not written in letters; it is the other half of a contract."],
  ["bell", "concept", "空钟", "The Empty Bell", "人听不见，整片林子都在数。", "People cannot hear it; the whole forest counts its strokes."],
  ["borrow", "concept", "借", "Borrowing", "把手放在猫身上，就听得见它听见的。借了要还，还的是字。", "A hand on the cat's back lets you hear what it hears. What is borrowed must be repaid, and the price is the ability to read."],
].map(([id, type, zh, en, zhd, end]) => ({ id, type, label: { zh, en }, d: { zh: zhd, en: end } }));

const graphLinks = [
  ["b1", "jim"], ["b1", "e2118"], ["b1", "elara"], ["b1", "terasa"], ["b1", "emoon"],
  ["b1", "eknock"], ["b1", "djim"], ["b1", "jared"], ["b1", "cross"],
  ["b2", "charlie"], ["b2", "ewar"], ["b2", "efall"], ["b2", "loan"], ["b2", "seed"],
  ["b2", "sern"], ["b2", "soler"], ["b2", "lanke"], ["b2", "xi"],
  ["b3", "anna"], ["b3", "yuan"], ["b3", "left"], ["b3", "jin"], ["b3", "rules"], ["b3", "layers"],
  ["b4", "two"], ["b4", "zhen"], ["b4", "awan"], ["b4", "amao"], ["two", "e2118"], ["two", "awan"], ["two", "amao"], ["two", "zhen"], ["jim", "two"],
  ["bcruise", "spire"], ["bcruise", "arthur"], ["bcruise", "jane"], ["bcruise", "e2053"], ["bcruise", "roswell"],
  ["jim", "djim"], ["jim", "anna"], ["jim", "charlie"], ["jim", "e2118"], ["jim", "elara"],
  ["jim", "emoon"], ["jim", "lune"], ["jim", "spire"], ["jim", "eknock"], ["djim", "terasa"], ["djim", "twin"],
  ["anna", "e2118"], ["anna", "left"], ["anna", "yuan"], ["anna", "borrow"], ["charlie", "e2118"],
  ["charlie", "loan"], ["charlie", "efall"], ["charlie", "eknock"], ["charlie", "song"], ["charlie", "emoon"],
  ["loan", "sern"], ["loan", "seed"], ["soler", "seed"], ["lanke", "seed"], ["xi", "seed"], ["xi", "whalekind"],
  ["elara", "terasa"], ["spire", "arthur"], ["spire", "jane"], ["spire", "cabin"], ["lune", "cabin"],
  ["cross", "corbin"],
  ["cabin", "twin"], ["cabin", "roswell"], ["twin", "e2118"], ["roswell", "e1947"],
  ["e1947", "e2047"], ["e2047", "e2053"], ["e2053", "cabin"],
  ["ewar", "gate"], ["ewar", "efall"], ["efall", "gate"], ["whalekind", "efall"], ["whalekind", "song"],
  ["yuan", "ering"], ["ering", "bell"], ["bell", "rules"], ["rules", "jin"], ["left", "borrow"], ["borrow", "layers"],
];

const themes = {
  day: {
    bg: "#eee8dc",
    fog: "#f2eee6",
    fogNear: 420,
    fogFar: 1200,
    floor: "#c9c0b0",
    pearl: "#8e9aa5",
    hemiSky: "#f8f1e5",
    hemiGround: "#5d6570",
    hemiIntensity: 1.14,
    keyIntensity: 2.72,
    env: 0.3,
    bloom: 0.28,
  },
  night: {
    bg: "#04080f",
    fog: "#07111f",
    fogNear: 80,
    fogFar: 360,
    floor: "#172234",
    pearl: "#33455f",
    hemiSky: "#29466f",
    hemiGround: "#03060b",
    hemiIntensity: 0.72,
    keyIntensity: 0.85,
    env: 0.2,
    bloom: 0.85,
  },
};

let language = "zh";
let mode = "day";
let progressTarget = 0;
let progress = 0;
let activeBook = -1;
let pointerX = 0;
let pointerY = 0;
let smoothPointerX = 0;
let smoothPointerY = 0;
let railDragging = false;
let spiritCore = null;
let rafId = 0;
let loopRunning = false;
let ambientTime = 0;
let lastFrameTime = 0;
let sceneDirty = true;
let frameTimeAvg = 16.7;
let frameSamples = 0;
let lastQualityCheck = 0;
const domCache = new Map();
const VIEW_HASHES = { archive: "#archive-grid", dreams: "#grand-dreams", extras: "#extras", storyline: "#storylines", graph: "#relations" };

const SECTIONS = 12;
const textureLoader = new THREE.TextureLoader();
const textureCache = new Map();
const canvas = document.getElementById("scene");
const scrollStage = document.getElementById("scroll-stage");
const intro = document.querySelector(".chapter-intro");
const panel = document.querySelector("[data-book-panel]");
const overview = document.querySelector(".overview");
const rail = document.querySelector(".rail");
const railDot = document.getElementById("rail-dot");
const cover = document.getElementById("book-cover");
const glyph = document.getElementById("book-glyph");
const kicker = document.getElementById("book-kicker");
const title = document.getElementById("book-title");
const description = document.getElementById("book-description");
const statusEl = document.getElementById("book-status");
const themeEl = document.getElementById("book-theme");
const link = document.getElementById("book-link");
const archiveList = document.getElementById("archive-list");
const sideStoryList = document.getElementById("side-story-list");
const graphView = document.getElementById("final-graph");

const els = {
  navOverview: document.querySelector("[data-i18n='navOverview']"),
  navStory: document.querySelector("[data-i18n='navStory']"),
  brand: document.querySelector("[data-i18n='brand']"),
  introEyebrow: document.querySelector("[data-i18n='introEyebrow']"),
  introTitle: document.querySelector("[data-i18n='introTitle']"),
  introBody: document.querySelector("[data-i18n='introBody']"),
  archiveEyebrow: document.querySelector("[data-i18n='archiveEyebrow']"),
  archiveTitle: document.querySelector("[data-i18n='archiveTitle']"),
  archiveLead: document.querySelector("[data-i18n='archiveLead']"),
  sideStoriesTitle: document.querySelector("[data-i18n='sideStoriesTitle']"),
  graphTip: document.querySelector("[data-i18n='graphTip']"),
  footerCopy: document.querySelector("[data-i18n='footerCopy']"),
  bookLink: document.querySelector("[data-i18n='enter']"),
  langButtons: [...document.querySelectorAll("button[data-lang]")],
  modeButtons: [...document.querySelectorAll("button[data-mode]")],
  finalViewButtons: [...document.querySelectorAll("[data-final-view]")],
};

const storyEls = {
  list: document.getElementById("story-book-list"),
  canvas: document.getElementById("storyline-canvas"),
  detail: document.getElementById("storyline-detail"),
  graph: document.getElementById("relation-graph"),
  graphDetail: document.getElementById("graph-detail"),
  graphChips: document.getElementById("graph-chips"),
};

let selectedStoryBook = storyBooks[0];
let selectedGraphNode = null;
let hoveredGraphNode = null;
let graphInitialized = false;
let graphHiddenTypes = {};
const initialOrbit = new THREE.Euler(.241,1.015,.323);
const graphCamera = { q: new THREE.Quaternion().setFromEuler(initialOrbit), k: 1 };
let graphLinksResolved = [];
let graphNeighbors = {};
let storyDragging = false;
let storyPointerStart = null;
let storyPointerMoved = false;
let storySuppressClick = false;
const storyCamera = { x: 0, y: 0, k: 1 };

scrollStage.style.position = "fixed";
scrollStage.style.inset = "0";
scrollStage.style.overflowY = "auto";
scrollStage.style.overflowX = "hidden";
scrollStage.style.overscrollBehavior = "none";
scrollStage.style.zIndex = "2";
scrollStage.querySelector(".scroll-space").style.height = `${SECTIONS * 100}vh`;

const quality = detectQuality();
const reducedMotionQuery = window.matchMedia?.("(prefers-reduced-motion: reduce)");
let reduceMotion = !!reducedMotionQuery?.matches;
reducedMotionQuery?.addEventListener?.("change", (ev) => {
  reduceMotion = ev.matches;
});

// Highest pixel ratio this device tier may use; the adaptive loop below can
// lower the live value when frames get slow and raise it again when they recover.
const maxPixelRatio = Math.min(window.devicePixelRatio || 1, quality === "high" ? 2 : quality === "medium" ? 1.5 : 1.25);
const minPixelRatio = Math.min(maxPixelRatio, 0.75);
let pixelRatio = maxPixelRatio;

const renderer = createRenderer();
if (!renderer) document.body.classList.add("no-webgl");

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(58, window.innerWidth / window.innerHeight, 0.1, 900);
if (renderer) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const roomEnvironment = new RoomEnvironment();
  scene.environment = pmrem.fromScene(roomEnvironment, 0.035).texture;
  roomEnvironment.dispose?.();
  pmrem.dispose();
}

const composer = renderer ? new EffectComposer(renderer) : null;
const bloom = new UnrealBloomPass(
  new THREE.Vector2(window.innerWidth, window.innerHeight),
  0.52,
  0.58,
  0.66
);
if (composer) {
  composer.addPass(new RenderPass(scene, camera));
  composer.addPass(bloom);
  composer.addPass(new OutputPass());
}

const hemi = new THREE.HemisphereLight("#ffffff", "#8793a0", 1.35);
scene.add(hemi);

const keyLight = new THREE.DirectionalLight("#ffffff", 3.2);
keyLight.position.set(64, 98, 84);
keyLight.castShadow = quality !== "low";
keyLight.shadow.mapSize.setScalar(quality === "high" ? 2048 : 1024);
keyLight.shadow.camera.left = -190;
keyLight.shadow.camera.right = 190;
keyLight.shadow.camera.top = 190;
keyLight.shadow.camera.bottom = -190;
scene.add(keyLight);

const coolLight = new THREE.PointLight("#40caff", 34, 280, 1.7);
coolLight.position.set(0, 30, 0);
scene.add(coolLight);

const warmLight = new THREE.PointLight("#ffd08a", 12, 190, 2);
warmLight.position.set(-44, 18, 58);
scene.add(warmLight);

const root = new THREE.Group();
scene.add(root);

const mats = {
  floor: new THREE.MeshPhysicalMaterial({ color: "#d6e1ea", roughness: 0.42, metalness: 0.05, clearcoat: 0.28 }),
  pearl: new THREE.MeshPhysicalMaterial({ color: "#c3d0dc", roughness: 0.22, metalness: 0.2, clearcoat: 0.8 }),
  blueGlow: new THREE.MeshStandardMaterial({ color: "#07131d", emissive: "#2bb8ff", emissiveIntensity: 1.55, roughness: 0.4 }),
  goldGlow: new THREE.MeshStandardMaterial({ color: "#1a1206", emissive: "#d79b3a", emissiveIntensity: 0.9, roughness: 0.42 }),
};

const podKit = createSpiritConnectionPodKit({
  quality,
  anisotropy: renderer ? Math.min(8, renderer.capabilities.getMaxAnisotropy()) : 1,
});

const camPositions = buildCameraPositions();
const camTargets = buildCameraTargets();

const posCurve = new THREE.CatmullRomCurve3(camPositions.map((p) => new THREE.Vector3(...p)), false, "centripetal");
const targetCurve = new THREE.CatmullRomCurve3(camTargets.map((p) => new THREE.Vector3(...p)), false, "centripetal");
const camPos = new THREE.Vector3();
const camTarget = new THREE.Vector3();
const clock = new THREE.Clock();

function cabinAngle(index) {
  return (index / CABIN_COUNT) * Math.PI * 2 - Math.PI / 2;
}

function cabinPoint(index, radius = 134, y = 16) {
  const a = cabinAngle(index);
  return new THREE.Vector3(Math.cos(a) * radius, y, Math.sin(a) * radius);
}

function buildCameraPositions() {
  const pts = [
    [0, 122, 340],
    [0, 74, 248],
  ];
  for (let i = 0; i < CABIN_COUNT; i++) {
    const a = cabinAngle(i);
    pts.push([Math.cos(a - 0.28) * 210, 42, Math.sin(a - 0.28) * 210]);
    pts.push([Math.cos(a - 0.08) * 178, 30, Math.sin(a - 0.08) * 178]);
    pts.push([Math.cos(a + 0.14) * 190, 34, Math.sin(a + 0.14) * 190]);
  }
  pts.push([0, 122, 230], [0, 240, 92], [0, 310, 0]);
  return pts;
}

function buildCameraTargets() {
  const pts = [
    [0, 18, 0],
    [0, 16, 0],
  ];
  for (let i = 0; i < CABIN_COUNT; i++) {
    const p = cabinPoint(i, 134, 17);
    const lead = cabinPoint(i, 118, 28);
    pts.push([p.x, p.y, p.z]);
    pts.push([lead.x, lead.y, lead.z]);
    pts.push([p.x, p.y + 8, p.z]);
  }
  pts.push([0, 16, 0], [0, 0, 0], [0, 0, 0]);
  return pts;
}

buildEnvironment();
const capsules = buildCapsules();
const starField = buildParticles();
const sparkleField = buildSparkles();
const bookSprites = buildBookSprites();
wireControls();
const initialLanguage = (() => {
  const requested = new URLSearchParams(window.location.search).get("lang") || storageGet("spiritConnectLang");
  return requested === "en" || requested === "zh" ? requested : "zh";
})();
applyLanguage(initialLanguage);
applyTheme(storageGet("spiritConnectTheme") === "day" ? "day" : "night");
onResize();
onScroll();
applyLocationView();
startLoop();

function storageGet(key) {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function storageSet(key, value) {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Storage can be unavailable (private mode, blocked site data); the choice just isn't remembered.
  }
}

function detectQuality() {
  const requested = new URLSearchParams(window.location.search).get("quality");
  if (requested === "low" || requested === "medium" || requested === "high") return requested;
  const coarse = window.matchMedia?.("(pointer: coarse)").matches;
  const smallScreen = Math.min(window.screen?.width || 1024, window.screen?.height || 768) < 600;
  const cores = navigator.hardwareConcurrency || 4;
  const memory = navigator.deviceMemory || 4;
  if ((coarse && smallScreen) || cores <= 2 || memory <= 2) return "low";
  if (coarse || cores <= 4 || memory <= 4) return "medium";
  return "high";
}

function createRenderer() {
  // ?nowebgl simulates a device without WebGL so the 2D fallback can be tested.
  if (new URLSearchParams(window.location.search).has("nowebgl")) return null;
  try {
    const r = new THREE.WebGLRenderer({
      canvas,
      antialias: quality !== "low",
      alpha: false,
      powerPreference: quality === "low" ? "default" : "high-performance",
    });
    r.setPixelRatio(pixelRatio);
    r.setSize(window.innerWidth, window.innerHeight);
    r.toneMapping = THREE.ACESFilmicToneMapping;
    r.toneMappingExposure = 1.08;
    r.shadowMap.enabled = quality !== "low";
    r.shadowMap.type = THREE.PCFSoftShadowMap;
    canvas.addEventListener("webglcontextlost", (ev) => {
      ev.preventDefault();
      stopLoop();
      document.body.classList.add("no-webgl");
    });
    canvas.addEventListener("webglcontextrestored", () => {
      document.body.classList.remove("no-webgl");
      startLoop();
    });
    return r;
  } catch (error) {
    console.warn("WebGL is unavailable; showing the archive without the 3D scene.", error);
    return null;
  }
}

function getCover(book) {
  return book.cover[language] || book.cover.zh || book.cover.en;
}

function getTexture(url) {
  if (!textureCache.has(url)) {
    const texture = textureLoader.load(url, () => {
      // Covers are portrait images shown at a few hundred pixels at most;
      // cap the uploaded size so six covers stay small in GPU memory.
      const image = texture.image;
      const maxSide = quality === "low" ? 512 : 1024;
      if (image && Math.max(image.width, image.height) > maxSide) {
        const scale = maxSide / Math.max(image.width, image.height);
        const c = document.createElement("canvas");
        c.width = Math.round(image.width * scale);
        c.height = Math.round(image.height * scale);
        c.getContext("2d").drawImage(image, 0, 0, c.width, c.height);
        texture.image = c;
        texture.needsUpdate = true;
      }
    });
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = renderer ? Math.min(8, renderer.capabilities.getMaxAnisotropy()) : 1;
    textureCache.set(url, texture);
  }
  return textureCache.get(url);
}

// Free covers of the language that is no longer displayed; they reload from
// the HTTP cache if the reader switches back.
function releaseUnusedCovers() {
  const inUse = new Set(cabinBooks.map((book) => getCover(book)));
  inUse.add("assets/spirit-connect-logo.png");
  textureCache.forEach((texture, url) => {
    if (inUse.has(url)) return;
    texture.dispose();
    textureCache.delete(url);
  });
}

function buildEnvironment() {
  const floor = new THREE.Mesh(new THREE.CircleGeometry(230, 180), mats.floor);
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  root.add(floor);

  const headRing = new THREE.Mesh(new THREE.TorusGeometry(148, 1.05, 14, 192), mats.blueGlow);
  headRing.rotation.x = Math.PI / 2;
  headRing.position.y = 0.9;
  headRing.scale.set(1, 1, 0.92);
  headRing.castShadow = true;
  headRing.receiveShadow = true;
  root.add(headRing);

  const tailRing = new THREE.Mesh(new THREE.TorusGeometry(118, 0.8, 14, 192), mats.goldGlow);
  tailRing.rotation.x = Math.PI / 2;
  tailRing.position.y = 1.08;
  tailRing.scale.set(1, 1, 0.88);
  tailRing.castShadow = true;
  tailRing.receiveShadow = true;
  root.add(tailRing);

  const dome = new THREE.Mesh(
    new THREE.SphereGeometry(282, 96, 32, 0, Math.PI * 2, 0, Math.PI / 2.18),
    new THREE.MeshPhysicalMaterial({
      color: "#b9d1e4",
      roughness: 0.16,
      metalness: 0.02,
      transparent: true,
      opacity: 0.18,
      side: THREE.DoubleSide,
    })
  );
  dome.name = "dome-shell";
  dome.position.y = -8;
  dome.scale.y = 0.82;
  root.add(dome);

  const core = new THREE.Mesh(new THREE.CylinderGeometry(26, 34, 8, 72), mats.pearl);
  core.position.y = 4;
  core.castShadow = true;
  core.receiveShadow = true;
  root.add(core);

  const coreRing = new THREE.Mesh(new THREE.TorusGeometry(38, 0.8, 12, 140), mats.blueGlow);
  coreRing.rotation.x = Math.PI / 2;
  coreRing.position.y = 9.2;
  root.add(coreRing);

  spiritCore = buildSpiritLogoCore();
  root.add(spiritCore.group);
}

function buildSpiritLogoCore() {
  const group = new THREE.Group();
  group.name = "spirit-logo-core";

  const logoTexture = getTexture("assets/spirit-connect-logo.png");
  const layers = [];
  const layerSettings = [
    { scale: [50, 41], opacity: 0.16, color: "#49d6ff", z: -2.2 },
    { scale: [42, 34], opacity: 0.28, color: "#7fe6ff", z: -1.1 },
    { scale: [34, 28], opacity: 0.96, color: "#eafbff", z: 0 },
  ];

  layerSettings.forEach((setting, index) => {
    const mat = new THREE.SpriteMaterial({
      map: logoTexture,
      color: setting.color,
      transparent: true,
      opacity: setting.opacity,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const sprite = new THREE.Sprite(mat);
    sprite.position.set(0, 37, setting.z);
    sprite.scale.set(setting.scale[0], setting.scale[1], 1);
    sprite.userData.baseScale = setting.scale;
    sprite.userData.baseOpacity = setting.opacity;
    sprite.userData.phase = index * 0.7;
    group.add(sprite);
    layers.push(sprite);
  });

  const floorWaves = [];
  for (let i = 0; i < 5; i++) {
    const mat = new THREE.MeshBasicMaterial({
      color: i % 2 ? "#8fefff" : "#27bdff",
      transparent: true,
      opacity: 0.26,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const ring = new THREE.Mesh(new THREE.TorusGeometry(25, 0.16, 8, 144), mat);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 16 + i * 1.2;
    ring.userData.phase = i / 5;
    group.add(ring);
    floorWaves.push(ring);
  }

  const particleCount = quality === "low" ? 140 : 280;
  const pos = new Float32Array(particleCount * 3);
  const colors = new Float32Array(particleCount * 3);
  const phases = new Float32Array(particleCount);
  const cyan = new THREE.Color("#6ce8ff");
  const white = new THREE.Color("#ffffff");
  for (let i = 0; i < particleCount; i++) {
    const a = Math.random() * Math.PI * 2;
    const r = 6 + Math.random() * 34;
    const y = 16 + Math.random() * 48;
    const b = i * 3;
    pos[b] = Math.cos(a) * r;
    pos[b + 1] = y;
    pos[b + 2] = Math.sin(a) * r * 0.62;
    const c = cyan.clone().lerp(white, Math.random() * 0.35);
    colors[b] = c.r;
    colors[b + 1] = c.g;
    colors[b + 2] = c.b;
    phases[i] = Math.random() * Math.PI * 2;
  }
  const particleGeo = new THREE.BufferGeometry();
  particleGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  particleGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  const particleMat = new THREE.PointsMaterial({
    size: 0.74,
    vertexColors: true,
    transparent: true,
    opacity: 0.46,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const particles = new THREE.Points(particleGeo, particleMat);
  particles.userData.base = pos.slice();
  particles.userData.phases = phases;
  group.add(particles);

  return { group, layers, floorWaves, particles };
}

function buildCapsules() {
  const group = new THREE.Group();
  group.name = "spirit-connection-pods";
  const items = [];
  for (let i = 0; i < CABIN_COUNT; i++) {
    const angle = cabinAngle(i);
    const book = cabinBooks[i] || null;
    const handle = podKit.createPod({ accent: book?.accent, enabled: !!book, seed: i });
    const pod = handle.group;
    // Pod local +z (foot end) points radially outward toward the camera path;
    // the head end faces the central core.
    pod.position.set(Math.cos(angle) * 134, 0, Math.sin(angle) * 134);
    pod.rotation.y = -angle + Math.PI / 2;
    group.add(pod);
    items.push({ pod, book, handle });
  }
  root.add(group);
  return items;
}

function buildParticles() {
  const count = quality === "low" ? 450 : quality === "medium" ? 750 : 1000;
  const pos = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const blue = new THREE.Color("#67d8ff");
  const amber = new THREE.Color("#ffd078");
  for (let i = 0; i < count; i++) {
    const a = Math.random() * Math.PI * 2;
    const r = 36 + Math.random() * 214;
    pos[i * 3] = Math.cos(a) * r;
    pos[i * 3 + 1] = 8 + Math.random() * 150;
    pos[i * 3 + 2] = Math.sin(a) * r;
    const c = blue.clone().lerp(amber, Math.random() * 0.25);
    colors[i * 3] = c.r;
    colors[i * 3 + 1] = c.g;
    colors[i * 3 + 2] = c.b;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  const mat = new THREE.PointsMaterial({
    size: 1.05,
    vertexColors: true,
    transparent: true,
    opacity: 0.64,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const points = new THREE.Points(geo, mat);
  root.add(points);
  return points;
}

function makeSparkTexture(kind) {
  const c = document.createElement("canvas");
  c.width = 96;
  c.height = 96;
  const ctx = c.getContext("2d");
  ctx.clearRect(0, 0, 96, 96);
  const g = ctx.createRadialGradient(48, 48, 0, 48, 48, 46);
  g.addColorStop(0, "rgba(255,255,255,1)");
  g.addColorStop(0.38, "rgba(120,220,255,.7)");
  g.addColorStop(1, "rgba(120,220,255,0)");
  ctx.fillStyle = g;
  if (kind === "star") {
    ctx.beginPath();
    ctx.moveTo(48, 4);
    ctx.lineTo(58, 38);
    ctx.lineTo(92, 48);
    ctx.lineTo(58, 58);
    ctx.lineTo(48, 92);
    ctx.lineTo(38, 58);
    ctx.lineTo(4, 48);
    ctx.lineTo(38, 38);
    ctx.closePath();
    ctx.fill();
  } else {
    ctx.beginPath();
    ctx.arc(48, 48, kind === "square" ? 18 : 24, 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function buildSparkles() {
  const group = new THREE.Group();
  const textures = [makeSparkTexture("dot"), makeSparkTexture("star"), makeSparkTexture("square")];
  const sparkleCount = quality === "low" ? 45 : 90;
  for (let i = 0; i < sparkleCount; i++) {
    const mat = new THREE.SpriteMaterial({
      map: textures[i % textures.length],
      transparent: true,
      opacity: i % 3 === 1 ? 0.38 : 0.28,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      color: i % 4 === 0 ? "#ffe7a8" : "#95ddff",
    });
    const s = new THREE.Sprite(mat);
    const a = Math.random() * Math.PI * 2;
    const r = 60 + Math.random() * 210;
    s.position.set(Math.cos(a) * r, 20 + Math.random() * 150, Math.sin(a) * r);
    const size = 2.2 + Math.random() * 5.2;
    s.scale.set(size, size, 1);
    s.userData.phase = Math.random() * Math.PI * 2;
    s.userData.baseOpacity = mat.opacity;
    group.add(s);
  }
  root.add(group);
  return group;
}

function buildBookSprites() {
  const group = new THREE.Group();
  const items = cabinBooks.map((book, i) => {
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({
      map: getTexture(getCover(book)),
      transparent: true,
      opacity: 0.78,
      depthWrite: false,
    }));
    const angle = cabinAngle(i);
    sprite.position.set(Math.cos(angle) * 122, 38, Math.sin(angle) * 122);
    sprite.scale.set(18, 27, 1);
    sprite.visible = true;
    sprite.userData.base = sprite.position.clone();
    group.add(sprite);
    return sprite;
  });
  root.add(group);
  return items;
}

function makeTextSprite(text, color) {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext("2d");
  ctx.clearRect(0, 0, c.width, c.height);
  ctx.fillStyle = color;
  ctx.font = '800 54px "Microsoft YaHei", sans-serif';
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.shadowColor = "rgba(0,0,0,.35)";
  ctx.shadowBlur = 10;
  ctx.fillText(text, 128, 130);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false }));
}

function wireControls() {
  els.langButtons.forEach((btn) => btn.addEventListener("click", () => applyLanguage(btn.dataset.lang)));
  els.modeButtons.forEach((btn) => btn.addEventListener("click", () => applyTheme(btn.dataset.mode)));
  wireStoryPan();
  els.finalViewButtons.forEach((btn) => {
    btn.addEventListener("click", () => showFinalView(btn.dataset.finalView, { updateHash: true }));
  });
  document.querySelectorAll(".enter, .nav a[href='#grand-dreams']").forEach(link => {
    link.addEventListener("click", event => {
      event.preventDefault();
      jumpToFinal(viewFromHash(link.hash));
    });
  });
  window.addEventListener("hashchange", applyLocationView);
  els.navOverview.addEventListener("click", (ev) => {
    ev.preventDefault();
    jumpToFinal("archive");
  });
  els.navStory.addEventListener("click", (ev) => {
    ev.preventDefault();
    jumpToFinal("storyline");
  });
}

function applyLanguage(next) {
  language = next;
  storageSet("spiritConnectLang", language);
  const copy = uiText[language];
  document.title = copy.title;
  document.documentElement.lang = copy.htmlLang;
  document.body.dataset.lang = language;
  els.navOverview.textContent = copy.navOverview;
  els.navStory.textContent = copy.navStory;
  els.brand.textContent = copy.brand;
  els.introEyebrow.textContent = copy.introEyebrow;
  els.introTitle.textContent = copy.introTitle;
  if (els.introBody) els.introBody.textContent = copy.introBody;
  els.archiveEyebrow.textContent = copy.archiveEyebrow;
  els.archiveTitle.textContent = copy.archiveTitle;
  document.querySelectorAll("[data-zh]").forEach(el => el.textContent = el.dataset[language]);
  updateArchiveHeading(document.querySelector("[data-final-view].is-active").dataset.finalView);
  els.sideStoriesTitle.textContent = copy.sideStoriesTitle;
  els.graphTip.textContent = copy.graphTip;
  els.footerCopy.textContent = copy.footerCopy;
  els.bookLink.textContent = copy.enter;
  els.finalViewButtons.forEach((btn) => {
    btn.textContent = copy.views[btn.dataset.finalView];
  });
  els.langButtons.forEach((btn) => btn.classList.toggle("is-active", btn.dataset.lang === language));
  els.modeButtons.forEach((btn) => {
    btn.textContent = btn.dataset.mode === "day" ? copy.day : copy.night;
  });
  bookSprites?.forEach((sprite, i) => {
    sprite.material.map = getTexture(getCover(cabinBooks[i]));
    sprite.material.needsUpdate = true;
  });
  releaseUnusedCovers();
  buildArchive();
  buildStoryline();
  setupGraph();
  if (selectedGraphNode) selectGraphNode(selectedGraphNode);
  else drawRelationGraph();
  setActiveBook(activeBook < 0 ? 0 : activeBook, true);
}

function bookLinkFor(linkTarget) {
  return `${linkTarget}${linkTarget.includes("?") ? "&" : "?"}lang=${language}`;
}

function applyTheme(next) {
  mode = next;
  const t = themes[mode];
  document.body.dataset.theme = mode;
  scene.background = new THREE.Color(t.bg);
  scene.fog = new THREE.Fog(t.fog, t.fogNear, t.fogFar);
  scene.environmentIntensity = t.env;
  if (renderer) renderer.toneMappingExposure = mode === "day" ? 1.0 : 0.92;
  hemi.color.set(t.hemiSky);
  hemi.groundColor.set(t.hemiGround);
  hemi.intensity = t.hemiIntensity;
  keyLight.intensity = t.keyIntensity;
  bloom.strength = t.bloom;
  mats.floor.color.set(t.floor);
  mats.pearl.color.set(t.pearl);
  podKit.setTheme(mode);
  sceneDirty = true;
  storageSet("spiritConnectTheme", mode);
  els.modeButtons.forEach((btn) => btn.classList.toggle("is-active", btn.dataset.mode === mode));
}

function buildArchive() {
  const copy = uiText[language];
  const items = [
    ...books.map(archiveBookItem),
    ...reserved.map((name, i) => ({
      title: `${copy.reservedPrefix} ${String(i + books.length + 1).padStart(2, "0")}`,
      description: `${name[language] || name.zh} · ${copy.reservedText}`,
      empty: true,
    })),
  ];

  renderArchiveCards(archiveList, items);
  renderArchiveCards(sideStoryList, sideStories.map(archiveBookItem));
}

function archiveBookItem(book) {
  return {
    title: book.title[language] || book.title.zh,
    status: (book.archiveStatus || book.status)[language],
    description: (book.tagline || book.description)[language],
    cover: getCover(book),
    link: bookLinkFor(book.link),
  };
}

function renderArchiveCards(list, items) {
  list.innerHTML = items
    .map(
      (item) => `
        <${item.link ? `a href="${item.link}"` : "article"} class="archive-card ${item.empty ? "is-empty" : ""}">
          ${item.cover ? `<span class="archive-thumb" style="background-image:url('${item.cover}')"></span>` : ""}
          <strong>${item.title}</strong>
          ${item.status ? `<span class="archive-card-status">${item.status}</span>` : ""}
          <p>${item.description}</p>
          ${item.link ? `<span class="archive-card-link">${uiText[language].enter}</span>` : ""}
        </${item.link ? "a" : "article"}>
      `
    )
    .join("");
}

function viewFromHash(hash) {
  if (hash === VIEW_HASHES.dreams) return "dreams";
  if (hash === VIEW_HASHES.extras) return "extras";
  if (hash === "#storylines" || hash === "#storyline") return "storyline";
  if (hash === "#relations" || hash === "#graph") return "graph";
  if (hash === "#archive-grid" || hash === "#archive") return "archive";
  return null;
}

function setViewHash(view) {
  const hash = view ? VIEW_HASHES[view] : "";
  if (window.location.hash === hash) return;
  history.replaceState(null, "", `${window.location.pathname}${window.location.search}${hash}`);
}

function applyLocationView() {
  const view = viewFromHash(window.location.hash);
  if (view) jumpToFinal(view);
}

function updateArchiveHeading(view) {
  const copy = uiText[language];
  els.archiveTitle.textContent = view === "archive" ? copy.archiveTitle : copy.views[view];
  els.archiveLead.textContent = view === "archive" ? copy.archiveLead : "";
  els.archiveLead.hidden = view !== "archive";
}

function showFinalView(view, { updateHash = false } = {}) {
  updateArchiveHeading(view);
  overview.scrollTop = 0;
  els.finalViewButtons.forEach((btn) => {
    const active = btn.dataset.finalView === view;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-pressed", String(active));
  });
  document.querySelectorAll(".final-view").forEach((el) => el.classList.remove("is-active"));
  document.getElementById(`final-${view}`).classList.add("is-active");
  if (view === "storyline") buildStoryline();
  if (view === "graph") {
    setupGraph();
    drawRelationGraph();
  }
  if (updateHash) setViewHash(view);
}

function jumpToFinal(view) {
  showFinalView(view, { updateHash: true });
  scrollStage.scrollTop = scrollStage.scrollHeight - scrollStage.clientHeight;
  progressTarget = 1;
  progress = 1;
  updateDom(progress);
}

function storyNodeText(node) {
  const pair = node[language] || node.zh || node.en;
  return { t: pair[0], d: pair[1] };
}


function buildStoryline() {
  if (!storyEls.list || !storyEls.canvas) return;
  const copy = uiText[language];
  const book = selectedStoryBook;
  const nodes = book.nodes.map(storyNodeText);
  solarAtlas(storyEls.list,storyBooks,book,language,next=>{
    Object.assign(storyCamera,{x:0,y:0,k:1});
    selectedStoryBook=next;
    buildStoryline();
    storyEls.list.querySelector('[aria-pressed=true]').focus({preventScroll:true});
    const stage=storyEls.canvas.parentElement;
    if(stage.getBoundingClientRect().top>innerHeight*.44)
      overview.scrollBy({top:stage.getBoundingClientRect().top-165,behavior:reduceMotion?'instant':'smooth'});
  });
  const route=storyEls.canvas.previousElementSibling;
  const en=language==='en';
  route.innerHTML=`<strong>${book.title[language]}</strong><small>${copy.mainLine} · ${nodes.length}</small>
    <button aria-label="${en?'Previous event':'上一事件'}">←</button>
    <button aria-label="${en?'Next event':'下一事件'}">→</button>`;
  const branchData = (book.branches || []).map((branch) => ({
    ...branch,
    labelText: branch.label[language] || branch.label.zh,
    nodes: branch.nodes.map(storyNodeText),
  }));
  const n = nodes.length;
  const SP = language === "en" ? 170 : 123;
  const X0 = language === "en" ? 125 : 88;
  const Y = 175;
  const H = 350;
  let lastX = X0 + (n - 1) * SP;
  branchData.forEach((branch) => {
    const bx = X0 + branch.from * SP + 52 + (branch.nodes.length - 1) * 96;
    if (bx > lastX) lastX = bx;
  });
  const W = lastX + 420;
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
  svg.setAttribute("width", W);
  svg.setAttribute("height", H);
  svg.setAttribute("class", "story-svg");
  storyEls.canvas.innerHTML = "";
  storyEls.canvas.appendChild(svg);
  applyStoryTransform();

  const defs = document.createElementNS(ns, "defs");
  defs.innerHTML = `<filter id="storyGlow" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="3.2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>`;
  svg.appendChild(defs);

  const add = (tag, attrs, parent = svg) => {
    const el = document.createElementNS(ns, tag);
    Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
    parent.appendChild(el);
    return el;
  };

  // A shallow spiral around the time axis. Depth changes with the viewpoint,
  // but horizontal order never reverses, including on the two side tracks.
  const pearl=add("radialGradient",{id:"storyPearl",cx:".3",cy:".25",r:".8"},defs);
  for(const [offset,color] of [[0,"#fffbe6"],[.42,book.accent],[1,"#11233b"]])
    add("stop",{offset,"stop-color":color},pearl);
  const paths=add("g",{}),points=[];
  function track(events,dir,from,context) {
    const path=add("path",{fill:"none",stroke:dir?"#dec492":book.accent,
      "stroke-width":dir?1.5:2,"stroke-opacity":.8},paths);
    const label=dir?add("text",{class:"story-branch-label"}):null;
    if(label)label.textContent=context;
    const list=events.map((node,i)=>{
      const x=X0+(from+i+(dir ? .6 : 0))*SP;
      const group=add("g",{class:"story-node",tabindex:0,role:"button","aria-label":node.t});
      add("circle",{r:22,fill:"transparent"},group);
      const ring=add("ellipse",{rx:19,ry:7,stroke:dir?"#e0c58f":book.accent,"stroke-opacity":.68,
        fill:"none",transform:"rotate(-23)"},group);
      const dot=add("circle",{fill:"url(#storyPearl)",class:"story-dot"},group);
      const text=add("text",{"text-anchor":"middle",class:"story-label"},group);
      text.textContent=node.t;
      const choose=()=>showStoryDetail(book,node,context,group,svg);
      group.addEventListener("click",()=>{if(!storySuppressClick)choose();});
      group.addEventListener("keydown",e=>{
        if(e.key==="Enter"||e.key===" "){e.preventDefault();choose();}
      });
      const point={x,dir,i,group,dot,ring,text};
      points.push(point);
      return point;
    });
    return {path,label,list,from,dir};
  }
  const main=track(nodes,0,0,copy.mainLine);
  const tracks=[main,...branchData.map(b=>track(b.nodes,b.dir==="up"?-1:1,b.from,b.labelText))];
  svg.reproject=()=>{
    const angle=storyCamera.x*.0025+storyCamera.y*.006;
    for(const p of points){
      const phase=p.x/SP*1.13+angle;
      const z=Math.cos(phase)*(p.dir?27:60);
      const k=270/(270-z);
      const y=Y+p.dir*101+Math.sin(phase)*(p.dir?14:36)*k;
      p.y=y;
      const r=(p.dir?7:10)*k;
      p.group.setAttribute("transform",`translate(${p.x} ${y})`);
      p.dot.setAttribute("r",r);
      p.ring.setAttribute("rx",r*1.9);
      p.ring.setAttribute("ry",r*.73);
      p.text.setAttribute("y",(p.dir||(p.i%2?1:-1))*(r+24));
      p.text.setAttribute("opacity",Math.min(1,.56+.36*k));
    }
    for(const t of tracks){
      const seq=t.dir?[main.list[t.from],...t.list]:t.list;
      let d=`M${seq[0].x},${seq[0].y}`;
      for(let i=1;i<seq.length;i++){
        const a=seq[i-1],b=seq[i],mid=(a.x+b.x)/2;
        d+=` C${mid} ${a.y} ${mid} ${b.y} ${b.x} ${b.y}`;
      }
      t.path.setAttribute("d",d);
      if(t.label){
        const end=seq[seq.length-1];
        t.label.setAttribute("x",end.x+27);
        t.label.setAttribute("y",end.y+5);
      }
    }
  };
  svg.reproject();
  const [back,forward]=route.querySelectorAll('button');
  function syncSteps(){
    const idx=main.list.findIndex(p=>p.group.classList.contains('is-active'));
    back.disabled=idx<=0;
    forward.disabled=idx===nodes.length-1;
    return idx;
  }
  syncSteps();
  svg.addEventListener('click',syncSteps);
  svg.addEventListener('keydown',syncSteps);
  function step(delta){
    const p=main.list[syncSteps()+delta];
    if(!p)return;
    Object.assign(storyCamera,{x:Math.min(0,storyEls.canvas.clientWidth/2-p.x),y:0,k:1});
    applyStoryTransform();
    p.group.dispatchEvent(new MouseEvent('click',{bubbles:true}));
  }
  back.onclick=()=>step(-1);
  forward.onclick=()=>step(1);
  storyEls.detail.innerHTML = `<p>${copy.storyHint}</p>`;
}

function wireStoryPan() {
  if (!storyEls.canvas || storyEls.canvas.dataset.panWired) return;
  storyEls.canvas.dataset.panWired = "true";
  storyEls.canvas.addEventListener("pointerdown", onStoryPointerDown);
  storyEls.canvas.addEventListener("pointermove", onStoryPointerMove);
  storyEls.canvas.addEventListener("pointerup", onStoryPointerUp);
  storyEls.canvas.addEventListener("pointercancel", onStoryPointerUp);
  storyEls.canvas.addEventListener("wheel", onStoryWheel, { passive: false });
}

function onStoryPointerDown(ev) {
  if (ev.button !== undefined && ev.button !== 0) return;
  storyDragging = true;
  storyPointerMoved = false;
  storyPointerStart = {
    x: ev.clientX,
    y: ev.clientY,
    cameraX: storyCamera.x,
    cameraY: storyCamera.y,
  };
}

function onStoryPointerMove(ev) {
  if (!storyDragging || !storyPointerStart) return;
  const dx = ev.clientX - storyPointerStart.x;
  const dy = ev.clientY - storyPointerStart.y;
  if (!storyPointerMoved && Math.hypot(dx, dy) > 4) {
    // Capture only once a drag starts; capturing on pointerdown would retarget
    // the click away from the story node that was pressed.
    storyPointerMoved = true;
    storyEls.canvas.setPointerCapture?.(ev.pointerId);
    storyEls.canvas.classList.add("is-dragging");
  }
  if (!storyPointerMoved) return;
  ev.preventDefault();
  ev.stopPropagation();
  storyCamera.x = storyPointerStart.cameraX + dx;
  storyCamera.y = storyPointerStart.cameraY + dy;
  applyStoryTransform();
}

function onStoryPointerUp(ev) {
  if (!storyDragging) return;
  storyDragging = false;
  storyPointerStart = null;
  if (storyEls.canvas.hasPointerCapture?.(ev.pointerId)) storyEls.canvas.releasePointerCapture(ev.pointerId);
  storyEls.canvas.classList.remove("is-dragging");
  if (storyPointerMoved) {
    storySuppressClick = true;
    window.setTimeout(() => {
      storySuppressClick = false;
    }, 0);
  }
}

function onStoryWheel(ev) {
  ev.preventDefault();
  ev.stopPropagation();
  const rect = storyEls.canvas.getBoundingClientRect();
  const px = ev.clientX - rect.left;
  const py = ev.clientY - rect.top;
  const worldX = (px - storyCamera.x) / storyCamera.k;
  const worldY = (py - storyCamera.y) / storyCamera.k;
  const nextK = clamp(storyCamera.k * (ev.deltaY < 0 ? 1.12 : 0.9), 0.55, 2.8);
  storyCamera.k = nextK;
  storyCamera.x = px - worldX * nextK;
  storyCamera.y = py - worldY * nextK;
  applyStoryTransform();
}

function applyStoryTransform() {
  const svg = storyEls.canvas?.querySelector(".story-svg");
  if (!svg) return;
  svg.reproject?.();
  svg.style.transform = `translate(${storyCamera.x}px, ${storyCamera.y}px) scale(${storyCamera.k})`;
}

function revealDetail(el) {
  const overflow=el.getBoundingClientRect().bottom-window.innerHeight+58;
  if(overflow>0)overview.scrollBy({top:overflow,behavior:reduceMotion?"instant":"smooth"});
}

function showStoryDetail(book, node, context, group, svg) {
  svg.querySelectorAll(".story-node.is-active").forEach((el) => el.classList.remove("is-active"));
  group.classList.add("is-active");
  storyEls.detail.innerHTML = `
    <span class="story-detail-meta" style="color:${book.accent}">${book.title[language] || book.title.zh} · ${context}</span>
    <h3>${node.t}</h3>
    <p>${node.d}</p>
  `;
  revealDetail(storyEls.detail);
}

function setupGraph() {
  if (graphInitialized) return refreshGraphChips();
  graphInitialized = true;
  const canvas = storyEls.graph;
  const byId = new Map(graphNodes.map(n => [n.id,n]));
  graphNeighbors = Object.fromEntries(graphNodes.map(n => [n.id,{}]));
  graphLinksResolved = graphLinks.map(([u,v]) => ({a:byId.get(u),b:byId.get(v)})).filter(l => l.a && l.b);
  for (const {a,b} of graphLinksResolved) {
    graphNeighbors[a.id][b.id] = graphNeighbors[b.id][a.id] = true;
  }
  // An even distribution on the sphere, with the volumes in the inner orbit.
  const satellites = graphNodes.filter(n => n.type !== "book");
  satellites.forEach((n,i) => {
    const y = 1 - (2*i+1)/satellites.length;
    const r = Math.sqrt(1-y*y), a = i*Math.PI*(3-Math.sqrt(5));
    n.pos = new THREE.Vector3(r*Math.cos(a),y,r*Math.sin(a)).multiplyScalar(.84+.14*Math.cos(i*3));
  });
  const volumes = graphNodes.filter(n=>n.type==="book");
  volumes.forEach((n,i)=>{
    const a = i*2*Math.PI/volumes.length - .55;
    n.pos = new THREE.Vector3(.5*Math.cos(a), .49*Math.sin(a), .25*Math.cos(2*a));
  });
  graphNodes.forEach(n=>n.home=n.pos.clone());
  const pointers = new Map();
  let moved=false, held=null, origin;
  const distance = () => {
    const [a,b] = [...pointers.values()];
    return Math.max(1,Math.hypot(a.x-b.x,a.y-b.y));
  };
  const zoom = k => { graphCamera.k=clamp(k,.65,3.5); drawRelationGraph(); };
  const point = e => {
    const rect=canvas.getBoundingClientRect();
    return {x:e.clientX-rect.left,y:e.clientY-rect.top};
  };
  function pick(p) {
    return graphNodes.filter(n=>n.view && visibleGraphNode(n))
      .sort((a,b)=>b.view.z-a.view.z)
      .find(({view:v})=>Math.hypot(p.x-v.x,p.y-v.y)<Math.max(12,v.r+4)
        || (v.label && Math.abs(p.x-v.label.x)<v.label.w/2 && Math.abs(p.y-v.label.y)<10));
  }
  canvas.addEventListener("pointerdown",e=>{
    if(e.button!==0)return;
    const p=point(e);
    pointers.set(e.pointerId,p);
    canvas.setPointerCapture(e.pointerId);
    origin=p;
    moved=pointers.size>1;
    held=moved?null:pick(p);
    hoveredGraphNode=null;
    canvas.style.cursor="grabbing";
  });
  canvas.addEventListener("pointermove",e=>{
    const p=point(e),prev=pointers.get(e.pointerId);
    if(!prev) {
      hoveredGraphNode=pick(p);
      canvas.style.cursor=hoveredGraphNode?"pointer":"grab";
      return drawRelationGraph();
    }
    if(!moved && Math.hypot(p.x-origin.x,p.y-origin.y)<4)return;
    moved=true;
    const before=pointers.size===2?distance():0;
    pointers.set(e.pointerId,p);
    if(before)return zoom(graphCamera.k*distance()/before);
    const dx=p.x-prev.x,dy=p.y-prev.y;
    if(held) {
      const v=held.view;
      held.pos.add(new THREE.Vector3(dx/v.sx,dy/v.sy,0).applyQuaternion(graphCamera.q.clone().invert())).clampLength(0,1.1);
    } else rotateMap(dx*.007,dy*.007);
    drawRelationGraph();
  });
  function finish(e) {
    if(!pointers.delete(e.pointerId))return;
    if(!moved && e.type==="pointerup"){
      if(held){
        selectGraphNode(held);
        revealDetail(storyEls.graphDetail);
      }
      else {selectedGraphNode=null;drawRelationGraph();}
    }
    held=null;
    canvas.style.cursor="grab";
  }
  ["pointerup","pointercancel","lostpointercapture"].forEach(type=>canvas.addEventListener(type,finish));
  canvas.addEventListener("pointerleave",()=>{hoveredGraphNode=null;drawRelationGraph();});
  canvas.addEventListener("wheel",e=>{
    e.preventDefault();e.stopPropagation();
    zoom(graphCamera.k*Math.exp(-clamp(e.deltaY,-150,150)*.002));
  },{passive:false});
  canvas.addEventListener("keydown",e=>{
    const moves={ArrowLeft:[-.16,0],ArrowRight:[.16,0],ArrowUp:[0,-.16],ArrowDown:[0,.16]};
    if(!moves[e.key])return;
    e.preventDefault();rotateMap(...moves[e.key]);drawRelationGraph();
  });
  document.querySelector("#graph-reset").onclick=()=>{
    graphCamera.q.setFromEuler(initialOrbit);graphCamera.k=1;
    graphNodes.forEach(n=>n.pos.copy(n.home));
    selectedGraphNode=hoveredGraphNode=null;
    drawRelationGraph();
  };
  document.querySelector("#graph-minus").onclick=()=>zoom(graphCamera.k/1.24);
  document.querySelector("#graph-plus").onclick=()=>zoom(graphCamera.k*1.24);
  refreshGraphChips();
  document.fonts.ready.then(drawRelationGraph);
}

function rotateMap(x,y) {
  graphCamera.q.premultiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(-y,x,0))).normalize();
}

function refreshGraphChips() {
  if (!storyEls.graphChips) return;
  storyEls.graphChips.innerHTML = "";
  Object.entries(graphTypes).forEach(([type, meta]) => {
    const button = document.createElement("button");
    button.type = "button";
    button.setAttribute("aria-pressed",String(!graphHiddenTypes[type]));
    button.className = `graph-chip ${graphHiddenTypes[type] ? "" : "is-active"}`;
    button.innerHTML = `<span class="graph-chip-dot" style="background:${meta.color}"></span>${meta[language]}`;
    button.addEventListener("click", () => {
      graphHiddenTypes[type] = !graphHiddenTypes[type];
      if (selectedGraphNode?.type===type) selectedGraphNode=null;
      hoveredGraphNode=null;
      refreshGraphChips();
      drawRelationGraph();
    });
    storyEls.graphChips.appendChild(button);
  });
}

function visibleGraphNode(node) {
  return !graphHiddenTypes[node.type];
}

function graphDegree(node) {
  return Object.keys(graphNeighbors[node.id] || {}).length;
}

function selectGraphNode(node) {
  selectedGraphNode = node;
  const meta = graphTypes[node.type];
  const count = graphDegree(node);
  storyEls.graphDetail.innerHTML = `
    <span class="story-detail-meta" style="color:${meta.color}">${meta[language]} · ${count}</span>
    <h3>${node.label[language]}</h3>
    <p>${node.d[language]}</p>
  `;
  drawRelationGraph();
}

function drawRelationGraph() {
  const canvas=storyEls.graph;
  if(!graphInitialized || !graphView.classList.contains("is-active"))return;
  const {width:w,height:h}=canvas.getBoundingClientRect();
  if(!w || !h)return;
  const dpr=Math.min(2,window.devicePixelRatio||1);
  if(canvas.width!==Math.round(w*dpr)||canvas.height!==Math.round(h*dpr)){
    canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);
  }
  const ctx=canvas.getContext("2d");
  ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h);
  const focus=hoveredGraphNode||selectedGraphNode;
  const highlighted=n=>!focus||focus===n||graphNeighbors[focus.id][n.id];
  const project=pos=>{
    const p=pos.clone().applyQuaternion(graphCamera.q);
    const k=graphCamera.k*3.7/(3.7-p.z);
    const sx=(w*.5-27)*k,sy=(h*.5-45)*k;
    return {x:w/2+p.x*sx,y:h/2+p.y*sy,z:p.z,k,sx,sy};
  };
  // Great circles share the same orientation and perspective as the nodes.
  for(let i=0;i<3;i++){
    ctx.beginPath();
    for(let j=0;j<=96;j++){
      const a=j*Math.PI/48, v=[Math.cos(a),Math.sin(a)];
      v.splice(i,0,0);
      const p=project(new THREE.Vector3(...v));
      ctx.lineTo(p.x,p.y);
    }
    ctx.strokeStyle="rgba(217,189,139,.16)";ctx.lineWidth=1;ctx.stroke();
  }
  const visible=graphNodes.filter(visibleGraphNode);
  visible.forEach(n=>{
    const v=n.view=project(n.pos);
    v.r=(n.type==="book"?13:5+Math.min(graphDegree(n)*.6,4))*v.k*(w<540 ? .85 : 1);
  });
  for(const {a,b} of graphLinksResolved) {
    if(!visibleGraphNode(a)||!visibleGraphNode(b))continue;
    const A=a.view,B=b.view,on=focus===a||focus===b;
    const gradient=ctx.createLinearGradient(A.x,A.y,B.x,B.y);
    gradient.addColorStop(0,graphTypes[a.type].color);
    gradient.addColorStop(1,graphTypes[b.type].color);
    ctx.globalAlpha=on ? .95 : focus ? .075 : .32+.09*(A.z+B.z);
    ctx.beginPath();ctx.moveTo(A.x,A.y);ctx.lineTo(B.x,B.y);
    ctx.lineWidth=on?1.8:1;ctx.strokeStyle=gradient;ctx.stroke();
  }
  visible.sort((a,b)=>a.view.z-b.view.z);
  for(const n of visible){
    const {x,y,r,z}=n.view,color=graphTypes[n.type].color;
    ctx.globalAlpha=highlighted(n) ? .87+z*.12:.26;
    const light=ctx.createRadialGradient(x-r*.34,y-r*.42,r*.03,x,y,r);
    light.addColorStop(0,"#fffced");light.addColorStop(.36,color);light.addColorStop(1,"#142238");
    ctx.shadowColor=color;ctx.shadowBlur=n===focus?23:8;
    ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fillStyle=light;ctx.fill();ctx.shadowBlur=0;
    if(n===focus||n.type==="book"){
      ctx.strokeStyle=n===focus?"#fff":color;
      ctx.beginPath();ctx.arc(x,y,r+3,0,Math.PI*2);ctx.stroke();
    }
  }
  // Give the selected node, its neighbours and the book titles first choice of space.
  ctx.globalAlpha=1;ctx.textAlign="center";ctx.textBaseline="middle";
  const boxes=visible.map(({view:v})=>({x:v.x,y:v.y,w:2*v.r+3,h:2*v.r+3}));
  const priority=n=>n===focus?20:(highlighted(n)?6:0)+(n.type==="book"?4:0)+n.view.z;
  visible.sort((a,b)=>priority(b)-priority(a));
  for(const n of visible){
    const v=n.view;
    if(!highlighted(n))continue;
    const text=n.label[language],size=n.type==="book"||n===focus?15:13;
    ctx.font=`${size}px "FolioControls","PingFang SC","Noto Sans CJK SC",sans-serif`;
    const width=ctx.measureText(text).width+9;
    const off=v.r+15;
    for(const [dx,dy] of [[0,off],[0,-off],[width/2+off-7,0],[-width/2-off+7,0]]) {
      const b={x:v.x+dx,y:v.y+dy,w:width,h:size+6};
      if(b.x<width/2||b.x>w-width/2||b.y<12||b.y>h-12)continue;
      if(n!==focus&&boxes.some(o=>Math.abs(o.x-b.x)<(o.w+b.w)/2&&Math.abs(o.y-b.y)<(o.h+b.h)/2))continue;
      boxes.push(b);v.label=b;
      ctx.lineWidth=4;ctx.strokeStyle="#0c172a";ctx.strokeText(text,b.x,b.y);
      ctx.fillStyle=n===focus?"#ffdf9b":v.z<-.25?"#afbdce":"#faf2e2";
      ctx.fillText(text,b.x,b.y);break;
    }
  }
  const hint=uiText[language].graphHint;
  if(!selectedGraphNode && storyEls.graphDetail.textContent!==hint)storyEls.graphDetail.textContent=hint;
}

function setActiveBook(index, force = false) {
  if (index === activeBook && !force) return;
  activeBook = index;
  if (index < 0 || !cabinBooks[index]) return;
  const book = cabinBooks[index];
  glyph.textContent = book.glyph[language] || book.glyph.zh;
  kicker.textContent = book.kicker[language] || book.kicker.zh;
  title.textContent = book.title[language] || book.title.zh;
  description.textContent = book.description[language] || book.description.zh;
  statusEl.textContent = book.status[language] || book.status.zh;
  themeEl.textContent = book.theme[language] || book.theme.zh;
  link.href = bookLinkFor(book.link);
  cover.style.setProperty("--cover-image", `url('${getCover(book)}')`);
  cover.style.borderColor = book.accent;
}

function fadeWindow(p, start, end) {
  const fade = Math.min(0.035, (end - start) * 0.32);
  if (p < start || p > end) return 0;
  if (p < start + fade) return (p - start) / fade;
  if (p > end - fade) return (end - p) / fade;
  return 1;
}

// Writes a style/class only when its value changes, so the per-frame DOM
// sync doesn't trigger needless style recalculation.
function setStyle(el, key, prop, value) {
  const cacheKey = `${key}:${prop}`;
  if (domCache.get(cacheKey) === value) return;
  domCache.set(cacheKey, value);
  if (prop.startsWith("--")) el.style.setProperty(prop, value);
  else el.style[prop] = value;
}

function setClass(el, key, name, on) {
  const cacheKey = `${key}.${name}`;
  if (domCache.get(cacheKey) === on) return;
  domCache.set(cacheKey, on);
  el.classList.toggle(name, on);
}

function updateDom(p) {
  setStyle(railDot, "rail", "top", `${(p * 100).toFixed(2)}%`);
  const introOpacity = p <= 0.105 ? 1 - p / 0.105 : 0;
  setClass(intro, "intro", "is-visible", introOpacity > 0.02);
  setStyle(intro, "intro", "opacity", introOpacity.toFixed(3));
  const panelOpacity = fadeWindow(p, 0.11, 0.78);
  setClass(panel, "panel", "is-visible", panelOpacity > 0.02);
  setStyle(panel, "panel", "opacity", panelOpacity.toFixed(3));
  setStyle(panel, "panel", "--panel-shift", `${((1 - panelOpacity) * 4).toFixed(2)}%`);
  const overviewVisible = p >= 0.82;
  setClass(overview, "overview", "is-visible", overviewVisible);
  setStyle(overview, "overview", "opacity", overviewVisible ? "1" : "0");
  setStyle(overview, "overview", "visibility", overviewVisible ? "visible" : "hidden");
  setStyle(overview, "overview", "transform", overviewVisible ? "translateY(0)" : "translateY(18px)");
  if (!overviewVisible && domCache.get("overview.wasVisible")) setViewHash(null);
  domCache.set("overview.wasVisible", overviewVisible);

  if (p >= 0.11 && p < 0.78) {
    const local = (p - 0.11) / 0.67;
    setActiveBook(clamp(Math.floor(local * cabinBooks.length), 0, cabinBooks.length - 1));
  } else if (p < 0.16) {
    setActiveBook(-1);
  }
}

function updateScene(dt, elapsed) {
  const t = clamp(progress / 0.86);
  posCurve.getPoint(t, camPos);
  targetCurve.getPoint(t, camTarget);
  const motion = reduceMotion ? 0 : 1;
  smoothPointerX += (pointerX * motion - smoothPointerX) * Math.min(1, dt * 3);
  smoothPointerY += (pointerY * motion - smoothPointerY) * Math.min(1, dt * 3);
  camera.position.copy(camPos);
  camera.lookAt(camTarget);
  camera.translateX(smoothPointerX * 2.2);
  camera.translateY(-smoothPointerY * 1.1);

  root.rotation.y = Math.sin(elapsed * 0.08) * 0.012;
  starField.rotation.y += dt * 0.012 * motion;
  starField.material.opacity = mode === "night" ? 0.64 : 0.2;
  sparkleField.rotation.y -= dt * 0.008 * motion;
  sparkleField.children.forEach((sprite, i) => {
    const nightBoost = mode === "night" ? 1 : 0.28;
    sprite.material.opacity = sprite.userData.baseOpacity * nightBoost * (0.72 + 0.28 * Math.sin(elapsed * 1.4 + sprite.userData.phase + i));
  });
  coolLight.intensity = (mode === "day" ? 30 : 42) + Math.sin(elapsed * 1.2) * 4;
  warmLight.intensity = mode === "day" ? 12 : 18;
  const podActive = progress > 0.11 && progress < 0.78 ? activeBook : -1;
  podKit.update({ dt, elapsed, activeIndex: podActive, motion });
  bookSprites.forEach((sprite, i) => {
    const active = activeBook === i && progress > 0.12 && progress < 0.78;
    sprite.visible = true;
    sprite.material.opacity += ((active ? 1 : 0.62) - sprite.material.opacity) * Math.min(1, dt * 4.5);
    const base = sprite.userData.base;
    sprite.position.x = base.x;
    sprite.position.z = base.z;
    sprite.position.y = base.y + Math.sin(elapsed * 1.2 + i) * 0.8 + (active ? 9 + Math.sin(elapsed * 2.4) * 1.5 : 0);
    const targetScale = active ? 1.48 : 1;
    const currentScale = sprite.scale.x / 18;
    const nextScale = currentScale + (targetScale - currentScale) * Math.min(1, dt * 4.5);
    sprite.scale.set(18 * nextScale, 27 * nextScale, 1);
    sprite.lookAt(camera.position);
  });
  updateSpiritCore(dt, elapsed);
}

function updateSpiritCore(dt, elapsed) {
  if (!spiritCore) return;

  const nightBoost = mode === "night" ? 1 : 0.62;
  const pulse = 0.5 + 0.5 * Math.sin(elapsed * 1.65);
  spiritCore.group.rotation.y += dt * 0.09 * (reduceMotion ? 0 : 1);

  spiritCore.layers.forEach((sprite) => {
    const shimmer = 1 + Math.sin(elapsed * 1.4 + sprite.userData.phase) * 0.035;
    sprite.scale.set(
      sprite.userData.baseScale[0] * shimmer,
      sprite.userData.baseScale[1] * shimmer,
      1
    );
    sprite.material.opacity = sprite.userData.baseOpacity * nightBoost * (0.86 + pulse * 0.14);
  });

  spiritCore.floorWaves.forEach((ring, i) => {
    const phase = (elapsed * 0.28 + ring.userData.phase) % 1;
    const scale = 0.56 + phase * 1.72;
    ring.scale.set(scale, scale, scale);
    ring.position.y = 15.5 + phase * 11.5;
    ring.material.opacity = (mode === "night" ? 0.34 : 0.18) * (1 - phase);
    ring.rotation.z += dt * (0.12 + i * 0.025);
  });

  const attr = spiritCore.particles.geometry.getAttribute("position");
  const base = spiritCore.particles.userData.base;
  const phases = spiritCore.particles.userData.phases;
  for (let i = 0; i < phases.length; i++) {
    const b = i * 3;
    const phase = elapsed * 1.15 + phases[i];
    const radial = 1 + Math.sin(phase * 0.7) * 0.028;
    attr.array[b] = base[b] * radial;
    attr.array[b + 1] = base[b + 1] + Math.sin(phase) * 1.15;
    attr.array[b + 2] = base[b + 2] * radial + Math.cos(phase * 0.83) * 0.7;
  }
  attr.needsUpdate = true;
  spiritCore.particles.material.opacity = (mode === "night" ? 0.5 : 0.26) * (0.78 + pulse * 0.22);
}

function clamp(n, min = 0, max = 1) {
  return Math.min(max, Math.max(min, n));
}

function onScroll() {
  const max = scrollStage.scrollHeight - scrollStage.clientHeight;
  progressTarget = max > 0 ? scrollStage.scrollTop / max : 0;
  if (progressTarget > 0.985) {
    progress = progressTarget;
    updateDom(progress);
  }
}

function onWheel(ev) {
  if (ev.ctrlKey) return;
  if (ev.target?.closest?.(".graph-wrap")) return;
  if (ev.target?.closest?.(".overview")) return;
  ev.preventDefault();
  const factor = ev.deltaMode === 1 ? 33 : ev.deltaMode === 2 ? window.innerHeight : 1;
  scrollStage.scrollTop += ev.deltaY * factor;
  onScroll();
}

function onOverviewWheel(ev) {
  if (!overview.classList.contains("is-visible")) return;
  const factor = ev.deltaMode === 1 ? 33 : ev.deltaMode === 2 ? window.innerHeight : 1;
  const atTop = overview.scrollTop <= 1;
  if (ev.deltaY < 0 && atTop) {
    ev.preventDefault();
    scrollStage.scrollTop += ev.deltaY * factor;
    onScroll();
  }
}

function setScrollFromRail(clientY) {
  const rect = rail.getBoundingClientRect();
  const ratio = clamp((clientY - rect.top) / rect.height);
  const max = scrollStage.scrollHeight - scrollStage.clientHeight;
  scrollStage.scrollTop = ratio * max;
  progressTarget = ratio;
  progress = ratio;
  updateDom(progress);
}

function onRailPointerDown(ev) {
  ev.preventDefault();
  ev.stopPropagation();
  railDragging = true;
  rail.classList.add("is-dragging");
  rail.setPointerCapture?.(ev.pointerId);
  setScrollFromRail(ev.clientY);
}

function onRailPointerMove(ev) {
  if (!railDragging) return;
  ev.preventDefault();
  setScrollFromRail(ev.clientY);
}

function onRailPointerUp(ev) {
  if (!railDragging) return;
  railDragging = false;
  rail.classList.remove("is-dragging");
  rail.releasePointerCapture?.(ev.pointerId);
}

function applyRenderSize() {
  const w = window.innerWidth;
  const h = window.innerHeight;
  if (renderer) {
    renderer.setPixelRatio(pixelRatio);
    renderer.setSize(w, h);
    composer.setPixelRatio(pixelRatio);
    composer.setSize(w, h);
  }
  camera.aspect = w / h;
  // Portrait screens keep a usable horizontal field of view instead of
  // cropping the ring down to a narrow slice.
  const baseHalf = THREE.MathUtils.degToRad(29);
  camera.fov = camera.aspect < 1 ? Math.min(85, THREE.MathUtils.radToDeg(2 * Math.atan(Math.tan(baseHalf) / camera.aspect))) : 58;
  camera.updateProjectionMatrix();
  sceneDirty = true;
}

function onResize() {
  applyRenderSize();
  drawRelationGraph();
}

// Adaptive resolution: if frames are consistently slow, step the pixel ratio
// down; when they recover, step it back up toward the device tier's ceiling.
function adaptResolution(frameMs, now) {
  if (!renderer || frameMs > 250) return;
  frameTimeAvg += (frameMs - frameTimeAvg) * 0.05;
  frameSamples++;
  if (frameSamples < 90 || now - lastQualityCheck < 2000) return;
  lastQualityCheck = now;
  let next = pixelRatio;
  if (frameTimeAvg > 26 && pixelRatio > minPixelRatio) next = Math.max(minPixelRatio, pixelRatio - 0.25);
  else if (frameTimeAvg < 17.5 && pixelRatio < maxPixelRatio) next = Math.min(maxPixelRatio, pixelRatio + 0.125);
  if (next !== pixelRatio) {
    pixelRatio = next;
    frameSamples = 0;
    applyRenderSize();
  }
}

window.addEventListener("wheel", onWheel, { passive: false });
window.addEventListener("resize", onResize);
window.addEventListener("pointermove", (ev) => {
  pointerX = (ev.clientX / window.innerWidth - 0.5) * 2;
  pointerY = (ev.clientY / window.innerHeight - 0.5) * 2;
});
scrollStage.addEventListener("scroll", onScroll, { passive: true });
overview.addEventListener("wheel", onOverviewWheel, { passive: false });
rail.addEventListener("pointerdown", onRailPointerDown);
rail.addEventListener("pointermove", onRailPointerMove);
rail.addEventListener("pointerup", onRailPointerUp);
rail.addEventListener("pointercancel", onRailPointerUp);

function startLoop() {
  if (loopRunning || document.hidden) return;
  loopRunning = true;
  clock.getDelta();
  lastFrameTime = performance.now();
  rafId = requestAnimationFrame(animate);
}

function stopLoop() {
  loopRunning = false;
  cancelAnimationFrame(rafId);
}

document.addEventListener("visibilitychange", () => {
  if (document.hidden) stopLoop();
  else startLoop();
});

function animate(now = performance.now()) {
  if (!loopRunning) return;
  rafId = requestAnimationFrame(animate);
  const frameMs = now - lastFrameTime;
  lastFrameTime = now;
  renderFrame(Math.min(clock.getDelta(), 0.05), frameMs, now);
}

function renderFrame(dt, frameMs, now) {
  ambientTime += dt * (reduceMotion ? 0 : 1);
  onScroll();
  const settled = Math.abs(progressTarget - progress) < 0.0004;
  progress += (progressTarget - progress) * Math.min(1, dt * (reduceMotion ? 8 : 1.75));
  updateDom(progress);
  if (!renderer) return;
  // While the archive overview covers the screen and the camera has arrived,
  // the 3D scene behind the frosted panel is effectively static: skip rendering.
  if (overview.classList.contains("is-visible") && settled && !sceneDirty) return;
  sceneDirty = false;
  updateScene(dt, ambientTime);
  composer.render();
  adaptResolution(frameMs, now);
}

// Test hook (only with ?debug=1): step frames without requestAnimationFrame,
// e.g. spiritConnectDebug.jump(0.135) for a framed view of the first pod.
if (new URLSearchParams(window.location.search).has("debug")) {
  window.spiritConnectDebug = {
    quality,
    get pixelRatio() {
      return pixelRatio;
    },
    step(frames = 1, dt = 1 / 60) {
      for (let i = 0; i < frames; i++) renderFrame(dt, dt * 1000, performance.now());
    },
    jump(p) {
      scrollStage.scrollTop = p * (scrollStage.scrollHeight - scrollStage.clientHeight);
      onScroll();
      progress = progressTarget;
      sceneDirty = true;
      for (let i = 0; i < 90; i++) renderFrame(1 / 60, 16.7, performance.now());
    },
    // Render one frame from an arbitrary camera (pod close-ups for visual checks).
    look(position, target) {
      if (!renderer) return;
      updateScene(1 / 60, ambientTime);
      camera.position.set(...position);
      camera.lookAt(...target);
      composer.render();
    },
    info: () => (renderer ? renderer.info : null),
  };
}
