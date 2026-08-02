const progress = document.querySelector("#filmProgress");
const wallPath = document.querySelector("#wallMain");
const wallHighlight = document.querySelector("#wallHighlight");
const wallBlocks = document.querySelector("#wallBlocks");
const routePath = document.querySelector("#routeActive");
const routeShadow = document.querySelector("#routeShadow");
const missionHeli = document.querySelector("#missionHeli");
const missionTabs = document.querySelector("#missionTabs");
const missionCode = document.querySelector("#missionCode");
const missionName = document.querySelector("#missionName");
const missionText = document.querySelector("#missionText");
const missionObjective = document.querySelector("#missionObjective");
const missionPathText = document.querySelector("#missionPathText");
const routeDistance = document.querySelector("#routeDistance");
const orbitRing = document.querySelector("#orbitRing");
const langSwitch = document.querySelector("#langSwitch");
const aircraftTabs = document.querySelector("#aircraftTabs");
const aircraftStage = document.querySelector("#aircraftStage");
const aircraftMedia = document.querySelector("#aircraftMedia");
const aircraftHotspots = document.querySelector("#aircraftHotspots");
const aircraftMode = document.querySelector("#aircraftMode");
const aircraftTitle = document.querySelector("#aircraftTitle");
const aircraftText = document.querySelector("#aircraftText");
const heroVideo = document.querySelector("#heroVideo");
const clipSwitcher = document.querySelector("#clipSwitcher");
const wechatModal = document.querySelector("#wechatModal");

const contact = {
  email: "Jason@stastr.com",
  phone: "18685128509",
  subject: "Badaling aerial experience cooperation inquiry"
};

const languages = [
  ["en", "EN"],
  ["zh", "中"],
  ["ja", "日"],
  ["ko", "한"],
  ["ru", "RU"]
];

const clips = [
  {
    id: "real",
    src: "./media/real/badaling-real-flight-teaser.mp4",
    poster: "./media/real/badaling-real-flight-poster.jpg",
    labels: {
      zh: ["Clip 01", "真机近景"],
      en: ["Clip 01", "Aircraft close-up"],
      ja: ["Clip 01", "実機近景"],
      ko: ["Clip 01", "실기 근접"],
      ru: ["Clip 01", "Борт рядом"]
    }
  },
  {
    id: "aerial",
    src: "./media/badaling-aerial-h264.mp4",
    poster: "./media/badaling-poster.jpg",
    labels: {
      zh: ["Clip 02", "航拍长城"],
      en: ["Clip 02", "Aerial Wall"],
      ja: ["Clip 02", "空中長城"],
      ko: ["Clip 02", "항공 장성"],
      ru: ["Clip 02", "Стена сверху"]
    }
  }
];

