const CONFIG = {
  PORTAL_URL: "https://yongqing-tainan.github.io/yongqing-2027/",
  STATUS_API_URL: "https://script.google.com/macros/s/AKfycbxeGo_fErJw2tzomSrliyrsax2Obm1KaWzNSnIk-KSTPROEGM7A-rqhBT7fGvX1nrM7/exec",
  AUTH_API_URL: "https://script.google.com/macros/s/AKfycbwr-91obEP4nGYaxQNJdv0M0mixZwmtN8Whwv8ybeBkyoHLoVmY1SnDwL5QI9-8Ruvm4g/exec",
  L2_1_PROFILE_URL: "https://yongqing-tainan.github.io/yongqing-2027/member-profile.html",
  STORAGE_PROFILE_KEY: "yq_handbook_reg_profile_v13",
  STORAGE_SELECTED_KEY: "yq_handbook_reg_selected_v13",
  STORAGE_CADRE_STATUS_KEY: "yq_handbook_reg_cadre_v13",
  STORAGE_TRIPS_KEY: "yq_handbook_trips_data_v15"
};

const TRIP_ID_RE = /\b([RS]\d+)\b/i;

const STATUS_MAP = {
  recruiting: { label: "🟢 招募中・熱烈報名", css: "st-recruiting", lockSelect: false },
  sprint30:   { label: "🔥 已成團！衝刺30人降團費", css: "st-sprint30", lockSelect: false },
  hot:        { label: "🚀 火熱搶位中・席次有限", css: "st-hot", lockSelect: false },
  waitlist:   { label: "🟡 正取已滿・開放候補登記", css: "st-waitlist", lockSelect: false },
  full:       { label: "⛔ 已額滿截止報名", css: "st-full", lockSelect: true },
  closed:     { label: "🛑 截止報名", css: "st-closed", lockSelect: true },
  cancelled:  { label: "✖️ 本團停辦", css: "st-cancelled", lockSelect: true },
  draft:      { label: "⏳ 籌備中暫不開放", css: "st-draft", lockSelect: true }
};

