/**
 * 台南市永青山岳協會｜116年1-4月登山活動數位手冊
 * 行程文字保留於前端，圖片與 YouTube 連結存取獨立 GuidebookData 試算表
 */
const GUIDEBOOK_CONFIG = {
  // 請將此處替換為你部署 GuidebookData-Code.gs 後取得的獨立 /exec 網址
  GUIDEBOOK_API_URL: "https://script.google.com/macros/s/AKfycbzoz2S35AwtZwRn-79gbUEK6xJUdFmeZ6-faukcU6hsgEcuQZaGgBV3TmZwM6g6maEd/exec",
  // 驗證統一沿用官網 AdminCodes API
  AUTH_API_URL: "https://script.google.com/macros/s/AKfycbwr-91obEP4nGYaxQNJdv0M0mixZwmtN8Whwv8ybeBkyoHLoVmY1SnDwL5QI9-8Ruvm4g/exec",
  STORAGE_KEY: "yq_guidebook_media_v1"
};

const TRIPS_DATA = [
  {
    id: "trip-1",
    dateShort: "1/3 (日)",
    dateFull: "116年1月3日（星期日）｜單日行程",
    month: "1月",
    name: "郡大山",
    category: "baiyue",
    levelTag: "單日百岳",
    isHigh: true,
    subtitle: "百岳 #54 號｜往返僅 4–5 小時、直面玉山群峰與雲海的親民高山入門首選",
    guide: "湯盛驊",
    phone: "0919-635-826",
    leader: "",
    counselor: "",
    departTime: "03:00",
    dropOff: "郡大林道 32K 登山口（小車接駁）",
    fee: "小車 2,200 元",
    distance: "約 7.2 公里（往返）",
    elevationGain: "約 +395m / -395m",
    maxAltitude: "3,265 公尺",
    duration: "約 4－5 小時",
    terrainNote: "路徑雖短但部分路段需鑽行比人高的箭竹林，且有數段陡上坡，建議戴手套並留意腳下樹根與濕滑石塊。",
    timeline: [
      "03:00 台南各上車點集合出發 → 國道北上往南投信義鄉水里轉接駁小車",
      "進入郡大林道（沿途經望鄉工作站）→ 抵達郡大林道 32K 登山口整裝起登",
      "陡上穿越箭竹林 → 經望鄉山（3,007m）→ 郡大山北峰前鞍部",
      "登頂郡大山（3,265m）→ 展望玉山群峰與秀姑巒山",
      "原路折返下山至 32K 登山口 → 搭乘小車賦歸返回台南"
    ],
    timeWaterTip: "全線無水源，請自備至少 1,500－2,000ml 飲水與熱水保溫瓶；登頂拍照午餐後建議於 12:30 前開始下撤，以利林道小車順暢接駁返程。",
    historyStory: "郡大林道曾是台灣三大林場之一「巒大山林場」的運材要道，見證日治與戰後伐木歲月；山腳下的信義鄉望鄉部落為布農族聚集地，傳統上視郡大山與玉山群峰為神聖山域。山頂同時擁有 #1694 二等三角點與山字型森林三角點雙基石，在百岳界以「搭車比爬山還累」聞名。",
    seasonHighlight: "擁有「玉山群峰最佳天然觀景台」美譽！1 月乾季天候穩定時，登頂可 360 度零死角遠眺玉山主峰、北峰、東峰、秀姑巒山與馬博拉斯橫斷稜線；清晨雲海翻騰、金色晨光灑落箭竹草坡，若逢寒流還有機會遇見霧淞或殘雪奇景。",
    gearNotes: [
      "必備頭燈、雙登山杖、防滑中筒登山鞋。",
      "1 月三千公尺氣溫低，請攜帶防風保暖羽絨衣、毛帽與手套。",
      "暈車體質者請提前 30 分鐘服用暈車藥。",
      "例行活動費用均含 200 萬元意外／高山險，報名請提供完整個人資料。"
    ]
  },
  {
    id: "trip-2",
    dateShort: "1/17 (日)",
    dateFull: "116年1月17日（星期日）｜單日行程",
    month: "1月",
    name: "力里山",
    category: "mid",
    levelTag: "南部小百岳",
    isHigh: false,
    subtitle: "屏東春日鄉療癒小百岳｜林蔭寬大好走、登頂遠眺小琉球與枋寮海線",
    guide: "許昆山",
    phone: "0938-090-600",
    leader: "",
    counselor: "",
    departTime: "06:00",
    dropOff: "屏東春日鄉力里部落",
    fee: "大巴 550 元",
    distance: "約 6.5 公里",
    elevationGain: "約 +520m / -520m",
    maxAltitude: "1,170 公尺",
    duration: "約 3.5－4 小時",
    terrainNote: "前段林道與後段樹根路遇雨易滑，建議穿著抓地力佳的登山鞋並攜帶登山杖。",
    timeline: [
      "06:00 台南各上車點出發 → 抵達屏東春日鄉力里部落起登",
      "寬闊水泥農路緩坡熱身 → 切入原始泥土樹根山徑",
      "登頂力里山（1,170m）→ 休憩午餐與欣賞海線展望",
      "原路折返下山 → 搭乘大巴返回台南"
    ],
    timeWaterTip: "中段以上樹蔭茂密，請備齊飲水與行動糧。",
    historyStory: "力里山一帶為排灣族力里部落（Ljaljiq）傳統領域，早期亦是「浸水營古道」周邊支線與族人狩獵往來的重要山徑；三角點旁留存的舊石板駁坎遺址，靜靜見證了南台灣原民與山林共生的歷史足跡。",
    seasonHighlight: "沿途視野隨海拔節節開展，天氣晴朗時可西眺屏東平原、台灣海峽與小琉球，南望枋寮海岸線；1 月氣溫涼爽乾爽，少了夏季蚊蟲與酷熱，漫步林蔭大道格外療癒舒暢，是開春練腳力與隊員交流的絕佳路線。",
    gearNotes: ["建議攜帶登山杖、飲水與行動糧。", "遇雨易滑請穿著抓地力佳之登山鞋。"]
  },
  {
    id: "trip-3",
    dateShort: "1/24 (日)",
    dateFull: "116年1月24日（星期日）｜單日行程",
    month: "1月",
    name: "田良井山",
    category: "mid",
    levelTag: "排灣古道秘境",
    isHigh: false,
    subtitle: "排灣古道秘境｜走讀舊達來石板屋聚落遺址，探訪雲霧苔蘚原始中級山",
    guide: "黃培馨",
    phone: "0915-981-077",
    leader: "",
    counselor: "",
    departTime: "05:00",
    dropOff: "舊達來部落（達來吊橋）",
    fee: "大巴 550 元",
    distance: "約 9.5 公里",
    elevationGain: "約 +780m / -780m",
    maxAltitude: "1,367 公尺",
    duration: "約 5－6 小時",
    terrainNote: "屬於中級山中長程路線，部分路段為原始泥土與落葉陡坡，需具備基礎體能。",
    timeline: [
      "05:00 台南各上車點出發 → 抵達三地門達來吊橋",
      "經舊達來排灣石板屋部落遺址 → 爬升進入中海拔原始雜木林",
      "登頂田良井山（1,367m）→ 折返下山返回台南"
    ],
    timeWaterTip: "請攜帶充足飲水與行動糧，切勿破壞石板屋遺址。",
    historyStory: "舊達來（Tjalavai）是屏東三地門保存相當完整的排灣族古老石板屋聚落遺址，歷經遷村後仍留存頭目家屋、石板牆垣與穀倉遺跡；山名「田良井」據傳源自早期開墾與部落領域地名，兼具自然健行與原民文史探索的雙重價值。",
    seasonHighlight: "起登段可欣賞隘寮北溪壯闊河谷與達來吊橋，步入中海拔林道後苔蘚蕨類豐茂、氣氛靜謐如畫；稜線缺口處可遠眺井步山、霧頭山與南大武山連峰，是喜歡秘境氛圍山友的心頭好。",
    gearNotes: ["必備手套、防滑登山鞋、雨衣與飲水。", "尊重原民文化資產，不隨意觸碰石板屋遺址。"]
  },
  {
    id: "trip-4",
    dateShort: "2/14 (日)",
    dateFull: "116年2月14日（星期日）｜單日行程",
    month: "2月",
    name: "烏山大縱走",
    category: "mid",
    levelTag: "經典稜線縱走",
    isHigh: false,
    subtitle: "南高交界經典界稜｜坐擁南化水庫湖光山色與早春櫻花開闊展望",
    guide: "沈良世",
    phone: "0919-115-009",
    leader: "",
    counselor: "",
    departTime: "06:00",
    dropOff: "南化烏山登山口",
    fee: "大巴 500 元",
    distance: "約 12.0 公里",
    elevationGain: "約 +850m / -850m",
    maxAltitude: "730 公尺",
    duration: "約 5.5－6.5 小時",
    terrainNote: "沿稜上下起伏較多、日照段較長，建議備足飲水與防曬。",
    timeline: [
      "06:00 台南各上車點出發 → 南化烏山登山口起登",
      "沿界稜串聯烏山、竹子尖與稜線觀景台",
      "下山搭乘大巴返回台南"
    ],
    timeWaterTip: "建議備足 2,000cc 以上飲水與電解質補充品。",
    historyStory: "烏山鄰近「噍吧哖事件」（西來庵事件）歷史場域，日治時期山區曾為重要防線與居民避居之所；稜線下方的紫竹寺與厚德紫竹寺信仰圈，亦見證了台南、高雄交界數百年的開發與信仰脈絡。",
    seasonHighlight: "全線沿山脊起伏、展望極為開闊！西側可俯瞰波光粼粼的南化水庫與嘉南平原，東側遠眺高雄內門惡地與中央山脈南段群峰；二月中旬氣候涼爽，早春山櫻與九重吹點綴林間，景色宜人。",
    gearNotes: ["防曬帽子、太陽眼鏡、雙登山杖與足夠飲水。"]
  },
  {
    id: "trip-5",
    dateShort: "2/21 (日)",
    dateFull: "116年2月21日（星期日）｜單日行程",
    month: "2月",
    name: "棚集、久保山（棚久久縱走）",
    category: "mid",
    levelTag: "南台灣健腳經典",
    isHigh: false,
    subtitle: "南台灣健腳經典大縱走｜挑戰近 20K 高落差稜線、穿越排灣舊社與雲霧森林",
    guide: "莊志乾",
    phone: "0939-938-955",
    leader: "",
    counselor: "",
    departTime: "05:00",
    dropOff: "屏東來義丹林村登山口",
    fee: "大巴 550 元",
    distance: "約 19.5 公里",
    elevationGain: "約 +1,350m / -1,350m",
    maxAltitude: "1,490 公尺",
    duration: "約 7.5－8.5 小時",
    terrainNote: "長距離、高落差健腳路線，請評估自身體能後報名並配合撤退時間。",
    timeline: [
      "05:00 台南各上車點出發 → 丹林村登山口起登",
      "經棚集山三角點向東推進至久保山",
      "依嚮導規劃下山接駁返回台南"
    ],
    timeWaterTip: "請備足行動水與高熱量行動糧，務必攜帶頭燈防摸黑。",
    historyStory: "棚集山與久保山一帶為排灣族舊社與狩獵古道交織地帶，山腳下的丹林部落與白鷺部落保存著深厚的排灣文化；沿途老樹盤根與駁坎遺跡，訴說著百餘年來人與山林共生的故事，也是南部山友挑戰百岳前的經典試金石。",
    seasonHighlight: "前段棚集山三角點與觀景台可飽覽屏東平原與來義溪谷，進入中後段久保山稜線後人煙稀少，轉為如夢似幻的原始檜木、杜鵑與雲霧蕨類森林，極具探索秘境感。",
    gearNotes: ["必備頭燈、雙登山杖、手套、足夠飲水與行動糧。"]
  },
  {
    id: "trip-6",
    dateShort: "2/24 (三)",
    dateFull: "116年2月24日（星期三）｜春酒團",
    month: "2月",
    name: "白馬亭【春酒】",
    category: "easy",
    levelTag: "新春春酒聯誼",
    isHigh: false,
    subtitle: "新春春酒團拜聯誼｜輕鬆散步登頂白馬亭 270 度賞曾文水庫湖灣美景",
    guide: "沈良世",
    phone: "0919-115-009",
    leader: "",
    counselor: "",
    departTime: "06:00",
    dropOff: "嘉義大埔台3線",
    fee: "大巴 800 元",
    distance: "約 3.2 公里",
    elevationGain: "約 +210m / -210m",
    maxAltitude: "750 公尺",
    duration: "約 1－1.5 小時",
    terrainNote: "老少咸宜輕鬆級路線，亭頂風較大請備保暖外套。",
    timeline: [
      "06:00 台南各上車點出發 → 大埔白馬亭步道輕鬆散步",
      "白馬亭 270 度俯瞰曾文水庫與大合照",
      "中午新春春酒團拜餐敘 → 返回台南"
    ],
    timeWaterTip: "輕鬆路線，備妥飲水與愉快心情。",
    historyStory: "白馬亭位於嘉義大埔與台南楠西交界山區，相傳曾有白馬出沒於此山頭而得名；緊鄰的曾文水庫於 1973 年竣工，為全台蓄水量最大的水庫，是嘉南地區百年水利開發的重要里程碑。",
    seasonHighlight: "站在白馬亭觀景台可 270 度俯瞰曾文水庫宛如翡翠般的湖灣、群島與大埔鄉景致，同時也是飛行傘愛好者夢寐以求的起飛場，視野遼闊令人心曠神怡；登頂後銜接協會年度春酒團拜，新舊山友齊聚同歡！",
    gearNotes: ["一般好走運動鞋或健行鞋、保暖外套。"]
  },
  {
    id: "trip-7",
    dateShort: "3/7 (日)",
    dateFull: "116年3月7日（星期日）｜單日百岳",
    month: "3月",
    name: "玉山前峰",
    category: "baiyue",
    levelTag: "單日百岳挑戰",
    isHigh: true,
    subtitle: "單日百岳挑戰｜攀越玉山經典 800m 高山石瀑，直面玉山主北雄姿",
    guide: "黃培馨",
    phone: "0915-981-077",
    leader: "",
    counselor: "",
    departTime: "04:30",
    dropOff: "塔塔加登山口",
    fee: "大巴 750 元",
    distance: "約 7.0 公里",
    elevationGain: "約 +630m / -630m",
    maxAltitude: "3,239 公尺",
    duration: "約 5－6 小時",
    terrainNote: "最後 800 公尺石瀑區巨石林立、需手腳並用，建議攜帶止滑手套。",
    timeline: [
      "04:30 台南出發 → 塔塔加登山口起登",
      "經孟祿亭 → 2.7K 前峰叉路口 → 800m 石瀑陡上",
      "登頂玉山前峰（3,239m）→ 原路折返下山"
    ],
    timeWaterTip: "須提前申請玉山國家公園入園證，塔塔加早晚氣溫低。",
    historyStory: "玉山前峰在日治時期稱為「前山」，與主峰、西峰並列早期台灣山岳登攀史上的重要路線；鄰近的孟祿亭則是為紀念 1952 年於此墜崖的美國稅務顧問孟祿先生而設，見證台灣高山開拓與保育的歷程。",
    seasonHighlight: "登頂後擁有極佳的 360 度展望！向東可直面玉山主峰、北峰、西峰雄姿，向西俯瞰阿里山山脈與塔塔加鞍部；三月清晨常有壯觀雲海與冷杉霧靄交織，是體驗高山岩坡攀登樂趣的最佳單日百岳。",
    gearNotes: ["止滑手套、頭燈、保暖層、雨衣褲。"]
  },
  {
    id: "trip-8",
    dateShort: "3/14–15",
    dateFull: "116年3月14日(六)–15日(日)｜2日",
    month: "3月",
    name: "北大武山",
    category: "baiyue",
    levelTag: "五嶽百岳・免揹協作",
    isHigh: true,
    subtitle: "五嶽之首・免揹協作｜朝聖魯凱排灣聖山，收藏喜多麗斷崖雲海與絕美鐵杉林",
    guide: "莊志乾",
    phone: "0939-938-955",
    leader: "",
    counselor: "",
    departTime: "小群通知",
    dropOff: "屏東泰武新登山口",
    fee: "均攤",
    distance: "約 18.0 公里",
    elevationGain: "約 +1,540m / -1,540m",
    maxAltitude: "3,092 公尺",
    duration: "2 天 1 夜",
    terrainNote: "次日登頂往返約 10 公里、需摸黑起登且多拉繩樹根陡坡。",
    timeline: [
      "D1：新登山口起登 → 喜多麗斷崖賞雲海夕陽 → 檜谷山莊",
      "D2：摸黑輕裝攻頂北大武山（3,092m）→ 下山賦歸"
    ],
    timeWaterTip: "本團搭配免揹公糧睡袋協作，大幅減輕負重壓力。",
    historyStory: "北大武山為中央山脈南段最高峰，也是「五嶽」中唯一位於南台灣的百岳，更是排灣族與魯凱族共同的聖山（Kavulungan），相傳為祖靈歸宿之地；稜線上的「大武祠」遺址則為日治時期所建，見證台灣高山祭祀與攀登的百年歷史。",
    seasonHighlight: "擁有「台灣最美鐵杉林」與「雲海故鄉」美譽！喜多麗斷崖（3.8K）是賞夕陽與翻騰雲海的絕世景點，稜線兩側蒼勁扭曲的鐵杉與高砂義勇軍紀念碑周邊景色更令人屏息。本團免揹公糧睡袋，讓你更輕鬆收藏聖山大景。",
    gearNotes: ["頭燈（備電池）、羽絨保暖衣、防水雨衣褲、登山杖。"]
  },
  {
    id: "trip-9",
    dateShort: "3/21 (日)",
    dateFull: "116年3月21日（星期日）｜A/B雙線",
    month: "3月",
    name: "雲嘉 13 連峰（A/B雙線）",
    category: "mid",
    levelTag: "三座小百岳集章",
    isHigh: false,
    subtitle: "A/B 雙線並行｜漫步雲嘉高山茶園木棧道與翠綠孟宗竹林隧道",
    guide: "沈良世",
    phone: "0919-115-009",
    leader: "",
    counselor: "",
    departTime: "05:00",
    dropOff: "雲林古坑華山登山口",
    fee: "大巴 600 元",
    distance: "A 13.5K / B 6K",
    elevationGain: "A +920m / B +400m",
    maxAltitude: "1,305 公尺",
    duration: "約 4－6.5 小時",
    terrainNote: "A 線全程階梯起伏較大，B 線平緩好走，請依體能選擇。",
    timeline: [
      "05:00 台南出發 → 古坑華山起登",
      "A 線挑戰大尖／二尖／馬鞍／梨子腳等連峰；B 線漫步茶園竹林步道",
      "全員會合返回台南"
    ],
    timeWaterTip: "兩線皆請做好防曬與補水準備。",
    historyStory: "沿線是早期雲林與嘉義山區居民挑運茶葉、竹筍與山產的「挑夫古道」與商路；大尖山更是早年地方重要界標，見證了阿里山系西麓茶產業與華山咖啡聚落的百年興衰。",
    seasonHighlight: "層層疊疊的高山烏龍茶園順著山勢鋪展，搭配翠綠孟宗竹林隧道與遼闊的稜線木棧道；天氣清朗時可一路遠眺嘉南平原、雲林海線與玉山群峰剪影，A 線健腳連峰、B 線輕鬆賞景，人人都能盡興。",
    gearNotes: ["防曬帽子、登山杖、輕便雨具與飲水。"]
  },
  {
    id: "trip-10",
    dateShort: "3/28 (日)",
    dateFull: "116年3月28日（星期日）｜單日小車",
    month: "3月",
    name: "南插天山",
    category: "mid",
    levelTag: "北台灣魔幻森林",
    isHigh: false,
    subtitle: "北台灣魔幻森林｜涉溪陡上插天山保留區，探訪千年巨木與雲霧苔蘚秘境",
    guide: "聶足銀",
    phone: "0980-336-200",
    leader: "",
    counselor: "",
    departTime: "03:00",
    dropOff: "桃園復興小烏來登山口",
    fee: "小車 1,500 元",
    distance: "約 11.5 公里",
    elevationGain: "約 +1,150m / -1,150m",
    maxAltitude: "1,907 公尺",
    duration: "約 7－8 小時",
    terrainNote: "須過溪且後半段陡上拉繩、泥濘濕滑，體能與裝備要求較高。",
    timeline: [
      "03:00 台南小車北上 → 桃園小烏來起登",
      "涉過宇內溪支流 → 陡上攀越巨木與苔蘚原始林",
      "登頂南插天山（1,907m）→ 原路折返"
    ],
    timeWaterTip: "9 人座小車限額，請務必攜帶頭燈與防寒雨衣。",
    historyStory: "南插天山屬於「插天山自然保留區」，是台灣珍貴的水青岡（台灣山毛櫸）與紅檜原始林棲地；山區早期為泰雅族大嵙崁群的傳統獵場與遷徙通道，保留了極為原始的自然生態與山林故事。",
    seasonHighlight: "擁有宛如動畫《魔法公主》般的原始魔幻森林景緻！千年巨木群、覆滿青苔的倒木與清澈溪谷交錯，春季若逢天候合宜，還能在稜線上遇見粉嫩盛開的台灣杜鵑與森氏杜鵑。",
    gearNotes: ["高統雨鞋或防水登山鞋（備襪）、頭燈、止滑手套、防寒雨衣。"]
  },
  {
    id: "trip-11",
    dateShort: "4/2–4/6",
    dateFull: "116年4月2日(四)–6日(一)｜5天",
    month: "4月",
    name: "能高安東軍縱走",
    category: "baiyue",
    levelTag: "五座百岳・高山草原",
    isHigh: true,
    subtitle: "清明 5 天旗艦縱走｜漫步黃金高山大草原、邂逅野放台灣水鹿群與高山湖泊",
    guide: "湯盛驊",
    phone: "0919-635-826",
    leader: "",
    counselor: "",
    departTime: "小群通知",
    dropOff: "屯原登山口進 → 奧萬大出",
    fee: "均攤",
    distance: "約 46.0 公里",
    elevationGain: "約 +3,100m / -3,100m",
    maxAltitude: "3,349 公尺",
    duration: "5 天 4 夜",
    terrainNote: "全自理重裝長程縱走，全程紮營，須具多日重裝經驗。",
    timeline: [
      "屯原進 → 能高越嶺西段 → 天池山莊／光被八表",
      "完登能高主峰、南峰、光頭山、白石山、安東軍山五座百岳",
      "由奧萬大森林遊樂區出山"
    ],
    timeWaterTip: "高海拔草原風大且日夜溫差大，請備齊完整露營與禦寒裝備。",
    historyStory: "能高越嶺古道原為賽德克族與太魯閣族的東西遷徙古道，日治時期開闢為警備道路，戰後更架設「光被八表」紀念碑與東西高壓輸電線，寫下台灣電力史上「將東部電力送往西部」的壯舉。",
    seasonHighlight: "擁有台灣最柔美的連續高山大草原與璀璨高山湖泊（台灣池、白石池、萬里池、屯鹿池）！夜晚帳篷周邊常有成群的台灣水鹿悠然覓食，堪稱台灣百岳一生必訪的絕美高山畫卷。",
    gearNotes: ["完整多日重裝露營裝備、禦寒羽絨衣、雨衣褲、頭燈、濾水器。"]
  },
  {
    id: "trip-12",
    dateShort: "4/9–4/11",
    dateFull: "116年4月9日(五)–11日(日)｜3天",
    month: "4月",
    name: "武陵四秀",
    category: "baiyue",
    levelTag: "四座百岳・免揹協作",
    isHigh: true,
    subtitle: "三天四座百岳・免揹協作｜挑戰經典品田 V 型斷崖、近賞聖稜線與池有名樹",
    guide: "聶足銀",
    phone: "0980-336-200",
    leader: "",
    counselor: "",
    departTime: "小群通知",
    dropOff: "武陵農場",
    fee: "均攤",
    distance: "約 23.0 公里",
    elevationGain: "約 +2,150m / -2,150m",
    maxAltitude: "3,524 公尺",
    duration: "3 天 2 夜",
    terrainNote: "陡上陡下極具挑戰性，品田前峰 V 型斷崖須拉繩攀降。",
    timeline: [
      "武陵農場起登 → 池有山、品田山 → 新達山屋",
      "續往桃山、喀拉業山 → 桃山山屋 → 下山返回武陵"
    ],
    timeWaterTip: "搭配免揹公糧睡袋協作，須提前抽籤申請山屋與入園證。",
    historyStory: "四秀之一的品田山為十峻之一，壯觀的褶皺岩壁見證台灣造山運動的鬼斧神工；喀拉業山（Karahe）名自泰雅語，武陵山區更是國寶魚七家灣溪櫻花鉤吻鮭的珍貴故鄉。",
    seasonHighlight: "沿途可近距離仰望壯闊如牆的「雪山聖稜線」與大霸尖山！池有名樹的迎風蒼勁姿態、品田山驚險壯觀的 V 型褶皺斷崖、以及桃山絕美雲海日出，處處皆是經典明信片畫面。",
    gearNotes: ["頭燈、止滑手套、禦寒衣物、防水雨具。"]
  },
  {
    id: "trip-13",
    dateShort: "4/18 (日)",
    dateFull: "116年4月18日（星期日）｜單日大巴",
    month: "4月",
    name: "凍仔頂縱走崁頭山",
    category: "mid",
    levelTag: "嘉義綠色長城",
    isHigh: false,
    subtitle: "嘉義綠色長城｜大埔至東山仙公廟茶園瘦稜、竹林秘境與百年宗教聖地",
    guide: "湯盛驊",
    phone: "0919-635-826",
    leader: "",
    counselor: "",
    departTime: "05:00",
    dropOff: "嘉義大埔登山口",
    fee: "大巴 550 元",
    distance: "約 11.0 公里",
    elevationGain: "約 +680m / -680m",
    maxAltitude: "1,180 公尺",
    duration: "約 5－6 小時",
    terrainNote: "部分瘦稜與竹林坡段較窄且落葉易滑，建議使用登山杖。",
    timeline: [
      "05:00 台南出發 → 嘉義大埔登山口起登",
      "經凍仔頂山 → 茶園瘦稜與孟宗竹林",
      "抵達東山崁頭山孚佑宮（仙公廟）下山賦歸"
    ],
    timeWaterTip: "下山後可在仙公廟周邊稍作休息補給。",
    historyStory: "崁頭山為台南東山著名的宗教與登山聖地，孚佑宮（仙公廟）主祀呂洞賓，創建至今歷史悠久；早期是嘉義大埔與台南東山兩地居民翻山越嶺、趕集參拜的重要生活廊道。",
    seasonHighlight: "沿途視野交替於遼闊的曾文水庫湖景、奇特的「情人石／乾坤石」巨岩地景，以及層層疊疊的茶園竹海之間；四月中旬春意正濃，滿山翠綠非常賞心悅目。",
    gearNotes: ["抓地力佳登山鞋、雙登山杖、足夠飲水。"]
  },
  {
    id: "trip-14",
    dateShort: "4/24–26",
    dateFull: "116年4月24日(六)–26日(一)｜3天",
    month: "4月",
    name: "宜蘭小百岳＆太平山見晴古道三日遊",
    category: "easy",
    levelTag: "雙小百岳＋翠峰山莊",
    isHigh: false,
    subtitle: "重磅入住翠峰山莊｜漫步全球最美見晴古道、晨賞翠峰湖雲海日出",
    guide: "聶足銀",
    phone: "0980-336-200",
    leader: "",
    counselor: "",
    departTime: "小群通知",
    dropOff: "宜蘭太平山國家森林遊樂區",
    fee: "均攤",
    distance: "每日 4－6 公里",
    elevationGain: "每日 +300~500m",
    maxAltitude: "2,352 公尺",
    duration: "3 天 2 夜",
    terrainNote: "早晚氣溫偏低且常有霧雨，請備妥保暖外套與雨具。",
    timeline: [
      "宜蘭小百岳 → 太平山鐵杉林步道 → 入住翠峰山莊",
      "望洋山日出／翠峰湖環山步道 → 見晴懷古步道",
      "悠閒賦歸返回台南"
    ],
    timeWaterTip: "步調悠閒舒適，享受森林慢活假期。",
    historyStory: "太平山曾是台灣三大林場之一，見晴懷古步道即由昔日運材的「見晴線運材軌道」整建而成；沿途留存的木馬道、舊鐵軌與轉轍器，靜靜訴說著台灣百年林業的輝煌歲月。",
    seasonHighlight: "見晴懷古步道曾被外媒評選為「全球最美 28 條小路」之一，苔蘚鐵軌隱沒在雲霧檜木林間如夢似幻；清晨在全台最大高山湖泊「翠峰湖」畔迎接金色日出與薄霧，美得令人屏息。",
    gearNotes: ["保暖外套、雨具、輕便健行鞋、個人盥洗用品。"]
  },
  {
    id: "trip-15",
    dateShort: "4/30–5/4",
    dateFull: "116年4月30日(五)–5月4日(二)｜5天",
    month: "4月",
    name: "雪山西稜",
    category: "baiyue",
    levelTag: "雪霸經典縱走",
    isHigh: true,
    subtitle: "雪霸五日經典縱走｜造訪雪山主峰冰河圈谷、翠池玉山圓柏與絕美西稜草原",
    guide: "湯盛驊",
    phone: "0919-635-826",
    leader: "",
    counselor: "",
    departTime: "小群通知",
    dropOff: "武陵農場進 → 大雪山林道出",
    fee: "均攤",
    distance: "約 42.0 公里",
    elevationGain: "約 +3,200m / -3,200m",
    maxAltitude: "3,886 公尺",
    duration: "5 天 4 夜",
    terrainNote: "高難度重裝長程縱走，230 林道崩塌多、部分路段無水。",
    timeline: [
      "武陵農場進 → 雪山東峰、主峰 → 翠池",
      "沿西稜翻越火石山、頭鷹山、大雪山、中雪山",
      "由大雪山 230 林道出山返回台南"
    ],
    timeWaterTip: "須具多日百岳重裝經驗，配合提早申請入園證與山屋。",
    historyStory: "雪山西稜一帶為泰雅族傳統聖域，早期「230 林道」則是大雪山林場伐木開發的重要運材動線；雪山圈谷更是台灣冰河時期遺留下來的珍貴冰斗地形，極具地質與歷史研究價值。",
    seasonHighlight: "從雪山圈谷雄偉的冰河遺跡，到翠池畔千姿百態、樹齡上千年的「玉山圓柏純林」，再到西稜上廣袤的金色箭竹大草原與聖稜線背影，五天景色層次豐富、毫無冷場。",
    gearNotes: ["完整多日重裝裝備、保暖衣物、頭燈、雨具、行進糧。"]
  }
];