const copy = {
  zh: {
    navStory: "故事", navMission: "航线", navPartner: "合作", briefGroup: "提交团队需求",
    heroEyebrow: "北京行程里的空中体验", heroTitle: "从长城上空，\n看见北京。", heroLead: "给 DMC、奖励旅游和 VIP 小团看的飞行简报。先让对方看到真实画面，再聊日期、人数和航线。",
    startScroll: "进入体验", openMission: "查看航线", heroCaption: "先让飞行画面说明一切。",
    story1Num: "01 / 抵达", story1Title: "体验从机场开始。", story1Text: "代理需要看清客人怎么抵达、在哪里等候、怎样登机。这些细节决定它能不能放进高端北京行程。",
    story2Num: "02 / 机舱", story2Title: "机舱让产品变得可信。", story2Text: "耳机、前窗、驾驶舱和窗外山脊，比夸张的销售话术更有说服力。",
    story3Num: "03 / 长城", story3Title: "从空中看，长城变成一条线。", story3Text: "它不再只是一个景点，而是穿过山脊的画面。可以做北京段的开场、收束，或者奖励旅行的高光。",
    sequenceEyebrow: "两段实拍素材", sequenceTitle: "先看飞行，再看资料。", sequenceText: "第一段看飞机和机舱，第二段看长城和山体环境。页面保持轻，真正感兴趣的客户再点开视频。",
    clip1Tag: "Clip 01 / 真机与机舱", clip1Title: "真实飞行素材，保留原声。", clip2Tag: "Clip 02 / 空中视角", clip2Title: "长城、山脊和航线环境。",
    missionEyebrow: "航线选择", missionTitle: "让航线一眼能选。", missionIntro: "客户要快速看懂从哪里起飞、看哪一侧长城、主要画面在哪里形成。以下为销售展示图，实际执行以空域审批、天气、运行限制和现场安全评估为准。",
    objectiveLabel: "任务", routeLabel: "航线", gateLabel: "前提", gateText: "空域 / 天气 / 安全评估",
    h125Title: "真机、机舱和现场。", h125Intro: "用实拍画面先交代飞机、登机和机场环境。正式运营细节可以后续在电话或合作资料里确认。",
    whole: "整体", dragLabel: "点击查看", partnerEyebrow: "合作版本", partnerTitle: "趁画面还新鲜，开始沟通。", partnerText: "这个链接先让合作方判断产品感觉，再进入报价、日期、人数和执行条件。下一步很简单：邮件、微信或电话。", draftInquiry: "准备合作咨询",
    emailAction: "邮件咨询", wechatAction: "微信二维码", phoneAction: "电话联系", contactNote: "微信 / 电话：", emailShort: "邮件", wechatShort: "微信", phoneShort: "电话",
    scanWechat: "微信联系", wechatQrTitle: "扫码添加微信", wechatQrText: "适合快速沟通团队日期、人数、航线偏好和合作需求。", copyWechat: "复制微信号 18685128509", wechatCopied: "已复制微信号",
    pins: ["八达岭机场", "野生动物园上空", "南侧 / 花家峪", "八达岭长城", "好汉坡最高点"]
  },
  en: {
    navStory: "Story", navMission: "Routes", navPartner: "Partner", briefGroup: "Brief a group",
    heroEyebrow: "Private aerial experience for Beijing programs", heroTitle: "See Beijing\nabove the Wall.", heroLead: "A cinematic briefing for DMCs, incentive planners and private travel teams. Show the flight first, then talk dates, group size and route fit.",
    startScroll: "Enter experience", openMission: "View routes", heroCaption: "Let the flight do the first explanation.",
    story1Num: "01 / arrival", story1Title: "The experience starts at the airfield.", story1Text: "Agents need to picture the guest flow: arrival, waiting, boarding and the apron. These details make the product easier to place inside a premium Beijing itinerary.",
    story2Num: "02 / cabin", story2Title: "The cabin makes it credible.", story2Text: "Headsets, cockpit glass and the ridge outside the window are what make the flight feel real. That matters more than heavy sales language.",
    story3Num: "03 / wall line", story3Title: "From the air, the Wall reads differently.", story3Text: "The Wall stops being a single attraction and becomes a line across the mountains. It can work as an opening scene, a finale, or the high point of an incentive trip.",
    sequenceEyebrow: "Two field clips", sequenceTitle: "Show the flight before the PDF.", sequenceText: "The first clip gives buyers the aircraft and cabin feel. The second clip adds the wider Wall and mountain context. Keep the page light, then let interested buyers play the clips.",
    clip1Tag: "Clip 01 / aircraft and cabin", clip1Title: "Real aircraft footage with original audio.", clip2Tag: "Clip 02 / aerial view", clip2Title: "Wall, ridges and route context.",
    missionEyebrow: "Route selection", missionTitle: "Make the route easy to choose.", missionIntro: "A buyer should understand the departure point, the side of the Wall being framed and the main photo moment. These route boards are sales visuals. Actual operation depends on airspace approval, weather, operating limits and onsite safety assessment.",
    objectiveLabel: "Objective", routeLabel: "Route", gateLabel: "Gate", gateText: "Airspace / weather / safety",
    h125Title: "Real aircraft, real context.", h125Intro: "Use the aircraft, cockpit, boarding and airfield shots to set expectations quickly. Formal operating details can follow in a call or partner brief.",
    whole: "Whole", dragLabel: "Tap the scenes", partnerEyebrow: "Partner version", partnerTitle: "Start the conversation while the scene is fresh.", partnerText: "This link gives partners enough to judge the idea before asking for price, schedule or operating details. The next step is simple: email, WeChat or a direct call.",
    draftInquiry: "Draft partner inquiry",
    emailAction: "Email inquiry", wechatAction: "WeChat QR", phoneAction: "Call", contactNote: "WeChat / phone: ", emailShort: "Email", wechatShort: "WeChat", phoneShort: "Call",
    scanWechat: "WeChat contact", wechatQrTitle: "Scan to add WeChat", wechatQrText: "A direct channel for dates, group size, route preference and cooperation details.", copyWechat: "Copy WeChat ID 18685128509", wechatCopied: "WeChat ID copied",
    pins: ["Badaling Airport", "Safari Park overflight", "South / Huajiayu", "Badaling Great Wall", "Hero Slope high point"]
  }
};