const DEFAULT_TRIPS_DATA = [
  {
    id: "R01",
    dateFull: "116年1月3日 (日)｜單日行程",
    month: "1月",
    category: "百岳／高山縱走",
    tagLabel: "單日百岳",
    title: "郡大山",
    tagline: "台灣百岳 #54 號，登頂往返僅 4–5 小時、直面玉山群峰的親民百岳",
    distance: "約 7.2 公里",
    elevationGain: "+395m / -395m",
    maxAltitude: "3,265m",
    duration: "4–5 小時",
    guideName: "湯盛驊",
    guidePhone: "0919-635-826",
    feeShort: "小車 2,200 元",
    fee: "小車 2,200 元（含 200 萬元活動意外險）",
    departTime: "03:00",
    dropoff: "郡大林道 32K（望鄉工作站）",
    status: "recruiting",
    maxSeats: 16,
    currentCount: 0,
    liveNote: "親民百岳，下山有慶功宴！",
    lineGroupUrl: "",
    desc: "從郡大林道 32K 望鄉工作站起登，沿途穿梭高山箭竹林與開闊稜線，先登頂望鄉山、郡大山北峰，再順稜抵達郡大山主峰。因車程直達高海拔林道，總爬升落差不到 400 公尺，步程精簡，是百岳新手入門與健腳輕鬆收山頭的絕佳選擇。",
    history: "郡大林道曾是台灣三大林場之一「巒大山林場」的運材要道，見證日治與戰後伐木歷史；山下的信義鄉望鄉部落為布農族聚集地，傳統上視郡大山與玉山群峰為神聖山域。",
    scenery: "擁有「玉山群峰最佳天然觀景台」美譽！登頂可零死角遠眺玉山主峰、北峰、東峰與馬博拉斯橫斷稜線；冬季天候穩定時雲海翻騰、展望極佳，若逢寒流還有機會遇見霧淞或殘雪。",
    terrainTip: "郡大林道顛簸搖晃，易暈車者請務必提前服用暈車藥。步道全程無水源，請自備充足飲水；稜線風大且箭竹易濕，請備妥防風防水外套、保暖帽、手套及頭燈。"
  },
  {
    id: "R02",
    dateFull: "116年1月17日 (日)｜單日行程",
    month: "1月",
    category: "中級山／健腳縱走",
    tagLabel: "南部小百岳",
    title: "力里山",
    tagline: "屏東春日鄉經典熱門中級山，林蔭寬大、展望屏東海線的療癒步道",
    distance: "約 6.5 公里",
    elevationGain: "+520m / -520m",
    maxAltitude: "1,170m",
    duration: "3.5–4 小時",
    guideName: "莊志乾",
    guidePhone: "0939-938-955",
    feeShort: "大巴 550 元",
    fee: "大巴 550 元（含 200 萬元活動意外險）",
    departTime: "06:00",
    dropoff: "屏東春日鄉力里部落",
    status: "sprint30",
    maxSeats: 43,
    currentCount: 0,
    liveNote: "已達20人成團！衝刺30人車上再退差額！",
    lineGroupUrl: "",
    desc: "力里山位於屏東縣春日鄉，步道結合寬闊水泥農路與原始泥土樹根山徑，前段緩坡熱身，後段切入林蔭濃密的稜線，沿途設有休憩涼亭與平台，坡度適中、路線清晰，非常適合假日練腳力與隊員交流。",
    history: "力里山一帶為排灣族力里部落（Ljaljiq）傳統領域，早期亦是「浸水營古道」周邊支線與族人狩獵往來的重要山徑；三角點一旁的舊石板駁坎遺址，仍留存著昔日山林生活的足跡。",
    scenery: "沿途視野隨海拔逐漸開展，天氣晴朗時可西眺屏東平原、台灣海峽與小琉球，南望枋寮海岸線；冬季氣溫涼爽乾爽，少了夏季蚊蟲與酷熱，走起來格外舒暢。",
    terrainTip: "前段林道與後段樹根路遇雨易滑，建議穿著抓地力佳的登山鞋並攜帶登山杖。中段以上樹蔭茂密，請備齊飲水與行動糧。"
  },
  {
    id: "R03",
    dateFull: "116年1月24日 (日)｜單日行程",
    month: "1月",
    category: "中級山／健腳縱走",
    tagLabel: "排灣古道秘境",
    title: "田良井山",
    tagline: "走讀屏東三地門舊達來排灣石板屋遺址，探訪雲霧繚繞的原始中級山",
    distance: "約 9.5 公里",
    elevationGain: "+780m / -780m",
    maxAltitude: "1,367m",
    duration: "5–6 小時",
    guideName: "黃培馨",
    guidePhone: "0915-981-077",
    feeShort: "大巴 550 元",
    fee: "大巴 550 元（含 200 萬元活動意外險）",
    departTime: "05:00",
    dropoff: "舊達來部落（達來吊橋）",
    status: "recruiting",
    maxSeats: 43,
    currentCount: 0,
    liveNote: "",
    lineGroupUrl: "",
    desc: "從屏東三地門達來吊橋附近出發，經由排灣族舊達來部落古道逐步爬升至田良井山三角點。沿途穿梭於低海拔闊葉林與中海拔原始雜木林，兼具人文探索與中級山練腳力的雙重魅力。",
    history: "舊達來（Tjalavai）是排灣族保存相當完整的古老石板屋聚落遺址，歷經遷村後仍留存頭目家屋、石板牆垣與穀倉遺跡；山名「田良井」據傳源自早期開墾與部落領域地名，極具南台灣原民歷史價值。",
    scenery: "起登段可欣賞隘寮北溪壯闊河谷與達來吊橋，進入中海拔林道後苔蘚蕨類豐茂、氣氛靜謐，稜線缺口處可遠眺井步山、霧頭山與南大武山連峰。",
    terrainTip: "屬於中級山中長程路線，部分路段為原始泥土與落葉陡坡，需具備基礎體能。請攜帶足夠飲水、手套與雨衣，切勿隨意觸碰或破壞石板屋遺址。"
  },
  {
    id: "R04",
    dateFull: "116年2月14日 (日)｜單日行程",
    month: "2月",
    category: "中級山／健腳縱走",
    tagLabel: "經典稜線縱走",
    title: "烏山大縱走",
    tagline: "台南與高雄交界經典界稜，坐擁南化水庫湖光山色與無敵稜線展望",
    distance: "約 12.0 公里",
    elevationGain: "+850m / -850m",
    maxAltitude: "730m",
    duration: "5.5–6.5 小時",
    guideName: "沈良世",
    guidePhone: "0919-115-009",
    feeShort: "大巴 500 元",
    fee: "大巴 500 元（含 200 萬元活動意外險）",
    departTime: "06:00",
    dropoff: "南化烏山登山口",
    status: "recruiting",
    maxSeats: 43,
    currentCount: 0,
    liveNote: "",
    lineGroupUrl: "",
    desc: "串聯台南南化與高雄內門／杉林交界的烏山稜線，途經烏山（小百岳）、竹子尖、噍吧哖古戰場周邊高點與稜線觀景台，全線沿著山脊起起伏伏，是台南在地山友最經典的團練縱走路線。",
    history: "烏山鄰近「噍吧哖事件」（西來庵事件）歷史場域，日治時期山區曾為重要防線與居民避居之所；稜線下方的紫竹寺與厚德紫竹寺信仰圈，亦見證了台南、高雄交界數百年的開發與信仰脈絡。",
    scenery: "全線展望極為開闊！西側可俯瞰波光粼粼的南化水庫與嘉南平原，東側遠眺高雄內門惡地與中央山脈南段群峰；二月中旬氣候涼爽，早春山櫻與九重吹點綴林間，景色宜人。",
    terrainTip: "沿稜上下起伏較多、暴露感與日照段較長，建議備足 2,000cc 以上飲水、防曬帽子與電解質補充品，並搭配登山杖減輕下坡膝蓋負擔。"
  },
  {
    id: "R05",
    dateFull: "116年2月21日 (日)｜單日行程",
    month: "2月",
    category: "中級山／健腳縱走",
    tagLabel: "南台灣健腳經典",
    title: "棚集、久保山（棚久久縱走）",
    tagline: "屏東來義丹林至白鷺社經典大縱走，挑戰高落差稜線與排灣歷史古社",
    distance: "約 19.5 公里",
    elevationGain: "+1,350m / -1,350m",
    maxAltitude: "1,490m",
    duration: "7.5–8.5 小時",
    guideName: "莊志乾",
    guidePhone: "0939-938-955",
    feeShort: "大巴 550 元",
    fee: "大巴 550 元（含 200 萬元活動意外險）",
    departTime: "05:00",
    dropoff: "屏東來義丹林村登山口",
    status: "hot",
    maxSeats: 43,
    currentCount: 0,
    liveNote: "大巴席位火熱報名中！",
    lineGroupUrl: "",
    desc: "屏東來義鄉最具代表性的健腳級大縱走！從熱門小百岳棚集山一路向東推進至久保山，串聯丹林、久集與白鷺社方向，距離將近 20 公里、累計爬升逾 1,300 公尺，是進階山友與百岳行前測試體能的絕佳試金石。",
    history: "棚集山與久保山一帶為排灣族舊社與狩獵古道交織地帶，山腳下的丹林部落與白鷺部落保存著深厚的排灣文化；沿途老樹盤根與駁坎遺跡，訴說著百餘年來人與山林共生的故事。",
    scenery: "前段棚集山三角點與觀景台可飽覽屏東平原與來義溪谷，進入中後段久保山稜線後人煙稀少，轉為如夢似幻的原始檜木、杜鵑與雲霧蕨類森林，極具秘境感。",
    terrainTip: "屬於長距離、高落差健腳路線，請評估自身體能後報名。務必攜帶頭燈（防摸黑）、充足行動水與高熱量行動糧、手套及雨具，並配合嚮導設定之撤退時間。"
  },
  {
    id: "R06",
    dateFull: "116年2月24日 (三)｜春酒團",
    month: "2月",
    category: "入門郊山／聯誼",
    tagLabel: "新春春酒聯誼",
    title: "白馬亭【春酒】",
    tagline: "輕鬆登頂曾文水庫制高點白馬亭，賞湖光山色後歡聚新春春酒團拜",
    distance: "約 3.2 公里",
    elevationGain: "+210m / -210m",
    maxAltitude: "750m",
    duration: "1–1.5 小時",
    guideName: "沈良世",
    guidePhone: "0919-115-009",
    feeShort: "大巴 800 元",
    fee: "大巴 800 元（含春酒餐費與 200 萬意外險）",
    departTime: "06:00",
    dropoff: "嘉義大埔台3線",
    status: "sprint30",
    maxSeats: 43,
    currentCount: 0,
    liveNote: "新春團拜春酒盛會，名額搶手中！",
    lineGroupUrl: "",
    desc: "永青山岳協會一年一度的新春聯誼重頭戲！上午輕鬆散步登上曾文水庫旁制高點「白馬亭」活絡筋骨、拍新春大合照，中午前往在地餐廳舉行熱鬧溫馨的春酒團拜餐敘，新舊山友同歡，非常歡迎攜伴參加。",
    history: "白馬亭位於嘉義大埔與台南楠西交界山區，相傳曾有白馬出沒於此山頭而得名；緊鄰的曾文水庫於 1973 年竣工，為全台蓄水量最大的水庫，是嘉南地區百年水利開發的重要里程碑。",
    scenery: "站在白馬亭觀景台可 270 度俯瞰曾文水庫宛如翡翠般的湖灣、群島與大埔鄉景致，同時也是飛行傘愛好者夢寐以求的起飛場，視野遼闊令人心曠神怡。",
    terrainTip: "屬於老少咸宜的輕鬆級路線，穿一般好走的運動鞋或健行鞋即可；請記得帶保暖外套（亭頂風較大）、飲水及愉快的心情來吃春酒！"
  },
  {
    id: "R07",
    dateFull: "116年3月7日 (日)｜單日百岳",
    month: "3月",
    category: "百岳／高山縱走",
    tagLabel: "單日百岳挑戰",
    title: "玉山前峰",
    tagline: "攀越玉山經典高山石瀑，一日完登前五峰首座百岳、直面玉山主北",
    distance: "約 7.0 公里",
    elevationGain: "+630m / -630m",
    maxAltitude: "3,239m",
    duration: "5–6 小時",
    guideName: "黃培馨",
    guidePhone: "0915-981-077",
    feeShort: "大巴 750 元",
    fee: "大巴 750 元（含 200 萬意外險，不含接駁車）",
    departTime: "04:30",
    dropoff: "塔塔加登山口",
    status: "recruiting",
    maxSeats: 43,
    currentCount: 0,
    liveNote: "須提前申請玉山國家公園入園證！",
    lineGroupUrl: "",
    desc: "玉山前峰為玉山群峰最易親近的百岳之一，從塔塔加登山口起登，經孟祿亭至前峰叉路口（2.7K），再直上最富挑戰性的 800 公尺高山石瀑陡坡。全線指標明確，非常適合體驗高山岩坡攀登樂趣。",
    history: "玉山前峰在日治時期稱為「前山」，與主峰、西峰並列早期台灣山岳登攀史上的重要路線；鄰近的孟祿亭則是為紀念 1952 年於此墜崖的美國稅務顧問孟祿先生而設。",
    scenery: "登頂後擁有極佳的 360 度展望！向東可直面玉山主峰、北峰、西峰雄姿，向西俯瞰阿里山山脈與塔塔加鞍部；三月清晨常有壯觀雲海與冷杉霧靄交織。",
    terrainTip: "最後 800 公尺石瀑區巨石林立、需手腳並用，建議攜帶止滑手套並將登山杖收妥。須提前申請入園證，且塔塔加早晚氣溫低，務必備妥保暖層與頭燈。"
  },
  {
    id: "R08",
    dateFull: "116年3月14日(六)–15日(日)｜2日",
    month: "3月",
    category: "百岳／高山縱走",
    tagLabel: "五嶽百岳・免揹協作",
    title: "北大武山",
    tagline: "南台灣五嶽之首、魯凱與排灣聖山，朝聖絕美雲海、鐵杉林與日出晚霞",
    distance: "約 18.0 公里",
    elevationGain: "+1,540m / -1,540m",
    maxAltitude: "3,092m",
    duration: "2 天 1 夜",
    guideName: "莊志乾",
    guidePhone: "0939-938-955",
    feeShort: "均攤",
    fee: "依實際車資、協作與山屋均攤",
    departTime: "小群通知",
    dropoff: "屏東泰武新登山口",
    status: "recruiting",
    maxSeats: 16,
    currentCount: 0,
    liveNote: "免揹公糧睡袋，輕鬆朝聖南台灣聖山！",
    lineGroupUrl: "",
    desc: "北大武山為中央山脈南段最高峰，也是台灣「五嶽」中唯一位於南台灣的百岳。本團規劃 2 天 1 夜並搭配免揹公糧睡袋協作，第一天入住檜谷山莊，第二天輕裝攻頂北大武山主峰，大幅減輕負重壓力。",
    history: "北大武山是屏東排灣族與魯凱族共同的聖山（Kavulungan），相傳為祖靈歸宿之地；稜線上的「大武祠」遺址則為日治時期所建，見證台灣高山祭祀與攀登的百年歷史。",
    scenery: "擁有「台灣最美鐵杉林」與「雲海故鄉」美譽！喜多麗斷崖（3.8K）是賞夕陽與翻騰雲海的絕世景點，稜線兩側蒼勁扭曲的鐵杉與高砂義勇軍紀念碑周邊景色更令人屏息。",
    terrainTip: "次日登頂往返約 10 公里、需摸黑起登且多拉繩樹根陡坡，對體能有一定要求。請務必攜帶頭燈（備妥電池）、保暖羽絨衣、防水雨衣褲與足夠行動水。"
  },
  {
    id: "R09",
    dateFull: "116年3月21日 (日)｜A/B雙線",
    month: "3月",
    category: "中級山／健腳縱走",
    tagLabel: "三座小百岳集章",
    title: "雲嘉 13 連峰（A/B雙線）",
    tagline: "漫步雲林古坑與嘉義梅山茶園竹林，A 線健腳連峰、B 線輕鬆賞景雙軌並行",
    distance: "A 13.5K / B 6K",
    elevationGain: "A +920m / B +400m",
    maxAltitude: "1,305m",
    duration: "4–6.5 小時",
    guideName: "沈良世",
    guidePhone: "0919-115-009",
    feeShort: "大巴 600 元",
    fee: "大巴 600 元（含 200 萬元活動意外險）",
    departTime: "05:00",
    dropoff: "雲林古坑華山登山口",
    status: "recruiting",
    maxSeats: 43,
    currentCount: 0,
    liveNote: "A/B 雙線並行，新手健腳都能玩！",
    lineGroupUrl: "",
    desc: "串聯雲林古坑華山與嘉義梅山太平地區的經典茶園連峰路線！本團貼心規劃 A/B 雙線：A 線健腳組挑戰大尖山、二尖山、馬鞍山、梨子腳山等 13 連峰；B 線輕鬆組漫步茶園木棧道與竹林步道，全員皆能盡興。",
    history: "沿線是早期雲林與嘉義山區居民挑運茶葉、竹筍與山產的「挑夫古道」與商路；大尖山更是早年地方重要界標，見證了阿里山系西麓茶產業與咖啡聚落的百年興衰。",
    scenery: "層層疊疊的高山烏龍茶園順著山勢鋪展，搭配翠綠孟宗竹林隧道與遼闊的稜線木棧道；天氣清朗時可一路遠眺嘉南平原、雲林海線與玉山群峰剪影，是攝影與打卡勝地。",
    terrainTip: "A 線全程階梯與坡道起伏較大，B 線平緩好走；兩線皆請做好防曬與補水準備，建議攜帶登山杖保護膝蓋並備妥輕便雨具。"
  },
  {
    id: "R10",
    dateFull: "116年3月28日 (日)｜單日小車",
    month: "3月",
    category: "中級山／健腳縱走",
    tagLabel: "北台灣魔幻森林",
    title: "南插天山",
    tagline: "深入插天山自然保留區，探訪如電影般的巨木群與雲霧苔蘚原始森林",
    distance: "約 11.5 公里",
    elevationGain: "+1,150m / -1,150m",
    maxAltitude: "1,907m",
    duration: "7–8 小時",
    guideName: "聶足銀",
    guidePhone: "0980-336-200",
    feeShort: "小車 1,500 元",
    fee: "小車 1,500 元（含 200 萬元活動意外險）",
    departTime: "03:00",
    dropoff: "桃園復興小烏來登山口",
    status: "recruiting",
    maxSeats: 8,
    currentCount: 0,
    liveNote: "9人座小車限額 8 位，欲報從速！",
    lineGroupUrl: "",
    desc: "與北插天山齊名的北台灣經典中級山！從桃園復興區小烏來起登，需涉過宇內溪支流，隨後一路在盤根錯節的原始樹根、苔蘚與陡峭山徑中拉繩上攀，極具探險與挑戰樂趣。",
    history: "南插天山屬於「插天山自然保留區」，是台灣珍貴的水青岡（台灣山毛櫸）與紅檜原始林棲地；山區早期為泰雅族大嵙崁群的傳統獵場與遷徙通道。",
    scenery: "擁有宛如《魔法公主》般的原始魔幻森林景緻！千年巨木群、覆滿青苔的倒木與清澈溪谷交錯，春季若逢天候合宜，還能在稜線上遇見粉嫩盛開的台灣杜鵑與森氏杜鵑。",
    terrainTip: "須過溪且後半段陡上拉繩、泥濘濕滑，體能與裝備要求較高。建議穿著高統雨鞋或防水登山鞋（並備溯溪鞋/備用襪），務必攜帶頭燈、止滑手套與防寒雨衣。"
  },
  {
    id: "R11",
    dateFull: "116年4月2日(四)–6日(一)｜5天",
    month: "4月",
    category: "百岳／高山縱走",
    tagLabel: "五座百岳・高山草原",
    title: "能高安東軍縱走",
    tagline: "清明連假 5 天旗艦縱走，漫步黃金高山大草原、邂逅野放台灣水鹿群",
    distance: "約 46.0 公里",
    elevationGain: "+3,100m / -3,100m",
    maxAltitude: "3,349m",
    duration: "5 天 4 夜",
    guideName: "湯盛驊",
    guidePhone: "0919-635-826",
    feeShort: "均攤",
    fee: "依實際車資與保險均攤（全自理）",
    departTime: "小群通知",
    dropoff: "屯原登山口進 → 奧萬大出",
    status: "recruiting",
    maxSeats: 12,
    currentCount: 0,
    liveNote: "全自理旗艦縱走，需具多日重裝經驗！",
    lineGroupUrl: "",
    desc: "台灣最夢幻的百岳縱走路線之一！利用清明連假 5 天時間，由能高越嶺西段（屯原）進入，一次完登能高主峰、能高南峰、光頭山、白石山、安東軍山五座百岳，再由奧萬大森林遊樂區出山。",
    history: "能高越嶺古道原為賽德克族與太魯閣族的東西遷徙古道，日治時期開闢為警備道路，戰後更架設「光被八表」紀念碑與東西高壓輸電線，寫下台灣電力史上「將東部電力送往西部」的壯舉。",
    scenery: "擁有台灣最柔美的連續高山大草原與璀璨高山湖泊（台灣池、白石池、萬里池、屯鹿池）！夜晚帳篷周邊常有成群的台灣水鹿悠然覓食，堪稱一生必訪的絕美高山畫卷。",
    terrainTip: "本團為全自理重裝長程縱走，每日步行距離長且無山屋（全程紮營）。報名隊員須具備良好多日重裝經驗、完整禦寒與露營裝備，並配合行前負重訓練與裝備檢查。"
  },
  {
    id: "R12",
    dateFull: "116年4月9日(五)–11日(日)｜3天",
    month: "4月",
    category: "百岳／高山縱走",
    tagLabel: "四座百岳・免揹協作",
    title: "武陵四秀",
    tagline: "三天一次完登品田、池有、桃山、喀拉業，挑戰經典品田斷崖與名樹景致",
    distance: "約 23.0 公里",
    elevationGain: "+2,150m / -2,150m",
    maxAltitude: "3,524m",
    duration: "3 天 2 夜",
    guideName: "聶足銀",
    guidePhone: "0980-336-200",
    feeShort: "均攤",
    fee: "依實際車資、協作與山屋均攤",
    departTime: "小群通知",
    dropoff: "武陵農場",
    status: "recruiting",
    maxSeats: 12,
    currentCount: 0,
    liveNote: "免揹公糧睡袋，住宿新達／桃山山屋！",
    lineGroupUrl: "",
    desc: "雪霸國家公園最具代表性的四座百岳連走：「品田山、池有山、桃山、喀拉業山」並稱武陵四秀。本團搭配免揹公糧睡袋協作，三天兩夜穩健推進，讓隊員專注於攀登與欣賞聖稜線的壯麗風光。",
    history: "四秀之一的品田山為十峻之一，褶皺岩壁見證台灣造山運動的鬼斧神工；喀拉業山（Karahe）名自泰雅語，武陵山區更是七家灣溪櫻花鉤吻鮭的珍貴故鄉。",
    scenery: "沿途可近距離仰望壯闊如牆的「雪山聖稜線」與大霸尖山！池有名樹的迎風蒼勁姿態、品田山驚險壯觀的 V 型褶皺斷崖、以及桃山絕美雲海日出，處處皆是經典明信片畫面。",
    terrainTip: "武陵四秀陡上陡下極具挑戰性，品田前峰 V 型斷崖須拉繩攀降、不可大意。須提前抽籤申請山屋與入園證，請自備頭燈、止滑手套與禦寒衣物。"
  },
  {
    id: "R13",
    dateFull: "116年4月18日 (日)｜單日大巴",
    month: "4月",
    category: "中級山／健腳縱走",
    tagLabel: "嘉義綠色長城",
    title: "凍仔頂縱走崁頭山",
    tagline: "大埔至東山仙公廟經典綠色長城，走過茶園瘦稜、竹林與百年宗教聖地",
    distance: "約 11.0 公里",
    elevationGain: "+680m / -680m",
    maxAltitude: "1,180m",
    duration: "5–6 小時",
    guideName: "湯盛驊",
    guidePhone: "0919-635-826",
    feeShort: "大巴 550 元",
    fee: "大巴 550 元（含 200 萬元活動意外險）",
    departTime: "05:00",
    dropoff: "嘉義大埔登山口",
    status: "recruiting",
    maxSeats: 43,
    currentCount: 0,
    liveNote: "",
    lineGroupUrl: "",
    desc: "串聯嘉義大埔凍仔頂山與台南東山小百岳崁頭山的經典縱走，被山友譽為「綠色長城」。沿線從翠綠茶園稜線切入鬱鬱蔥蔥的孟宗竹林與原始林道，最後抵達香火鼎盛的崁頭山孚佑宮（仙公廟）圓滿收官。",
    history: "崁頭山為台南東山著名的宗教與登山聖地，孚佑宮（仙公廟）主祀呂洞賓，創建至今歷史悠久，早期是嘉義大埔與台南東山兩地居民翻山越嶺、趕集參拜的重要生活廊道。",
    scenery: "沿途視野交替於遼闊的曾文水庫湖景、奇特的「情人石／乾坤石」巨岩地景，以及層層疊疊的茶園竹海之間；四月中旬春意正濃，滿山翠綠非常賞心悅目。",
    terrainTip: "屬於中長程稜線縱走，部分瘦稜與竹林坡段較窄且落葉易滑，建議穿著抓地力佳的登山鞋並使用登山杖，下山後可在仙公廟周邊稍作休息補給。"
  },
  {
    id: "R14",
    dateFull: "116年4月24日(六)–26日(一)｜3天",
    month: "4月",
    category: "百岳／高山縱走",
    tagLabel: "雙小百岳＋翠峰山莊",
    title: "宜蘭小百岳＆太平山見晴古道三日遊",
    tagline: "入住全台最難訂翠峰山莊！漫步全球最美見晴古道、晨賞翠峰湖雲海日出",
    distance: "每日 4–6K",
    elevationGain: "每日 +300~500m",
    maxAltitude: "2,352m",
    duration: "3 天 2 夜",
    guideName: "聶足銀",
    guidePhone: "0980-336-200",
    feeShort: "均攤",
    fee: "依實際車資、住宿與餐費均攤",
    departTime: "小群通知",
    dropoff: "宜蘭太平山國家森林遊樂區",
    status: "hot",
    maxSeats: 18,
    currentCount: 0,
    liveNote: "重磅入住翠峰山莊，席次極度搶手！",
    lineGroupUrl: "",
    desc: "兼具森林療癒、小百岳集章與頂級住宿的夢幻三日行程！規劃走訪宜蘭特色小百岳、太平山鐵杉林自然步道、望洋山日出步道與見晴懷古步道，並重磅入住一房難求的「翠峰山莊」，步調悠閒舒適。",
    history: "太平山曾是台灣三大林場之一，見晴懷古步道即由昔日運材的「見晴線運材軌道」整建而成；沿途留存的木馬道、舊鐵軌與轉轍器，靜靜訴說著台灣百年林業的輝煌歲月。",
    scenery: "見晴懷古步道曾被外媒評選為「全球最美 28 條小路」之一，苔蘚鐵軌隱沒在雲霧檜木林間如夢似幻；清晨在全台最大高山湖泊「翠峰湖」畔迎接金色日出與薄霧，美得令人屏息。",
    terrainTip: "太平山與翠峰湖海拔約 1,900–2,000 公尺，早晚氣溫偏低且常有霧雨，請務必攜帶保暖外套、雨具、輕便健行鞋與個人盥洗用品，享受一趟慢活森林假期。"
  },
  {
    id: "R15",
    dateFull: "116年4月30日(五)–5月4日(二)｜5天",
    month: "4月",
    category: "百岳／高山縱走",
    tagLabel: "雪霸經典縱走",
    title: "雪山西稜",
    tagline: "橫越雪霸最壯麗的五日縱走，造訪雪山主峰、翠池玉山圓柏與絕美高山大稜",
    distance: "約 42.0 公里",
    elevationGain: "+3,200m / -3,200m",
    maxAltitude: "3,886m",
    duration: "5 天 4 夜",
    guideName: "湯盛驊",
    guidePhone: "0919-635-826",
    feeShort: "均攤",
    fee: "依實際車資與保險均攤",
    departTime: "小群通知",
    dropoff: "武陵農場進 → 大雪山林道出",
    status: "recruiting",
    maxSeats: 12,
    currentCount: 0,
    liveNote: "須提早申請雪霸入園證與山屋！",
    lineGroupUrl: "",
    desc: "台灣百岳縱走中的經典進階路線！由武陵農場起登，經雪山東峰、雪山主峰、下切全台最高湖泊翠池，再沿著漫長壯闊的西稜線一路翻越火石山、頭鷹山、大雪山、中雪山，最終由大雪山 230 林道圓滿下山。",
    history: "雪山西稜一帶為泰雅族傳統聖域，早期「230 林道」則是大雪山林場伐木開發的重要運材動線；雪山圈谷更是台灣冰河時期遺留下來的珍貴冰斗地形，極具地質與歷史研究價值。",
    scenery: "從雪山圈谷雄偉的冰河遺跡，到翠池畔千姿百態、樹齡上千年的「玉山圓柏純林」，再到西稜上廣袤的金色箭竹大草原與聖稜線背影，五天景色層次豐富、毫無冷場。",
    terrainTip: "屬於高難度重裝長程縱走，230 林道崩塌地形多、部分路段無水且日夜溫差極大。報名隊員須具多日百岳重裝經驗與良好體能，並須配合提早申請雪霸國家公園入園證。"
  }
];