// 後端 GuidebookData 快取：{ "trip-1": { tripName, photos: [...], youtubeUrl: "...", updatedAt } }
let mediaMap = {};
let currentCategory = "all";
let currentTripIndex = -1;
let titleClickCount = 0;
let titleClickTimer = null;
let adminCodeVerified = "";
let currentAdminLabel = "";
let isSuperAdmin = false;
let revealedCodeRows = {};
let adminCodesList = [];

function escapeHTML(str) {
  return String(str || "").replace(/[&<>"']/g, m => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[m]));
}

function sanitizeHttpUrl(url) {
  const s = String(url || "").trim();
  return /^https?:\/\//i.test(s) ? s : "";
}

function extractYouTubeId(url) {
  const s = String(url || "").trim();
  if (!s) return "";
  const m = s.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/))([a-zA-Z0-9_-]{11})/i);
  return m ? m[1] : "";
}

function extractDriveIdOrUrl(input) {
  const s = String(input || "").trim();
  if (!s) return "";
  const matchFile = s.match(/\/d\/([a-zA-Z0-9_-]+)/);
  if (matchFile) return matchFile[1];
  const matchFolder = s.match(/folders\/([a-zA-Z0-9_-]+)/);
  if (matchFolder) return matchFolder[1];
  return s;
}