copy.ja = { ...copy.en, navStory: "物語", navMission: "ルート", navPartner: "提携", briefGroup: "団体相談", heroEyebrow: "北京プログラム向け空中体験", heroTitle: "長城を飛ぶ。\nミッションを開く。", heroLead: "DMC、MICE、インセンティブ、VIP旅行デザイナー向けの映像主導プロダクトページ。資料より記憶に残る場面を先に見せます。", startScroll: "スクロール開始", openMission: "ルートを見る", heroCaption: "見積もりの前に、まず飛行を感じてもらう。", sequenceEyebrow: "2本の実写映像", sequenceTitle: "まず見せて、次に選ばせる。", clip1Tag: "Clip 01 / 実機感", clip2Tag: "Clip 02 / 空中視点", missionEyebrow: "飛行前ブリーフィング", missionTitle: "ルートを作戦のように見せる。", objectiveLabel: "目的", routeLabel: "ルート", gateLabel: "条件", gateText: "空域 / 天候 / 安全評価", emailAction: "メール相談", wechatAction: "WeChat QR", phoneAction: "電話", emailShort: "メール", wechatShort: "WeChat", phoneShort: "電話", whole: "全体", scanWechat: "WeChat連絡", wechatQrTitle: "WeChatで追加", wechatQrText: "日程、人数、ルート希望、提携内容を直接ご相談いただけます。", copyWechat: "WeChat ID 18685128509 をコピー", wechatCopied: "WeChat IDをコピーしました", pins: ["八達嶺空港", "野生動物園上空", "南側 / 花家峪", "八達嶺長城", "好漢坡最高点"] };
copy.ko = { ...copy.en, navStory: "스토리", navMission: "노선", navPartner: "협력", briefGroup: "단체 문의", heroEyebrow: "베이징 일정의 항공 체험", heroTitle: "장성을 비행하다.\n미션을 열다.", heroLead: "DMC, MICE, 인센티브, VIP 여행 디자이너를 위한 영상 중심 상품 페이지. 브로슈어보다 장면 기억을 먼저 보여줍니다.", startScroll: "스크롤 시작", openMission: "노선 보기", heroCaption: "견적보다 먼저 비행을 느끼게 하세요.", sequenceEyebrow: "실제 영상 2편", sequenceTitle: "먼저 보여주고, 그다음 선택하게 합니다.", clip1Tag: "Clip 01 / 실제 기체감", clip2Tag: "Clip 02 / 항공 시점", missionEyebrow: "비행 전 미션 보드", missionTitle: "노선을 작전처럼 보여주세요.", objectiveLabel: "목표", routeLabel: "노선", gateLabel: "조건", gateText: "공역 / 날씨 / 안전 평가", emailAction: "이메일 문의", wechatAction: "WeChat QR", phoneAction: "전화", emailShort: "메일", wechatShort: "WeChat", phoneShort: "전화", whole: "전체", scanWechat: "WeChat 연락", wechatQrTitle: "WeChat으로 추가", wechatQrText: "날짜, 인원, 노선 선호도와 협력 문의를 바로 상담할 수 있습니다.", copyWechat: "WeChat ID 18685128509 복사", wechatCopied: "WeChat ID 복사됨", pins: ["바다링 공항", "사파리파크 상공", "남측 / 화자위", "바다링 장성", "하오한포 최고점"] };
copy.ru = { ...copy.en, navStory: "История", navMission: "Маршруты", navPartner: "Партнер", briefGroup: "Запрос группы", heroEyebrow: "Авиамодуль для программ в Пекине", heroTitle: "Лететь над стеной.\nОткрыть миссию.", heroLead: "Кинематографичная страница для DMC, MICE, incentive и VIP-дизайнеров поездок. Меньше брошюры, больше ощущения полета.", startScroll: "Начать", openMission: "Открыть маршрут", heroCaption: "Сначала дать почувствовать полет, потом обсуждать условия.", sequenceEyebrow: "Два реальных видео", sequenceTitle: "Сначала показать, затем дать выбрать.", clip1Tag: "Clip 01 / борт рядом", clip2Tag: "Clip 02 / вид сверху", missionEyebrow: "Предполетный брифинг", missionTitle: "Маршрут как операция.", objectiveLabel: "Цель", routeLabel: "Маршрут", gateLabel: "Условия", gateText: "Воздушное пространство / погода / безопасность", emailAction: "Написать email", wechatAction: "WeChat QR", phoneAction: "Позвонить", emailShort: "Email", wechatShort: "WeChat", phoneShort: "Звонок", whole: "Весь", scanWechat: "WeChat", wechatQrTitle: "Добавить в WeChat", wechatQrText: "Быстрый канал для дат, размера группы, маршрута и условий сотрудничества.", copyWechat: "Скопировать WeChat ID 18685128509", wechatCopied: "WeChat ID скопирован", pins: ["Аэропорт Бадалин", "Над Safari Park", "Юг / Huajiayu", "Стена Бадалин", "Высшая точка Hero Slope"] };

const missionData = {
  zh: [
    { id: "r12", tab: "12公里南侧", sub: "轻量入门 · 南侧长城 · 野生动物园上空", code: "ROUTE 12KM", name: "12公里南侧体验航线", text: "适合第一次加入空中体验的团队：从八达岭机场起飞，切入长城南侧区域，经八达岭野生动物园上空形成清晰观景点后返航。", objective: "轻量、清楚、易放进行程", pathText: "机场 → 南侧长城区域 → 野生动物园上空 → 返航", distance: "12 km", orbit: null, d: "M122 552 C238 486 352 488 462 436 C548 396 586 382 638 352 C574 424 442 486 122 552" },
    { id: "r15", tab: "15公里好汉坡", sub: "北侧核心 · 好汉坡方向 · 标志性打卡", code: "ROUTE 15KM", name: "15公里好汉坡航线", text: "适合想要更强长城识别度的 VIP 小团：从八达岭机场起飞，向北侧好汉坡方向展开，在核心长城视野完成一圈观景后返航。", objective: "北侧核心景观与标志性记忆点", pathText: "机场 → 北侧八达岭长城 → 好汉坡方向 → 绕飞返航", distance: "15 km", orbit: { x: 938, y: 146, r: 56 }, d: "M122 552 C252 474 376 460 516 394 C650 330 748 272 842 202 C884 172 914 152 938 146 C980 128 1018 142 1006 184 C992 228 910 222 856 198 C748 248 646 340 520 420 C396 498 246 520 122 552" },
    { id: "r20", tab: "20公里全景", sub: "南北贯穿 · 花家峪方向 · 好汉坡盘旋", code: "ROUTE 20KM", name: "20公里南北全景航线", text: "适合奖励团或高端定制团队：从南侧花家峪长城一侧进入，飞至八达岭北侧，在好汉坡最高点完成左盘旋，再以右盘旋形成返航打卡画面。", objective: "南北全景、盘旋视角与传播素材", pathText: "南侧花家峪 → 北侧长城 → 好汉坡左盘旋 → 右盘旋返航", distance: "20 km", orbit: { x: 938, y: 146, r: 72 }, d: "M122 552 C242 500 360 492 514 414 C632 354 742 276 842 202 C900 158 946 132 990 132 C1048 134 1066 198 1018 230 C960 268 868 220 902 158 C930 106 1016 98 1040 154 C1070 226 970 290 858 230 C724 278 620 372 504 448 C372 532 238 548 122 552" }
  ]
};