let TRIPS_DATA = loadSavedTrips();
let currentCatFilter = "ALL";
let currentDetailIndex = 0;
let selectedTripIds = [];
let titleClickCount = 0;
let titleClickTimer = null;
let adminCodeVerified = "";
let currentAdminLabel = "";
let isSuperAdmin = false;
let revealedCodeRows = {};
let adminCodesList = [];
let isSubmitting = false;
let isReceiptShowing = false;
let myTripStatusMap = {};
let myStatusCheckedName = "";
let bulkImportRows = [];

function loadSavedTrips() {
  try {
    const raw = localStorage.getItem(CONFIG.STORAGE_TRIPS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch (e) {}
  return JSON.parse(JSON.stringify(DEFAULT_TRIPS_DATA));
}

function saveTripsData() {
  localStorage.setItem(CONFIG.STORAGE_TRIPS_KEY, JSON.stringify(TRIPS_DATA));
}

function isCadreModeActive() {
  return document.body.classList.contains("cadre-mode");
}

function getVisibleTrips(list) {
  return isCadreModeActive() ? list : list.filter(t => getEffectiveStatusKey(t) !== "draft");
}

function renderCategoryFilters() {
  const visible = getVisibleTrips(TRIPS_DATA);
  const cats = ["ALL", "EXTRA", "入門郊山／聯誼", "中級山／健腳縱走", "百岳／高山縱走"];
  document.getElementById("catFilters").innerHTML = cats.map(c => {
    let count = 0;
    let label = "";
    if (c === "ALL") {
      count = visible.length;
      label = `全部活動 (${count})`;
    } else if (c === "EXTRA") {
      count = visible.filter(t => Boolean(t.isExtra || String(t.id).startsWith("S"))).length;
      label = `臨時加開 (${count})`;
    } else {
      count = visible.filter(t => t.category === c).length;
      label = `${c} (${count})`;
    }
    return `<button type="button" class="filter-pill ${currentCatFilter === c ? "active" : ""}" data-cat="${escapeHTML(c)}">${escapeHTML(label)}</button>`;
  }).join("");
}

function getEffectiveStatusKey(trip) {
  const rawKey = String(trip.status || "recruiting").replace(/[\u200B-\u200D\uFEFF]/g, "").trim().toLowerCase();
  if (["full", "closed", "cancelled", "draft"].includes(rawKey)) return rawKey;
  if (rawKey === "waitlist" || (Number(trip.maxSeats) > 0 && Number(trip.currentCount) >= Number(trip.maxSeats))) return "waitlist";
  return STATUS_MAP[rawKey] ? rawKey : "recruiting";
}

function sanitizeRemoteLiveNote(val) {
  const s = String(val || "").trim();
  return (!s || STATUS_MAP[s.toLowerCase()]) ? "" : s;
}

function sanitizeRemoteLineUrl(val) {
  const s = String(val || "").trim();
  return /^https?:\/\//i.test(s) ? s : "";
}

function syncRemoteStatus() {
  if (!CONFIG.STATUS_API_URL) return;
  fetch(CONFIG.STATUS_API_URL + "?t=" + Date.now(), { cache: "no-store" })
    .then(res => res.json())
    .then(remoteMap => {
      // 1. 以 id 去重合併遠端 ExtraTrips（_extraTrips），避免與 DEFAULT_TRIPS_DATA 或舊快取重複
      const extraTrips = Array.isArray(remoteMap._extraTrips) ? remoteMap._extraTrips : [];
      const extraIdsMap = (remoteMap._extraIds && typeof remoteMap._extraIds === "object") ? remoteMap._extraIds : {};
      const tripMap = new Map();

      DEFAULT_TRIPS_DATA.forEach(t => {
        const id = String(t.id || "").trim().toUpperCase();
        if (id) tripMap.set(id, { ...t, id });
      });

      TRIPS_DATA.forEach(t => {
        const id = String(t.id || "").trim().toUpperCase();
        if (id && tripMap.has(id)) {
          tripMap.set(id, { ...tripMap.get(id), ...t, id });
        }
      });

      const extraIdSet = new Set();
      extraTrips.forEach(ext => {
        const id = String(ext.id || "").trim().toUpperCase();
        if (!id || !ext.title) return;
        extraIdSet.add(id);
        tripMap.set(id, {
          ...ext,
          id,
          isExtra: true,
          tagLabel: ext.tagLabel || "臨時加開"
        });
      });

      TRIPS_DATA = Array.from(tripMap.values());

      // 2. 套用 Status 分頁即時狀態與人數（ExtraTrips 管理的行程以 ExtraTrips 的 status / maxSeats 為準，僅補 currentCount 與 lineGroupUrl）
      TRIPS_DATA.forEach(t => {
        const id = String(t.id || "").trim().toUpperCase();
        const r = remoteMap[id];
        if (!r || Array.isArray(r)) return;
        const isExtraManaged = Boolean(t.isExtra || extraIdSet.has(id) || extraIdsMap[id]);
        if (!isExtraManaged) {
          const rawSt = String(r.status || "").trim().toLowerCase();
          if (rawSt && STATUS_MAP[rawSt]) t.status = rawSt;
          if (r.liveNote !== undefined) t.liveNote = sanitizeRemoteLiveNote(r.liveNote);
          if (r.maxSeats !== undefined && r.maxSeats !== "") t.maxSeats = Math.max(1, Number(r.maxSeats) || t.maxSeats || 43);
        }
        if (r.lineGroupUrl !== undefined) t.lineGroupUrl = sanitizeRemoteLineUrl(r.lineGroupUrl) || t.lineGroupUrl || "";
        if (r.currentCount !== undefined) t.currentCount = Math.max(0, Number(r.currentCount) || 0);
      });

      saveTripsData();
      renderCategoryFilters();
      renderTocList();
    })
    .catch(() => {});
}

function loadCadreStatusOverrides() {
  try {
    const overrides = JSON.parse(localStorage.getItem(CONFIG.STORAGE_CADRE_STATUS_KEY) || "{}");
    TRIPS_DATA.forEach(t => {
      const o = overrides[t.id];
      if (!o) return;
      t.status = o.status || t.status;
      if (o.liveNote !== undefined) t.liveNote = o.liveNote;
      if (o.lineGroupUrl !== undefined) t.lineGroupUrl = o.lineGroupUrl;
      if (o.maxSeats !== undefined) t.maxSeats = Math.max(1, Number(o.maxSeats) || t.maxSeats || 43);
    });
  } catch (e) {}
}

function saveCadreStatusOverrides() {
  const map = {};
  TRIPS_DATA.forEach(t => {
    map[t.id] = { status: t.status, maxSeats: t.maxSeats, liveNote: t.liveNote, lineGroupUrl: t.lineGroupUrl };
  });
  localStorage.setItem(CONFIG.STORAGE_CADRE_STATUS_KEY, JSON.stringify(map));
  saveTripsData();
}

function loadProfileDraft() {
  try {
    const p = JSON.parse(localStorage.getItem(CONFIG.STORAGE_PROFILE_KEY) || "{}");
    document.getElementById("regName").value = p.name || "";
    document.getElementById("regPhone").value = p.phone || "";
    document.getElementById("regEmail").value = p.email || "";
    document.getElementById("regNote").value = p.note || "";
    const quickNameEl = document.getElementById("quickCheckName");
    const quickContactEl = document.getElementById("quickCheckContact");
    if (quickNameEl) quickNameEl.value = p.name || "";
    if (quickContactEl) quickContactEl.value = p.phone || p.email || "";
    selectedTripIds = JSON.parse(localStorage.getItem(CONFIG.STORAGE_SELECTED_KEY) || "[]");
  } catch (e) {}
}

function saveProfileDraft() {
  localStorage.setItem(CONFIG.STORAGE_PROFILE_KEY, JSON.stringify({
    name: document.getElementById("regName").value.trim(),
    phone: document.getElementById("regPhone").value.trim(),
    email: document.getElementById("regEmail").value.trim(),
    note: document.getElementById("regNote").value.trim()
  }));
}

function saveSelectedTrips() {
  localStorage.setItem(CONFIG.STORAGE_SELECTED_KEY, JSON.stringify(selectedTripIds));
}

function goToL2Profile() {
  saveSelectedTrips();
  window.location.href = CONFIG.L2_1_PROFILE_URL;
}

function showQuickSubmitArea() {
  document.getElementById("quickSubmitArea").style.display = "block";
}

function setCatFilter(cat, btn) {
  currentCatFilter = cat;
  document.querySelectorAll("#catFilters .filter-pill").forEach(c => c.classList.remove("active"));
  if (btn) btn.classList.add("active");
  renderTocList();
}

function setupFooterScrollObserver() {
  const target = document.getElementById("memberProfileSection");
  const footer = document.getElementById("stickyFooter");
  if (!target || !footer || !("IntersectionObserver" in window)) return;
  new IntersectionObserver(entries => entries.forEach(e => footer.classList.toggle("hidden-by-scroll", e.isIntersecting || isReceiptShowing)), { threshold: 0.1 }).observe(target);
}

function scrollToProfileSection() {
  document.getElementById("memberProfileSection")?.scrollIntoView({ behavior: "smooth" });
}

function renderTocList() {
  const kw = (document.getElementById("searchInput").value || "").trim().toLowerCase();
  const visible = getVisibleTrips(TRIPS_DATA);
  const filtered = visible.filter(t => {
    const isExtra = Boolean(t.isExtra || String(t.id).startsWith("S"));
    const matchCat = currentCatFilter === "ALL" || (currentCatFilter === "EXTRA" ? isExtra : t.category === currentCatFilter);
    const matchKw = !kw || [t.id, t.title, t.guideName, t.dateFull, t.tagline].some(v => String(v || "").toLowerCase().includes(kw));
    return matchCat && matchKw;
  });

  document.getElementById("tocListContainer").innerHTML = filtered.map(trip => {
    const stKey = getEffectiveStatusKey(trip);
    const st = STATUS_MAP[stKey] || STATUS_MAP.recruiting;
    const myRec = myTripStatusMap[trip.id];
    const isAlreadyEnrolled = !!(myRec && myRec.status !== "已取消");
    const isClosed = st.lockSelect || isAlreadyEnrolled;
    const isSelected = !isClosed && selectedTripIds.includes(trip.id);
    const isExtra = Boolean(trip.isExtra || String(trip.id).startsWith("S"));
    const safeId = escapeHTML(trip.id);

    return `
      <article class="toc-card ${isExtra ? "extra-trip-card" : ""} ${isSelected ? "selected-trip" : ""} ${st.lockSelect ? "closed-trip" : ""} ${isAlreadyEnrolled ? "already-enrolled" : ""}">
        <div class="toc-top-bar"><span class="date-pill-dark">${escapeHTML(trip.dateFull)}</span><span class="trip-code-tag">${safeId}</span></div>
        <div class="title-row">
          <h2 class="toc-title">${escapeHTML(trip.title)}</h2>
          ${(isExtra && String(trip.tagLabel || "").trim() !== "臨時加開") ? `<span class="extra-badge">臨時加開</span>` : ""}
          <span class="cat-tag-subtle">${escapeHTML(trip.tagLabel)}</span>
          <span class="quota-chip">👥 正取 ${Number(trip.maxSeats) || 43} 人</span>
          ${myRec ? `<span class="my-status-badge ${myRec.status === "已取消" ? "my-st-cancel" : "my-st-locked"}">${myRec.status === "已取消" ? "↩️ 曾取消・可重報" : "🔒 您已報名"}</span>` : ""}
        </div>
        <p class="toc-tagline">${escapeHTML(trip.tagline)}</p>
        <div class="status-strip ${st.css}">
          <div class="status-strip-header"><span class="status-label-text">${st.label}</span><span class="fee-chip">💰 ${escapeHTML(trip.feeShort)}</span></div>
          ${trip.liveNote ? `<div class="status-note-text">📢 ${escapeHTML(trip.liveNote)}</div>` : ""}
        </div>
        <div class="guide-bar">
          <span>🧭 嚮導：<strong>${escapeHTML(trip.guideName)}</strong></span>
          <a class="phone-pill" href="tel:${escapeHTML(String(trip.guidePhone || "").replace(/[^0-9+]/g, ""))}">📞 ${escapeHTML(trip.guidePhone)}</a>
        </div>
        <div class="toc-btn-row member-only">
          <button type="button" class="btn btn-outline" data-detail-id="${safeId}">📖 行程詳情</button>
          <button type="button" class="btn ${isSelected ? "btn-accent" : "btn-primary"}" ${isClosed ? "disabled" : ""} data-select-id="${safeId}">${isAlreadyEnrolled ? "🔒 您已報名" : (st.lockSelect ? st.label : (isSelected ? "✅ 已選報名" : "🤍 勾選報名"))}</button>
        </div>
        <div class="cadre-editor-box cadre-only">
          <div class="form-grid">
            <div><label>報名狀態標籤</label><select data-edit-trip="${safeId}" data-edit-field="status">${Object.keys(STATUS_MAP).map(k => `<option value="${k}" ${trip.status === k ? "selected" : ""}>${STATUS_MAP[k].label}</option>`).join("")}</select></div>
            <div><label>正取人數上限</label><input type="number" min="1" max="200" value="${Number(trip.maxSeats) || 43}" data-edit-trip="${safeId}" data-edit-field="maxSeats" /></div>
            <div class="form-span-2"><label>即時進度短語</label><input type="text" value="${escapeHTML(trip.liveNote)}" data-edit-trip="${safeId}" data-edit-field="liveNote" /></div>
            <div class="form-span-2"><label>LINE 臨時小群邀請連結</label><input type="text" value="${escapeHTML(trip.lineGroupUrl)}" data-edit-trip="${safeId}" data-edit-field="lineGroupUrl" /></div>
          </div>
        </div>
      </article>`;
  }).join("") || `<div class="surface-card" style="text-align:center;">查無符合條件的行程。</div>`;
}

function openTripDetail(tripId) {
  currentDetailIndex = TRIPS_DATA.findIndex(t => t.id === tripId);
  if (currentDetailIndex === -1) return;
  document.getElementById("tocView").style.display = "none";
  document.getElementById("detailView").style.display = "block";
  renderDetailPage();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function showTocView() {
  document.getElementById("detailView").style.display = "none";
  document.getElementById("tocView").style.display = "block";
  renderTocList();
}

function navigateTrip(step) {
  const n = currentDetailIndex + step;
  if (n >= 0 && n < TRIPS_DATA.length) {
    currentDetailIndex = n;
    renderDetailPage();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

function renderDetailPage() {
  const trip = TRIPS_DATA[currentDetailIndex];
  const st = STATUS_MAP[getEffectiveStatusKey(trip)] || STATUS_MAP.recruiting;
  const isExtra = Boolean(trip.isExtra || String(trip.id).startsWith("S"));
  document.getElementById("prevTripBtn").disabled = currentDetailIndex === 0;
  document.getElementById("nextTripBtn").disabled = currentDetailIndex === TRIPS_DATA.length - 1;
  document.getElementById("detailContentContainer").innerHTML = `
    <section class="surface-card">
      <div class="toc-top-bar"><span class="date-pill-dark">${escapeHTML(trip.dateFull)}</span><span class="trip-code-tag">${escapeHTML(trip.id)}</span></div>
      <div class="title-row">
        <h2 style="margin:0;font-size:24px;color:var(--primary);">${escapeHTML(trip.title)}</h2>
        ${(isExtra && String(trip.tagLabel || "").trim() !== "臨時加開") ? `<span class="extra-badge">臨時加開</span>` : ""}
      </div>
      <p style="margin:6px 0 12px;color:var(--text-sub);font-size:15px;">${escapeHTML(trip.tagline)}</p>

      <div class="status-strip ${st.css}">
        <div class="status-strip-header"><span class="status-label-text">${st.label}</span><span class="fee-chip">💰 ${escapeHTML(trip.feeShort)}</span></div>
        ${trip.liveNote ? `<div class="status-note-text">📢 ${escapeHTML(trip.liveNote)}</div>` : ""}
      </div>

      <div class="metric-grid">
        <div class="metric-box"><div class="metric-label">📏 總距離</div><div class="metric-val">${escapeHTML(trip.distance)}</div></div>
        <div class="metric-box"><div class="metric-label">⛰️ 爬升落差</div><div class="metric-val">${escapeHTML(trip.elevationGain)}</div></div>
        <div class="metric-box"><div class="metric-label">📍 最高海拔</div><div class="metric-val">${escapeHTML(trip.maxAltitude)}</div></div>
        <div class="metric-box"><div class="metric-label">⏱️ 預估步程</div><div class="metric-val">${escapeHTML(trip.duration)}</div></div>
      </div>

      <div class="info-table-row"><div class="info-th">🧭 嚮導</div><div class="info-td">${escapeHTML(trip.guideName)}（<a href="tel:${escapeHTML(String(trip.guidePhone || "").replace(/[^0-9+]/g, ""))}" style="color:var(--primary-mid);text-decoration:none;">${escapeHTML(trip.guidePhone)}</a>）</div></div>
      <div class="info-table-row"><div class="info-th">⏰ 出發時間</div><div class="info-td">${escapeHTML(trip.departTime)}</div></div>
      <div class="info-table-row"><div class="info-th">🚩 登山口</div><div class="info-td">${escapeHTML(trip.dropoff)}</div></div>
      <div class="info-table-row" style="border-bottom:none;"><div class="info-th">💰 費用說明</div><div class="info-td">${escapeHTML(trip.fee)}</div></div>

      <div class="detail-block">
        <div class="detail-block-title">🗺️ 行程特色與路線說明</div>
        <p>${escapeHTML(trip.desc)}</p>
      </div>

      ${trip.history ? `
      <div class="detail-block history">
        <div class="detail-block-title">🏛️ 歷史人文典故</div>
        <p>${escapeHTML(trip.history)}</p>
      </div>` : ""}

      ${trip.scenery ? `
      <div class="detail-block scenery">
        <div class="detail-block-title">🌄 季節景致與展望</div>
        <p>${escapeHTML(trip.scenery)}</p>
      </div>` : ""}

      <div class="detail-block safety">
        <div class="detail-block-title">⚠️ 地形提醒與裝備建議</div>
        <p>${escapeHTML(trip.terrainTip)}</p>
      </div>
    </section>`;
}

function toggleSelectTrip(tripId) {
  const trip = TRIPS_DATA.find(t => t.id === tripId);
  if (!trip || STATUS_MAP[getEffectiveStatusKey(trip)]?.lockSelect) return;
  const i = selectedTripIds.indexOf(tripId);
  if (i > -1) selectedTripIds.splice(i, 1);
  else selectedTripIds.push(tripId);
  saveSelectedTrips();
  updateSelectedCounter();
  renderTocList();
}

function updateSelectedCounter() {
  document.getElementById("selectedCount").textContent = selectedTripIds.length;
}

function extractTripIdFromRecord(r) {
  if (r && r.tripId) {
    const mId = String(r.tripId).match(TRIP_ID_RE);
    if (mId) return mId[1].toUpperCase();
  }
  const combined = [r && r.tripDate, r && r.tripTitle, r && r.tripsSummary].filter(Boolean).join(" ");
  const m = combined.match(TRIP_ID_RE);
  if (m) return m[1].toUpperCase();
  const titleText = String((r && r.tripTitle) || "").trim();
  if (titleText) {
    const hit = TRIPS_DATA.find(t => titleText.includes(t.title) || t.title.includes(titleText));
    if (hit) return hit.id;
  }
  return "";
}

async function checkMyHistoryStatus(silent) {
  const quickNameEl = document.getElementById("quickCheckName");
  const quickContactEl = document.getElementById("quickCheckContact");
  const regNameEl = document.getElementById("regName");
  const regPhoneEl = document.getElementById("regPhone");
  const regEmailEl = document.getElementById("regEmail");

  const name = (quickNameEl && quickNameEl.value.trim()) || (regNameEl && regNameEl.value.trim()) || "";
  const contact = (quickContactEl && quickContactEl.value.trim())
    || (regPhoneEl && regPhoneEl.value.trim())
    || (regEmailEl && regEmailEl.value.trim())
    || "";

  if (!name || !contact) {
    if (silent) return;
    showToast("⚠️ 請先輸入姓名與手機或 Email 再核對！");
    (quickNameEl && !name ? quickNameEl : quickContactEl)?.focus();
    return;
  }

  if (regNameEl) regNameEl.value = name;
  if (contact.includes("@")) {
    if (regEmailEl) regEmailEl.value = contact;
  } else if (regPhoneEl) {
    regPhoneEl.value = contact;
  }
  saveProfileDraft();

  const barText = document.getElementById("myStatusBarText");
  if (barText && !silent) barText.textContent = "⏳ 正在核對既有報名狀態...";

  try {
    const res = await fetch(CONFIG.STATUS_API_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ action: "queryHistory", name, contact })
    });
    const result = await res.json();
    if (!result.ok) {
      myTripStatusMap = {};
      myStatusCheckedName = "";
      if (barText) barText.innerHTML = `ℹ️ <strong>${escapeHTML(name)}</strong> 查無既有報名紀錄，可直接勾選報名。`;
      renderTocList();
      return;
    }

    const uniqueMap = {};
    (result.records || []).forEach(r => {
      const id = extractTripIdFromRecord(r);
      if (!id) return;
      const st = String(r.status || "已報名").trim();
      const isPureCancel = st === "已取消";
      if (!uniqueMap[id] || (!isPureCancel && uniqueMap[id].status === "已取消")) {
        uniqueMap[id] = { status: st };
      }
    });

    myTripStatusMap = uniqueMap;
    myStatusCheckedName = result.name || name;
    selectedTripIds = selectedTripIds.filter(id => !(myTripStatusMap[id] && myTripStatusMap[id].status !== "已取消"));
    saveSelectedTrips();
    updateSelectedCounter();

    const activeCount = Object.values(myTripStatusMap).filter(v => v.status !== "已取消").length;
    if (barText) barText.innerHTML = `✅ 已核對 <strong>${escapeHTML(myStatusCheckedName)}</strong>（有效行程 ${activeCount} 趟）`;
    renderTocList();
    if (document.getElementById("detailView").style.display === "block") renderDetailPage();
    if (!silent) showToast(`✅ 已核對 ${myStatusCheckedName}`);
  } catch (e) {
    if (barText && !silent) barText.textContent = "⚠️ 無法連線核對紀錄，請稍後再試。";
  }
}

function clearMyHistoryStatus(focusNameForProxy) {
  myTripStatusMap = {};
  myStatusCheckedName = "";
  selectedTripIds = [];
  localStorage.removeItem(CONFIG.STORAGE_PROFILE_KEY);
  localStorage.removeItem(CONFIG.STORAGE_SELECTED_KEY);
  ["quickCheckName", "quickCheckContact", "regName", "regPhone", "regEmail", "regNote"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = "";
  });
  const pCheck = document.getElementById("profileConfirmedCheck");
  const rCheck = document.getElementById("riskAgreeCheck");
  if (pCheck) pCheck.checked = false;
  if (rCheck) rCheck.checked = false;
  updateSelectedCounter();
  const barText = document.getElementById("myStatusBarText");
  if (barText) barText.textContent = "💡 已清除快取，請輸入要代報的姓名與手機／Email";
  renderTocList();
  if (document.getElementById("detailView").style.display === "block") renderDetailPage();
  if (focusNameForProxy) {
    setTimeout(() => document.getElementById("quickCheckName")?.focus(), 60);
    showToast("🧹 已清除現行快取，可輸入代報姓名");
  }
}

function submitRegistration() {
  if (isSubmitting || selectedTripIds.length === 0) return showToast("⚠️ 請先勾選行程");
  const name = document.getElementById("regName").value.trim();
  const phone = document.getElementById("regPhone").value.trim();
  const email = document.getElementById("regEmail").value.trim();
  if (!name || !phone || !email) return showToast("⚠️ 請填寫姓名、手機與 Email");
  if (!document.getElementById("profileConfirmedCheck").checked || !document.getElementById("riskAgreeCheck").checked) return showToast("⚠️ 請勾選建檔確認與風險條款");
  isSubmitting = true;
  const chosenTrips = TRIPS_DATA.filter(t => selectedTripIds.includes(t.id));
  fetch(CONFIG.STATUS_API_URL, {
    method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify({
      action: "register",
      name,
      phone,
      email,
      profileConfirmed: Boolean(document.getElementById("profileConfirmedCheck")?.checked),
      note: document.getElementById("regNote").value.trim(),
      tripsSummary: chosenTrips.map(t => `${t.id} ${t.title}`).join("；")
    })
  }).finally(() => {
    isSubmitting = false;
    document.getElementById("receiptDetailBox").innerHTML = `<div><strong>姓名：</strong>${escapeHTML(name)}</div><div><strong>行程：</strong>${escapeHTML(chosenTrips.map(t => t.title).join("、"))}</div>`;
    isReceiptShowing = true;
    document.getElementById("mainWorkspace").style.display = "none";
    document.getElementById("receiptScreen").style.display = "block";
  });
}

function returnToEditForm() {
  isReceiptShowing = false;
  document.getElementById("receiptScreen").style.display = "none";
  document.getElementById("mainWorkspace").style.display = "block";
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
  if (!code) return showToast("⚠️ 請輸入幹部驗證碼！");
  const btn = document.getElementById("adminAuthBtn");
  btn.disabled = true;
  try {
    const res = await fetch(CONFIG.AUTH_API_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ action: "adminListCodes", adminCode: code })
    });
    const result = await res.json();
    if (!result.ok) return showToast("❌ " + (result.error || "驗證碼錯誤"));
    adminCodeVerified = code;
    const matched = (result.codes || []).find(c => c.active && c.code === code);
    currentAdminLabel = result.currentUser || (matched ? matched.label : "");
    isSuperAdmin = result.isSuperAdmin === true;
    revealedCodeRows = {};
    adminCodesList = Array.isArray(result.codes) ? result.codes : [];
    if (!isSuperAdmin && currentAdminLabel) adminCodesList = adminCodesList.filter(c => c.label === currentAdminLabel);
    document.getElementById("cadreBannerLabel").textContent = `🛡️ 幹部管理模式（${currentAdminLabel || "已驗證"}${isSuperAdmin ? "・最高管理員" : ""}）`;
    closeAdminAuthModal();
    document.body.classList.add("cadre-mode");
    renderCategoryFilters();
    showTocView();
    renderAdminCodes();
    showToast("✅ 已原地解鎖幹部管理模式");
  } catch (e) {
    showToast("⚠️ 驗證連線失敗");
  } finally {
    btn.disabled = false;
  }
}

