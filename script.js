const traits = ["aim", "lead", "entry", "discipline", "creative", "clutch", "utility", "anchor", "flex", "pace"];
const traitLabels = {
  aim: "瞄准",
  lead: "指挥",
  entry: "突破",
  discipline: "纪律",
  creative: "创造",
  clutch: "残局",
  utility: "道具",
  anchor: "防守",
  flex: "适应",
  pace: "节奏",
};

const proImage = (slug) => [
  `https://prosettings.net/wp-content/uploads/${slug}-217x217-s1.png`,
  `https://prosettings.net/wp-content/uploads/${slug}.png`,
  `https://prosettings.net/cdn-cgi/image/dpr=1%2Cf=auto%2Cfit=contain%2Cheight=420%2Cq=99%2Csharpen=1%2Cwidth=420/wp-content/uploads/${slug}.png`,
];

const teamLogo = (slug) => [
  `https://prosettings.net/wp-content/uploads/${slug}.svg`,
  `https://prosettings.net/wp-content/uploads/${slug}.png`,
  `https://prosettings.net/cdn-cgi/image/dpr=1%2Cf=auto%2Cfit=contain%2Cheight=180%2Cq=99%2Csharpen=1%2Cwidth=180/wp-content/uploads/${slug}.png`,
];

const wikiFile = (name) => `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(name)}`;

const liquipediaFile = (name) =>
  `https://liquipedia.net/valorant/Special:Redirect/file/${encodeURIComponent(name)}`;

const regionLogos = {
  "VCT Americas": "AM",
  "VCT EMEA": "EM",
  "VCT Pacific": "PA",
  "VCT CN": "CN",
  "EMEA Challengers": "EC",
  "Valorant Legacy": "LG",
};

const QUESTIONS_PER_RUN = 30;
const QUESTION_BANK_SIZE = 80;
const QUESTION_OPTIONS = [10, 15, 20, 25, 30];
const SITE_URL = "https://m18121435968-collab.github.io/mostlikely-pro/";

const cnTeamLogo = {
  edg: [wikiFile("Edward Gaming logo.png"), wikiFile("EDward Gaming logo.png"), teamLogo("edward-gaming"), teamLogo("edg")],
  blg: [wikiFile("Bilibili Gaming logo.png"), teamLogo("bilibili-gaming"), teamLogo("blg")],
  trace: [teamLogo("trace-esports"), teamLogo("trace")],
  wolves: [teamLogo("wolves-esports"), teamLogo("wolves")],
  drg: [teamLogo("dragon-ranger-gaming"), teamLogo("dragon-ranger")],
  tyloo: [teamLogo("tyloo")],
  jdg: [teamLogo("jd-gaming"), teamLogo("jdg-esports")],
  ag: [teamLogo("all-gamers")],
  fpx: [teamLogo("funplus-phoenix"), teamLogo("fpx")],
  xlg: [teamLogo("xi-lai-gaming"), teamLogo("xlg")],
};

function assetList(asset) {
  return (Array.isArray(asset) ? asset.flat(Infinity) : [asset]).filter(Boolean);
}

function imageMarkup(asset, className, alt) {
  const sources = assetList(asset);
  if (!sources.length) return mysteryMarkup();
  const fallbacks = sources.slice(1).join("|");
  return `<img class="${className}" src="${sources[0]}" data-fallbacks="${fallbacks}" alt="${alt}" />`;
}

function mysteryMarkup() {
  return `<div class="mystery-card" aria-label="unknown asset">?</div>`;
}