missionData.en = [
  { ...missionData.zh[0], tab: "12 km South", sub: "intro route · south Wall · Safari Park overflight", name: "12 km south experience route", text: "A clear entry route for teams adding aerial experience for the first time: depart Badaling Airport, frame the south side of the Wall, pass the Safari Park area, then return.", objective: "Light, legible, easy to place in an itinerary", pathText: "Airport → south Wall area → Safari Park overflight → return" },
  { ...missionData.zh[1], tab: "15 km Hero Slope", sub: "north core · Hero Slope direction · signature view", name: "15 km Hero Slope route", text: "For VIP groups that need a stronger Great Wall identity: depart Badaling Airport, fly toward the north-side Hero Slope view, complete one scenic loop, then return.", objective: "North-side landmark view and memory point", pathText: "Airport → north Badaling Wall → Hero Slope direction → loop return" },
  { ...missionData.zh[2], tab: "20 km Panorama", sub: "south-to-north · Huajiayu side · Hero Slope orbit", name: "20 km south-to-north panoramic route", text: "For incentive or high-end custom groups: enter from the Huajiayu side in the south, fly to Badaling's north side, make a left orbit at Hero Slope's high point, then right-orbit into the return photo moment.", objective: "Panorama, orbit view and shareable material", pathText: "Huajiayu south → north Wall → left orbit Hero Slope → right-orbit return" }
];
missionData.ja = [
  { ...missionData.zh[0], tab: "12 km 南側", sub: "導入ルート · 南側長城 · サファリパーク上空", name: "12 km 南側体験ルート", text: "初めて空中体験を入れる団体向け。八達嶺空港を出発し、長城南側とサファリパーク上空を見せて戻ります。", objective: "短く、分かりやすく、行程に入れやすい", pathText: "空港 → 南側長城エリア → サファリパーク上空 → 帰投" },
  { ...missionData.zh[1], tab: "15 km 好漢坡", sub: "北側中心 · 好漢坡方向 · 定番ビュー", name: "15 km 好漢坡ルート", text: "長城らしさを強く見せたい VIP 小グループ向け。八達嶺空港から北側の好漢坡方向へ飛び、一周して戻ります。", objective: "北側の代表的な長城ビュー", pathText: "空港 → 北側八達嶺長城 → 好漢坡方向 → 周回して帰投" },
  { ...missionData.zh[2], tab: "20 km パノラマ", sub: "南北縦断 · 花家峪側 · 好漢坡旋回", name: "20 km 南北パノラマルート", text: "インセンティブや高端カスタム向け。南側の花家峪エリアから入り、北側の好漢坡最高点で旋回して戻ります。", objective: "南北の広がりと旋回ビュー", pathText: "花家峪南側 → 北側長城 → 好漢坡左旋回 → 右旋回で帰投" }
];
missionData.ko = [
  { ...missionData.zh[0], tab: "12 km 남측", sub: "입문 노선 · 남측 장성 · 사파리파크 상공", name: "12 km 남측 체험 노선", text: "항공 체험을 처음 넣는 팀에 맞는 짧은 노선입니다. 바다링 공항에서 출발해 장성 남측과 사파리파크 상공을 보고 돌아옵니다.", objective: "짧고 이해하기 쉬운 일정", pathText: "공항 → 남측 장성 구역 → 사파리파크 상공 → 귀항" },
  { ...missionData.zh[1], tab: "15 km 하오한포", sub: "북측 핵심 · 하오한포 방향 · 대표 뷰", name: "15 km 하오한포 노선", text: "장성의 상징성을 더 강하게 보여주고 싶은 VIP 소그룹에 적합합니다. 북측 하오한포 방향으로 비행한 뒤 한 바퀴 돌아옵니다.", objective: "북측 장성의 대표 장면", pathText: "공항 → 북측 바다링 장성 → 하오한포 방향 → 선회 후 귀항" },
  { ...missionData.zh[2], tab: "20 km 파노라마", sub: "남북 연결 · 화자위 측 · 하오한포 선회", name: "20 km 남북 파노라마 노선", text: "인센티브와 고급 맞춤 팀에 맞는 노선입니다. 남측 화자위 방향에서 들어가 북측 하오한포 고점에서 선회한 뒤 돌아옵니다.", objective: "남북 파노라마와 선회 장면", pathText: "화자위 남측 → 북측 장성 → 하오한포 좌선회 → 우선회 귀항" }
];
missionData.ru = [
  { ...missionData.zh[0], tab: "12 км юг", sub: "короткий маршрут · южная сторона · Safari Park", name: "12 км, южная сторона", text: "Короткий маршрут для групп, которые впервые добавляют полет в программу: вылет из Badaling Airport, южная сторона стены, зона Safari Park и возврат.", objective: "Коротко, понятно, легко встроить в программу", pathText: "Airport → south Wall area → Safari Park overflight → return" },
  { ...missionData.zh[1], tab: "15 км Hero Slope", sub: "северная сторона · Hero Slope · узнаваемый вид", name: "15 км, Hero Slope", text: "Для VIP-групп, которым нужен более узнаваемый вид Великой стены: вылет из Badaling Airport, северная сторона, круговой обзор и возврат.", objective: "Главный северный вид Badaling", pathText: "Airport → north Badaling Wall → Hero Slope direction → loop return" },
  { ...missionData.zh[2], tab: "20 км панорама", sub: "юг-север · Huajiayu · орбита Hero Slope", name: "20 км, панорамный маршрут", text: "Для incentive и частных групп: вход со стороны Huajiayu на юге, перелет к северной стороне Badaling, орбита у высокой точки Hero Slope и возврат.", objective: "Панорама, орбита и материал для фото", pathText: "Huajiayu south → north Wall → left orbit Hero Slope → right-orbit return" }
];