function exitCadreMode() {
  document.body.classList.remove("cadre-mode");
  adminCodeVerified = "";
  currentAdminLabel = "";
  isSuperAdmin = false;
  revealedCodeRows = {};
  document.getElementById("cadreCodesPanel").style.display = "none";
  const bulkPanel = document.getElementById("cadreBulkImportPanel");
  if (bulkPanel) bulkPanel.style.display = "none";
  renderCategoryFilters();
  renderTocList();
}

function toggleCadreCodesPanel() {
  const p = document.getElementById("cadreCodesPanel");
  const open = p.style.display === "none";
  p.style.display = open ? "block" : "none";
  if (open && adminCodeVerified) loadAdminCodes();
}

async function loadAdminCodes() {
  const box = document.getElementById("adminCodesList");
  if (!box) return;
  try {
    const res = await fetch(CONFIG.AUTH_API_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ action: "adminListCodes", adminCode: adminCodeVerified })
    });
    const result = await res.json();
    if (!result.ok) {
      showToast("❌ 讀取驗證碼失敗：" + (result.error || ""));
      return;
    }
    if (result.currentUser) currentAdminLabel = result.currentUser;
    if (typeof result.isSuperAdmin === "boolean") isSuperAdmin = result.isSuperAdmin;
    adminCodesList = Array.isArray(result.codes) ? result.codes : [];
    if (!isSuperAdmin && currentAdminLabel) adminCodesList = adminCodesList.filter(c => c.label === currentAdminLabel);
    renderAdminCodes();
  } catch (e) {
    showToast("⚠️ 驗證碼連線失敗，請稍後再試");
  }
}