const players = [
  {
    name: "aspas",
    region: "VCT Americas",
    team: "MIBR",
    role: "决斗",
    teamLogo: teamLogo("mibr"),
    photo: proImage("aspas"),
    title: "冷静到离谱的头号突破手",
    vector: { aim: 9, lead: 4, entry: 10, discipline: 8, creative: 6, clutch: 9 },
    summary: "你倾向用稳定的首杀和干净的残局解决问题。你不是乱冲型，而是会等队友资源到位，再把最危险的位置拆掉。",
    strengths: ["关键回合敢接第一枪", "残局心态稳", "能把高风险操作打得像常规操作"],
    risks: ["队友节奏太慢时容易憋不住", "有时会默认自己必须打开局面"],
  },
  {
    name: "Boaster",
    region: "VCT EMEA",
    team: "Fnatic",
    role: "控场 / 指挥",
    teamLogo: teamLogo("fnatic"),
    photo: proImage("boaster"),
    title: "把混乱回合整理成剧本的指挥",
    vector: { aim: 2, lead: 10, entry: 1, discipline: 6, creative: 8, clutch: 3, utility: 4, anchor: 3, flex: 4, pace: 3 },
    summary: "你最像队伍的大脑。你在乎信息、节奏和队友位置，压力局也愿意承担决策。",
    strengths: ["能把队友串起来", "擅长读对面习惯", "越复杂的局越想找解法"],
    risks: ["想得太多会错过开枪窗口", "遇到不听指挥的队友会很痛苦"],
  },
  {
    name: "Jinggg",
    region: "VCT Pacific",
    team: "Paper Rex",
    role: "决斗",
    teamLogo: teamLogo("paper-rex"),
    photo: liquipediaFile("Paper_Rex_jinggg_at_the_VCT_2023.jpg"),
    title: "把爆弹点按成加速键的火力核心",
    vector: { aim: 8, lead: 3, entry: 10, discipline: 5, creative: 8, clutch: 7 },
    summary: "你喜欢主动制造正面压力。只要队伍给一点资源，你就愿意第一个撕开口子，让对手被迫处理你的速度。",
    strengths: ["进点压迫感强", "不怕用身体换空间", "能把气势打出来"],
    risks: ["劣势局容易继续提速", "需要队友及时补枪和跟进"],
  },
  {
    name: "f0rsakeN",
    region: "VCT Pacific",
    team: "Paper Rex",
    role: "先锋 / 全能",
    teamLogo: teamLogo("paper-rex"),
    photo: liquipediaFile("Paper_Rex_f0rsakeN_at_the_VCT_2024.jpg"),
    title: "什么都能玩、什么都敢试的全能变招手",
    vector: { aim: 8, lead: 7, entry: 8, discipline: 6, creative: 10, clutch: 8 },
    summary: "你不喜欢被固定模板限制。今天补枪，明天控图，下一回合又能突然前压做变奏，胜负手常常来自你的临场灵感。",
    strengths: ["角色池和思路都很灵活", "能打破僵局", "适合快节奏和多变阵容"],
    risks: ["操作窗口太多时会显得冒险", "队伍不理解你的意图时收益会下降"],
  },
  {
    name: "something",
    region: "VCT Pacific",
    team: "Paper Rex",
    role: "决斗",
    teamLogo: teamLogo("paper-rex"),
    photo: proImage("something"),
    title: "突然加速的爆发型枪男",
    vector: { aim: 10, lead: 3, entry: 9, discipline: 6, creative: 8, clutch: 8 },
    summary: "你喜欢在对手以为安全的时候突然改变速度，用极高上限的对枪把局面打碎。",
    strengths: ["爆发首杀能力强", "擅长非预期前压", "手感热时能连续接管"],
    risks: ["节奏太快容易和队伍脱节", "低资源回合会更吃个人状态"],
  },
  {
    name: "t3xture",
    region: "VCT Pacific",
    team: "Gen.G Esports",
    role: "决斗",
    teamLogo: teamLogo("gen-g"),
    photo: proImage("t3xture"),
    title: "稳定又锋利的韩式主攻手",
    vector: { aim: 9, lead: 4, entry: 9, discipline: 8, creative: 5, clutch: 8 },
    summary: "你不是单纯靠莽，而是靠预瞄、节奏和纪律把突破打得很规整。",
    strengths: ["进攻稳定性高", "正面接触质量好", "很少无意义送首死"],
    risks: ["过度依赖队伍体系", "需要队友给足开局信息"],
  },
  {
    name: "Meteor",
    region: "VCT Pacific",
    team: "T1",
    role: "哨位 / 决斗",
    teamLogo: teamLogo("t1"),
    photo: proImage("meteor"),
    title: "在攻防两端都能兜底的硬枪位",
    vector: { aim: 9, lead: 4, entry: 6, discipline: 9, creative: 5, clutch: 9 },
    summary: "你适合在关键区域长期给压力，攻能补枪，守能锁点，残局还敢接硬仗。",
    strengths: ["攻防转换快", "防守首接触强", "残局不慌"],
    risks: ["队伍混乱时容易被迫多做事", "太稳会少一点主动变招"],
  },
  {
    name: "zekken",
    region: "VCT Americas",
    team: "MIBR",
    role: "决斗 / 先锋",
    teamLogo: teamLogo("mibr"),
    photo: proImage("zekken"),
    title: "节奏拉满的年轻火力点",
    vector: { aim: 9, lead: 5, entry: 9, discipline: 7, creative: 7, clutch: 8 },
    summary: "你很会把枪法、技能和情绪一起带起来，适合成为队伍里最先点燃回合的人。",
    strengths: ["火力连续性强", "角色切换不僵硬", "能把队友带进节奏"],
    risks: ["越想提速越要注意补枪距离", "容易为了打开局面承担过多风险"],
  },
  {
    name: "Demon1",
    region: "VCT Americas",
    team: "ENVY",
    role: "决斗 / 控场",
    teamLogo: teamLogo("envy"),
    photo: proImage("demon1"),
    title: "越关键越像没心跳的冷面枪男",
    vector: { aim: 10, lead: 3, entry: 7, discipline: 7, creative: 5, clutch: 10 },
    summary: "你相信准星和冷静。别人开始慌的时候，你反而进入最清晰的状态。",
    strengths: ["正面对枪硬度高", "压力回合不容易变形", "能用个人能力兜底"],
    risks: ["沟通少时队友难读你的意图", "手感冷时需要更多团队资源"],
  },
  {
    name: "trent",
    region: "VCT Americas",
    team: "G2 Esports",
    role: "决斗 / 全能",
    teamLogo: teamLogo("g2-esports"),
    photo: proImage("trent"),
    title: "信息和枪法都在线的沉稳先锋",
    vector: { aim: 8, lead: 6, entry: 5, discipline: 8, creative: 7, clutch: 9 },
    summary: "你喜欢用信息优势赢回合，既能给队友铺路，也能在残局里自己解决问题。",
    strengths: ["技能价值高", "补枪和残局可靠", "能把信息转化成击杀"],
    risks: ["开局太慢会让队伍丢主动权", "需要队友理解你的信息节奏"],
  },
  {
    name: "leaf",
    region: "VCT Americas",
    team: "G2 Esports",
    role: "哨位 / 决斗",
    teamLogo: teamLogo("g2-esports"),
    photo: proImage("leaf"),
    title: "攻防两端都能咬住人的弹性核心",
    vector: { aim: 9, lead: 5, entry: 7, discipline: 8, creative: 7, clutch: 8 },
    summary: "你能根据队伍需要切换姿态，不抢戏但总在最关键的位置出现。",
    strengths: ["角色适应强", "防守压迫感高", "关键枪处理干净"],
    risks: ["太会补位会牺牲个人节奏", "有时需要更明确地要资源"],
  },
  {
    name: "Alfajer",
    region: "VCT EMEA",
    team: "Fnatic",
    role: "哨位",
    teamLogo: teamLogo("fnatic"),
    photo: proImage("alfajer"),
    title: "用站位和爆头率锁死半张地图",
    vector: { aim: 9, lead: 4, entry: 4, discipline: 10, creative: 6, clutch: 9 },
    summary: "你喜欢把优势一点点攒起来，防守时耐心等对手露出破绽。",
    strengths: ["站位纪律强", "单点防守硬", "残局判断稳定"],
    risks: ["过于保守时进攻影响力会下降", "需要队友帮你打开地图另一侧"],
  },
  {
    name: "Chronicle",
    region: "VCT EMEA",
    team: "Team Vitality",
    role: "先锋 / 控场",
    teamLogo: teamLogo("team-vitality"),
    photo: proImage("chronicle"),
    title: "冠军队里最可靠的多功能插件",
    vector: { aim: 8, lead: 7, entry: 5, discipline: 9, creative: 8, clutch: 9 },
    summary: "你不是单一模板选手。队伍缺什么，你就补什么，而且常常能补到很高水平。",
    strengths: ["多角色理解深", "关键局不掉线", "细节处理全面"],
    risks: ["责任太多会分散锋芒", "需要清晰分工才能最大化价值"],
  },
  {
    name: "nAts",
    region: "VCT EMEA",
    team: "Team Liquid",
    role: "哨位 / 控场",
    teamLogo: teamLogo("team-liquid"),
    photo: proImage("nats"),
    title: "把侧翼和时间差玩成艺术的 lurker",
    vector: { aim: 8, lead: 6, entry: 2, discipline: 10, creative: 9, clutch: 9 },
    summary: "你不急着出现在正面。你更享受让对手一直猜不到你在哪里。",
    strengths: ["地图理解强", "侧翼时机好", "残局心理博弈强"],
    risks: ["队友正面太快掉人时很难发挥", "有时会错过集合提速窗口"],
  },
  {
    name: "cNed",
    region: "VCT EMEA",
    team: "PCIFIC Esports",
    role: "决斗",
    teamLogo: teamLogo("pcific-esports"),
    photo: proImage("cned"),
    title: "一把大狙就能改变对手路线的压迫者",
    vector: { aim: 10, lead: 3, entry: 8, discipline: 7, creative: 5, clutch: 8 },
    summary: "你喜欢用个人威慑力改变地图结构，对手知道你在哪也不敢轻易碰。",
    strengths: ["狙位压制强", "首杀威胁高", "敢在关键局接第一枪"],
    risks: ["被针对后需要更多变招", "枪位选择太固定会被道具清掉"],
  },
  {
    name: "Less",
    region: "VCT Americas",
    team: "KRÜ Esports",
    role: "哨位",
    teamLogo: teamLogo("kru-esports"),
    photo: proImage("less"),
    title: "用纪律和细节把地图慢慢锁死",
    vector: { aim: 8, lead: 5, entry: 3, discipline: 10, creative: 6, clutch: 9 },
    summary: "你很会等，也很会惩罚对手的松动。相比正面乱战，你更相信站位、时间差和一次精准侧翼。",
    strengths: ["防守耐心强", "残局处理细", "很少把优势局送回去"],
    risks: ["节奏太慢会错过主动权", "队友乱提速时你会很难受"],
  },
  {
    name: "Saadhak",
    region: "VCT Americas",
    team: "KRÜ Esports",
    role: "先锋 / 指挥",
    teamLogo: teamLogo("kru-esports"),
    photo: proImage("saadhak"),
    title: "把团队韧性拉满的老练指挥",
    vector: { aim: 6, lead: 10, entry: 5, discipline: 8, creative: 8, clutch: 7 },
    summary: "你重视团队情绪和回合计划，能在劣势局里继续找到赢法。",
    strengths: ["逆风沟通稳定", "临场调整快", "能让队友相信战术"],
    risks: ["个人火力不是第一解法", "队友不执行时计划会变形"],
  },
  {
    name: "TenZ",
    region: "Valorant Legacy",
    team: "Sentinels",
    role: "决斗 / 全能",
    teamLogo: teamLogo("sentinels"),
    photo: proImage("tenz"),
    title: "用天赋和手感定义观赏性的明星枪男",
    vector: { aim: 10, lead: 4, entry: 8, discipline: 6, creative: 9, clutch: 9 },
    summary: "你喜欢把高难度操作打成集锦。手感好时，你的选择会让队友和对手都反应不过来。",
    strengths: ["瞄准天赋高", "操作观赏性强", "残局灵感多"],
    risks: ["太吃手感时波动会变大", "需要避免为集锦牺牲团队节奏"],
  },
  {
    name: "yay",
    region: "Valorant Legacy",
    team: "OpTic Gaming",
    role: "哨位 / 决斗",
    teamLogo: teamLogo("optic-gaming"),
    photo: proImage("yay"),
    title: "像机器一样拆角度的精密狙击手",
    vector: { aim: 10, lead: 4, entry: 5, discipline: 10, creative: 4, clutch: 8 },
    summary: "你偏爱确定性：架点、预瞄、角度切分、低失误率。你会持续给对手压力。",
    strengths: ["预瞄和站位干净", "优势枪位处理稳定", "不轻易交出首死"],
    risks: ["阵容变化大时适应成本高", "太追求完美角度会降低主动性"],
  },
  {
    name: "ZmjjKK",
    region: "VCT CN",
    team: "EDward Gaming",
    role: "决斗",
    teamLogo: teamLogo("edward-gaming"),
    photo: proImage("zmjjkk"),
    title: "把气势和大狙一起端上来的 CN 明星",
    vector: { aim: 10, lead: 5, entry: 9, discipline: 6, creative: 8, clutch: 9 },
    summary: "你喜欢在舞台感最强的时候站出来，敢打敢秀，也能用气势改变比赛温度。",
    strengths: ["明星局面感强", "高压枪位敢接", "能点燃队伍士气"],
    risks: ["情绪上头时会放大风险", "需要队友帮你稳定回合下限"],
  },
  {
    name: "nobody",
    region: "VCT CN",
    team: "EDward Gaming",
    role: "先锋",
    teamLogo: teamLogo("edward-gaming"),
    photo: proImage("nobody"),
    title: "把信息、牵制和补枪都做到位的团队发动机",
    vector: { aim: 7, lead: 8, entry: 5, discipline: 8, creative: 8, clutch: 8 },
    summary: "你不一定每回合都最显眼，但队伍很多节奏都从你的信息和细节开始。",
    strengths: ["信息价值高", "团队衔接好", "能在乱局里做正确小事"],
    risks: ["个人高光不一定稳定出现", "队友不跟进时价值会被浪费"],
  },
  {
    name: "Smoggy",
    region: "VCT CN",
    team: "EDward Gaming",
    role: "控场 / 哨位",
    teamLogo: teamLogo("edward-gaming"),
    photo: proImage("smoggy"),
    title: "不声不响把关键枪打完的稳定先生",
    vector: { aim: 8, lead: 5, entry: 5, discipline: 9, creative: 6, clutch: 9 },
    summary: "你不是每次都冲在最前面，但你总能在队伍需要稳定输出时交出答案。",
    strengths: ["低失误率高", "补枪质量好", "关键局不容易掉线"],
    risks: ["存在感有时偏低", "需要更主动争取资源"],
  },
  {
    name: "CHICHOO",
    region: "VCT CN",
    team: "EDward Gaming",
    role: "哨位 / 控场",
    teamLogo: cnTeamLogo.edg,
    photo: proImage("chichoo"),
    title: "把关键区域守到对手不想再碰的冠军细节位",
    vector: { aim: 8, lead: 6, entry: 3, discipline: 10, creative: 7, clutch: 9 },
    summary: "你更像队伍里最稳的保险。你不急着抢风头，但总能用站位和残局把回合留住。",
    strengths: ["防守纪律极强", "残局判断稳", "能用小细节积累优势"],
    risks: ["节奏太慢时影响力会滞后", "需要队友给你争取残局空间"],
  },
  {
    name: "Life",
    region: "VCT CN",
    team: "FunPlus Phoenix",
    role: "决斗",
    teamLogo: cnTeamLogo.fpx,
    photo: proImage("life"),
    title: "敢把第一波风险吃满的老牌 CN 决斗",
    vector: { aim: 9, lead: 4, entry: 9, discipline: 6, creative: 7, clutch: 7 },
    summary: "你会用主动接触给队伍换空间，喜欢让对手一开局就进入被迫反应的状态。",
    strengths: ["开局压迫感强", "敢打第一枪", "进点节奏明确"],
    risks: ["需要队友快速跟进", "被针对时要及时换节奏"],
  },
  {
    name: "whzy",
    region: "VCT CN",
    team: "Bilibili Gaming",
    role: "决斗",
    teamLogo: cnTeamLogo.blg,
    photo: proImage("whzy"),
    title: "用高速突破制造混乱的 BLG 火力点",
    vector: { aim: 9, lead: 3, entry: 10, discipline: 5, creative: 8, clutch: 7 },
    summary: "你喜欢把回合打得很快，靠第一时间的枪线和身位把对手阵型撕开。",
    strengths: ["突破欲望强", "爆发上限高", "能改变整局速度"],
    risks: ["过度提速容易断补枪", "劣势局要控制上头"],
  },
  {
    name: "Knight",
    region: "VCT CN",
    team: "Bilibili Gaming",
    role: "先锋 / 指挥",
    teamLogo: cnTeamLogo.blg,
    photo: proImage("knight"),
    title: "把信息和节奏握在手里的 BLG 核心",
    vector: { aim: 7, lead: 9, entry: 5, discipline: 8, creative: 7, clutch: 7 },
    summary: "你不只看自己枪线，也会持续判断哪里该提速、哪里该停顿。",
    strengths: ["中期判断清晰", "信息利用率高", "队伍节奏感强"],
    risks: ["想法太多时会拖慢执行", "需要队友快速响应"],
  },
  {
    name: "yosemite",
    region: "VCT CN",
    team: "Wolves Esports",
    role: "哨位 / 控场",
    teamLogo: cnTeamLogo.wolves,
    photo: proImage("yosemite"),
    title: "低调但能让防线变硬的稳定侧翼",
    vector: { aim: 8, lead: 5, entry: 4, discipline: 9, creative: 6, clutch: 8 },
    summary: "你喜欢守住关键缺口，不轻易给对手免费空间，残局里也能冷静拆局。",
    strengths: ["防守覆盖可靠", "补枪意识好", "不容易被节奏骗走"],
    risks: ["进攻端需要更主动找影响力", "过稳时会错过前压机会"],
  },
  {
    name: "Kai",
    region: "VCT CN",
    team: "Trace Esports",
    role: "决斗",
    teamLogo: cnTeamLogo.trace,
    photo: proImage("kai"),
    title: "敢接硬仗的 Trace 正面突破口",
    vector: { aim: 9, lead: 4, entry: 9, discipline: 6, creative: 7, clutch: 8 },
    summary: "你更愿意用正面火力解决问题，也能在队伍需要时站出来打破僵局。",
    strengths: ["正面枪线硬", "突破决心强", "残局敢操作"],
    risks: ["需要控制第一波死亡率", "被道具限制时要换打法"],
  },
  {
    name: "FengF",
    region: "VCT CN",
    team: "Trace Esports",
    role: "决斗 / 全能",
    teamLogo: null,
    photo: null,
    title: "能在锋线和奇招之间来回切换的 Trace 多面手",
    vector: { aim: 8, lead: 4, entry: 8, discipline: 5, creative: 8, clutch: 6, utility: 6, anchor: 5, flex: 9, pace: 8 },
    summary: "你不是传统站桩功能位，更像能用不同角色制造节奏变化的人。需要提速时敢冲，需要变阵时也能补位。",
    strengths: ["角色弹性高", "进攻节奏快", "敢用非常规选择打乱对手"],
    risks: ["打法容易波动", "如果队伍结构混乱会牺牲稳定性"],
  },
  {
    name: "Biank",
    region: "Valorant Legacy",
    team: "Trace Esports",
    role: "先锋 / 指挥",
    teamLogo: cnTeamLogo.trace,
    photo: proImage("biank"),
    title: "曾经让 Trace 中期更有秩序的经验型先锋指挥",
    vector: { aim: 7, lead: 8, entry: 4, discipline: 8, creative: 7, clutch: 7, utility: 8, anchor: 5, flex: 7, pace: 5 },
    summary: "你更像用信息和经验整理回合的人，优先让队伍知道下一步怎么做，而不是自己第一个冲出去。",
    strengths: ["信息利用率高", "中期判断清楚", "能稳定队伍节奏"],
    risks: ["进攻爆点不强", "需要队友把信息转成击杀"],
  },
  {
    name: "Spring",
    region: "VCT CN",
    team: "Wolves Esports",
    role: "决斗",
    teamLogo: cnTeamLogo.wolves,
    photo: proImage("spring"),
    title: "狼队里最能提速的锋线尖刀",
    vector: { aim: 9, lead: 4, entry: 10, discipline: 5, creative: 8, clutch: 7 },
    summary: "你适合打第一波冲击，用速度和自信迫使对手把枪线交出来。",
    strengths: ["提速能力强", "进点侵略性高", "能带动队伍气势"],
    risks: ["需要稳定补枪链", "劣势局要避免硬提速"],
  },
  {
    name: "Yuicaw",
    region: "VCT CN",
    team: "JD Gaming",
    role: "先锋 / 控场",
    teamLogo: cnTeamLogo.jdg,
    photo: proImage("yuicaw"),
    title: "把团队配合打得更细的功能核心",
    vector: { aim: 7, lead: 8, entry: 5, discipline: 8, creative: 8, clutch: 8 },
    summary: "你会先想怎么让队伍整体赢，而不是只追求自己先开枪。",
    strengths: ["团队衔接强", "技能价值稳定", "残局处理有耐心"],
    risks: ["需要队友执行到位", "个人侵略性可以再提高"],
  },
  {
    name: "Lysoar",
    region: "VCT CN",
    team: "Xi Lai Gaming",
    role: "控场",
    teamLogo: cnTeamLogo.xlg,
    photo: proImage("lysoar"),
    title: "用烟位细节和冷静枪法撑起 XLG 节奏的控场点",
    vector: { aim: 8, lead: 5, entry: 3, discipline: 9, creative: 7, clutch: 8, utility: 8, anchor: 7, flex: 6, pace: 4 },
    summary: "你更擅长在烟、阻断和后半回合里慢慢建立优势，偶尔也能靠枪法打出意外高光。",
    strengths: ["控场细节扎实", "中后段处理冷静", "能在烟位打出输出"],
    risks: ["开局主动性偏低", "需要队友先制造空间"],
  },
  {
    name: "Levius",
    region: "VCT CN",
    team: "Bilibili Gaming",
    role: "先锋",
    teamLogo: cnTeamLogo.blg,
    photo: proImage("levius"),
    title: "用信息和细节拖住对手节奏的支点",
    vector: { aim: 7, lead: 5, entry: 4, discipline: 9, creative: 6, clutch: 8, utility: 8, anchor: 8, flex: 6, pace: 4 },
    summary: "你不急着做第一个击杀点，而是喜欢让对手暴露信息，再让队伍一起收网。",
    strengths: ["信息判断好", "防守拖延强", "残局不会轻易急"],
    risks: ["需要队友把信息转成击杀", "爆发火力不是第一卖点"],
  },
  {
    name: "Viva",
    region: "VCT CN",
    team: "Trace Esports",
    role: "先锋 / 指挥",
    teamLogo: cnTeamLogo.trace,
    photo: proImage("viva"),
    title: "把经验和信息位结合起来的 Trace 新指挥",
    vector: { aim: 7, lead: 9, entry: 4, discipline: 8, creative: 7, clutch: 7, utility: 9, anchor: 5, flex: 8, pace: 5 },
    summary: "你更像负责把队伍重新组织起来的人，用侦查、沟通和中期判断给队友建立结构。",
    strengths: ["指挥经验足", "先锋信息质量高", "能让队伍回合更有章法"],
    risks: ["个人爆发不是核心卖点", "如果队伍火力点哑火会很难兜底"],
  },
  {
    name: "Rarga",
    region: "VCT CN",
    team: "Xi Lai Gaming",
    role: "决斗",
    teamLogo: cnTeamLogo.xlg,
    photo: proImage("rarga"),
    title: "把一波爆发打成雪崩的外援火力",
    vector: { aim: 10, lead: 3, entry: 9, discipline: 6, creative: 7, clutch: 8 },
    summary: "你偏爱用强硬对枪打开局面，只要第一枪赢下来，就会连续扩大优势。",
    strengths: ["枪法上限极高", "首杀能力强", "能接管连续回合"],
    risks: ["手感波动会影响选择", "需要队伍帮你过滤风险"],
  },
  {
    name: "slowly",
    region: "VCT CN",
    team: "TYLOO",
    role: "哨位",
    teamLogo: cnTeamLogo.tyloo,
    photo: proImage("slowly"),
    title: "从容守住关键区域的 TYLOO 稳定点",
    vector: { aim: 7, lead: 6, entry: 3, discipline: 9, creative: 6, clutch: 8 },
    summary: "你更愿意做让队伍舒服的小事，用稳定判断把回合带到可控状态。",
    strengths: ["站位耐心好", "团队任务完成度高", "愿意补缺口"],
    risks: ["个人标志性需要更强", "需要在关键局更主动"],
  },
  {
    name: "jawgemo",
    region: "VCT Americas",
    team: "G2 Esports",
    role: "决斗",
    teamLogo: teamLogo("g2-esports"),
    photo: proImage("jawgemo"),
    title: "冠军级别的高压突破手",
    vector: { aim: 9, lead: 4, entry: 10, discipline: 6, creative: 8, clutch: 8 },
    summary: "你适合在局面最僵的时候用第一身位制造裂口，敢承担风险，也能把混战打成自己的节奏。",
    strengths: ["突破冲击力强", "乱战处理果断", "能用个人能力改变回合"],
    risks: ["需要队友补枪及时", "高风险打法容易被针对"],
  },
  {
    name: "Boostio",
    region: "Valorant Legacy",
    team: "Evil Geniuses",
    role: "哨位 / 指挥",
    teamLogo: teamLogo("evil-geniuses"),
    photo: proImage("boostio"),
    title: "用嘴和脑子一起打比赛的冠军指挥",
    vector: { aim: 7, lead: 10, entry: 4, discipline: 8, creative: 8, clutch: 8 },
    summary: "你不是沉默型选手，你会用信息、情绪和判断把队伍带起来。",
    strengths: ["沟通存在感强", "逆风能喊出方向", "敢在关键局做判断"],
    risks: ["过度指挥会影响个人细节", "队友不响应时收益下降"],
  },
  {
    name: "Derke",
    region: "VCT EMEA",
    team: "Team Vitality",
    role: "决斗",
    teamLogo: teamLogo("team-vitality"),
    photo: proImage("derke"),
    title: "稳定多年在线的欧洲明星决斗",
    vector: { aim: 10, lead: 4, entry: 9, discipline: 7, creative: 6, clutch: 9 },
    summary: "你相信高质量第一枪和长期稳定性，越是大场面越愿意站出来接硬仗。",
    strengths: ["对枪稳定性高", "首杀威胁强", "大赛心态好"],
    risks: ["需要资源支持进点", "被针对时要主动换节奏"],
  },
  {
    name: "MiniBoo",
    region: "VCT EMEA",
    team: "Team Liquid",
    role: "决斗",
    teamLogo: teamLogo("team-liquid"),
    photo: proImage("miniboo"),
    title: "年轻、激进、敢提速的锋线选手",
    vector: { aim: 9, lead: 3, entry: 10, discipline: 5, creative: 8, clutch: 7 },
    summary: "你更愿意把回合打快，用速度压出对手失误。",
    strengths: ["提速很果断", "进点不犹豫", "能打出年轻选手的爆发力"],
    risks: ["容易和队伍节奏拉开", "被慢控局限制时会难受"],
  },
  {
    name: "Wo0t",
    region: "VCT EMEA",
    team: "Team Heretics",
    role: "先锋 / 决斗",
    teamLogo: teamLogo("team-heretics"),
    photo: proImage("wo0t"),
    title: "能把枪法和功能位结合起来的新生代明星",
    vector: { aim: 9, lead: 6, entry: 7, discipline: 8, creative: 8, clutch: 9 },
    summary: "你不只是枪硬，也会把技能和站位转化成队伍优势。",
    strengths: ["上限高且全面", "关键枪处理好", "角色适应强"],
    risks: ["责任太多时会分散锋芒", "需要明确定位最大化价值"],
  },
  {
    name: "Sayf",
    region: "EMEA Challengers",
    team: "CGN Esports",
    role: "决斗 / 控场",
    teamLogo: teamLogo("cgn-esports"),
    photo: proImage("sayf"),
    title: "从核心火力到团队角色都能切的全能枪男",
    vector: { aim: 9, lead: 5, entry: 8, discipline: 7, creative: 7, clutch: 9 },
    summary: "你适合既承担火力，也在必要时为了队伍改变打法。",
    strengths: ["角色弹性高", "个人能力兜底", "攻防都能找存在感"],
    risks: ["定位变化频繁时容易不够锋利", "需要稳定资源分配"],
  },
  {
    name: "keznit",
    region: "VCT Americas",
    team: "ENVY",
    role: "决斗",
    teamLogo: teamLogo("envy"),
    photo: proImage("keznit"),
    title: "拉美赛区最有侵略性的明星枪男之一",
    vector: { aim: 9, lead: 4, entry: 9, discipline: 6, creative: 8, clutch: 8 },
    summary: "你敢打、敢喊、敢用正面气势影响整局比赛。",
    strengths: ["正面压迫感强", "情绪感染力强", "残局敢操作"],
    risks: ["上头时风险很高", "需要纪律压住冲动"],
  },
  {
    name: "cauanzin",
    region: "VCT Americas",
    team: "LOUD",
    role: "先锋",
    teamLogo: teamLogo("loud"),
    photo: proImage("cauanzin"),
    title: "信息、补枪和残局都很成熟的巴西先锋",
    vector: { aim: 8, lead: 7, entry: 5, discipline: 8, creative: 8, clutch: 9 },
    summary: "你会先帮队伍看到正确答案，再用稳定补枪把答案兑现。",
    strengths: ["信息价值高", "补枪可靠", "残局判断成熟"],
    risks: ["队友不跟进时价值被浪费", "开局侵略性可以更强"],
  },
  {
    name: "Ethan",
    region: "VCT Americas",
    team: "NRG",
    role: "先锋 / 指挥",
    teamLogo: teamLogo("nrg"),
    photo: proImage("ethan"),
    title: "冠军经验拉满的团队大脑",
    vector: { aim: 7, lead: 10, entry: 4, discipline: 9, creative: 7, clutch: 8 },
    summary: "你擅长把复杂回合变得可执行，越到压力局越重视纪律和沟通。",
    strengths: ["大赛经验强", "指挥稳定", "团队纪律好"],
    risks: ["个人进攻爆发不是第一卖点", "需要火力点配合"],
  },
  {
    name: "crashies",
    region: "VCT EMEA",
    team: "Fnatic",
    role: "先锋",
    teamLogo: teamLogo("fnatic"),
    photo: proImage("crashies"),
    title: "老牌信息位的稳定样本",
    vector: { aim: 8, lead: 7, entry: 4, discipline: 9, creative: 7, clutch: 8 },
    summary: "你更相信技能、信息和交易链，而不是盲目正面硬冲。",
    strengths: ["信息技能扎实", "团队衔接好", "少犯低级错"],
    risks: ["节奏太保守时影响力下降", "需要队友把信息转成击杀"],
  },
  {
    name: "Marved",
    region: "Valorant Legacy",
    team: "OpTic Gaming",
    role: "控场",
    teamLogo: teamLogo("optic-gaming"),
    photo: proImage("marved"),
    title: "烟位残局和阴影位置的代表人物",
    vector: { aim: 8, lead: 6, entry: 3, discipline: 9, creative: 8, clutch: 10 },
    summary: "你喜欢隐藏在地图缝隙里等对手犯错，关键残局越打越冷静。",
    strengths: ["残局能力强", "控场理解深", "站位很难被读"],
    risks: ["正面开局影响力较低", "队友掉太快时难发挥"],
  },
  {
    name: "Sacy",
    region: "Valorant Legacy",
    team: "Sentinels",
    role: "先锋",
    teamLogo: teamLogo("sentinels"),
    photo: proImage("sacy"),
    title: "冠军先锋位的团队样板",
    vector: { aim: 7, lead: 8, entry: 4, discipline: 9, creative: 7, clutch: 8 },
    summary: "你愿意做不显眼但关键的工作，让队伍在正确时间看到正确信息。",
    strengths: ["团队价值高", "技能纪律强", "大赛心态稳"],
    risks: ["个人高光不一定多", "需要队伍执行力配合"],
  },
  {
    name: "d4v4i",
    region: "VCT Pacific",
    team: "Paper Rex",
    role: "先锋 / 控场",
    teamLogo: teamLogo("paper-rex"),
    photo: proImage("d4v4i"),
    title: "PRX 混乱体系里的稳定连接点",
    vector: { aim: 8, lead: 7, entry: 5, discipline: 8, creative: 9, clutch: 8 },
    summary: "你能在快节奏和混乱里保持连接，让队伍的变招不至于散掉。",
    strengths: ["体系适应强", "技能和补枪都在线", "能跟上高节奏"],
    risks: ["打法太自由时容易被牵连", "需要清楚自己的回合任务"],
  },
  {
    name: "mindfreak",
    region: "VCT Pacific",
    team: "Paper Rex",
    role: "控场",
    teamLogo: teamLogo("paper-rex"),
    photo: proImage("mindfreak"),
    title: "快节奏队伍里的冷静控场核心",
    vector: { aim: 8, lead: 6, entry: 3, discipline: 9, creative: 8, clutch: 9 },
    summary: "你不一定是最先冲出去的人，但你会把最乱的局面收束回来。",
    strengths: ["控场稳定", "残局冷静", "能补足队伍节奏缺口"],
    risks: ["前期主动性偏低", "队伍过快时容易被迫兜底"],
  },
  {
    name: "pANcada",
    region: "Valorant Legacy",
    team: "LOUD",
    role: "控场",
    teamLogo: teamLogo("loud"),
    photo: proImage("pancada"),
    title: "冠军烟位里最稳的输出点之一",
    vector: { aim: 8, lead: 5, entry: 3, discipline: 9, creative: 7, clutch: 9 },
    summary: "你擅长在后半回合慢慢把局面打回来，用控场和枪法一起兜底。",
    strengths: ["稳定性高", "烟位残局强", "低失误率"],
    risks: ["开局存在感不强", "需要队友先制造空间"],
  },
  {
    name: "valyn",
    region: "VCT Americas",
    team: "G2 Esports",
    role: "控场 / 指挥",
    teamLogo: teamLogo("g2-esports"),
    photo: proImage("valyn"),
    title: "把年轻阵容捏成体系的北美指挥",
    vector: { aim: 7, lead: 10, entry: 3, discipline: 9, creative: 7, clutch: 8 },
    summary: "你更像一个能让队伍长期稳定运转的体系核心。",
    strengths: ["战术组织好", "团队稳定性高", "压力局沟通清晰"],
    risks: ["个人爆发不是第一解法", "需要队伍信任指令"],
  },
  {
    name: "benjyfishy",
    region: "VCT EMEA",
    team: "Team Heretics",
    role: "哨位 / 全能",
    teamLogo: teamLogo("team-heretics"),
    photo: proImage("benjyfishy"),
    title: "从顶级天赋转型成稳定支点的全能明星",
    vector: { aim: 8, lead: 6, entry: 5, discipline: 9, creative: 7, clutch: 8 },
    summary: "你不一定每回合都抢镜，但你会用稳定的判断、补枪和残局处理把队伍兜住。",
    strengths: ["角色适应强", "站位纪律好", "关键局不慌"],
    risks: ["过于补位时个人锋芒会变弱", "需要主动争取影响力"],
  },
  {
    name: "Victor",
    region: "Valorant Legacy",
    team: "OpTic Gaming",
    role: "决斗 / 先锋",
    teamLogo: teamLogo("optic-gaming"),
    photo: proImage("victor"),
    title: "愿意第一个把局面撞开的老牌冲锋点",
    vector: { aim: 8, lead: 5, entry: 9, discipline: 7, creative: 8, clutch: 7 },
    summary: "你适合在队伍需要提速时直接站出来，把技能和身位一起压进对手脸上。",
    strengths: ["执行果断", "角色池灵活", "能吃高风险任务"],
    risks: ["节奏过快时容易和队友脱节", "被反制后需要更快调整路线"],
  },
  {
    name: "MaKo",
    region: "VCT Pacific",
    team: "DRX",
    role: "控场",
    teamLogo: teamLogo("drx"),
    photo: proImage("mako"),
    title: "亚太赛区最具代表性的稳定烟位核心",
    vector: { aim: 9, lead: 7, entry: 3, discipline: 10, creative: 7, clutch: 9 },
    summary: "你喜欢把回合打得干净、精确、低失误，用控场和残局能力慢慢压垮对手。",
    strengths: ["控场质量高", "残局稳定", "失误率低"],
    risks: ["开局主动性偏低", "需要队友先把空间拿出来"],
  },
  {
    name: "BuZz",
    region: "VCT Pacific",
    team: "T1",
    role: "决斗 / 哨位",
    teamLogo: teamLogo("t1"),
    photo: proImage("buzz"),
    title: "能打锋线也能收缩防线的 T1 明星枪位",
    vector: { aim: 9, lead: 4, entry: 8, discipline: 8, creative: 7, clutch: 8 },
    summary: "你有正面硬度，也愿意为了阵容切到更稳定的位置，属于能攻能守的核心枪男。",
    strengths: ["对枪强度高", "攻防转换快", "角色弹性好"],
    risks: ["定位变化多时容易牺牲上限", "需要保持进攻侵略性"],
  },
  {
    name: "stax",
    region: "VCT Pacific",
    team: "T1",
    role: "先锋 / 指挥",
    teamLogo: teamLogo("t1"),
    photo: proImage("stax"),
    title: "用信息和纪律串起队伍的老牌指挥型先锋",
    vector: { aim: 7, lead: 10, entry: 4, discipline: 9, creative: 7, clutch: 8 },
    summary: "你更像队伍的节拍器，会不断把信息、技能和下一步计划整理成可执行动作。",
    strengths: ["沟通清楚", "纪律性强", "经验丰富"],
    risks: ["个人火力不是最优先卖点", "需要队友跟上决策"],
  },
  {
    name: "Karon",
    region: "VCT Pacific",
    team: "Gen.G Esports",
    role: "控场",
    teamLogo: teamLogo("gen-g-esports"),
    photo: proImage("karon"),
    title: "新生代烟位里最冷静的火力点之一",
    vector: { aim: 8, lead: 6, entry: 3, discipline: 9, creative: 8, clutch: 9 },
    summary: "你习惯在混乱里保持冷静，等对手露出破绽后用一波关键击杀改写回合。",
    strengths: ["残局处理强", "控场不慌", "关键枪稳定"],
    risks: ["前期存在感可能偏低", "需要更主动制造压迫"],
  },
  {
    name: "Lakia",
    region: "VCT Pacific",
    team: "Gen.G Esports",
    role: "先锋",
    teamLogo: teamLogo("gen-g-esports"),
    photo: proImage("lakia"),
    title: "用信息质量和团队细节托住体系的先锋位",
    vector: { aim: 7, lead: 7, entry: 4, discipline: 9, creative: 8, clutch: 8 },
    summary: "你会先帮队伍把局面看清楚，再用耐心和补枪把优势慢慢滚起来。",
    strengths: ["信息技能扎实", "团队衔接好", "细节稳定"],
    risks: ["个人高光不一定频繁", "需要队友把信息转成击杀"],
  },
  {
    name: "S1Mon",
    region: "VCT CN",
    team: "EDward Gaming",
    role: "先锋",
    teamLogo: cnTeamLogo.edg,
    photo: proImage("s1mon"),
    title: "CN 新世代里敢打敢接的冠军先锋",
    vector: { aim: 8, lead: 6, entry: 6, discipline: 8, creative: 8, clutch: 9 },
    summary: "你有年轻选手的胆量，也愿意把技能和枪法结合起来，在关键回合打出存在感。",
    strengths: ["关键局敢操作", "技能和补枪结合好", "上限明显"],
    risks: ["经验积累还会影响稳定性", "需要控制过度前压"],
  },
  {
    name: "Autumn",
    region: "VCT CN",
    team: "FunPlus Phoenix",
    role: "决斗 / 先锋",
    teamLogo: cnTeamLogo.fpx,
    photo: proImage("autumn"),
    title: "能给 FPX 提速的锋线火力点",
    vector: { aim: 8, lead: 5, entry: 9, discipline: 6, creative: 8, clutch: 7 },
    summary: "你适合用速度和侵略性撕开第一道口子，让队伍在节奏上先压住对手。",
    strengths: ["进点积极", "提速能力强", "敢承担第一身位"],
    risks: ["需要减少无效阵亡", "被慢控限制时要更耐心"],
  },
  {
    name: "AAAAY",
    region: "VCT CN",
    team: "FunPlus Phoenix",
    role: "先锋",
    teamLogo: cnTeamLogo.fpx,
    photo: proImage("aaaay"),
    title: "用信息和补枪连接节奏的 CN 先锋位",
    vector: { aim: 7, lead: 7, entry: 5, discipline: 8, creative: 8, clutch: 8 },
    summary: "你会把队伍节奏串起来，既能帮队友开视野，也能在乱战里补上关键一枪。",
    strengths: ["信息价值高", "团队衔接好", "补枪及时"],
    risks: ["需要更强个人标志性", "队伍脱节时影响力会下降"],
  },
];