const aircraftData = {
  zh: [
    {
      id: "exterior",
      code: "EXTERIOR",
      label: "真机",
      sub: "停机坪比例",
      title: "真机与客人同框",
      text: "把飞机、停机坪和客人放在同一画面里，代理能立刻判断它适合亲子、VIP 小团或企业奖励团的接待语境。",
      media: { type: "image", src: "./media/real/family-boarding.jpg", alt: "Guests boarding helicopter at Badaling" },
      hotspots: [
        { x: 53, y: 38, text: "H125 / AS350 Squirrel 机型识别" },
        { x: 40, y: 78, text: "停机坪登机动线" },
        { x: 76, y: 65, text: "适合团队拍摄与接待说明" }
      ]
    },
    {
      id: "cockpit",
      code: "COCKPIT",
      label: "驾驶舱",
      sub: "航空质感",
      title: "真实驾驶舱视角",
      text: "仪表、耳机、前窗和山体让客户感到这是一次真实飞行，而不是一个被包装出来的旅游项目。",
      media: { type: "image", src: "./media/real/cockpit-real.jpg", alt: "Real cockpit view over Badaling area" },
      hotspots: [
        { x: 50, y: 55, text: "前窗视野连接山脊" },
        { x: 48, y: 80, text: "仪表与通话设备" },
        { x: 78, y: 39, text: "乘客佩戴耳机的真实场景" }
      ]
    },
    {
      id: "window",
      code: "WINDOW",
      label: "长城",
      sub: "空中主线",
      title: "长城线条成为主视觉",
      text: "俯视角把城墙、敌楼和山体压缩成一条清楚的叙事线。对海外客户来说，这比普通地面照片更容易形成购买理由。",
      media: { type: "image", src: "./media/real/wall-aerial-overhead.jpg", alt: "Aerial view of Badaling Great Wall" },
      hotspots: [
        { x: 22, y: 56, text: "核心长城线条" },
        { x: 59, y: 39, text: "敌楼与山脊层次" },
        { x: 78, y: 62, text: "适合做宣传主视觉" }
      ]
    },
    {
      id: "boarding",
      code: "BOARDING",
      label: "到达",
      sub: "FBO 场景",
      title: "从到达开始管理期待",
      text: "FBO、候场和停机坪是体验的前奏。对 B2B 客户来说，这些画面能回答“团队如何抵达、在哪里集合、现场是否清楚”。",
      media: { type: "image", src: "./media/real/badaling-fbo.jpg", alt: "Badaling airport terminal" },
      hotspots: [
        { x: 47, y: 37, text: "八达岭机场到达识别" },
        { x: 52, y: 62, text: "集合与候场入口" },
        { x: 25, y: 54, text: "FBO 场景可用于行前说明" }
      ]
    },
    {
      id: "operation",
      code: "OPS NOTE",
      label: "执行",
      sub: "审批与天气",
      title: "所有定制表达都留有边界",
      text: "残长城、花家瑶/花家峪等定制航线可以作为概念展示，但实际执行需以空域审批、天气、运行限制和现场安全评估为准。",
      media: { type: "video", src: "./media/real/badaling-real-flight-teaser.mp4", poster: "./media/real/badaling-real-flight-poster.jpg", alt: "Badaling aerial footage" },
      hotspots: [
        { x: 33, y: 36, text: "空域审批" },
        { x: 55, y: 50, text: "天气窗口" },
        { x: 74, y: 63, text: "现场安全评估" }
      ]
    }
  ]
};

aircraftData.en = [
  { ...aircraftData.zh[0], label: "Aircraft", sub: "apron scale", title: "Aircraft and guests in one frame", text: "Showing the aircraft, apron and guests together helps agents understand where this fits: family VIPs, small private groups or corporate incentive programs.", hotspots: [{ x: 53, y: 38, text: "H125 / AS350 Squirrel identification" }, { x: 40, y: 78, text: "Clear apron boarding flow" }, { x: 76, y: 65, text: "Useful for group briefing and photos" }] },
  { ...aircraftData.zh[1], label: "Cockpit", sub: "aviation texture", title: "Real cockpit perspective", text: "Instruments, headsets, forward glass and mountain views make the experience feel operationally real, not merely packaged as a tourism product.", hotspots: [{ x: 50, y: 55, text: "Forward view links to the ridgeline" }, { x: 48, y: 80, text: "Instruments and communications" }, { x: 78, y: 39, text: "Real passenger headset scene" }] },
  { ...aircraftData.zh[2], label: "Wall", sub: "aerial line", title: "The Wall becomes the visual anchor", text: "The aerial view compresses wall, towers and mountains into a clear storyline. For overseas buyers, this is easier to sell than a standard ground photo.", hotspots: [{ x: 22, y: 56, text: "Core Great Wall line" }, { x: 59, y: 39, text: "Towers and ridge layers" }, { x: 78, y: 62, text: "Strong campaign hero visual" }] },
  { ...aircraftData.zh[3], label: "Arrival", sub: "FBO scene", title: "Manage expectations from arrival", text: "The FBO, waiting area and apron are the prelude. These visuals answer how groups arrive, where they gather and whether the onsite flow is legible.", hotspots: [{ x: 47, y: 37, text: "Badaling airport arrival cue" }, { x: 52, y: 62, text: "Gathering and waiting entry" }, { x: 25, y: 54, text: "Useful for pre-trip briefing" }] },
  { ...aircraftData.zh[4], label: "Ops", sub: "approval & weather", title: "Custom routes keep operational boundaries", text: "Remnant Great Wall and Huajiayu concepts can be shown, while actual operation remains subject to airspace approval, weather, limits and onsite safety assessment.", hotspots: [{ x: 33, y: 36, text: "Airspace approval" }, { x: 55, y: 50, text: "Weather window" }, { x: 74, y: 63, text: "Onsite safety assessment" }] }
];
aircraftData.ja = [
  { ...aircraftData.en[0], label: "実機", sub: "エプロン", title: "実機の停機場展示" },
  { ...aircraftData.en[1], label: "操縦席", sub: "航空感", title: "操縦席で信頼感を作る" },
  { ...aircraftData.en[2], label: "窓", sub: "乗客視点", title: "窓から伝わる体験" },
  { ...aircraftData.en[3], label: "搭乗", sub: "導線", title: "搭乗を場面として見せる" },
  { ...aircraftData.en[4], label: "運航", sub: "承認と天候", title: "カスタムルートは条件付き" }
];
aircraftData.ko = [
  { ...aircraftData.en[0], label: "실기", sub: "계류장", title: "실제 기체 계류장 전시" },
  { ...aircraftData.en[1], label: "조종석", sub: "항공감", title: "조종석으로 신뢰감 만들기" },
  { ...aircraftData.en[2], label: "창문", sub: "승객 시점", title: "창문이 경험을 설명합니다" },
  { ...aircraftData.en[3], label: "탑승", sub: "동선", title: "탑승 장면을 보여주기" },
  { ...aircraftData.en[4], label: "운항", sub: "승인과 날씨", title: "맞춤 노선은 조건부" }
];
aircraftData.ru = [
  { ...aircraftData.en[0], label: "Борт", sub: "перрон", title: "Реальный показ на перроне" },
  { ...aircraftData.en[1], label: "Кабина", sub: "авиа-деталь", title: "Доверие через кабину" },
  { ...aircraftData.en[2], label: "Окно", sub: "вид гостя", title: "Окно продает впечатление" },
  { ...aircraftData.en[3], label: "Посадка", sub: "маршрут гостя", title: "Посадка как сцена" },
  { ...aircraftData.en[4], label: "Ops", sub: "погода и допуск", title: "Маршруты с рабочими условиями" }
];