function renderAdminCodes() {
  const addForm = document.getElementById("adminAddCodeForm");
  if (addForm) addForm.style.display = isSuperAdmin ? "block" : "none";
  const box = document.getElementById("adminCodesList");
  if (!box) return;
  box.innerHTML = adminCodesList.map(c => {
    const safeRow = Number(c.rowIndex) || 0;
    const show = isSuperAdmin || revealedCodeRows[safeRow];
    return `
      <div class="code-card">
        <div>
          <strong>${escapeHTML(c.label)}</strong>
          <span class="status-badge ${c.active ? "status-ok" : "status-cancel"}">${c.active ? "啟用中" : "已停用"}</span><br>
          <code>${show ? escapeHTML(c.code) : "••••••"}</code>
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          ${!isSuperAdmin ? `<button type="button" class="btn btn-outline btn-sm" data-code-action="reveal" data-row="${safeRow}">${show ? "隱藏" : "顯示"}</button>` : ""}
          <button type="button" class="btn btn-outline btn-sm" data-code-action="edit" data-row="${safeRow}" data-label="${escapeHTML(c.label)}">修改</button>
          ${isSuperAdmin ? `<button type="button" class="btn btn-outline btn-sm" data-code-action="toggle" data-row="${safeRow}" data-active="${c.active ? "0" : "1"}">${c.active ? "停用" : "啟用"}</button><button type="button" class="btn btn-danger btn-sm" data-code-action="delete" data-row="${safeRow}" data-label="${escapeHTML(c.label)}">刪除</button>` : ""}
        </div>
      </div>`;
  }).join("");
}