const questions = [
  q("pistol round", "手枪局开打前，你最自然的想法是？", [
    a("我来拿第一接触，打掉一个就赚。", { entry: 3, aim: 2, clutch: 1 }),
    a("先别急，确认对面人数和道具再转。", { lead: 3, discipline: 2 }),
    a("我找一个非常规角度，赌他们想不到。", { creative: 3, aim: 1 }),
    a("我守好后路，别让优势被偷。", { discipline: 3, clutch: 1 }),
  ]),
  q("eco call", "队伍经济很差，只能半起，你会怎么打？", [
    a("抱团爆一波，用人数把点打穿。", { entry: 3, lead: 1 }),
    a("做默认控图，抓对面前压失误。", { discipline: 3, clutch: 1 }),
    a("设计一套怪东西，赌节奏差。", { creative: 3, lead: 1 }),
    a("给我一把小枪，我去找单点秒人。", { aim: 3, clutch: 1 }),
  ]),
  q("comms", "语音里你通常扮演什么角色？", [
    a("一直报信息和下一步，帮大家同步。", { lead: 3, discipline: 1 }),
    a("话不多，但关键时刻给明确判断。", { clutch: 2, discipline: 2 }),
    a("负责喊冲，队伍需要气势。", { entry: 2, lead: 2 }),
    a("提醒奇怪可能性：他们可能绕了。", { creative: 2, discipline: 1, lead: 1 }),
  ]),
  q("agent pool", "如果让你长期练一个位置，你更想练？", [
    a("决斗，队伍要我打开局面。", { entry: 3, aim: 2 }),
    a("哨位/控场，慢慢锁死地图。", { discipline: 3, clutch: 1 }),
    a("烟位/先锋，资源给得准才舒服。", { lead: 2, discipline: 2 }),
    a("什么都行，能变阵才好玩。", { creative: 3, lead: 1 }),
  ]),
  q("clutch", "1v2 残局，你已经知道两个人大概位置。", [
    a("切一个假动作，骗他们分开。", { creative: 2, clutch: 2 }),
    a("等对面犯错，先拿最稳的一枪。", { discipline: 2, clutch: 2 }),
    a("直接找第一个单挑，枪法说话。", { aim: 3, clutch: 1 }),
    a("边打边报思路，下回合也要有信息。", { lead: 2, discipline: 1, clutch: 1 }),
  ]),
  q("tempo", "队伍连续输两回合，你最想做的调整是？", [
    a("暂停节奏，重新整理默认和资源。", { lead: 3, discipline: 2 }),
    a("我去抢一个前点，把气势打回来。", { entry: 3, aim: 1 }),
    a("换一套没人预期的开局。", { creative: 3 }),
    a("少犯错，先把人数优势保住。", { discipline: 3 }),
  ]),
  q("aim duel", "你最喜欢哪种对枪？", [
    a("长枪位干拉，准星决定一切。", { aim: 3, discipline: 1 }),
    a("闪光后第一时间冲出来。", { entry: 3, aim: 1 }),
    a("小身位反复骗枪，等对面急。", { creative: 2, clutch: 2 }),
    a("不接没必要的枪，站位赢才是真的赢。", { discipline: 3 }),
  ]),
  q("team role", "朋友组排时，大家最常指望你做什么？", [
    a("开路。你不进，没人敢进。", { entry: 3 }),
    a("下判断。大家等你说转不转。", { lead: 3 }),
    a("兜底。最后活着的人经常是你。", { clutch: 3, discipline: 1 }),
    a("整活。僵局靠你找新办法。", { creative: 3 }),
  ]),
  q("pressure", "比赛点到了，你身体里的第一反应是？", [
    a("更兴奋，终于到该我接管了。", { aim: 2, clutch: 2 }),
    a("更安静，按计划打完别乱。", { discipline: 3, clutch: 1 }),
    a("更想说话，把每个人任务讲清楚。", { lead: 3 }),
    a("更想赌一手，对面肯定也紧张。", { creative: 2, entry: 1 }),
  ]),
  q("identity", "如果给你的打法写一句标签，最像哪句？", [
    a("我负责把门踹开。", { entry: 3, aim: 1 }),
    a("我负责让大家知道下一步。", { lead: 3, discipline: 1 }),
    a("我负责把不可能变成可能。", { creative: 3, clutch: 1 }),
    a("我负责让优势不会漏掉。", { discipline: 3, clutch: 1 }),
  ]),
  q("anti eco", "面对对面纯 eco，你最怕队伍出现什么问题？", [
    a("一个个送单挑，被小枪缴枪。", { discipline: 3 }),
    a("没人敢第一个清点，节奏卡住。", { entry: 2, lead: 1 }),
    a("默认太死，被对面赌点读到。", { creative: 2, lead: 1 }),
    a("打赢了也没人记信息，下一局继续乱。", { lead: 2, discipline: 1 }),
  ]),
  q("timeout", "暂停只有 60 秒，你最想解决什么？", [
    a("谁拿第一波信息，谁跟补枪。", { lead: 3, discipline: 1 }),
    a("给我一套资源，我去打开局面。", { entry: 3, aim: 1 }),
    a("对面的站位习惯和轮转漏洞。", { creative: 2, lead: 2 }),
    a("先把少犯错这件事讲清楚。", { discipline: 3 }),
  ]),
  q("retake", "防守回防 4v4，你最舒服的位置是？", [
    a("我先用技能探点，把路线清出来。", { lead: 2, discipline: 1, creative: 1 }),
    a("我绕后找时间差，逼他们转头。", { creative: 3, clutch: 1 }),
    a("我第一个拉，吸引枪线给队友补。", { entry: 3 }),
    a("我留最后，确保拆包和残局不乱。", { clutch: 3, discipline: 1 }),
  ]),
  q("map control", "开局默认控图，你更看重什么？", [
    a("先抢关键点位，让对面不敢压。", { entry: 2, aim: 1 }),
    a("每个人的位置都要能互相交易。", { discipline: 3, lead: 1 }),
    a("留一手后招，中期突然变速。", { creative: 3, lead: 1 }),
    a("我拿信息后立刻叫转点。", { lead: 3 }),
  ]),
  q("operator", "队伍给你起出大狙，你会怎么用？", [
    a("主动找第一枪，逼对面改路线。", { aim: 3, entry: 1 }),
    a("稳架关键线，不给对面免费空间。", { discipline: 3, aim: 1 }),
    a("换位很频繁，让对面猜不到。", { creative: 3 }),
    a("关键残局才拿出来，保证收益最大。", { clutch: 3, discipline: 1 }),
  ]),
  q("utility", "你最喜欢哪种技能价值？", [
    a("闪出来直接拿人头。", { entry: 3, aim: 1 }),
    a("烟和墙切地图，让对面慢慢窒息。", { discipline: 2, lead: 2 }),
    a("侦查到人后立刻让队友集火。", { lead: 2, creative: 1, discipline: 1 }),
    a("留技能到最后，残局一锤定音。", { clutch: 3 }),
  ]),
  q("bad start", "你开局连续白给两回合，下一回合会？", [
    a("继续相信手感，但换一个接触方式。", { aim: 2, creative: 1, entry: 1 }),
    a("退一步，先做信息和补枪。", { discipline: 3 }),
    a("直接说问题在哪，让队伍调整资源。", { lead: 3 }),
    a("等残局机会，用后半段找回来。", { clutch: 3 }),
  ]),
  q("ranked chaos", "排位队友完全不听，你最可能怎么赢？", [
    a("我自己打开局面，少说废话。", { aim: 2, entry: 2 }),
    a("用最短的话给他们可执行任务。", { lead: 3 }),
    a("自己补所有缺口，哪里漏去哪。", { discipline: 2, clutch: 1 }),
    a("跟着混乱做反节奏，让对面更乱。", { creative: 3 }),
  ]),
  q("stage vibe", "如果在大舞台上，你最想观众记住你什么？", [
    a("离谱首杀和爆头。", { aim: 3, entry: 1 }),
    a("漂亮的战术和临场指挥。", { lead: 3 }),
    a("没人想到的绕后和变招。", { creative: 3 }),
    a("决胜局最后一个人还活着。", { clutch: 3 }),
  ]),
  q("duelist support", "队友决斗要进点，你最想怎么帮？", [
    a("我跟他一起冲，保证补枪。", { entry: 2, aim: 1 }),
    a("我把闪、烟、侦查时间全部对齐。", { lead: 2, discipline: 2 }),
    a("我在另一侧制造假压力。", { creative: 3 }),
    a("我守住后路，别被反清。", { discipline: 3 }),
  ]),
  q("save or fight", "2v4 劣势局，你们有两把好枪。你会？", [
    a("能抓单就打，不能打马上保。", { discipline: 2, clutch: 1 }),
    a("找一个爆点机会，赢不了也要打疼对面经济。", { entry: 2, aim: 1 }),
    a("做假动作骗对面分散，再找 2v1。", { creative: 2, clutch: 1 }),
    a("立刻下指令，别两个人想法不一样。", { lead: 3 }),
  ]),
  q("agent nerf", "你最会的英雄被削弱了，你会？", [
    a("继续练，把细节补回来。", { discipline: 3 }),
    a("找同定位替代，尽快维持队伍体系。", { lead: 2, discipline: 1 }),
    a("干脆换新套路，别人还没准备。", { creative: 3 }),
    a("只要能接第一枪，英雄不是问题。", { aim: 2, entry: 1 }),
  ]),
  q("mid round", "中期 45 秒，双方都没人掉，你最想听到什么信息？", [
    a("对面技能还剩什么，方便我叫转点。", { lead: 3 }),
    a("哪个点位能单摸，给我机会。", { creative: 2, clutch: 1 }),
    a("哪里能打一波正面提速。", { entry: 3 }),
    a("哪里风险最低，别把人数优势送掉。", { discipline: 3 }),
  ]),
  q("vod review", "复盘时你最先看什么？", [
    a("第一波接触为什么赢或输。", { aim: 2, entry: 1 }),
    a("沟通有没有让每个人同步。", { lead: 3 }),
    a("站位和补枪距离有没有断。", { discipline: 3 }),
    a("有没有错过可以变招的窗口。", { creative: 3 }),
  ]),
  q("signature round", "最像你的成名回合会是什么样？", [
    a("开局双杀，直接把点打穿。", { aim: 2, entry: 3 }),
    a("一套指挥骗空对面防守。", { lead: 3, creative: 1 }),
    a("绕后一打三，所有人都没想到。", { creative: 2, clutch: 2 }),
    a("极限 1v2 拆包，稳到最后一秒。", { clutch: 3, discipline: 1 }),
  ]),
];