const supportedLangs = languages.map(([code]) => code);
const initialLang = new URLSearchParams(window.location.search).get("lang") || localStorage.getItem("badaling_lang") || "en";
let currentLang = supportedLangs.includes(initialLang) ? initialLang : "en";
let currentMissionId = "r12";
let currentAircraftId = "exterior";
let currentClipId = "real";
let wallBlockData = [];

function gmailComposeLink() {
  const params = new URLSearchParams({
    view: "cm",
    fs: "1",
    to: contact.email,
    su: contact.subject,
    body: "Hi Jason,\n\nI would like to discuss Badaling aerial experience cooperation for our group / clients.\n\n"
  });
  return `https://mail.google.com/mail/?${params.toString()}`;
}

function setupContactLinks() {
  document.querySelectorAll(".mail-action").forEach((link) => {
    link.href = gmailComposeLink();
  });
  document.querySelectorAll("[data-open-wechat]").forEach((trigger) => {
    trigger.addEventListener("click", openWechatModal);
    trigger.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openWechatModal();
      }
    });
  });
  document.querySelectorAll("[data-close-wechat]").forEach((trigger) => {
    trigger.addEventListener("click", closeWechatModal);
  });
  document.querySelectorAll("[data-copy]").forEach((button) => {
    button.addEventListener("click", async () => {
      const value = button.dataset.copy;
      try {
        await navigator.clipboard.writeText(value);
        const original = button.textContent;
        const t = copy[currentLang] || copy.en;
        button.textContent = t.wechatCopied || (currentLang === "zh" ? "已复制" : "Copied");
        window.setTimeout(() => {
          button.textContent = original;
        }, 1400);
      } catch {
        window.location.href = `tel:+86${contact.phone}`;
      }
    });
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeWechatModal();
  });
}

function openWechatModal() {
  if (!wechatModal) return;
  wechatModal.classList.add("is-open");
  wechatModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("wechat-open");
}

function closeWechatModal() {
  if (!wechatModal) return;
  wechatModal.classList.remove("is-open");
  wechatModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("wechat-open");
}

function setText(selector, value) {
  const node = document.querySelector(selector);
  if (node) node.textContent = value;
}

function renderLanguageButtons() {
  languages.forEach(([code, label]) => {
    const button = document.createElement("button");
    button.type = "button";
    button.dataset.lang = code;
    button.textContent = label;
    button.addEventListener("click", (event) => setLanguage(code, event));
    langSwitch.appendChild(button);
  });
}

function splitKineticText(root = document) {
  root.querySelectorAll("[data-kinetic]").forEach((node) => {
    const text = node.dataset.rawText || node.textContent;
    node.dataset.rawText = text;
    node.innerHTML = "";
    let index = 0;
    text.split("\n").forEach((line, lineIndex) => {
      if (lineIndex) node.appendChild(document.createElement("br"));
      [...line].forEach((char) => {
        if (char === " ") {
          node.appendChild(document.createTextNode(" "));
          return;
        }
        const span = document.createElement("span");
        span.className = "char";
        span.style.setProperty("--i", index);
        span.textContent = char;
        node.appendChild(span);
        index += 1;
      });
    });
  });
}

function setKinetic(selector, text) {
  const node = document.querySelector(selector);
  if (!node) return;
  node.dataset.rawText = text;
}

function applyCopy() {
  const t = copy[currentLang] || copy.en;
  document.documentElement.lang = currentLang === "zh" ? "zh-CN" : currentLang;
  document.body.dataset.lang = currentLang;
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const key = node.dataset.i18n;
    if (t[key]) node.textContent = t[key];
  });
  setKinetic(".opening h1", t.heroTitle);
  setText(".opening .lede", t.heroLead);
  setKinetic(".story-page:nth-of-type(1) h2", t.story1Title);
  setKinetic(".story-page:nth-of-type(2) h2", t.story2Title);
  setKinetic(".story-page:nth-of-type(3) h2", t.story3Title);
  setKinetic(".film-sequence h2", t.sequenceTitle);
  setKinetic(".mission h2", t.missionTitle);
  setKinetic(".aircraft-section h2", t.h125Title);
  setKinetic(".partner h2", t.partnerTitle);
  document.querySelectorAll("[data-pin]").forEach((pin, index) => {
    pin.textContent = t.pins[index] || pin.textContent;
  });
  document.querySelectorAll(".lang-switch button").forEach((button) => {
    button.classList.toggle("active", button.dataset.lang === currentLang);
  });
  renderClipSwitcher();
  splitKineticText();
}