async function addAdminCode() {
  const label = document.getElementById("newCodeLabel").value.trim();
  const code = document.getElementById("newCodeValue").value.trim();
  if (!label || !code) return showToast("⚠️ 請輸入幹部名稱與驗證碼！");
  try {
    const res = await fetch(CONFIG.AUTH_API_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ action: "adminSaveCode", adminCode: adminCodeVerified, label, code })
    });
    const result = await res.json();
    if (!result.ok) return showToast("❌ " + (result.error || "新增失敗"));
    document.getElementById("newCodeLabel").value = "";
    document.getElementById("newCodeValue").value = "";
    showToast("✅ 已新增幹部驗證碼！");
    await loadAdminCodes();
  } catch (e) {
    showToast("⚠️ 連線失敗，請稍後再試");
  }
}

async function editAdminCode(rowIndex, label) {
  const next = prompt(`請輸入「${label}」新驗證碼：`);
  if (next === null) return;
  const trimmed = next.trim();
  if (!trimmed) return showToast("⚠️ 驗證碼不可空白！");
  try {
    const res = await fetch(CONFIG.AUTH_API_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ action: "adminUpdateCode", adminCode: adminCodeVerified, rowIndex: Number(rowIndex), newCode: trimmed })
    });
    const result = await res.json();
    if (!result.ok) return showToast("❌ " + (result.error || "修改失敗"));
    if (adminCodesList.find(c => Number(c.rowIndex) === Number(rowIndex) && c.code === adminCodeVerified)) {
      adminCodeVerified = trimmed;
    }
    showToast("✅ 已更新驗證碼！");
    await loadAdminCodes();
  } catch (e) {
    showToast("⚠️ 連線失敗，請稍後再試");
  }
}