function buildImageCandidates(input) {
  const id = extractDriveIdOrUrl(input);
  if (!id) return [];
  if (/^https?:\/\//i.test(id)) return [id];
  return [
    `https://lh3.googleusercontent.com/d/${id}=w1000`,
    `https://drive.google.com/thumbnail?id=${id}&sz=w1000`,
    `https://drive.usercontent.google.com/download?id=${id}&export=view`
  ];
}

function handleImgError(imgEl) {
  const raw = imgEl.getAttribute("data-raw") || "";
  const cands = buildImageCandidates(raw);
  const idx = Number(imgEl.getAttribute("data-fb-idx") || "0") + 1;
  if (idx < cands.length) {
    imgEl.setAttribute("data-fb-idx", String(idx));
    imgEl.src = cands[idx];
    return;
  }
  const item = imgEl.closest(".gallery-item");
  if (item) {
    item.innerHTML = `<div style="padding:18px;text-align:center;font-size:0.84rem;color:var(--text-muted);">照片暫無法載入（請確認 Google Drive 共用權限）</div>`;
  }
}

function getTripMedia(tripId) {
  const entry = mediaMap[tripId];
  if (!entry) return { photos: [], youtubeUrl: "" };
  const photos = Array.isArray(entry.photos) ? entry.photos.map(s => String(s || "").trim()).filter(Boolean) : [];
  const youtubeUrl = sanitizeHttpUrl(entry.youtubeUrl || "");
  return { photos, youtubeUrl };
}

function loadLocalMedia() {
  try {
    const raw = localStorage.getItem(GUIDEBOOK_CONFIG.STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object") mediaMap = parsed;
    }
  } catch (e) {}
}

function saveLocalMedia() {
  try {
    localStorage.setItem(GUIDEBOOK_CONFIG.STORAGE_KEY, JSON.stringify(mediaMap));
  } catch (e) {}
}

async function syncGuidebookDataFromCloud(silent) {
  const apiUrl = GUIDEBOOK_CONFIG.GUIDEBOOK_API_URL;
  if (!apiUrl || apiUrl.includes("YOUR_GUIDEBOOK_DATA_API_URL")) {
    if (!silent) showToast("ℹ️ 尚未填入 GUIDEBOOK_API_URL，請先部署獨立 GAS 並填入網址");
    return;
  }
  try {
    const res = await fetch(apiUrl + "?action=getGuidebookData&t=" + Date.now(), { cache: "no-store" });
    const data = await res.json();
    if (data && data.ok && data.dataMap && typeof data.dataMap === "object") {
      mediaMap = data.dataMap;
      saveLocalMedia();
      renderCatalog();
      if (currentTripIndex >= 0 && document.getElementById("detailView").classList.contains("active")) {
        renderDetail(TRIPS_DATA[currentTripIndex]);
      }
      if (!silent) showToast("☁️ 已從 GuidebookData 同步最新照片與 YouTube 連結");
    } else if (!silent) {
      showToast("ℹ️ 後端試算表尚無資料");
    }
  } catch (err) {
    if (!silent) showToast("⚠️ 雲端同步失敗，請確認獨立 GAS 部署網址");
  }
}

function renderFilterPills() {
  const counts = {
    all: TRIPS_DATA.length,
    easy: TRIPS_DATA.filter(t => t.category === "easy").length,
    mid: TRIPS_DATA.filter(t => t.category === "mid").length,
    baiyue: TRIPS_DATA.filter(t => t.category === "baiyue").length
  };
  const defs = [
    { cat: "all", label: `全部活動 (${counts.all})` },
    { cat: "easy", label: `入門郊山／聯誼 (${counts.easy})` },
    { cat: "mid", label: `中級山／健腳縱走 (${counts.mid})` },
    { cat: "baiyue", label: `百岳／高山縱走 (${counts.baiyue})` }
  ];
  document.getElementById("filterPills").innerHTML = defs.map(d =>
    `<button type="button" class="pill-btn ${currentCategory === d.cat ? "active" : ""}" data-cat="${d.cat}">${escapeHTML(d.label)}</button>`
  ).join("");
}

function getFilteredTrips() {
  const kw = (document.getElementById("searchInput").value || "").trim().toLowerCase();
  return TRIPS_DATA.filter(t => {
    const matchCat = currentCategory === "all" || t.category === currentCategory;
    const matchKw = !kw || [t.name, t.guide, t.month, t.subtitle, t.dateFull].some(v => String(v || "").toLowerCase().includes(kw));
    return matchCat && matchKw;
  });
}

function renderCatalog() {
  const box = document.getElementById("tripList");
  const list = getFilteredTrips();
  if (!list.length) {
    box.innerHTML = `<div class="empty-state">找不到符合條件的活動，請嘗試其他關鍵字或分類。</div>`;
    return;
  }
  box.innerHTML = list.map(t => {
    const media = getTripMedia(t.id);
    const photoCount = media.photos.length;
    const hasYt = Boolean(media.youtubeUrl);
    return `
      <article class="trip-item-card" data-open-trip="${escapeHTML(t.id)}">
        <div class="date-badge-box">
          <div class="date-text">${escapeHTML(t.dateShort)}</div>
          <span class="level-tag ${t.isHigh ? "high" : ""}">${escapeHTML(t.levelTag || "")}</span>
        </div>
        <div class="trip-summary-body">
          <div class="trip-title-row">
            <div class="trip-name">${escapeHTML(t.name)}</div>
            <span class="arrow-hint">查看 →</span>
          </div>
          <div class="trip-subtitle">${escapeHTML(t.subtitle || "")}</div>
          <div class="trip-meta-line">
            <span>🧭 ${escapeHTML(t.guide || "")}</span>
            <span class="fee-pill">${escapeHTML(t.fee || "")}</span>
            ${photoCount > 0 ? `<span class="photo-count-badge">📷 ${photoCount} 張</span>` : ""}
            ${hasYt ? `<span class="yt-badge">▶️ 影片</span>` : ""}
          </div>
        </div>
      </article>
    `;
  }).join("");
}

function showCatalog() {
  document.getElementById("detailView").classList.remove("active");
  document.getElementById("catalogView").style.display = "block";
  currentTripIndex = -1;
  updateProgressBar(8);
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function openTrip(tripId) {
  const idx = TRIPS_DATA.findIndex(t => t.id === tripId);
  if (idx === -1) return;
  currentTripIndex = idx;
  document.getElementById("catalogView").style.display = "none";
  document.getElementById("detailView").classList.add("active");
  renderDetail(TRIPS_DATA[idx]);
  updateProgressBar(Math.round(((idx + 1) / TRIPS_DATA.length) * 100));
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function navigateTrip(step) {
  const next = currentTripIndex + step;
  if (next >= 0 && next < TRIPS_DATA.length) {
    currentTripIndex = next;
    renderDetail(TRIPS_DATA[next]);
    updateProgressBar(Math.round(((next + 1) / TRIPS_DATA.length) * 100));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

function updateProgressBar(pct) {
  const bar = document.getElementById("progressBar");
  if (bar) bar.style.width = `${Math.min(100, Math.max(0, pct))}%`;
}

function renderDetail(t) {
  const isFirst = currentTripIndex <= 0;
  const isLast = currentTripIndex >= TRIPS_DATA.length - 1;
  ["prevBtnTop", "prevBtnBottom"].forEach(id => { document.getElementById(id).disabled = isFirst; });
  ["nextBtnTop", "nextBtnBottom"].forEach(id => { document.getElementById(id).disabled = isLast; });

  const media = getTripMedia(t.id);
  const cleanPhone = String(t.phone || "").replace(/[^0-9+]/g, "");

  const ytId = extractYouTubeId(media.youtubeUrl);
  const ytThumbUrl = ytId ? `https://i.ytimg.com/vi/${ytId}/hqdefault.jpg` : "";
  const ytHtml = media.youtubeUrl ? `
    <section class="card">
      <div class="section-heading"><span>▶️ 路線影片介紹</span></div>
      <a class="yt-thumb-card" href="${escapeHTML(media.youtubeUrl)}" target="_blank" rel="noopener noreferrer">
        ${ytThumbUrl ? `
          <div class="yt-thumb-wrap">
            <img src="${escapeHTML(ytThumbUrl)}" alt="${escapeHTML(t.name)} YouTube 影片縮圖" loading="lazy" referrerpolicy="no-referrer" />
            <div class="yt-play-btn" aria-hidden="true"></div>
          </div>
        ` : ""}
        <div class="yt-thumb-footer">
          <span>🎬 ${escapeHTML(t.name)}・路線參考影片</span>
          <span class="yt-go">觀看 →</span>
        </div>
      </a>
    </section>
  ` : "";

  const galleryHtml = media.photos.length ? `
    <section class="card">
      <div class="section-heading"><span>📷 活動海報與風景照</span></div>
      <div class="gallery-grid">
        ${media.photos.map((raw, i) => {
          const cands = buildImageCandidates(raw);
          const firstUrl = cands[0] || "";
          return `
            <div class="gallery-item">
              <img src="${escapeHTML(firstUrl)}" data-raw="${escapeHTML(raw)}" data-fb-idx="0" data-lightbox-src="${escapeHTML(firstUrl)}" data-guidebook-img="1" alt="${escapeHTML(t.name)} 照片 ${i + 1}" loading="lazy" referrerpolicy="no-referrer" />
            </div>
          `;
        }).join("")}
      </div>
      <div class="gallery-expand-hint" data-lightbox-src="${escapeHTML((buildImageCandidates(media.photos[0])[0]) || "")}">🔍 點擊圖片可展開檢視完整大圖</div>
    </section>
  ` : "";

  const timelineHtml = (Array.isArray(t.timeline) && t.timeline.length) ? `
    <section class="card">
      <div class="section-heading"><span>🗺️ 行程動線與時間軸</span></div>
      <div class="timeline">
        ${t.timeline.map(step => `<div class="timeline-step">${escapeHTML(step)}</div>`).join("")}
      </div>
      ${t.timeWaterTip ? `<div class="timeline-tip">💧 <strong>水源與時間提醒：</strong>${escapeHTML(t.timeWaterTip)}</div>` : ""}
    </section>
  ` : "";

  const gearHtml = (Array.isArray(t.gearNotes) && t.gearNotes.length) ? `
    <section class="card">
      <div class="section-heading"><span>🎒 安全裝備與行前提醒</span></div>
      ${t.terrainNote ? `<p class="prose-block"><strong>⚠️ 地形重點：</strong>${escapeHTML(t.terrainNote)}</p>` : ""}
      <ul class="gear-list">
        ${t.gearNotes.map(g => `<li>${escapeHTML(g)}</li>`).join("")}
      </ul>
    </section>
  ` : "";

  const container = document.getElementById("detailContent");
  container.innerHTML = `
    <section class="card detail-hero-card">
      <div class="detail-hero-top">
        <div class="detail-badges">
          <span class="detail-badge">${escapeHTML(t.dateFull || t.dateShort)}</span>
          <span class="detail-badge amber">${escapeHTML(t.levelTag || "")}</span>
        </div>
        <button type="button" class="edit-media-btn" data-action="open-media-modal">✏️ 管理照片／影片</button>
      </div>
      <h2 class="detail-title">${escapeHTML(t.name)}</h2>
      <p class="detail-tagline">${escapeHTML(t.subtitle || "")}</p>
    </section>

    <div class="metrics-grid">
      <div class="metric-box"><div class="metric-label">📏 總距離</div><div class="metric-value">${escapeHTML(t.distance || "-")}</div></div>
      <div class="metric-box"><div class="metric-label">⛰️ 爬升落差</div><div class="metric-value">${escapeHTML(t.elevationGain || "-")}</div></div>
      <div class="metric-box"><div class="metric-label">📍 最高海拔</div><div class="metric-value">${escapeHTML(t.maxAltitude || "-")}</div></div>
      <div class="metric-box"><div class="metric-label">⏱️ 預估步程</div><div class="metric-value">${escapeHTML(t.duration || "-")}</div></div>
    </div>

    <section class="card">
      <div class="section-heading"><span>📋 基本資料與報名資訊</span></div>
      <div class="info-rows">
        ${t.leader ? `<div class="info-row"><div class="info-key">領隊</div><div class="info-val">${escapeHTML(t.leader)}</div></div>` : ""}
        <div class="info-row">
          <div class="info-key">嚮導</div>
          <div class="info-val">
            <span class="guide-highlight">${escapeHTML(t.guide || "-")}</span>
            ${cleanPhone ? `<a class="phone-link" href="tel:${escapeHTML(cleanPhone)}">📞 ${escapeHTML(t.phone)}</a>` : ""}
          </div>
        </div>
        ${t.counselor ? `<div class="info-row"><div class="info-key">輔導人員</div><div class="info-val">${escapeHTML(t.counselor)}</div></div>` : ""}
        <div class="info-row"><div class="info-key">出發時間</div><div class="info-val">${escapeHTML(t.departTime || "-")}</div></div>
        <div class="info-row"><div class="info-key">登山口</div><div class="info-val">${escapeHTML(t.dropOff || "-")}</div></div>
        <div class="info-row"><div class="info-key">活動費用</div><div class="info-val">${escapeHTML(t.fee || "-")}</div></div>
        <div class="info-row"><div class="info-key">報名方式</div><div class="info-val"><span class="signup-highlight">至記事本該行程 +1</span></div></div>
      </div>
    </section>

    ${ytHtml}
    ${galleryHtml}
    ${timelineHtml}

    <section class="card">
      <div class="section-heading"><span>🏛️ 歷史人文與季節景致</span></div>
      ${t.historyStory ? `<p class="prose-block"><strong>歷史典故：</strong>${escapeHTML(t.historyStory)}</p>` : ""}
      ${t.seasonHighlight ? `<p class="prose-block"><strong>季節亮點：</strong>${escapeHTML(t.seasonHighlight)}</p>` : ""}
    </section>

    ${gearHtml}
  `;

  container.querySelectorAll('img[data-guidebook-img="1"]').forEach(img => {
    img.addEventListener("error", () => handleImgError(img));
  });
}

function openMediaEditModal() {
  if (currentTripIndex < 0) return;
  const trip = TRIPS_DATA[currentTripIndex];
  const media = getTripMedia(trip.id);
  document.getElementById("mediaModalTitle").textContent = `✏️ 編輯「${trip.name}」媒體資料`;
  document.getElementById("mediaPhotosInput").value = media.photos.join("\n");
  document.getElementById("mediaYoutubeInput").value = media.youtubeUrl || "";
  document.getElementById("mediaEditModal").style.display = "flex";
}

function closeMediaEditModal() {
  document.getElementById("mediaEditModal").style.display = "none";
}

async function saveMediaData() {
  if (currentTripIndex < 0) return;
  const trip = TRIPS_DATA[currentTripIndex];
  const photos = document.getElementById("mediaPhotosInput").value
    .split(/\r?\n/).map(s => s.trim()).filter(Boolean);
  const youtubeRaw = document.getElementById("mediaYoutubeInput").value.trim();
  const youtubeUrl = youtubeRaw ? sanitizeHttpUrl(youtubeRaw) : "";

  if (youtubeRaw && !youtubeUrl) {
    showToast("⚠️ YouTube 連結需以 http:// 或 https:// 開頭");
    return;
  }

  mediaMap[trip.id] = { tripName: trip.name, photos, youtubeUrl };
  saveLocalMedia();
  renderDetail(trip);
  renderCatalog();

  const apiUrl = GUIDEBOOK_CONFIG.GUIDEBOOK_API_URL;
  if (!apiUrl || apiUrl.includes("YOUR_GUIDEBOOK_DATA_API_URL")) {
    closeMediaEditModal();
    showToast("💾 已暫存本機（填入 GUIDEBOOK_API_URL 後即寫入試算表）");
    return;
  }

  const btn = document.getElementById("saveMediaBtn");
  btn.disabled = true; btn.textContent = "⏳ 寫入試算表中...";
  try {
    const res = await fetch(apiUrl, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({
        action: "saveGuidebookData",
        adminCode: adminCodeVerified,
        tripId: trip.id,
        tripName: trip.name,
        photos,
        youtubeUrl
      })
    });
    const result = await res.json();
    if (!result.ok) {
      showToast("❌ 寫入失敗：" + (result.error || "請檢查 GAS 部署"));
      return;
    }
    closeMediaEditModal();
    showToast("☁️ 已同步寫入 GuidebookData 試算表！");
  } catch (err) {
    showToast("⚠️ 無法連線至獨立試算表 API，已先暫存本機");
  } finally {
    btn.disabled = false; btn.textContent = "💾 儲存並寫入試算表";
  }
}

function openAdminAuthModal() {
  document.getElementById("adminCodeInput").value = "";
  document.getElementById("adminAuthModal").style.display = "flex";
  setTimeout(() => document.getElementById("adminCodeInput").focus(), 100);
}

function closeAdminAuthModal() {
  document.getElementById("adminAuthModal").style.display = "none";
}

async function confirmAdminAuth() {
  const code = document.getElementById("adminCodeInput").value.trim();
  if (!code) { showToast("⚠️ 請輸入幹部驗證碼！"); return; }
  const btn = document.getElementById("adminAuthBtn");
  btn.disabled = true; btn.textContent = "⏳ 驗證中...";
  try {
    const res = await fetch(GUIDEBOOK_CONFIG.AUTH_API_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ action: "adminListCodes", adminCode: code })
    });
    const result = await res.json();
    if (!result.ok) {
      showToast("❌ " + (result.error || "驗證碼錯誤"));
      return;
    }
    adminCodeVerified = code;
    const matched = (result.codes || []).find(c => c.active && c.code === code);
    currentAdminLabel = result.currentUser || (matched ? matched.label : "");
    isSuperAdmin = result.isSuperAdmin === true;
    revealedCodeRows = {};
    adminCodesList = Array.isArray(result.codes) ? result.codes : [];
    if (!isSuperAdmin && currentAdminLabel) {
      adminCodesList = adminCodesList.filter(c => c.label === currentAdminLabel);
    }

    document.getElementById("adminBannerLabel").textContent =
      `🛡️ 幹部編輯模式（${currentAdminLabel || "已驗證"}${isSuperAdmin ? "・最高管理員" : ""}）`;
    closeAdminAuthModal();
    document.body.classList.add("admin-mode");
    renderAdminCodes();
    showToast("✅ 已解鎖手冊幹部編輯模式");
  } catch (err) {
    showToast("⚠️ 驗證連線失敗，請稍後再試");
  } finally {
    btn.disabled = false; btn.textContent = "驗證解鎖";
  }
}

function exitAdminMode() {
  adminCodeVerified = "";
  currentAdminLabel = "";
  isSuperAdmin = false;
  revealedCodeRows = {};
  document.body.classList.remove("admin-mode");
  document.getElementById("adminCodesPanel").classList.remove("open");
  showToast("已切回山友純閱讀版");
}

function toggleAdminCodesPanel() {
  const panel = document.getElementById("adminCodesPanel");
  const isOpen = panel.classList.toggle("open");
  if (isOpen && adminCodeVerified) loadAdminCodes();
}

async function loadAdminCodes() {
  const box = document.getElementById("adminCodesList");
  if (!box) return;
  box.innerHTML = `<div style="font-size:0.82rem;color:var(--text-muted);">載入驗證碼中...</div>`;
  try {
    const res = await fetch(GUIDEBOOK_CONFIG.AUTH_API_URL, {
      method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ action: "adminListCodes", adminCode: adminCodeVerified })
    });
    const result = await res.json();
    if (!result.ok) {
      box.innerHTML = `<div style="font-size:0.82rem;color:var(--danger);">讀取失敗：${escapeHTML(result.error || "")}</div>`;
      return;
    }
    if (result.currentUser) currentAdminLabel = result.currentUser;
    if (typeof result.isSuperAdmin === "boolean") isSuperAdmin = result.isSuperAdmin;
    adminCodesList = Array.isArray(result.codes) ? result.codes : [];
    if (!isSuperAdmin && currentAdminLabel) {
      adminCodesList = adminCodesList.filter(c => c.label === currentAdminLabel);
    }
    renderAdminCodes();
  } catch (err) {
    box.innerHTML = `<div style="font-size:0.82rem;color:var(--danger);">連線失敗，請稍後再試</div>`;
  }
}