function restoreScrollPosition(x, y) {
  const previous = document.documentElement.style.scrollBehavior;
  document.documentElement.style.scrollBehavior = "auto";
  window.scrollTo(x, y);
  window.requestAnimationFrame(() => {
    window.scrollTo(x, y);
    document.documentElement.style.scrollBehavior = previous;
    updateScroll();
  });
}

function setLanguage(lang, event) {
  event?.preventDefault();
  if (!supportedLangs.includes(lang)) return;
  const scrollX = window.scrollX;
  const scrollY = window.scrollY;
  currentLang = lang;
  localStorage.setItem("badaling_lang", lang);
  document.body.dataset.lang = lang;
  applyCopy();
  renderMissions();
  setMission(currentMissionId, { focusTab: false });
  renderAircraftTabs();
  setAircraftScene(currentAircraftId);
  event?.currentTarget?.blur();
  restoreScrollPosition(scrollX, scrollY);
}

function setupWall() {
  if (!wallPath) return;
  const len = wallPath.getTotalLength();
  document.documentElement.style.setProperty("--wallLen", len);
  document.documentElement.style.setProperty("--wallOffset", len);
  if (wallHighlight) {
    document.documentElement.style.setProperty("--wallLen", len);
  }
  buildWallBlocks(len);
}

function renderClipSwitcher() {
  if (!clipSwitcher) return;
  clipSwitcher.innerHTML = "";
  clips.forEach((clip) => {
    const label = clip.labels[currentLang] || clip.labels.en;
    const button = document.createElement("button");
    button.type = "button";
    button.dataset.clip = clip.id;
    button.classList.toggle("active", clip.id === currentClipId);
    button.innerHTML = `<span>${label[0]}</span>${label[1]}`;
    button.addEventListener("click", () => setHeroClip(clip.id));
    clipSwitcher.appendChild(button);
  });
}

function setHeroClip(id) {
  if (!heroVideo) return;
  const clip = clips.find((item) => item.id === id) || clips[0];
  currentClipId = clip.id;
  if (!heroVideo.currentSrc.includes(clip.src.replace("./", ""))) {
    heroVideo.poster = clip.poster;
    heroVideo.innerHTML = `<source src="${clip.src}" type="video/mp4" />`;
    heroVideo.load();
    heroVideo.play().catch(() => {});
  }
  clipSwitcher?.querySelectorAll("button").forEach((button) => {
    button.classList.toggle("active", button.dataset.clip === currentClipId);
  });
}

function buildWallBlocks(len) {
  wallBlocks.innerHTML = "";
  wallBlockData = [];
  const count = 34;
  for (let i = 0; i < count; i += 1) {
    const ratio = i / (count - 1);
    const point = wallPath.getPointAtLength(len * ratio);
    const next = wallPath.getPointAtLength(Math.min(len, len * ratio + 10));
    const angle = Math.atan2(next.y - point.y, next.x - point.x) * 180 / Math.PI;
    const block = document.createElement("span");
    block.className = `wall-block ${i % 8 === 0 ? "tower" : ""}`;
    block.style.left = `${(point.x / 1440) * 100}%`;
    block.style.top = `${(point.y / 2600) * 100}%`;
    block.style.setProperty("--r", `${angle}deg`);
    wallBlocks.appendChild(block);
    wallBlockData.push({ block, ratio });
  }
}

function renderMissions() {
  missionTabs.innerHTML = "";
  const routes = missionData[currentLang] || missionData.en;
  routes.forEach((mission) => {
    const button = document.createElement("button");
    button.type = "button";
    button.dataset.mission = mission.id;
    button.innerHTML = `${mission.tab}<span>${mission.sub}</span>`;
    button.addEventListener("click", () => setMission(mission.id, { focusTab: true }));
    missionTabs.appendChild(button);
  });
}

function setMission(id, options = {}) {
  const routes = missionData[currentLang] || missionData.en;
  const mission = routes.find((item) => item.id === id) || routes[0];
  currentMissionId = mission.id;
  routePath.setAttribute("d", mission.d);
  routeShadow.setAttribute("d", mission.d);
  missionCode.textContent = mission.code;
  missionName.textContent = mission.name;
  missionText.textContent = mission.text;
  missionObjective.textContent = mission.objective;
  missionPathText.textContent = mission.pathText;
  routeDistance.textContent = mission.distance;
  let activeButton = null;
  missionTabs.querySelectorAll("button").forEach((button) => {
    const isActive = button.dataset.mission === mission.id;
    button.classList.toggle("active", isActive);
    if (isActive) activeButton = button;
  });
  if (options.focusTab && activeButton && window.matchMedia("(max-width: 940px)").matches) {
    activeButton.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
  }
  const len = routePath.getTotalLength();
  document.documentElement.style.setProperty("--routeLen", len);
  document.documentElement.style.setProperty("--routeOffset", 0);
  if (mission.orbit) {
    orbitRing.classList.add("visible");
    orbitRing.setAttribute("transform", `translate(${mission.orbit.x} ${mission.orbit.y})`);
    orbitRing.querySelector("circle").setAttribute("r", mission.orbit.r);
  } else {
    orbitRing.classList.remove("visible");
  }
  moveHeli(0.16);
}

function setupMissionBoardInteraction() {
  const board = document.querySelector(".mission-board");
  if (!board) return;
  board.tabIndex = 0;
  board.setAttribute("role", "button");
  board.setAttribute("aria-label", "Switch route preview");

  const cycleRoute = () => {
    const routes = missionData[currentLang] || missionData.en;
    const index = routes.findIndex((item) => item.id === currentMissionId);
    const next = routes[(index + 1) % routes.length] || routes[0];
    setMission(next.id, { focusTab: true });
  };

  board.addEventListener("click", (event) => {
    if (event.target.closest("button, a")) return;
    cycleRoute();
  });
  board.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      cycleRoute();
    }
  });
}