const roundContexts = [
  "队伍想打一波快速进攻",
  "对面连续前压抢信息",
  "你们刚刚输掉关键长枪局",
  "队伍拿到人数优势但位置分散",
  "对面开始针对你的常规站位",
  "你们的默认控图一直被打断",
  "队伍需要有人补一个不熟的位置",
  "对面残局处理连续得手",
  "你们进点总是差最后一层道具",
  "比赛进入最后三个回合",
  "你发现对手开始躲你的正面接触",
];

const questionAngles = [
  {
    tag: "opening read",
    title: (ctx) => `${ctx}，你最想先确认什么？`,
    answers: [
      a("哪条线能直接拿第一枪。", { aim: 2, entry: 2 }),
      a("对面用了哪些关键技能。", { lead: 2, discipline: 1 }),
      a("有没有没人想到的时间差。", { creative: 3 }),
      a("谁能活到最后兜底。", { clutch: 2, discipline: 1 }),
    ],
  },
  {
    tag: "mid round",
    title: (ctx) => `${ctx}，中期突然安静下来，你会怎么处理？`,
    answers: [
      a("主动前压拿信息。", { entry: 2, aim: 1 }),
      a("叫停一下，重新分配站位。", { lead: 3 }),
      a("留一个假动作骗轮转。", { creative: 3 }),
      a("保住人数优势，不给单抓。", { discipline: 3 }),
    ],
  },
  {
    tag: "utility layer",
    title: (ctx) => `${ctx}，你最想把关键技能交在哪里？`,
    answers: [
      a("交给我进点的第一身位。", { entry: 3 }),
      a("交在对面回防必经路线。", { discipline: 2, lead: 1 }),
      a("交在假打侧，让对面误判。", { creative: 3 }),
      a("留到残局，保证最后一波。", { clutch: 3 }),
    ],
  },
  {
    tag: "pressure test",
    title: (ctx) => `${ctx}，比分很接近时你最相信什么？`,
    answers: [
      a("相信枪法，关键枪必须敢接。", { aim: 3, clutch: 1 }),
      a("相信指令，每个人只做一件事。", { lead: 3, discipline: 1 }),
      a("相信纪律，别给对面翻盘口。", { discipline: 3 }),
      a("相信变化，不能让对面舒服。", { creative: 3 }),
    ],
  },
  {
    tag: "identity check",
    title: (ctx) => `${ctx}，如果这回合要由你定调，你会选择？`,
    answers: [
      a("第一时间冲击，打出人数差。", { entry: 3, aim: 1 }),
      a("慢慢压缩，让对面没有空间。", { discipline: 3 }),
      a("用沟通把队友串成一条线。", { lead: 3 }),
      a("做一手怪招，改变整张图的节奏。", { creative: 3, clutch: 1 }),
    ],
  },
  {
    tag: "role detail",
    title: (ctx) => `${ctx}，你最愿意承担哪种细活？`,
    answers: [
      a("把闪、烟、侦查的时间全部卡准。", { utility: 3, discipline: 1 }),
      a("站住后点，确保对面绕不过来。", { anchor: 3, clutch: 1 }),
      a("临时换位置也能打，队伍缺什么我补什么。", { flex: 3, utility: 1 }),
      a("主动提速，让对面没时间想清楚。", { pace: 3, entry: 1 }),
    ],
  },
  {
    tag: "first contact",
    title: (ctx) => `${ctx}，第一波接触你更像哪一种？`,
    answers: [
      a("我自己干拉找头，赢了就直接开局面。", { aim: 3, entry: 2 }),
      a("我用技能帮队友拿第一枪。", { utility: 3, flex: 1 }),
      a("我不急，先确认对面有没有反清。", { anchor: 2, discipline: 2 }),
      a("我负责喊停或喊冲，别让大家想法分裂。", { lead: 3, pace: 1 }),
    ],
  },
  {
    tag: "late round",
    title: (ctx) => `${ctx}，最后 20 秒你最怕什么？`,
    answers: [
      a("没人敢进，节奏拖死。", { pace: 3, entry: 1 }),
      a("道具没配合好，白白送枪。", { utility: 3, discipline: 1 }),
      a("后路没人管，被偷掉关键人。", { anchor: 3 }),
      a("没有统一指令，大家各打各的。", { lead: 3 }),
    ],
  },
];