function renderAdminCodes() {
  const addForm = document.getElementById("adminAddCodeForm");
  if (addForm) addForm.style.display = isSuperAdmin ? "block" : "none";
  const box = document.getElementById("adminCodesList");
  if (!box) return;
  if (!adminCodesList.length) {
    box.innerHTML = `<div style="font-size:0.82rem;color:var(--text-muted);">目前尚無驗證碼資料</div>`;
    return;
  }
  box.innerHTML = adminCodesList.map(c => {
    const safeRow = Number(c.rowIndex) || 0;
    const isRevealed = !!revealedCodeRows[safeRow];
    const displayCode = (isSuperAdmin || isRevealed) ? escapeHTML(c.code) : "•".repeat(Math.max(6, String(c.code || "").length));
    return `
      <div class="admin-item-row" style="border-left:4px solid ${c.active ? "var(--primary)" : "#94A3B8"};">
        <div>
          <strong>${escapeHTML(c.label)}</strong>
          <span style="margin-left:6px;font-size:0.75rem;color:${c.active ? "var(--primary)" : "var(--danger)"};">${c.active ? "啟用中" : "已停用"}</span>
          <div style="font-size:0.8rem;color:var(--text-muted);">驗證碼：<code>${displayCode}</code></div>
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          ${!isSuperAdmin ? `<button type="button" class="btn-sm-act" data-code-action="reveal" data-row="${safeRow}">${isRevealed ? "🙈 隱藏" : "👁️ 顯示"}</button>` : ""}
          <button type="button" class="btn-sm-act" data-code-action="edit" data-row="${safeRow}" data-label="${escapeHTML(c.label)}">✏️ 修改</button>
          ${isSuperAdmin ? `<button type="button" class="btn-sm-act" data-code-action="toggle" data-row="${safeRow}" data-active="${c.active ? "0" : "1"}">${c.active ? "⏸ 停用" : "▶ 啟用"}</button>
            <button type="button" class="btn-sm-act danger" data-code-action="delete" data-row="${safeRow}" data-label="${escapeHTML(c.label)}">🗑️</button>` : ""}
        </div>
      </div>
    `;
  }).join("");
}