async function toggleAdminCode(rowIndex, active) {
  try {
    const res = await fetch(CONFIG.AUTH_API_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ action: "adminToggleCode", adminCode: adminCodeVerified, rowIndex: Number(rowIndex), active: Boolean(active) })
    });
    const result = await res.json();
    if (!result.ok) return showToast("❌ " + (result.error || "更新失敗"));
    showToast(active ? "✅ 已啟用該驗證碼" : "⏸ 已停用該驗證碼");
    await loadAdminCodes();
  } catch (e) {
    showToast("⚠️ 連線失敗，請稍後再試");
  }
}

async function deleteAdminCode(rowIndex, label) {
  if (!confirm(`確定刪除「${label}」？`)) return;
  try {
    const res = await fetch(CONFIG.AUTH_API_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ action: "adminDeleteCode", adminCode: adminCodeVerified, rowIndex: Number(rowIndex) })
    });
    const result = await res.json();
    if (!result.ok) return showToast("❌ " + (result.error || "刪除失敗"));
    showToast("🗑️ 已刪除驗證碼");
    await loadAdminCodes();
  } catch (e) {
    showToast("⚠️ 連線失敗，請稍後再試");
  }
}

function updateTripField(tripId, field, value) {
  const trip = TRIPS_DATA.find(t => t.id === tripId);
  if (!trip) return;
  let cleanValue = value;
  if (field === "status") cleanValue = String(value || "").replace(/[\u200B-\u200D\uFEFF]/g, "").trim().toLowerCase();
  else if (field === "maxSeats") cleanValue = Math.max(1, Number(value) || 1);
  else cleanValue = String(value || "").trim();

  trip[field] = cleanValue;
  saveCadreStatusOverrides();
  if (field === "status") {
    renderCategoryFilters();
    renderTocList();
  }

  fetch(CONFIG.STATUS_API_URL, {
    method: "POST",
    mode: "no-cors",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify({
      action: "updateStatusField",
      passcode: adminCodeVerified,
      adminCode: adminCodeVerified,
      id: tripId,
      field,
      value: String(cleanValue)
    })
  })
  .then(() => showToast(`☁️ 已同步更新 Status／ExtraTrips（${tripId}・${field}）`))
  .catch(() => showToast("⚠️ 無法連線至試算表 API"));
}

function copyLinePromoText() {
  const text = getVisibleTrips(TRIPS_DATA).map(t => `• ${t.dateFull.split("｜")[0]} ${t.title}（${STATUS_MAP[getEffectiveStatusKey(t)].label}）`).join("\n");
  navigator.clipboard?.writeText(text);
  showToast("📢 已複製 LINE 招生公告");
}

function resetCadreStatusDraft() {
  if (!confirm("確定清除本機修改並還原預設 15 筆行程（將重新向試算表同步臨時加開）？")) return;
  localStorage.removeItem(CONFIG.STORAGE_CADRE_STATUS_KEY);
  localStorage.removeItem(CONFIG.STORAGE_TRIPS_KEY);
  location.reload();
}

function showToast(msg) {
  const el = document.getElementById("toastMsg");
  el.textContent = msg;
  el.style.display = "block";
  clearTimeout(el._t);
  el._t = setTimeout(() => { el.style.display = "none"; }, 2800);
}

function escapeHTML(str) {
  return String(str || "").replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
}

function toggleBulkImportPanel() {
  const p = document.getElementById("cadreBulkImportPanel");
  if (!p) return;
  const open = p.style.display === "none";
  p.style.display = open ? "block" : "none";
}

function downloadImportTemplate() {
  const header = ["姓名", "行動電話", "Email", "已確認L2-1建檔", "備註", "報名行程代碼或名稱"];
  const sample1 = ["王小明", "0912345678", "example1@gmail.com", "是（已確認）", "永康上車；素食", "R01"];
  const sample2 = ["陳小華", "0923456789", "example2@gmail.com", "是（已確認）", "歸仁上車", "R02；S01"];
  const csvRows = [header, sample1, sample2].map(row =>
    row.map(v => `"${String(v).replace(/"/g, '""')}"`).join(",")
  );
  const csvContent = "\uFEFF" + csvRows.join("\r\n");
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "永青116年1-4月_報名批次匯入範本.csv";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  showToast("📄 已下載 CSV 匯入範本檔");
}

function parseCsvText(text) {
  const clean = String(text || "").replace(/^\uFEFF/, "");
  const rows = [];
  let row = [];
  let field = "";
  let inQuotes = false;

  for (let i = 0; i < clean.length; i++) {
    const ch = clean[i];
    const next = clean[i + 1];
    if (inQuotes) {
      if (ch === '"' && next === '"') {
        field += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        field += ch;
      }
    } else {
      if (ch === '"') {
        inQuotes = true;
      } else if (ch === ",") {
        row.push(field.trim());
        field = "";
      } else if (ch === "\r" || ch === "\n") {
        if (ch === "\r" && next === "\n") i++;
        row.push(field.trim());
        if (row.some(v => v !== "")) rows.push(row);
        row = [];
        field = "";
      } else {
        field += ch;
      }
    }
  }
  row.push(field.trim());
  if (row.some(v => v !== "")) rows.push(row);
  return rows;
}

function normalizeImportedTrips(rawTrips) {
  const parts = String(rawTrips || "").split(/[;；]+/).map(s => s.trim()).filter(Boolean);
  const normalized = [];
  parts.forEach(p => {
    const m = p.match(TRIP_ID_RE);
    if (m) {
      const id = m[1].toUpperCase();
      const found = TRIPS_DATA.find(t => t.id === id);
      normalized.push(found ? `${found.id} ${found.title}` : p);
    } else {
      const foundByTitle = TRIPS_DATA.find(t => p.includes(t.title) || t.title.includes(p));
      normalized.push(foundByTitle ? `${foundByTitle.id} ${foundByTitle.title}` : p);
    }
  });
  return normalized.join("；");
}

function normalizePhoneLeadingZero(phone) {
  let p = String(phone || "").replace(/^'/, "").replace(/[\u200B-\u200D\uFEFF]/g, "").trim();
  if (!p) return "";
  const digits = p.replace(/\D/g, "");
  if (!digits) return p;
  if (digits.startsWith("9") && digits.length === 9) {
    return "0" + digits;
  }
  if (/^[2-8]/.test(digits) && (digits.length === 8 || digits.length === 9) && !p.startsWith("0")) {
    return "0" + digits;
  }
  return p;
}

function handleBulkImportFileChange(event) {
  const file = event.target.files && event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    const matrix = parseCsvText(reader.result);
    if (matrix.length < 2) {
      showToast("⚠️ CSV 檔案沒有資料列（至少需含標題列與一筆資料）");
      return;
    }

    bulkImportRows = [];
    for (let i = 1; i < matrix.length; i++) {
      const cols = matrix[i];
      const name = String(cols[0] || "").trim();
      const phone = normalizePhoneLeadingZero(cols[1]);
      const email = String(cols[2] || "").trim();
      const profileDone = String(cols[3] || "").trim() || "是（已確認）";
      const note = String(cols[4] || "").trim() || "無";
      const tripsRaw = String(cols[5] || "").trim();
      const tripsSummary = normalizeImportedTrips(tripsRaw);
      const valid = Boolean(name && tripsSummary);
      bulkImportRows.push({ rowNo: i + 1, name, phone, email, profileDone, note, tripsSummary, valid });
    }

    renderBulkImportPreview();
    event.target.value = "";
  };
  reader.readAsText(file, "utf-8");
}