questions.push(
  ...roundContexts
    .flatMap((context) =>
      questionAngles.map((angle) => q(angle.tag, angle.title(context), angle.answers)),
    )
    .slice(0, QUESTION_BANK_SIZE - questions.length),
);

const state = {
  index: 0,
  questionCount: QUESTIONS_PER_RUN,
  activeQuestions: [],
  picks: [],
  score: Object.fromEntries(traits.map((trait) => [trait, 0])),
  resultTimer: null,
  resultTimers: [],
  resultCounts: {},
};

const screens = {
  start: document.querySelector("#start-screen"),
  question: document.querySelector("#question-screen"),
  reveal: document.querySelector("#reveal-screen"),
  result: document.querySelector("#result-screen"),
};

const startBtn = document.querySelector("#start-btn");
const backBtn = document.querySelector("#back-btn");
const restartBtn = document.querySelector("#restart-btn");
const copyBtn = document.querySelector("#copy-btn");
const copyLinkBtn = document.querySelector("#copy-link-btn");
const countOptions = [...document.querySelectorAll("[data-question-count]")];
const progressText = document.querySelector("#progress-text");
const progressBar = document.querySelector("#progress-bar");
const questionTag = document.querySelector("#question-tag");
const questionTitle = document.querySelector("#question-title");
const answersEl = document.querySelector("#answers");
const revealLabel = document.querySelector("#reveal-label");
const revealValue = document.querySelector("#reveal-value");
const revealPills = document.querySelector("#reveal-pills");