async function addAdminCode() {
  const label = document.getElementById("newCodeLabel").value.trim();
  const code = document.getElementById("newCodeValue").value.trim();
  if (!label || !code) { showToast("⚠️ 請輸入幹部名稱與驗證碼！"); return; }
  try {
    const res = await fetch(GUIDEBOOK_CONFIG.AUTH_API_URL, {
      method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ action: "adminSaveCode", adminCode: adminCodeVerified, label, code })
    });
    const result = await res.json();
    if (!result.ok) { showToast("❌ " + (result.error || "新增失敗")); return; }
    document.getElementById("newCodeLabel").value = "";
    document.getElementById("newCodeValue").value = "";
    showToast("✅ 已新增幹部驗證碼！");
    await loadAdminCodes();
  } catch (err) {
    showToast("⚠️ 連線失敗，請稍後再試");
  }
}

async function editAdminCode(rowIndex, label) {
  const next = prompt(`請輸入「${label}」的新驗證碼：`);
  if (next === null) return;
  const trimmed = next.trim();
  if (!trimmed) { showToast("⚠️ 驗證碼不可空白！"); return; }
  try {
    const res = await fetch(GUIDEBOOK_CONFIG.AUTH_API_URL, {
      method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ action: "adminUpdateCode", adminCode: adminCodeVerified, rowIndex: Number(rowIndex), newCode: trimmed })
    });
    const result = await res.json();
    if (!result.ok) { showToast("❌ " + (result.error || "修改失敗")); return; }
    if (adminCodesList.find(c => Number(c.rowIndex) === Number(rowIndex) && c.code === adminCodeVerified)) {
      adminCodeVerified = trimmed;
    }
    showToast("✅ 已更新驗證碼！");
    await loadAdminCodes();
  } catch (err) {
    showToast("⚠️ 連線失敗，請稍後再試");
  }
}