function renderAircraftTabs() {
  if (!aircraftTabs) return;
  aircraftTabs.innerHTML = "";
  const items = aircraftData[currentLang] || aircraftData.en;
  items.forEach((item) => {
    const button = document.createElement("button");
    button.type = "button";
    button.dataset.aircraft = item.id;
    button.innerHTML = `<span>${item.label}</span><div>${item.title}<small>${item.sub}</small></div>`;
    button.addEventListener("click", () => setAircraftScene(item.id));
    aircraftTabs.appendChild(button);
  });
}

function setAircraftScene(id) {
  if (!aircraftMedia || !aircraftHotspots) return;
  const items = aircraftData[currentLang] || aircraftData.en;
  const scene = items.find((item) => item.id === id) || items[0];
  currentAircraftId = scene.id;
  aircraftStage.classList.add("is-changing");

  window.setTimeout(() => {
    if (scene.media.type === "video") {
      aircraftMedia.innerHTML = `<video autoplay muted loop playsinline preload="metadata" poster="${scene.media.poster || ""}" aria-label="${scene.media.alt || ""}"><source src="${scene.media.src}" type="video/mp4" /></video>`;
    } else {
      aircraftMedia.innerHTML = `<img src="${scene.media.src}" alt="${scene.media.alt || scene.title}" loading="lazy" />`;
    }

    aircraftMode.textContent = scene.code;
    aircraftTitle.textContent = scene.title;
    aircraftText.textContent = scene.text;
    aircraftHotspots.innerHTML = "";
    scene.hotspots.forEach((hotspot, index) => {
      const marker = document.createElement("span");
      marker.className = "aircraft-hotspot";
      marker.style.left = `${hotspot.x}%`;
      marker.style.top = `${hotspot.y}%`;
      marker.style.animationDelay = `${index * 90}ms`;
      marker.textContent = hotspot.text;
      aircraftHotspots.appendChild(marker);
    });

    aircraftTabs.querySelectorAll("button").forEach((button) => {
      button.classList.toggle("active", button.dataset.aircraft === scene.id);
    });
    aircraftStage.classList.remove("is-changing");
  }, 120);
}

function moveHeli(progressRatio) {
  if (!routePath || !missionHeli) return;
  const len = routePath.getTotalLength();
  const point = routePath.getPointAtLength(len * progressRatio);
  const next = routePath.getPointAtLength(Math.min(len, len * progressRatio + 5));
  const angle = Math.atan2(next.y - point.y, next.x - point.x) * 180 / Math.PI;
  missionHeli.setAttribute("transform", `translate(${point.x} ${point.y}) rotate(${angle})`);
}

function updateScroll() {
  const doc = document.documentElement;
  const max = doc.scrollHeight - window.innerHeight;
  const ratio = max > 0 ? window.scrollY / max : 0;
  progress.style.width = `${ratio * 100}%`;

  if (wallPath) {
    const wallSection = document.querySelector("#wallRun");
    const rect = wallSection.getBoundingClientRect();
    const local = Math.min(1, Math.max(0, (window.innerHeight - rect.top) / (rect.height + window.innerHeight * 0.35)));
    const len = wallPath.getTotalLength();
    document.documentElement.style.setProperty("--wallOffset", len * (1 - local));
    wallBlockData.forEach(({ block, ratio: blockRatio }) => {
      block.classList.toggle("visible", blockRatio < local + 0.03);
    });
  }

  if (routePath) {
    const missionRect = document.querySelector("#mission").getBoundingClientRect();
    const local = Math.min(1, Math.max(0, (window.innerHeight - missionRect.top) / (missionRect.height - window.innerHeight || 1)));
    const len = routePath.getTotalLength();
    const routeProgress = Math.min(1, Math.max(0.08, local * 1.1));
    document.documentElement.style.setProperty("--routeOffset", len * (1 - routeProgress));
    moveHeli(Math.min(0.96, Math.max(0.06, routeProgress)));
  }
}

function setupAmbientVideos() {
  const videos = document.querySelectorAll("video[autoplay], [data-ambient-video]");
  if (!videos.length) return;

  const tryPlay = (video) => {
    if (!video || video.readyState === 0) video?.load();
    video?.play?.().catch(() => {});
  };

  const videoObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      const video = entry.target;
      if (entry.isIntersecting) {
        tryPlay(video);
      } else if (!video.controls) {
        video.pause();
      }
    });
  }, { threshold: 0.16, rootMargin: "220px 0px" });

  videos.forEach((video) => {
    video.muted = video.muted || !video.controls;
    video.setAttribute("playsinline", "");
    videoObserver.observe(video);
    ["canplay", "loadeddata"].forEach((eventName) => {
      video.addEventListener(eventName, () => tryPlay(video), { once: true });
    });
    video.addEventListener("stalled", () => {
      if (!video.controls) window.setTimeout(() => tryPlay(video), 500);
    });
  });
}

const flipObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    entry.target.classList.toggle("is-visible", entry.isIntersecting);
  });
}, { threshold: 0.34 });

document.querySelectorAll(".flip-card").forEach((node) => flipObserver.observe(node));

window.addEventListener("scroll", updateScroll, { passive: true });
window.addEventListener("resize", () => {
  setupWall();
  updateScroll();
});

renderLanguageButtons();
applyCopy();
setupWall();
renderMissions();
setMission("r12");
setupMissionBoardInteraction();
renderAircraftTabs();
setAircraftScene("exterior");
setupContactLinks();
setupAmbientVideos();
updateScroll();