function q(tag, title, answers) {
  q.sequence = (q.sequence || 0) + 1;
  return { id: `question-${q.sequence}`, tag, title, answers };
}

function a(label, weights) {
  return [label, enrichWeights(weights)];
}

function enrichWeights(weights) {
  const enriched = { ...weights };
  if (!("utility" in enriched)) {
    enriched.utility = (weights.lead || 0) * 0.18 + (weights.discipline || 0) * 0.08 + (weights.creative || 0) * 0.08;
  }
  if (!("anchor" in enriched)) {
    enriched.anchor = (weights.discipline || 0) * 0.2 + (weights.clutch || 0) * 0.14;
  }
  if (!("flex" in enriched)) {
    enriched.flex = (weights.creative || 0) * 0.22 + (weights.lead || 0) * 0.12 + (weights.discipline || 0) * 0.08;
  }
  if (!("pace" in enriched)) {
    enriched.pace = (weights.entry || 0) * 0.32 + (weights.creative || 0) * 0.08 + (weights.aim || 0) * 0.08;
  }
  return Object.fromEntries(Object.entries(enriched).map(([trait, value]) => [trait, Number(value.toFixed(2))]));
}

function showScreen(name) {
  Object.values(screens).forEach((screen) => screen.classList.remove("active"));
  screens[name].classList.add("active");
}