async function toggleAdminCode(rowIndex, nextActive) {
  try {
    const res = await fetch(GUIDEBOOK_CONFIG.AUTH_API_URL, {
      method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ action: "adminToggleCode", adminCode: adminCodeVerified, rowIndex: Number(rowIndex), active: Boolean(nextActive) })
    });
    const result = await res.json();
    if (!result.ok) { showToast("❌ " + (result.error || "更新失敗")); return; }
    showToast(nextActive ? "✅ 已啟用該驗證碼" : "⏸ 已停用該驗證碼");
    await loadAdminCodes();
  } catch (err) {
    showToast("⚠️ 連線失敗，請稍後再試");
  }
}

async function deleteAdminCode(rowIndex, label) {
  if (!confirm(`確定刪除「${label}」的驗證碼嗎？`)) return;
  try {
    const res = await fetch(GUIDEBOOK_CONFIG.AUTH_API_URL, {
      method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ action: "adminDeleteCode", adminCode: adminCodeVerified, rowIndex: Number(rowIndex) })
    });
    const result = await res.json();
    if (!result.ok) { showToast("❌ " + (result.error || "刪除失敗")); return; }
    showToast("🗑️ 已刪除驗證碼");
    await loadAdminCodes();
  } catch (err) {
    showToast("⚠️ 連線失敗，請稍後再試");
  }
}