function renderBulkImportPreview() {
  const wrap = document.getElementById("bulkImportPreview");
  const summaryEl = document.getElementById("bulkImportSummary");
  const tableWrap = document.getElementById("bulkImportTableWrap");
  const btn = document.getElementById("btnConfirmBulkImport");
  const resBox = document.getElementById("bulkImportResult");
  if (resBox) resBox.style.display = "none";

  const validRows = bulkImportRows.filter(r => r.valid);
  const invalidRows = bulkImportRows.filter(r => !r.valid);

  if (summaryEl) {
    summaryEl.textContent = `共解析 ${bulkImportRows.length} 筆（可匯入 ${validRows.length} 筆${invalidRows.length ? `，缺漏略過 ${invalidRows.length} 筆` : ""}）`;
  }
  if (tableWrap) {
    tableWrap.innerHTML = `
      <table style="width:100%;border-collapse:collapse;text-align:left;">
        <thead>
          <tr style="border-bottom:1.5px solid var(--border);background:var(--bg-subtle);">
            <th style="padding:4px 6px;">列</th>
            <th style="padding:4px 6px;">姓名</th>
            <th style="padding:4px 6px;">電話</th>
            <th style="padding:4px 6px;">Email</th>
            <th style="padding:4px 6px;">報名行程</th>
            <th style="padding:4px 6px;">狀態</th>
          </tr>
        </thead>
        <tbody>
          ${bulkImportRows.map(r => `
            <tr style="border-bottom:1px dashed var(--border);${r.valid ? "" : "background:#FEF2F2;color:#991B1B;"}">
              <td style="padding:4px 6px;">${r.rowNo}</td>
              <td style="padding:4px 6px;">${escapeHTML(r.name || "—")}</td>
              <td style="padding:4px 6px;">${escapeHTML(r.phone || "—")}</td>
              <td style="padding:4px 6px;">${escapeHTML(r.email || "—")}</td>
              <td style="padding:4px 6px;">${escapeHTML(r.tripsSummary || "—")}</td>
              <td style="padding:4px 6px;">${r.valid ? "✅ 可匯入" : "⚠️ 缺姓名/行程"}</td>
            </tr>`).join("")}
        </tbody>
      </table>`;
  }
  if (btn) {
    btn.disabled = validRows.length === 0;
    btn.textContent = `✅ 確認執行批次匯入（${validRows.length} 筆）`;
  }
  if (wrap) wrap.style.display = "block";
}

function clearBulkImportPreview() {
  bulkImportRows = [];
  const wrap = document.getElementById("bulkImportPreview");
  const resBox = document.getElementById("bulkImportResult");
  if (wrap) wrap.style.display = "none";
  if (resBox) resBox.style.display = "none";
}

async function confirmBulkImport() {
  const validRows = bulkImportRows.filter(r => r.valid);
  if (!validRows.length) return showToast("⚠️ 沒有可匯入的資料");
  if (!adminCodeVerified) return showToast("⚠️ 請先驗證幹部身分");

  const sendEmail = Boolean(document.getElementById("bulkSendEmailCheck")?.checked);
  const confirmMsg = `確定要批次匯入 ${validRows.length} 筆報名資料嗎？\n\n` +
    (sendEmail ? "📧 匯入後【將會】寄送報名確認信給有填寫 Email 的山友。" : "🔕 匯入後【不會】寄送 Email 通知山友。");
  if (!confirm(confirmMsg)) return;

  const btn = document.getElementById("btnConfirmBulkImport");
  const resBox = document.getElementById("bulkImportResult");
  if (btn) {
    btn.disabled = true;
    btn.textContent = "⏳ 正在匯入試算表...";
  }

  try {
    const res = await fetch(CONFIG.STATUS_API_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({
        action: "adminBulkImportRegistrations",
        adminCode: adminCodeVerified,
        sendEmail,
        rows: validRows
      })
    });
    const result = await res.json();
    if (!result.ok) {
      showToast("❌ 匯入失敗：" + (result.error || "未知錯誤"));
      return;
    }

    let msg = `✅ 成功匯入 <strong>${result.importedCount}</strong> 筆報名資料`;
    if (result.skippedCount) msg += `（略過 ${result.skippedCount} 筆）`;
    if (sendEmail) {
      msg += `<br>📧 已寄出確認信：<strong>${result.emailSentCount}</strong> 封`;
      if (result.emailFailCount > 0) {
        msg += `<br>⚠️ 寄信失敗／無 Email（${result.emailFailCount} 筆）：${escapeHTML((result.emailFailList || []).join("、"))}`;
      }
    } else {
      msg += `<br>🔕 已依設定略過 Email 通知。`;
    }
    if (resBox) {
      resBox.innerHTML = msg;
      resBox.style.display = "block";
    }
    showToast(`✅ 批次匯入完成（${result.importedCount} 筆）`);
    syncRemoteStatus();
  } catch (e) {
    showToast("⚠️ 匯入連線失敗，請稍後再試");
  } finally {
    if (btn) {
      btn.disabled = false;
      btn.textContent = `✅ 確認執行批次匯入（${validRows.length} 筆）`;
    }
  }
}

document.addEventListener("DOMContentLoaded", () => {
  loadCadreStatusOverrides();
  loadProfileDraft();
  renderCategoryFilters();
  renderTocList();
  updateSelectedCounter();
  setupFooterScrollObserver();
  syncRemoteStatus();

  const mainTitle = document.getElementById("mainTitle");
  if (mainTitle) {
    mainTitle.addEventListener("click", () => {
      if (document.body.classList.contains("cadre-mode")) return;
      titleClickCount++;
      clearTimeout(titleClickTimer);
      titleClickTimer = setTimeout(() => { titleClickCount = 0; }, 1800);
      if (titleClickCount >= 5) {
        titleClickCount = 0;
        openAdminAuthModal();
      }
    });
  }

  document.getElementById("searchInput")?.addEventListener("input", renderTocList);
  document.getElementById("bulkImportFile")?.addEventListener("change", handleBulkImportFileChange);
  ["quickCheckName", "quickCheckContact"].forEach(id => {
    document.getElementById(id)?.addEventListener("keydown", e => {
      if (e.key === "Enter") checkMyHistoryStatus(false);
    });
  });
  ["regName", "regPhone", "regEmail", "regNote"].forEach(id => {
    document.getElementById(id)?.addEventListener("input", saveProfileDraft);
  });
  document.getElementById("adminCodeInput")?.addEventListener("keydown", e => {
    if (e.key === "Enter") confirmAdminAuth();
  });

  document.addEventListener("change", e => {
    const editEl = e.target.closest("[data-edit-trip][data-edit-field]");
    if (editEl) {
      updateTripField(
        editEl.getAttribute("data-edit-trip"),
        editEl.getAttribute("data-edit-field"),
        editEl.value
      );
    }
  });

  document.addEventListener("click", e => {
    const catBtn = e.target.closest("#catFilters .filter-pill[data-cat]");
    if (catBtn) {
      setCatFilter(catBtn.getAttribute("data-cat"), catBtn);
      return;
    }

    const detailBtn = e.target.closest("[data-detail-id]");
    if (detailBtn) {
      openTripDetail(detailBtn.getAttribute("data-detail-id"));
      return;
    }

    const selectBtn = e.target.closest("[data-select-id]");
    if (selectBtn) {
      toggleSelectTrip(selectBtn.getAttribute("data-select-id"));
      return;
    }

    const codeBtn = e.target.closest("[data-code-action]");
    if (codeBtn) {
      const act = codeBtn.getAttribute("data-code-action");
      const row = Number(codeBtn.getAttribute("data-row")) || 0;
      const label = codeBtn.getAttribute("data-label") || "";
      switch (act) {
        case "reveal":
          revealedCodeRows[row] = !revealedCodeRows[row];
          renderAdminCodes();
          break;
        case "edit":
          editAdminCode(row, label);
          break;
        case "toggle":
          toggleAdminCode(row, codeBtn.getAttribute("data-active") === "1");
          break;
        case "delete":
          deleteAdminCode(row, label);
          break;
      }
      return;
    }

    const actionBtn = e.target.closest("[data-action]");
    if (actionBtn) {
      switch (actionBtn.getAttribute("data-action")) {
        case "exit-cadre": exitCadreMode(); break;
        case "return-edit": returnToEditForm(); break;
        case "copy-promo": copyLinePromoText(); break;
        case "toggle-bulk-import": toggleBulkImportPanel(); break;
        case "download-import-template": downloadImportTemplate(); break;
        case "confirm-bulk-import": confirmBulkImport(); break;
        case "clear-bulk-import": clearBulkImportPreview(); break;
        case "toggle-codes": toggleCadreCodesPanel(); break;
        case "reset-cadre-draft": resetCadreStatusDraft(); break;
        case "add-code": addAdminCode(); break;
        case "load-codes": loadAdminCodes(); break;
        case "quick-check": checkMyHistoryStatus(false); break;
        case "clear-my-status": clearMyHistoryStatus(true); break;
        case "show-toc": showTocView(); break;
        case "prev-trip": navigateTrip(-1); break;
        case "next-trip": navigateTrip(1); break;
        case "go-profile": goToL2Profile(); break;
        case "show-quick-submit": showQuickSubmitArea(); break;
        case "submit-registration": submitRegistration(); break;
        case "close-admin-auth": closeAdminAuthModal(); break;
        case "confirm-admin-auth": confirmAdminAuth(); break;
        case "scroll-profile": scrollToProfileSection(); break;
      }
    }
  });
});