function resetScores() {
  traits.forEach((trait) => {
    state.score[trait] = 0;
  });
  state.picks.forEach((answer) => {
    Object.entries(answer).forEach(([trait, value]) => {
      state.score[trait] += value;
    });
  });
}

function pickQuestionSet(count = state.questionCount) {
  const targetCount = QUESTION_OPTIONS.includes(count) ? count : QUESTIONS_PER_RUN;
  const selected = shuffleItems(questions).slice(0, targetCount);
  const uniqueIds = new Set(selected.map((question) => question.id));
  if (uniqueIds.size !== selected.length) {
    throw new Error("Question set contains duplicate questions");
  }
  return selected;
}

function shuffleItems(items) {
  const shuffled = [...items];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }
  return shuffled;
}

function currentQuestions() {
  return state.activeQuestions.length ? state.activeQuestions : questions.slice(0, state.questionCount);
}

function renderQuestion() {
  const activeQuestions = currentQuestions();
  const question = activeQuestions[state.index];
  progressText.textContent = `${state.index + 1} / ${activeQuestions.length}`;
  progressBar.style.width = `${((state.index + 1) / activeQuestions.length) * 100}%`;
  questionTag.textContent = question.tag;
  questionTitle.textContent = question.title;
  backBtn.style.visibility = state.index === 0 ? "hidden" : "visible";

  answersEl.innerHTML = "";
  shuffleItems(question.answers).forEach(([label, weights], answerIndex) => {
    const button = document.createElement("button");
    button.className = "answer-btn";
    button.type = "button";
    button.style.setProperty("--delay", `${answerIndex * 55}ms`);
    button.innerHTML = `
      <span class="answer-key">${String.fromCharCode(65 + answerIndex)}</span>
      <span class="answer-copy"><strong>${label}</strong></span>
    `;
    button.addEventListener("click", () => chooseAnswer(weights));
    answersEl.appendChild(button);
  });
}

function chooseAnswer(weights) {
  state.picks[state.index] = weights;
  resetScores();
  if (state.index < currentQuestions().length - 1) {
    state.index += 1;
    renderQuestion();
    return;
  }
  const result = calculateResult();
  playReveal(result);
}

function completePlayerVector(player) {
  const role = player.role;
  const base = {
    aim: 6.5,
    lead: 5,
    entry: 5,
    discipline: 6.5,
    creative: 6,
    clutch: 6.5,
    utility: 5,
    anchor: 5,
    flex: 5,
    pace: 5,
  };
  if (role.includes("决斗")) Object.assign(base, { aim: 8.5, entry: 8.5, pace: 8 });
  if (role.includes("先锋")) Object.assign(base, { utility: 8.5, flex: 7, pace: 6 });
  if (role.includes("控场")) Object.assign(base, { utility: 8, discipline: 8, anchor: 7 });
  if (role.includes("哨位")) Object.assign(base, { anchor: 9, discipline: 8.5, clutch: 7.5 });
  if (role.includes("指挥")) Object.assign(base, { lead: 9.5, utility: 7.5, pace: 5.5 });
  if (role.includes("全能")) Object.assign(base, { flex: 9, utility: 7, creative: 7 });
  return { ...base, ...player.vector };
}

function distanceToPlayer(player) {
  const userVector = normalizedUserVector();
  const playerVector = completePlayerVector(player);
  const baseDistance = traits.reduce((total, trait) => {
    const diff = userVector[trait] - playerVector[trait];
    return total + diff * diff;
  }, 0);
  const corePenalty = traits
    .filter((trait) => playerVector[trait] >= 9 && userVector[trait] < 7)
    .length * 7;
  const weaknessPenalty = traits
    .filter((trait) => playerVector[trait] <= 3.5 && userVector[trait] >= 6.5)
    .length * 5;
  const userTopTraits = topTraits(userVector, 3);
  const playerTopTraits = topTraits(playerVector, 3);
  const topOverlap = playerTopTraits.filter((trait) => userTopTraits.includes(trait)).length;
  const topPenalty = topOverlap === 0 ? 18 : topOverlap === 1 ? 6 : 0;
  const pureCallerPenalty =
    playerVector.lead >= 9.5 &&
    playerVector.aim <= 3.5 &&
    playerVector.entry <= 3.5 &&
    (userVector.lead < 8.5 || userTopTraits[0] !== "lead")
      ? 55
      : 0;
  const utilitySpecialistPenalty =
    playerVector.utility >= 8.5 &&
    playerVector.entry <= 5.5 &&
    playerVector.aim <= 7 &&
    userVector.utility < 7.6 &&
    userVector.flex < 7.2
      ? 22
      : 0;
  const utilityTempoPenalty =
    playerVector.utility >= 8.5 &&
    playerVector.pace >= 7.5 &&
    playerVector.lead <= 5 &&
    (userVector.pace < 7 || userVector.entry < 6.2)
      ? 30
      : 0;
  return (
    baseDistance +
    corePenalty +
    weaknessPenalty +
    topPenalty +
    pureCallerPenalty +
    utilitySpecialistPenalty +
    utilityTempoPenalty
  );
}

function topTraits(vector, count) {
  return traits
    .map((trait) => [trait, vector[trait]])
    .sort((a, b) => b[1] - a[1])
    .slice(0, count)
    .map(([trait]) => trait);
}

function normalizedUserVector() {
  const baseline = neutralQuestionBaseline();
  const values = traits.map((trait) => state.score[trait] - baseline[trait]);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const spread = max - min;

  return Object.fromEntries(
    traits.map((trait, index) => {
      if (spread < 3) return [trait, 6.5];
      return [trait, 2 + ((values[index] - min) / spread) * 8];
    }),
  );
}

function neutralQuestionBaseline() {
  const baseline = Object.fromEntries(traits.map((trait) => [trait, 0]));
  currentQuestions().forEach((question) => {
    traits.forEach((trait) => {
      const average = question.answers.reduce((total, [, weights]) => total + (weights[trait] || 0), 0) / question.answers.length;
      baseline[trait] += average;
    });
  });
  return baseline;
}

function calculateResult() {
  const ranked = players
    .map((player) => ({ ...player, distance: distanceToPlayer(player) }))
    .sort((a, b) => a.distance - b.distance);
  const bestDistance = ranked[0].distance;
  const confidence = answerConfidence();
  const poolSize = confidence > 1.15 ? 5 : confidence > 0.82 ? 12 : players.length;
  const candidatePool = (confidence < 0.82
    ? ranked
    : ranked.filter((player) => player.distance <= bestDistance + (confidence > 1.15 ? 8 : 18))
  ).slice(0, poolSize);
  const winner = pickWinnerFromPool(candidatePool, confidence);
  state.resultCounts[winner.name] = (state.resultCounts[winner.name] || 0) + 1;
  const secondDistance = ranked[1]?.distance || winner.distance + 8;
  const winnerDistance = winner.distance;
  const fitScore = Math.max(0, 1 - winnerDistance / 86);
  const confidenceBoost = Math.min(8, Math.max(0, secondDistance - winnerDistance) * 1.35);
  const score = Math.min(96, Math.max(72, Math.round(72 + fitScore * 20 + confidenceBoost)));
  return {
    winner,
    score,
  };
}

function pickWinnerFromPool(candidatePool, confidence) {
  if (candidatePool.length === 1) return candidatePool[0];
  const hash = answerSignatureHash();
  if (confidence > 1.15) return candidatePool[hash % candidatePool.length];
  const leastSeen = Math.min(...candidatePool.map((player) => state.resultCounts[player.name] || 0));
  const freshPool = confidence < 0.82 ? candidatePool.filter((player) => (state.resultCounts[player.name] || 0) === leastSeen) : candidatePool;
  const weighted = candidatePool.map((player, index) => {
    if (!freshPool.includes(player)) return { player, ticket: -1 };
    const variety = seededUnit(`${player.name}:${hash}`);
    const rankWeight = Math.max(0.15, 1 - index / candidatePool.length);
    const varietyWeight = confidence > 0.82 ? 0.45 : 0.75;
    return {
      player,
      ticket: rankWeight * (1 - varietyWeight) + variety * varietyWeight,
    };
  });
  weighted.sort((a, b) => b.ticket - a.ticket);
  return weighted[0].player;
}