function showToast(msg) {
  const el = document.getElementById("toastBox");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(el._timer);
  el._timer = setTimeout(() => { el.classList.remove("show"); }, 2800);
}

document.addEventListener("DOMContentLoaded", () => {
  loadLocalMedia();
  renderFilterPills();
  renderCatalog();
  updateProgressBar(8);
  syncGuidebookDataFromCloud(true);

  const mainTitle = document.getElementById("assocMainTitle");
  if (mainTitle) {
    mainTitle.addEventListener("click", () => {
      if (document.body.classList.contains("admin-mode")) return;
      titleClickCount++;
      clearTimeout(titleClickTimer);
      titleClickTimer = setTimeout(() => { titleClickCount = 0; }, 1800);
      if (titleClickCount >= 5) {
        titleClickCount = 0;
        openAdminAuthModal();
      }
    });
  }

  document.getElementById("searchInput")?.addEventListener("input", renderCatalog);
  document.getElementById("adminCodeInput")?.addEventListener("keydown", e => {
    if (e.key === "Enter") confirmAdminAuth();
  });
  document.getElementById("lightbox")?.addEventListener("click", () => {
    document.getElementById("lightbox").classList.remove("open");
    document.getElementById("lightboxImg").src = "";
  });

  document.addEventListener("click", e => {
    const pillBtn = e.target.closest("#filterPills .pill-btn[data-cat]");
    if (pillBtn) {
      currentCategory = pillBtn.getAttribute("data-cat");
      renderFilterPills();
      renderCatalog();
      return;
    }

    const tripCard = e.target.closest("[data-open-trip]");
    if (tripCard) {
      openTrip(tripCard.getAttribute("data-open-trip"));
      return;
    }

    const lbImg = e.target.closest("[data-lightbox-src]");
    if (lbImg) {
      const safe = sanitizeHttpUrl(lbImg.getAttribute("data-lightbox-src"));
      if (safe) {
        document.getElementById("lightboxImg").src = safe;
        document.getElementById("lightbox").classList.add("open");
      }
      return;
    }

    const codeBtn = e.target.closest("[data-code-action]");
    if (codeBtn) {
      const act = codeBtn.getAttribute("data-code-action");
      const row = Number(codeBtn.getAttribute("data-row")) || 0;
      const label = codeBtn.getAttribute("data-label") || "";
      switch (act) {
        case "reveal": revealedCodeRows[row] = !revealedCodeRows[row]; renderAdminCodes(); break;
        case "edit": editAdminCode(row, label); break;
        case "toggle": toggleAdminCode(row, codeBtn.getAttribute("data-active") === "1"); break;
        case "delete": deleteAdminCode(row, label); break;
      }
      return;
    }

    const actionBtn = e.target.closest("[data-action]");
    if (actionBtn) {
      switch (actionBtn.getAttribute("data-action")) {
        case "sync-cloud": syncGuidebookDataFromCloud(false); break;
        case "toggle-codes": toggleAdminCodesPanel(); break;
        case "exit-admin": exitAdminMode(); break;
        case "add-code": addAdminCode(); break;
        case "load-codes": loadAdminCodes(); break;
        case "show-catalog": showCatalog(); break;
        case "prev-trip": navigateTrip(-1); break;
        case "next-trip": navigateTrip(1); break;
        case "open-media-modal": openMediaEditModal(); break;
        case "close-media-modal": closeMediaEditModal(); break;
        case "save-media": saveMediaData(); break;
        case "close-auth": closeAdminAuthModal(); break;
        case "confirm-auth": confirmAdminAuth(); break;
      }
    }
  });
});