function seededUnit(text) {
  let hash = 2166136261;
  for (let index = 0; index < text.length; index += 1) {
    hash ^= text.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0) / 4294967295;
}

function answerConfidence() {
  const baseline = neutralQuestionBaseline();
  const deltas = traits.map((trait) => state.score[trait] - baseline[trait]);
  const energy = Math.sqrt(deltas.reduce((total, value) => total + value * value, 0));
  return energy / Math.max(1, currentQuestions().length);
}

function answerSignatureHash() {
  const signature = state.picks
    .map((weights) =>
      traits
        .map((trait) => weights[trait] || 0)
        .join(""),
    )
    .join("|");
  let hash = 0;
  for (let index = 0; index < signature.length; index += 1) {
    hash = (hash * 31 + signature.charCodeAt(index)) >>> 0;
  }
  return hash;
}

function mediaMarkup(type, player) {
  if (type === "region") {
    return `<div class="region-wordmark">${player.region}</div>`;
  }
  if (type === "team") {
    return imageMarkup(player.teamLogo, "reveal-media-img contain", `${player.team} logo`);
  }
  if (type === "role") {
    return roleMarkup(player.role);
  }
  if (type === "player") {
    return imageMarkup(player.photo, "reveal-media-img", `${player.name} photo`);
  }
  return `<div class="region-emblem">MP</div>`;
}

function primaryRole(role) {
  if (role.includes("决斗")) return "duelist";
  if (role.includes("先锋")) return "initiator";
  if (role.includes("控场")) return "controller";
  if (role.includes("哨位")) return "sentinel";
  return "flex";
}

function roleMarkup(role) {
  const roleType = primaryRole(role);
  const labelMap = {
    duelist: "决斗",
    initiator: "先锋",
    controller: "控场",
    sentinel: "哨位",
    flex: "全能",
  };
  return `
    <div class="role-emblem role-${roleType}" aria-label="${labelMap[roleType]}">
      <span></span>
    </div>
  `;
}

function suspenseMarkup() {
  return `
    <div class="suspense-orbit">
      <span></span>
      <span></span>
      <span></span>
    </div>
  `;
}

function attachMediaFallback(container, label) {
  const img = container.querySelector("img");
  if (!img) return;
  img.addEventListener("error", () => {
    const fallbacks = img.dataset.fallbacks ? img.dataset.fallbacks.split("|").filter(Boolean) : [];
    const next = fallbacks.shift();
    if (next) {
      img.dataset.fallbacks = fallbacks.join("|");
      img.src = next;
      return;
    }
    container.innerHTML = mysteryMarkup();
  });
}

function playReveal(result) {
  clearRevealTimers();
  showScreen("reveal");
  revealPills.innerHTML = "";
  revealLabel.textContent = "正在分析你的打法";
  revealValue.textContent = "LOCKING IN";

  const mediaBox = document.querySelector("#reveal-media");
  mediaBox.innerHTML = suspenseMarkup();
  const introSteps = [
    ["读取 25 道选择", "ANALYZING"],
    ["压缩打法向量", "MATCHING"],
    ["生成候选名单", "SHORTLIST"],
    ["锁定最终人选", "FINAL PICK"],
  ];
  const steps = [
    ["赛区", result.winner.region, "region"],
    ["战队", result.winner.team, "team"],
    ["位置", result.winner.role, "role"],
    ["选手", result.winner.name, "player"],
  ];

  let delay = 650;
  introSteps.forEach(([label, value]) => {
    const timer = setTimeout(() => {
      revealLabel.textContent = label;
      revealValue.textContent = value;
      mediaBox.innerHTML = suspenseMarkup();
      revealPills.innerHTML = candidateMarkup(result);
      revealValue.classList.remove("pop", "mystery");
      mediaBox.classList.remove("pop");
      void revealValue.offsetWidth;
      revealValue.classList.add("pop", "mystery");
      mediaBox.classList.add("pop");
    }, delay);
    state.resultTimers.push(timer);
    delay += 900;
  });

  steps.forEach(([label, value, type]) => {
    const labelTimer = setTimeout(() => {
      revealLabel.textContent = label;
      revealValue.textContent = "????";
      mediaBox.innerHTML = mysteryMarkup();
      revealValue.classList.remove("pop", "mystery", "revealed");
      mediaBox.classList.remove("pop");
      void revealValue.offsetWidth;
      revealValue.classList.add("pop", "mystery");
      mediaBox.classList.add("pop");
    }, delay);
    state.resultTimers.push(labelTimer);

    delay += 1500;
    const valueTimer = setTimeout(() => {
      revealLabel.textContent = label;
      revealValue.textContent = value;
      mediaBox.innerHTML = mediaMarkup(type, result.winner);
      attachMediaFallback(mediaBox, value);

      const pill = document.createElement("span");
      pill.textContent = `${label}: ${value}`;
      revealPills.appendChild(pill);

      revealValue.classList.remove("pop", "mystery", "revealed");
      mediaBox.classList.remove("pop");
      void revealValue.offsetWidth;
      revealValue.classList.add("pop", "revealed");
      mediaBox.classList.add("pop");
    }, delay);
    state.resultTimers.push(valueTimer);
    delay += 2000;
  });

  const finalHold = setTimeout(() => {
    revealLabel.textContent = "最终匹配";
    revealValue.textContent = result.winner.name;
    mediaBox.innerHTML = mediaMarkup("player", result.winner);
    attachMediaFallback(mediaBox, result.winner.name);
    revealValue.classList.remove("pop", "mystery", "revealed");
    void revealValue.offsetWidth;
    revealValue.classList.add("pop", "revealed");
  }, delay);
  state.resultTimers.push(finalHold);
  delay += 1200;

  state.resultTimer = setTimeout(() => {
    renderResult(result);
  }, delay + 500);
  state.resultTimers.push(state.resultTimer);
}

function candidateMarkup(result) {
  const candidateNames = players
    .map((player) => ({ name: player.name, distance: distanceToPlayer(player) }))
    .sort((a, b) => a.distance - b.distance)
    .slice(0, 3)
    .map((player, index) => `<span>候选 ${index + 1}: ${player.name === result.winner.name ? "LOCKED" : "HIDDEN"}</span>`)
    .join("");
  return candidateNames;
}

function clearRevealTimers() {
  state.resultTimers.forEach((timer) => clearTimeout(timer));
  state.resultTimers = [];
  state.resultTimer = null;
}

function renderResult({ winner, score }) {
  document.querySelector("#result-name").textContent = winner.name;
  document.querySelector("#result-score").textContent = `${score}% 相似`;
  document.querySelector("#result-title").textContent = winner.title;
  document.querySelector("#result-region").textContent = winner.region;
  document.querySelector("#result-team").textContent = winner.team;
  document.querySelector("#result-role").textContent = winner.role;
  document.querySelector("#result-match-line").textContent = `${winner.region} / ${winner.role}`;
  document.querySelector("#result-summary").textContent = winner.summary;
  document.querySelector("#result-strengths").innerHTML = winner.strengths
    .map((item) => `<li>${item}</li>`)
    .join("");
  document.querySelector("#result-risks").innerHTML = winner.risks
    .map((item) => `<li>${item}</li>`)
    .join("");
  document.querySelector("#result-player-photo").innerHTML = `
    ${imageMarkup(winner.photo, "", `${winner.name} photo`)}
  `;
  document.querySelector("#result-team-logo").innerHTML = `
    ${imageMarkup(winner.teamLogo, "", `${winner.team} logo`)}
  `;
  attachMediaFallback(document.querySelector("#result-player-photo"), winner.name);
  attachMediaFallback(document.querySelector("#result-team-logo"), winner.team);

  document.querySelector("#trait-bars").innerHTML = traits
    .map((trait) => {
      const value = Math.min(10, Math.round(normalizedUserVector()[trait]));
      return `
        <div class="trait-row">
          <span>${traitLabels[trait]}</span>
          <span class="trait-track"><span class="trait-fill" style="width: ${value * 10}%"></span></span>
          <span>${value}</span>
        </div>
      `;
    })
    .join("");

  const share = `我在 Mostlikely Pro 测出来最像 ${winner.name}：${winner.region} / ${winner.team} / ${winner.role}，相似度 ${score}%。\n\n测测你最像哪位无畏契约职业选手：${SITE_URL}`;
  document.querySelector("#share-text").textContent = share;
  document.querySelector("#moment-share-text").textContent = "朋友圈文案已生成。复制后配上二维码截图，朋友就能直接扫码进入测试。";
  copyBtn.dataset.share = share;
  showScreen("result");
}

countOptions.forEach((button) => {
  button.addEventListener("click", () => {
    state.questionCount = Number(button.dataset.questionCount);
    countOptions.forEach((option) => {
      const selected = option === button;
      option.classList.toggle("is-selected", selected);
      option.setAttribute("aria-pressed", String(selected));
    });
  });
});

startBtn.addEventListener("click", () => {
  clearRevealTimers();
  state.index = 0;
  state.activeQuestions = pickQuestionSet();
  state.picks = [];
  resetScores();
  renderQuestion();
  showScreen("question");
});

backBtn.addEventListener("click", () => {
  if (state.index === 0) return;
  state.index -= 1;
  state.picks = state.picks.slice(0, state.index);
  resetScores();
  renderQuestion();
});

restartBtn.addEventListener("click", () => {
  clearRevealTimers();
  state.index = 0;
  state.activeQuestions = pickQuestionSet();
  state.picks = [];
  resetScores();
  renderQuestion();
  showScreen("question");
});

copyBtn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(copyBtn.dataset.share);
    copyBtn.textContent = "已复制";
    setTimeout(() => {
      copyBtn.textContent = "复制分享文案";
    }, 1400);
  } catch {
    copyBtn.textContent = "复制失败，请手动复制";
  }
});

copyLinkBtn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(`测测你最像哪位无畏契约职业选手：${SITE_URL}`);
    copyLinkBtn.textContent = "链接已复制";
    setTimeout(() => {
      copyLinkBtn.textContent = "复制网站链接";
    }, 1400);
  } catch {
    copyLinkBtn.textContent = "复制失败";
  }
});
