const PORTAL_API_URL = "https://script.google.com/macros/s/AKfycbwr-91obEP4nGYaxQNJdv0M0mixZwmtN8Whwv8ybeBkyoHLoVmY1SnDwL5QI9-8Ruvm4g/exec";

const PORTAL_CONFIG = {
  NEWS_API_URL: PORTAL_API_URL,
  AUTH_API_URL: PORTAL_API_URL,
  AUTH_SHEET_NAME: "AdminCodes",
  PROFILE_API_URL: "https://script.google.com/macros/s/AKfycbw48lerqd_KIff52z4mbXtFAdkDm4b-lzfUXzZAk4W52q_hMiiM5N2YFncO0p4sXi6cIg/exec",
  HISTORY_API_URL: "https://script.google.com/macros/s/AKfycbxeGo_fErJw2tzomSrliyrsax2Obm1KaWzNSnIk-KSTPROEGM7A-rqhBT7fGvX1nrM7/exec",
  DRIVE_FOLDER_URL: "https://drive.google.com/drive/folders/1Wh_qrnSEKhgsVSMR85DiQGE5PRBuoYmV",
  STORAGE_KEY: "yq_portal_home_v3"
};

const DEFAULT_ABOUT = {
  p1: "台南市永青山岳協會成立於中華民國 88 年 1 月 3 日，是一群熱愛山林、重視安全與團隊互助的山友所組成的在地非營利登山社團。",
  p2: "協會行程涵蓋入門郊山／聯誼、台灣小百岳集章、中級山健腳縱走至百岳與多日高山縱走，每團皆由具備經驗之嚮導帶隊，並落實行前評估與活動意外／高山保險制度，陪伴山友安全走進台灣山林。",
  stats: [
    { num: "1999年", label: "創會成立" },
    { num: "在地社團", label: "團隊互助" },
    { num: "200萬", label: "意外/高山險" }
  ],
  mediaTitle: "",
  mediaDesc: "",
  photos: [],
  videos: []
};

const DEFAULT_NEWS = [
  {
    date: "2026/12/18",
    tag: "報名開放",
    tagClass: "",
    title: "116年1–4月行程全面開放線上報名",
    desc: "共 15 場精選活動（含郡大山、北大武山、能高安東軍、武陵四秀等），歡迎前往「報名與狀態看板」查看最新席次。",
    mediaTitle: "",
    mediaDesc: "",
    photos: [],
    videos: [],
    files: []
  },
  {
    date: "2026/12/15",
    tag: "系統上線",
    tagClass: "green",
    title: "山友基本資料新增與維護系統正式啟用",
    desc: "首次參加或聯絡資訊有異動之山友，請先完成獨立建檔，未來報名即可一鍵簡填送出。",
    mediaTitle: "",
    mediaDesc: "",
    photos: [],
    videos: [],
    files: []
  },
  {
    date: "2026/12/12",
    tag: "會務公告",
    tagClass: "green",
    title: "2027年5–8月夏季行程票選與許願池開放中",
    desc: "每人限投 6 票＋最多 2 項許願，歡迎大家踴躍參與規劃下一季路線。",
    photos: [],
    videos: [],
    files: []
  }
];

const DEFAULT_REVIEWS = [
  {
    "year": "2026",
    "date": "2026/01/04",
    "title": "鳴海四山",
    "desc": "",
    "photos": [
      "1nC6VeYYKBJYkSdqQ8kqJGzyTyhrs0ZuT",
      "1pPrpdT_E0AefkeVPH2wYKIu881nKiheV",
      "1yQ1hL5_VupCa4MbU4KIlpB9UziK80siU"
    ],
    "albumUrl": "https://drive.google.com/drive/folders/13Os0EJqmcsn1fG_y_vm3qjechUIFfy8b"
  },
  {
    "year": "2026",
    "date": "2026/02/01",
    "title": "三寶山走鳳凰瀑布",
    "desc": "",
    "photos": [
      "1aYl_0OttMH2ZNWCitB0307Hx954rSdtj",
      "16h79NPir5PUJl4ZBY3KcxufT7O8DbvPW",
      "1iHcuODfb-Adto_6F8VwZImYCMIVit9Zd"
    ],
    "albumUrl": "https://drive.google.com/drive/folders/175InFafyeQ1mz59NV9bV7ASmk7Bpb1SU"
  },
  {
    "year": "2026",
    "date": "2026/02/08",
    "title": "里龍山",
    "desc": "",
    "photos": [
      "14G2mVE9lXiSzwMAxPzquGc-b2iXp6UBg",
      "1SwwsvzQMnI-QS28Y70142MJRbCmnrgMH",
      "1QMd26fNMIcCu2vG6kQIQ35gRCiy5u6OO"
    ],
    "albumUrl": "https://drive.google.com/drive/folders/1nHW9hz-IyEMs1twp3RTRAjsHIE2w_Qb1"
  },
  {
    "year": "2026",
    "date": "2026/02/22",
    "title": "三竹縱走",
    "desc": "",
    "photos": [
      "1BdRl0zPLr3aiOYMW70VQ3EnqC_kukYd5",
      "1NUhEom8QeI0z8FaVavsHgUx2pE31wgaF",
      "11X3-b9CIdLtKWEaCCllHhSDTvU6LsDmH"
    ],
    "albumUrl": "https://drive.google.com/drive/folders/1znoWdM0zjv4W7IlDYY4K4DSKVtisLOcz"
  },
  {
    "year": "2026",
    "date": "2026/02/28",
    "title": "屯子山",
    "desc": "",
    "photos": [
      "1v1E53b1wTtM5a8KJAgMeGBLMLXRwipet",
      "1J6arof92_DKn3hZyWw-RXNokNENR-_1t",
      "1FmYq1FaqFaaHSasENvs2vhgKhiyEAhlt"
    ],
    "albumUrl": "https://drive.google.com/drive/folders/1jw7aAcX7xY7Nt6KfkzeuuqwHMiq4SPD8"
  },
  {
    "year": "2026",
    "date": "2026/03/08",
    "title": "仙神縱走",
    "desc": "",
    "photos": [
      "1HjsKjoCxZ7rc_3ca5eo1kFYhmra00_Dl",
      "1LvKM-MQUyqxJh3lJVhSUmzkFrezVIjxV",
      "1tPqHPTaoC3ujzuN9TMf5ZzAnCFqBMQ8q"
    ],
    "albumUrl": "https://drive.google.com/drive/folders/1ei_gzLhe1jMVSXByLQ09XVYmQdqGqwWQ"
  },
  {
    "year": "2026",
    "date": "2026/03/22",
    "title": "烏東縱走",
    "desc": "",
    "photos": [
      "1EkAG8I6D2f0lgben5sX3cbadgxi2XIjf",
      "1C3v-CLtUIo5qV1pjHQJ_Su69IKrwx4yu",
      "1rOqhqdhH4w8nArljbLQ0uPe5Evlhc4uu"
    ],
    "albumUrl": "https://drive.google.com/drive/folders/1oCiaUCzs_vOjsE6LrOwvrpOzyHsWphXw"
  },
  {
    "year": "2026",
    "date": "2026/03/29",
    "title": "松鶴上八仙",
    "desc": "",
    "photos": [
      "1ZDTaMOAGIIwBheJ5HI4qzmE5r0nMEHq0",
      "1mR8mtoeRIq55DKo8AHJ8XaTfpmLOioA5",
      "19FkCqnThxy-_QNqqsIijdi0F0w4eK1Uu"
    ],
    "albumUrl": "https://drive.google.com/drive/folders/10tx0OTa6W092dfwWMU31SZTpTKunOXtF"
  },
  {
    "year": "2026",
    "date": "2026/04/26",
    "title": "三員縱走",
    "desc": "",
    "photos": [
      "17cMARUrctLdjmzMoPKxgETN-FTqONeQE",
      "1I84qTkuHvk_NgupZYwj5fv2Zqcd7XrhY",
      "1yqRUZHqNeqHgn4fPPcI7j8sdcTTM0RYO"
    ],
    "albumUrl": "https://drive.google.com/drive/folders/1sB76_3lrNrmIwdD06e5od0U82C3njxhZ"
  },
  {
    "year": "2026",
    "date": "2026/05/17",
    "title": "上坪山縱走五指山",
    "desc": "",
    "photos": [
      "1g_lkPmNS0Nb0dY4u0nE0Y26Iki-6tT2_",
      "1qB7Kb-XLijS-tu-YhliTqKwR4ygA-zWL",
      "1t1JAzB9R11fiz8qGN1q_JlKSmc0ZTVVR"
    ],
    "albumUrl": "https://drive.google.com/drive/folders/1S_C6B52xz6CUGjAJy0NzdbL2Av1YQU6l"
  },
  {
    "year": "2026",
    "date": "2026/05/23",
    "title": "馬崙山",
    "desc": "",
    "photos": [
      "1hYG9mRkU4P_v1-n7jvmpEPzdTYQNi6Zg",
      "1l6igUU0Tcr01bZSCeg5Sy85facdHkHTW",
      "1Jy8KUOLZGTbA1nzJ8dwwJUQjsk_WKPsD"
    ],
    "albumUrl": "https://drive.google.com/drive/folders/1UQl6skAsT_CSEjwlWmPP9uu7TK5Ker7m"
  },
  {
    "year": "2026",
    "date": "2026/07/22",
    "title": "李棟山 泰平山 馬望曾呂山",
    "desc": "",
    "photos": [
      "1sTNeDiVzjXR8suMKNYMZIcWvbOr3g_20",
      "1zVZ5Mlk93bakIf97tRyPXUyjh_5QBruk",
      "1HjDTl8t97oSfBCY1CfUmS6WyJ-jEGwaC"
    ],
    "albumUrl": "https://drive.google.com/drive/folders/1kG-b9GNciHTcPXuvxENebsoXQ0kA62Zj"
  },
  {
    "year": "2026",
    "date": "2026/08/02",
    "title": "八五山莊走北得拉曼",
    "desc": "",
    "photos": [
      "16BW2ARG-mry3_u55y0T4GxqBOXpMFS0X",
      "12PENdeIE9a8S4MS76qTPwN19kcUa0XuK",
      "1cNRyz4PBJjf-xr2DlshC7-bA_5G_uOmD"
    ],
    "albumUrl": "https://drive.google.com/drive/folders/1w3LcFoKraYp6cV9zNmcA3Jg7aRCNJQeQ"
  },
  {
    "year": "2026",
    "date": "2026/09/13",
    "title": "八唐縱走",
    "desc": "",
    "photos": [
      "16TA0YI_EDegZ9vJYnuJkOiJfWWiNy1CG",
      "1kMeEfx2noAuULByAkWXkNXRoW5UCn1vc",
      "1n0h2VdG3gjAtfANTH_1opJNzNxKdkDPP"
    ],
    "albumUrl": "https://drive.google.com/drive/folders/19BgFTsUctOaKg-hGAPc9pO7hYoxE5Pma"
  },
  {
    "year": "2026",
    "date": "2026/11/22",
    "title": "高島東魯",
    "desc": "",
    "photos": [
      "1jvs2r84XMPAyC7cEusON8rZjl6gsWQ_T",
      "1oYn03RDIv5TEQN3p2S69LBDFk-AfzOyG",
      "1hhJI1ugh4dADRaUFR0EVSrxRlJLJsGp-"
    ],
    "albumUrl": "https://drive.google.com/drive/folders/1Rqvk1s90tNs2BQGDuFH1zlqtZE5WNSmv"
  },
  {
    "year": "2026",
    "date": "2026/11/29",
    "title": "波津加",
    "desc": "",
    "photos": [
      "1PRwGLcVGWguCY6iym8sYJ2j7KW8g1Ljm",
      "12CUZWw3UgeblUGzrSOPuiATyx6Ur_sKx",
      "1Png2XgybIKWs9-D468JOqgjiMwNpZy7J"
    ],
    "albumUrl": "https://drive.google.com/drive/folders/1KLp-Ee3NTNnYlycJGEnoF06RxxpQbwSO"
  },
  {
    "year": "2026",
    "date": "2026/12/06",
    "title": "雙流三花",
    "desc": "",
    "photos": [
      "1bkPqKXhZtcyTaCnPIscXD9m8xssOob6w",
      "1EuOOIlRFFpEBnHgUAMz3pxbAvRUf_QFd",
      "1UguqiGWric1CiLjuCd_kVDxoXOzWwdeQ"
    ],
    "albumUrl": "https://drive.google.com/drive/folders/1fsgy4btUBcEGcGCTDaZu-L5wqmsIR6ul"
  },
  {
    "year": "2026",
    "date": "2026/12/13",
    "title": "笠頂山",
    "desc": "",
    "photos": [
      "1BiGW9JSWirkJqDj4cb0q9lOb-bw8UomQ",
      "1y-UB6dwbyos4SfxN4Hl92oDMflzly22C",
      "1OwHBeAI8Q8TqL9E86hpEGaE8w3CVKcWV"
    ],
    "albumUrl": "https://drive.google.com/drive/folders/1XG5OpHHjtlYv9J9aLhu4NucJC3-hcmvC"
  }
];

const DEFAULT_SAFETY = [
  {
    title: "安全宣導圖卡 1",
    desc: "行前裝備檢核與天氣評估重點，避免貿然入山。",
    fileId: "1kX0b7r-oqCZpimkSRy78qjaTum4KaNwm"
  },
  {
    title: "安全宣導圖卡 2",
    desc: "高山保暖與洋蔥式穿法提醒，預防失溫風險。",
    fileId: "1Y9WoBBbvWavN6nNM8OdXVE6GD4BqShCv"
  },
  {
    title: "安全宣導圖卡 3",
    desc: "行進節奏控制與隊伍通訊原則，維持安全間距。",
    fileId: "1JSs4Bhv1QvTCBjspQ1LGAy2x7lHaPNzc"
  },
  {
    title: "安全宣導圖卡 4",
    desc: "突發狀況通報與撤退決策，平安下山最重要。",
    fileId: "1ioqhHG7sb4MnFechXgGs2zdpvh7FzStN"
  }
];

let state = {
  about: JSON.parse(JSON.stringify(DEFAULT_ABOUT)),
  news: JSON.parse(JSON.stringify(DEFAULT_NEWS)),
  reviews: JSON.parse(JSON.stringify(DEFAULT_REVIEWS)),
  safety: JSON.parse(JSON.stringify(DEFAULT_SAFETY))
};

let activeYear = "ALL";
let editingReviewIdx = -1;
let editingNewsIdx = -1;
let editingSafetyIdx = -1;
let titleClickCount = 0;
let titleClickTimer = null;
let adminCodeVerified = "";
let currentAdminLabel = "";
let isSuperAdmin = false;
let revealedCodeRows = {};
let adminCodesList = [];

function parseLinesList(val) {
  if (Array.isArray(val)) return val.map(x => String(x || "").trim()).filter(Boolean);
  const s = String(val || "").trim();
  if (!s) return [];
  try {
    const parsed = JSON.parse(s);
    if (Array.isArray(parsed)) return parsed.map(x => String(x || "").trim()).filter(Boolean);
  } catch (e) {}
  return s.split(/\r?\n|,/).map(x => x.trim()).filter(Boolean);
}

function parseFilesList(val) {
  if (Array.isArray(val)) {
    return val.map(f => {
      if (typeof f === "string") {
        const parts = f.split("|");
        return { name: String(parts[0] || "檔名").trim(), url: String(parts[1] || parts[0] || "").trim() };
      }
      return { name: String((f && f.name) || "檔名").trim(), url: String((f && f.url) || "").trim() };
    }).filter(f => f.url);
  }
  const s = String(val || "").trim();
  if (!s) return [];
  try {
    const parsed = JSON.parse(s);
    if (Array.isArray(parsed)) return parseFilesList(parsed);
  } catch (e) {}
  return s.split(/\r?\n/).map(line => {
    const t = line.trim();
    if (!t) return null;
    const parts = t.split("|");
    if (parts.length >= 2) return { name: parts[0].trim() || "檔名", url: parts.slice(1).join("|").trim() };
    return { name: "檔名", url: t };
  }).filter(Boolean);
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

function lineSafeImageUrl(input) {
  const cands = buildImageCandidates(input);
  return cands.length ? cands[0] : "";
}

/* 媒體渲染：照片＋影片依數量 1滿版/2對半分/3三分對齊；檔案獨立卡片列不拉扯海報 */
function detectFileBadge_(name, url) {
  const s = (String(name || "") + " " + String(url || "")).toLowerCase();
  if (s.includes(".pdf") || s.includes("pdf")) return { text: "PDF", cls: "" };
  if (s.includes(".doc") || s.includes("document")) return { text: "DOC", cls: "doc" };
  if (s.includes(".xls") || s.includes("spreadsheet")) return { text: "XLS", cls: "xls" };
  return { text: "PDF", cls: "" };
}

function buildFileDownloadUrl_(url) {
  const safeUrl = sanitizeHttpUrl(url);
  if (!safeUrl) return "";
  const m = safeUrl.match(/\/d\/([a-zA-Z0-9_-]+)/);
  if (m && safeUrl.includes("drive.google.com")) {
    return `https://drive.google.com/uc?export=download&id=${m[1]}`;
  }
  return safeUrl;
}

function renderMediaCardsHtml(item, titlePrefix) {
  const visualCards = [];
  const mediaTitle = String((item && (item.mediaTitle || item.media_title)) || "").trim();
  const mediaDesc = String((item && (item.mediaDesc || item.media_desc)) || "").trim();
  const photos = (item && item.photos ? item.photos : []).map(p => String(p || "").trim()).filter(Boolean);
  const videos = (item && item.videos ? item.videos : []).map(v => String(v || "").trim()).filter(Boolean);
  const files = parseFilesList(item && item.files);

  photos.forEach((raw, i) => {
    const cands = buildImageCandidates(raw);
    const firstUrl = cands[0] || "";
    if (!firstUrl) return;
    const caption = `${titlePrefix || ""}${photos.length > 1 ? "（照片 " + (i + 1) + "）" : ""}`;
    visualCards.push(`
      <div class="media-only-thumb" data-lightbox-url="${escapeHTML(firstUrl)}" data-lightbox-caption="${escapeHTML(caption)}" title="點擊放大檢視">
        <img src="${escapeHTML(firstUrl)}" data-raw="${escapeHTML(raw)}" data-fb-idx="0" data-review-img="1" alt="${escapeHTML(caption)}" loading="lazy" referrerpolicy="no-referrer" />
      </div>
    `);
  });

  videos.forEach((raw) => {
    const ytMatch = raw.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/shorts\/)([a-zA-Z0-9_-]{6,})/);
    if (ytMatch) {
      const vid = ytMatch[1];
      const watchUrl = `https://www.youtube.com/watch?v=${vid}`;
      const thumbUrl = `https://i.ytimg.com/vi/${vid}/mqdefault.jpg`;
      visualCards.push(`
        <a class="media-only-thumb video-thumb" href="${escapeHTML(watchUrl)}" target="_blank" rel="noopener noreferrer" title="前往 YouTube 觀看">
          <img src="${escapeHTML(thumbUrl)}" alt="YouTube 影片預覽" loading="lazy" />
          <span class="media-play-badge">▶</span>
        </a>
      `);
      return;
    }

    const driveId = extractDriveIdOrUrl(raw);
    const isDrive = /\/d\/([a-zA-Z0-9_-]+)/.test(raw) || (!/^https?:\/\//i.test(raw) && !!driveId);
    const openUrl = isDrive
      ? `https://drive.google.com/file/d/${driveId || raw}/view`
      : sanitizeHttpUrl(raw);
    if (!openUrl) return;
    visualCards.push(`
      <a class="media-only-thumb video-thumb" href="${escapeHTML(openUrl)}" target="_blank" rel="noopener noreferrer" title="觀看影片">
        <span class="media-play-badge">▶</span>
      </a>
    `);
  });

  const fileCards = files.map(f => {
    const previewUrl = sanitizeHttpUrl(f.url);
    if (!previewUrl) return "";
    const label = String(f.name || "").trim() || "檔名";
    const badge = detectFileBadge_(label, previewUrl);
    return `
      <a class="media-file-card" href="${escapeHTML(previewUrl)}" target="_blank" rel="noopener noreferrer">
        <div class="media-file-preview">
          <span class="media-file-badge ${escapeHTML(badge.cls)}">${escapeHTML(badge.text)}</span>
          <div class="media-file-icon-box" aria-hidden="true">
            <div class="icon-line"></div>
            <div class="icon-img">🏔️</div>
            <div class="icon-bars"><span></span><span></span><span></span></div>
          </div>
        </div>
        <div class="media-file-body">
          <div class="media-file-name">${escapeHTML(label)}</div>
          <div class="media-file-type">${escapeHTML(badge.text)}</div>
        </div>
      </a>
    `;
  }).filter(Boolean);

  if (!visualCards.length && !fileCards.length && !mediaTitle && !mediaDesc) return "";

  const headerHtml = (mediaTitle || mediaDesc) ? `
    <div style="margin-bottom:8px;">
      ${mediaTitle ? `<div style="font-size:14.5px;font-weight:900;color:var(--primary);">${escapeHTML(mediaTitle)}</div>` : ""}
      ${mediaDesc ? `<div style="font-size:13px;color:var(--text-sub);margin-top:2px;white-space:pre-line;">${escapeHTML(mediaDesc)}</div>` : ""}
    </div>
  ` : "";

  const countClass = visualCards.length === 1 ? "count-1" : (visualCards.length === 2 ? "count-2" : "count-3");
  const visualHtml = visualCards.length ? `<div class="media-thumb-grid ${countClass}">${visualCards.join("")}</div>` : "";
  const filesHtml = fileCards.length ? `<div class="media-files-list">${fileCards.join("")}</div>` : "";

  return `<div style="margin-top:10px;">${headerHtml}${visualHtml}${filesHtml}</div>`;
}

function handleReviewImgError(imgEl) {
  const raw = imgEl.getAttribute("data-raw") || "";
  const cands = buildImageCandidates(raw);
  const idx = Number(imgEl.getAttribute("data-fb-idx") || "0") + 1;
  if (idx < cands.length) {
    imgEl.setAttribute("data-fb-idx", String(idx));
    imgEl.src = cands[idx];
    return;
  }
  const box = imgEl.closest(".thumb-box, .media-item-thumb, .media-only-thumb");
  if (box) {
    box.innerHTML = `<div style="display:flex;align-items:center;justify-content:center;height:100%;font-size:12px;color:var(--text-sub);padding:6px;text-align:center;">照片暫無法載入</div>`;
  }
}

function loadPortalState() {
  try {
    const raw = localStorage.getItem(PORTAL_CONFIG.STORAGE_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw);
    if (parsed.about) {
      state.about = {
        ...DEFAULT_ABOUT,
        ...parsed.about,
        stats: Array.isArray(parsed.about.stats) ? parsed.about.stats : DEFAULT_ABOUT.stats,
        photos: parseLinesList(parsed.about.photos),
        videos: parseLinesList(parsed.about.videos)
      };
    }
    if (Array.isArray(parsed.news)) {
      state.news = parsed.news.map(n => ({
        ...n,
        photos: parseLinesList(n.photos),
        videos: parseLinesList(n.videos),
        files: parseFilesList(n.files)
      }));
    }
    if (Array.isArray(parsed.reviews)) state.reviews = parsed.reviews;
    if (Array.isArray(parsed.safety)) state.safety = parsed.safety;
  } catch (e) {}
}

function savePortalStateLocal() {
  localStorage.setItem(PORTAL_CONFIG.STORAGE_KEY, JSON.stringify(state));
}

async function syncPortalFromCloud(silent) {
  if (!PORTAL_CONFIG.NEWS_API_URL || !PORTAL_CONFIG.NEWS_API_URL.startsWith("http")) {
    if (!silent) showToast("ℹ️ 尚未填入 NEWS_API_URL，目前顯示網頁預設與本機資料");
    return;
  }
  try {
    const res = await fetch(PORTAL_CONFIG.NEWS_API_URL + "?t=" + Date.now(), { cache: "no-store" });
    const data = await res.json();
    if (data && data.ok) {
      if (data.about) {
        let p1Val = String(data.about.p1 || "").trim();
        let p2Val = String(data.about.p2 || "").trim();
        let cloudStats = [];
        const rawStats = data.about.stats || data.about.stats_json;
        if (Array.isArray(rawStats)) {
          cloudStats = rawStats.filter(s => s && (s.num || s.label));
        } else if (typeof rawStats === "string" && rawStats.trim().startsWith("[")) {
          try {
            const parsedStats = JSON.parse(rawStats);
            if (Array.isArray(parsedStats)) cloudStats = parsedStats.filter(s => s && (s.num || s.label));
          } catch (e) {}
        }
        let cloudPhotos = parseLinesList(data.about.photos !== undefined ? data.about.photos : data.about.photos_json);
        let cloudVideos = parseLinesList(data.about.videos !== undefined ? data.about.videos : data.about.videos_json);

        if (p1Val.startsWith("{")) {
          try {
            const parsedP1 = JSON.parse(p1Val);
            if (parsedP1.p1) p1Val = String(parsedP1.p1).trim();
            if (!p2Val && parsedP1.p2) p2Val = String(parsedP1.p2).trim();
            if (!cloudStats.length && Array.isArray(parsedP1.stats)) cloudStats = parsedP1.stats.filter(s => s && (s.num || s.label));
            if (!cloudPhotos.length && parsedP1.photos) cloudPhotos = parseLinesList(parsedP1.photos);
            if (!cloudVideos.length && parsedP1.videos) cloudVideos = parseLinesList(parsedP1.videos);
          } catch (e) {}
        }
        state.about = {
          p1: p1Val || state.about.p1,
          p2: p2Val || state.about.p2,
          mediaTitle: String(data.about.mediaTitle || data.about.media_title || "").trim(),
          mediaDesc: String(data.about.mediaDesc || data.about.media_desc || "").trim(),
          stats: cloudStats.length ? cloudStats : state.about.stats,
          photos: cloudPhotos,
          videos: cloudVideos
        };
      }
      if (Array.isArray(data.news) && data.news.length) {
        state.news = data.news.map(n => ({
          ...n,
          mediaTitle: String(n.mediaTitle || n.media_title || "").trim(),
          mediaDesc: String(n.mediaDesc || n.media_desc || "").trim(),
          photos: parseLinesList(n.photos !== undefined ? n.photos : n.photos_json),
          videos: parseLinesList(n.videos !== undefined ? n.videos : n.videos_json),
          files: parseFilesList(n.files !== undefined ? n.files : n.files_json)
        }));
      }
      if (Array.isArray(data.reviews) && data.reviews.length) state.reviews = data.reviews;
      if (Array.isArray(data.safety) && data.safety.length) state.safety = data.safety;
      savePortalStateLocal();
      renderAll();
      syncAdminForms();
      if (!silent) showToast("☁️ 已從 Google 試算表同步最新首頁資料");
    }
  } catch (e) {
    if (!silent) showToast("⚠️ 雲端同步失敗，請檢查 NEWS_API_URL 與部署狀態");
  }
}

async function pushSectionToCloud(section, payload) {
  if (!PORTAL_CONFIG.NEWS_API_URL || !PORTAL_CONFIG.NEWS_API_URL.startsWith("http")) {
    showToast("💾 已暫存本機（填入 NEWS_API_URL 後即跨裝置同步至試算表）");
    return false;
  }
  try {
    const res = await fetch(PORTAL_CONFIG.NEWS_API_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({
        action: "savePortalSection",
        adminCode: adminCodeVerified,
        section: section,
        data: payload
      })
    });
    const result = await res.json();
    if (result && result.ok) {
      showToast("☁️ 已同步寫入 Google 試算表！");
      return true;
    }
    showToast("❌ 雲端寫入失敗：" + (result?.error || "請檢查 Apps Script"));
    return false;
  } catch (e) {
    showToast("⚠️ 無法寫入雲端試算表，已先暫存本機");
    return false;
  }
}

function switchTab(tabId, btn) {
  document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
  document.querySelectorAll(".tab-panel").forEach(p => p.classList.remove("active"));
  const targetBtn = btn || document.querySelector(`.tab-btn[data-tab="${tabId}"]`);
  if (targetBtn) targetBtn.classList.add("active");
  const target = document.getElementById("tab-" + tabId);
  if (target) target.classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function switchAdminSubtab(subId, btn) {
  document.querySelectorAll(".admin-subtab").forEach(b => b.classList.remove("active"));
  if (btn) btn.classList.add("active");
  ["reviews", "about", "news", "safety", "codes"].forEach(k => {
    const el = document.getElementById("adminSub-" + k);
    if (el) el.style.display = (k === subId) ? "block" : "none";
  });
  if (subId === "codes" && adminCodeVerified) loadAdminCodes();
}

function jumpToAdmin(subId) {
  const panel = document.getElementById("adminPanel");
  const btn = document.querySelector(`.admin-subtab[data-admin-subtab="${subId}"]`);
  switchAdminSubtab(subId, btn);
  if (panel) panel.scrollIntoView({ behavior: "smooth", block: "start" });
}

function renderAll() {
  renderAbout();
  renderNews();
  renderYearTabs();
  renderReviews();
  renderSafety();
  renderAdminLists();
}

function renderThumbsHtml(rawPhotos, titlePrefix) {
  const list = (rawPhotos || []).map(p => String(p || "").trim()).filter(Boolean);
  if (!list.length) return "";
  return `
    <div class="thumb-grid" style="margin-top:10px;">
      ${list.map((raw, i) => {
        const cands = buildImageCandidates(raw);
        const firstUrl = cands[0] || "";
        const caption = `${titlePrefix || ""}（照片 ${i + 1}）`;
        return `
          <div class="thumb-box" data-lightbox-url="${escapeHTML(firstUrl)}" data-lightbox-caption="${escapeHTML(caption)}">
            <img src="${escapeHTML(firstUrl)}" data-raw="${escapeHTML(raw)}" data-fb-idx="0" data-review-img="1" alt="${escapeHTML(caption)}" loading="lazy" referrerpolicy="no-referrer" />
          </div>
        `;
      }).join("")}
    </div>
  `;
}

function renderAbout() {
  const box = document.getElementById("aboutContainer");
  const a = state.about || DEFAULT_ABOUT;
  const p1 = a.p1 ? `<p class="intro-text">${escapeHTML(a.p1)}</p>` : "";
  const p2 = a.p2 ? `<p class="intro-text" style="margin-bottom:0;">${escapeHTML(a.p2)}</p>` : "";
  const mediaHtml = renderMediaCardsHtml(a, "協會介紹");
  const stats = (a.stats || []).filter(s => s.num || s.label);
  const statHtml = stats.length ? `
    <div class="stat-strip">
      ${stats.map(s => `
        <div class="stat-box">
          <div class="stat-num">${escapeHTML(s.num)}</div>
          <div class="stat-label">${escapeHTML(s.label)}</div>
        </div>
      `).join("")}
    </div>
  ` : "";
  box.innerHTML = (p1 + p2 + mediaHtml + statHtml) || `<div style="color:var(--text-sub);">尚無介紹內容。</div>`;
  box.querySelectorAll('img[data-review-img="1"]').forEach(img => {
    img.addEventListener("error", () => handleReviewImgError(img));
  });
}

function renderNews() {
  const box = document.getElementById("newsContainer");
  const list = state.news || [];
  if (!list.length) {
    box.innerHTML = `<div style="color:var(--text-sub);">目前無公告事項。</div>`;
    return;
  }
  box.innerHTML = list.map(n => `
    <div class="news-item">
      <div class="news-meta">
        ${n.tag ? `<span class="news-tag ${escapeHTML(n.tagClass || "")}">${escapeHTML(n.tag)}</span>` : ""}
        ${n.date ? `<span>${escapeHTML(formatReviewDate(n.date))}</span>` : ""}
      </div>
      ${n.title ? `<div class="news-title">${escapeHTML(n.title)}</div>` : ""}
      ${n.desc ? `<div class="news-desc">${escapeHTML(n.desc)}</div>` : ""}
      ${renderMediaCardsHtml(n, n.title || "公告")}
    </div>
  `).join("");
  box.querySelectorAll('img[data-review-img="1"]').forEach(img => {
    img.addEventListener("error", () => handleReviewImgError(img));
  });
}

function renderYearTabs() {
  const years = ["ALL", ...new Set((state.reviews || []).map(r => String(r.year || "2026")))].sort((a, b) => {
    if (a === "ALL") return -1;
    if (b === "ALL") return 1;
    return Number(b) - Number(a);
  });
  if (!years.includes(activeYear)) activeYear = "ALL";
  const box = document.getElementById("yearTabs");
  box.innerHTML = years.map(y => `
    <button type="button" class="year-tab ${y === activeYear ? "active" : ""}" data-year="${escapeHTML(y)}">
      ${y === "ALL" ? "全部年份" : escapeHTML(y) + " 年"}
    </button>
  `).join("");
}

function setYear(year) {
  activeYear = year;
  renderYearTabs();
  renderReviews();
}

function formatReviewDate(val) {
  const s = String(val || "").trim();
  if (!s) return "";
  if (/^\d{4}[\/\-]\d{1,2}[\/\-]\d{1,2}$/.test(s)) return s.replace(/-/g, "/");
  const d = new Date(s);
  if (!isNaN(d.getTime())) {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}/${m}/${day}`;
  }
  return s;
}

function renderReviews() {
  const box = document.getElementById("reviewsContainer");
  const list = activeYear === "ALL"
    ? state.reviews
    : state.reviews.filter(r => String(r.year || "") === activeYear);

  if (!list.length) {
    box.innerHTML = `<div style="color:var(--text-sub);text-align:center;padding:16px;">該年份尚無回顧紀錄。</div>`;
    return;
  }

  box.innerHTML = list.map(r => {
    const thumbsHtml = renderThumbsHtml(r.photos, r.title || "");
    const safeAlbumUrl = sanitizeHttpUrl(r.albumUrl);
    const albumHtml = safeAlbumUrl
      ? `<div style="margin-top:8px;text-align:right;"><a href="${escapeHTML(safeAlbumUrl)}" target="_blank" rel="noopener noreferrer" style="font-size:13px;font-weight:800;color:var(--accent);text-decoration:none;">📂 開啟雲端相簿 →</a></div>`
      : "";
    return `
      <div class="review-card">
        <div class="review-header">
          <div class="review-title">${escapeHTML(r.title || "")}</div>
          ${r.date ? `<span class="review-date">${escapeHTML(formatReviewDate(r.date))}</span>` : ""}
        </div>
        ${r.desc ? `<p class="review-desc">${escapeHTML(r.desc)}</p>` : ""}
        ${thumbsHtml}
        ${albumHtml}
      </div>
    `;
  }).join("");

  box.querySelectorAll('img[data-review-img="1"]').forEach(img => {
    img.addEventListener("error", () => handleReviewImgError(img));
  });
}

function renderSafety() {
  const box = document.getElementById("safetyContainer");
  const list = state.safety || [];
  if (!list.length) {
    box.innerHTML = `<div style="color:var(--text-sub);">尚無安全宣導圖卡。</div>`;
    return;
  }
  box.innerHTML = list.map(s => {
    const safeUrl = sanitizeHttpUrl(lineSafeImageUrl(s.fileId));
    const dataAttrs = safeUrl
      ? `data-lightbox-url="${escapeHTML(safeUrl)}" data-lightbox-caption="${escapeHTML(s.title || "")}"`
      : "";
    return `
      <div class="safety-card" ${dataAttrs}>
        ${safeUrl ? `<div class="safety-thumb"><img src="${escapeHTML(safeUrl)}" alt="${escapeHTML(s.title)}" loading="lazy" /></div>` : ""}
        <div class="safety-body">
          ${s.title ? `<div class="safety-title">${escapeHTML(s.title)}</div>` : ""}
          ${s.desc ? `<p class="safety-desc">${escapeHTML(s.desc)}</p>` : ""}
        </div>
      </div>
    `;
  }).join("");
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
  btn.disabled = true;
  btn.textContent = "⏳ 驗證中...";
  try {
    const res = await fetch(PORTAL_CONFIG.AUTH_API_URL, {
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

    document.getElementById("adminBannerLabel").textContent =
      `🛡️ 幹部內容編修模式（${currentAdminLabel || "已驗證"}${isSuperAdmin ? "・最高管理員" : ""}）`;
    closeAdminAuthModal();
    document.body.classList.add("admin-mode");
    syncAdminForms();
    renderAdminLists();
    renderAdminCodes();
    showToast("✅ 已解鎖首頁編修後台");
  } catch (err) {
    showToast("⚠️ 驗證連線失敗，請稍後再試");
  } finally {
    btn.disabled = false;
    btn.textContent = "驗證解鎖";
  }
}

function exitAdminMode() {
  adminCodeVerified = "";
  currentAdminLabel = "";
  isSuperAdmin = false;
  revealedCodeRows = {};
  document.body.classList.remove("admin-mode");
  showToast("已退出編修後台");
}

async function loadAdminCodes() {
  const box = document.getElementById("adminCodesList");
  if (!box) return;
  box.innerHTML = `<div style="font-size:13px;color:var(--text-sub);">載入驗證碼中...</div>`;
  try {
    const res = await fetch(PORTAL_CONFIG.AUTH_API_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ action: "adminListCodes", adminCode: adminCodeVerified })
    });
    const result = await res.json();
    if (!result.ok) {
      box.innerHTML = `<div style="font-size:13px;color:var(--danger);">讀取失敗：${escapeHTML(result.error || "")}</div>`;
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
    box.innerHTML = `<div style="font-size:13px;color:var(--danger);">連線失敗，請稍後再試</div>`;
  }
}

function toggleRevealCode(rowIndex) {
  revealedCodeRows[rowIndex] = !revealedCodeRows[rowIndex];
  renderAdminCodes();
}

function renderAdminCodes() {
  const box = document.getElementById("adminCodesList");
  const addForm = document.getElementById("adminAddCodeForm");
  if (addForm) addForm.style.display = isSuperAdmin ? "block" : "none";

  if (!box) return;
  if (adminCodesList.length === 0) {
    box.innerHTML = `<div style="font-size:13px;color:var(--text-sub);">目前尚無驗證碼資料</div>`;
    return;
  }

  box.innerHTML = adminCodesList.map(c => {
    const safeRowIdx = Number(c.rowIndex) || 0;
    const isRevealed = !!revealedCodeRows[safeRowIdx];
    const maskedText = "•".repeat(Math.max(6, String(c.code || "").length));
    const displayCode = (isSuperAdmin || isRevealed) ? escapeHTML(c.code) : maskedText;

    const eyeBtn = !isSuperAdmin
      ? `<button type="button" class="btn btn-outline btn-sm" data-code-action="reveal" data-row="${safeRowIdx}">${isRevealed ? "🙈 隱藏" : "👁️ 顯示"}</button>`
      : "";
    const superBtns = isSuperAdmin
      ? `<button type="button" class="btn btn-outline btn-sm" data-code-action="toggle" data-row="${safeRowIdx}" data-active="${c.active ? "0" : "1"}">${c.active ? "⏸ 停用" : "▶ 啟用"}</button>
         <button type="button" class="btn btn-danger btn-sm" data-code-action="delete" data-row="${safeRowIdx}" data-label="${escapeHTML(c.label)}">🗑️</button>`
      : "";

    return `
      <div class="admin-item-row" style="border-left:4px solid ${c.active ? "var(--primary)" : "#94A3B8"};">
        <div>
          <strong>${escapeHTML(c.label)}</strong>
          <span style="margin-left:6px;font-size:12px;font-weight:800;color:${c.active ? "var(--primary-mid)" : "var(--danger)"};">${c.active ? "啟用中" : "已停用"}</span>
          <div style="font-size:13px;color:var(--text-sub);margin-top:2px;">
            驗證碼：<code>${displayCode}</code>
          </div>
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          ${eyeBtn}
          <button type="button" class="btn btn-outline btn-sm" data-code-action="edit" data-row="${safeRowIdx}" data-label="${escapeHTML(c.label)}">✏️ 修改</button>
          ${superBtns}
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
    const res = await fetch(PORTAL_CONFIG.AUTH_API_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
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
  const newCode = prompt(`請輸入「${label}」的新驗證碼：`);
  if (newCode === null) return;
  const trimmed = newCode.trim();
  if (!trimmed) { showToast("⚠️ 驗證碼不可空白！"); return; }
  try {
    const res = await fetch(PORTAL_CONFIG.AUTH_API_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ action: "adminUpdateCode", adminCode: adminCodeVerified, rowIndex, newCode: trimmed })
    });
    const result = await res.json();
    if (!result.ok) { showToast("❌ " + (result.error || "修改失敗")); return; }
    if (adminCodesList.find(c => c.rowIndex === rowIndex && c.code === adminCodeVerified)) {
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
    const res = await fetch(PORTAL_CONFIG.AUTH_API_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ action: "adminToggleCode", adminCode: adminCodeVerified, rowIndex, active: nextActive })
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
  if (!confirm(`確定要刪除「${label}」的驗證碼嗎？`)) return;
  try {
    const res = await fetch(PORTAL_CONFIG.AUTH_API_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ action: "adminDeleteCode", adminCode: adminCodeVerified, rowIndex })
    });
    const result = await res.json();
    if (!result.ok) { showToast("❌ " + (result.error || "刪除失敗")); return; }
    showToast("🗑️ 已刪除驗證碼");
    await loadAdminCodes();
  } catch (err) {
    showToast("⚠️ 連線失敗，請稍後再試");
  }
}

function syncAdminForms() {
  const a = state.about || DEFAULT_ABOUT;
  document.getElementById("aboutP1").value = a.p1 || "";
  document.getElementById("aboutP2").value = a.p2 || "";
  document.getElementById("aboutMediaTitle").value = a.mediaTitle || a.media_title || "";
  document.getElementById("aboutMediaDesc").value = a.mediaDesc || a.media_desc || "";
  document.getElementById("aboutPhotos").value = (a.photos || []).join("\n");
  document.getElementById("aboutVideos").value = (a.videos || []).join("\n");
  const st = (Array.isArray(a.stats) && a.stats.length) ? a.stats : DEFAULT_ABOUT.stats;
  document.getElementById("stat1Num").value = st[0]?.num || "";
  document.getElementById("stat1Label").value = st[0]?.label || "";
  document.getElementById("stat2Num").value = st[1]?.num || "";
  document.getElementById("stat2Label").value = st[1]?.label || "";
  document.getElementById("stat3Num").value = st[2]?.num || "";
  document.getElementById("stat3Label").value = st[2]?.label || "";
}

async function saveAboutData() {
  const stats = [
    { num: document.getElementById("stat1Num").value.trim(), label: document.getElementById("stat1Label").value.trim() },
    { num: document.getElementById("stat2Num").value.trim(), label: document.getElementById("stat2Label").value.trim() },
    { num: document.getElementById("stat3Num").value.trim(), label: document.getElementById("stat3Label").value.trim() }
  ];
  const photos = parseLinesList(document.getElementById("aboutPhotos").value);
  const videos = parseLinesList(document.getElementById("aboutVideos").value);
  state.about = {
    p1: document.getElementById("aboutP1").value.trim(),
    p2: document.getElementById("aboutP2").value.trim(),
    mediaTitle: document.getElementById("aboutMediaTitle").value.trim(),
    mediaDesc: document.getElementById("aboutMediaDesc").value.trim(),
    photos,
    videos,
    stats
  };
  savePortalStateLocal();
  renderAbout();
  const ok = await pushSectionToCloud("about", state.about);
  if (ok) syncAdminForms();
}

async function saveReviewItem() {
  const title = document.getElementById("revTitle").value.trim();
  if (!title) { showToast("⚠️ 請輸入行程抬頭！"); return; }
  const photos = document.getElementById("revPhotos").value
    .split(/\r?\n/).map(s => s.trim()).filter(Boolean);
  const item = {
    year: document.getElementById("revYear").value.trim() || "2027",
    date: document.getElementById("revDate").value.trim(),
    title,
    desc: document.getElementById("revDesc").value.trim(),
    photos,
    albumUrl: document.getElementById("revAlbumUrl").value.trim()
  };
  if (editingReviewIdx >= 0) state.reviews[editingReviewIdx] = item;
  else state.reviews.unshift(item);
  savePortalStateLocal();
  resetReviewForm();
  renderYearTabs();
  renderReviews();
  renderAdminLists();
  await pushSectionToCloud("reviews", state.reviews);
}

function editReviewItem(idx) {
  editingReviewIdx = idx;
  const r = state.reviews[idx];
  document.getElementById("reviewFormTitle").textContent = "✏️ 修改行程回顧";
  document.getElementById("revYear").value = r.year || "2027";
  document.getElementById("revDate").value = formatReviewDate(r.date);
  document.getElementById("revTitle").value = r.title || "";
  document.getElementById("revDesc").value = r.desc || "";
  document.getElementById("revPhotos").value = (r.photos || []).join("\n");
  document.getElementById("revAlbumUrl").value = r.albumUrl || "";
  jumpToAdmin("reviews");
}

async function deleteReviewItem(idx) {
  if (!confirm("確定刪除此筆行程回顧？")) return;
  state.reviews.splice(idx, 1);
  if (editingReviewIdx === idx) resetReviewForm();
  savePortalStateLocal();
  renderYearTabs();
  renderReviews();
  renderAdminLists();
  await pushSectionToCloud("reviews", state.reviews);
}

function resetReviewForm() {
  editingReviewIdx = -1;
  document.getElementById("reviewFormTitle").textContent = "➕ 新增／修改行程回顧";
  document.getElementById("revYear").value = "2027";
  document.getElementById("revDate").value = "";
  document.getElementById("revTitle").value = "";
  document.getElementById("revDesc").value = "";
  document.getElementById("revPhotos").value = "";
  document.getElementById("revAlbumUrl").value = PORTAL_CONFIG.DRIVE_FOLDER_URL;
}

async function saveNewsItem() {
  const title = document.getElementById("newsTitle").value.trim();
  if (!title) { showToast("⚠️ 請輸入公告抬頭！"); return; }
  const item = {
    date: document.getElementById("newsDate").value.trim(),
    tag: document.getElementById("newsTagText").value.trim(),
    tagClass: document.getElementById("newsTagStyle").value,
    title,
    desc: document.getElementById("newsDesc").value.trim(),
    mediaTitle: document.getElementById("newsMediaTitle").value.trim(),
    mediaDesc: document.getElementById("newsMediaDesc").value.trim(),
    photos: parseLinesList(document.getElementById("newsPhotos").value),
    videos: parseLinesList(document.getElementById("newsVideos").value),
    files: parseFilesList(document.getElementById("newsFiles").value)
  };
  if (editingNewsIdx >= 0) state.news[editingNewsIdx] = item;
  else state.news.unshift(item);
  savePortalStateLocal();
  resetNewsForm();
  renderNews();
  renderAdminLists();
  await pushSectionToCloud("news", state.news);
}

function editNewsItem(idx) {
  editingNewsIdx = idx;
  const n = state.news[idx];
  document.getElementById("newsFormTitle").textContent = "✏️ 修改公告";
  document.getElementById("newsDate").value = formatReviewDate(n.date);
  document.getElementById("newsTagText").value = n.tag || "";
  document.getElementById("newsTagStyle").value = n.tagClass || "";
  document.getElementById("newsTitle").value = n.title || "";
  document.getElementById("newsDesc").value = n.desc || "";
  document.getElementById("newsMediaTitle").value = n.mediaTitle || n.media_title || "";
  document.getElementById("newsMediaDesc").value = n.mediaDesc || n.media_desc || "";
  document.getElementById("newsPhotos").value = (n.photos || []).join("\n");
  document.getElementById("newsVideos").value = (n.videos || []).join("\n");
  document.getElementById("newsFiles").value = (n.files || []).map(f => `${f.name || "檔名"}|${f.url || ""}`).join("\n");
  jumpToAdmin("news");
}

async function deleteNewsItem(idx) {
  if (!confirm("確定刪除此筆公告？")) return;
  state.news.splice(idx, 1);
  if (editingNewsIdx === idx) resetNewsForm();
  savePortalStateLocal();
  renderNews();
  renderAdminLists();
  await pushSectionToCloud("news", state.news);
}

function resetNewsForm() {
  editingNewsIdx = -1;
  document.getElementById("newsFormTitle").textContent = "📢 新增／修改公告";
  ["newsDate", "newsTagText", "newsTitle", "newsDesc", "newsMediaTitle", "newsMediaDesc", "newsPhotos", "newsVideos", "newsFiles"].forEach(id => {
    document.getElementById(id).value = "";
  });
}

async function saveSafetyItem() {
  const title = document.getElementById("safeTitle").value.trim();
  if (!title) { showToast("⚠️ 請輸入安全宣導抬頭！"); return; }
  const item = {
    title,
    fileId: document.getElementById("safeFileId").value.trim(),
    desc: document.getElementById("safeDesc").value.trim()
  };
  if (editingSafetyIdx >= 0) state.safety[editingSafetyIdx] = item;
  else state.safety.push(item);
  savePortalStateLocal();
  resetSafetyForm();
  renderSafety();
  renderAdminLists();
  await pushSectionToCloud("safety", state.safety);
}

function editSafetyItem(idx) {
  editingSafetyIdx = idx;
  const s = state.safety[idx];
  document.getElementById("safetyFormTitle").textContent = "✏️ 修改安全宣導圖卡";
  document.getElementById("safeTitle").value = s.title || "";
  document.getElementById("safeFileId").value = s.fileId || "";
  document.getElementById("safeDesc").value = s.desc || "";
  jumpToAdmin("safety");
}

async function deleteSafetyItem(idx) {
  if (!confirm("確定刪除此張安全宣導圖卡？")) return;
  state.safety.splice(idx, 1);
  if (editingSafetyIdx === idx) resetSafetyForm();
  savePortalStateLocal();
  renderSafety();
  renderAdminLists();
  await pushSectionToCloud("safety", state.safety);
}

function resetSafetyForm() {
  editingSafetyIdx = -1;
  document.getElementById("safetyFormTitle").textContent = "🛡️ 新增／修改安全宣導圖卡";
  ["safeTitle", "safeFileId", "safeDesc"].forEach(id => {
    document.getElementById(id).value = "";
  });
}

function renderAdminLists() {
  document.getElementById("adminReviewsList").innerHTML = state.reviews.map((r, i) => `
    <div class="admin-item-row">
      <div><strong>[${escapeHTML(r.year)}] ${escapeHTML(r.title)}</strong> <span style="font-size:12.5px;color:var(--text-sub);">(${(r.photos || []).length} 張圖)</span></div>
      <div style="display:flex;gap:6px;">
        <button type="button" class="btn btn-outline btn-sm" data-list-action="edit-review" data-idx="${i}">✏️</button>
        <button type="button" class="btn btn-danger btn-sm" data-list-action="delete-review" data-idx="${i}">🗑️</button>
      </div>
    </div>
  `).join("");

  document.getElementById("adminNewsList").innerHTML = state.news.map((n, i) => `
    <div class="admin-item-row">
      <div><strong>${escapeHTML(n.title)}</strong> <span style="font-size:12.5px;color:var(--text-sub);">(${escapeHTML(formatReviewDate(n.date))}・${(n.photos || []).length}圖/${(n.videos || []).length}影/${(n.files || []).length}檔)</span></div>
      <div style="display:flex;gap:6px;">
        <button type="button" class="btn btn-outline btn-sm" data-list-action="edit-news" data-idx="${i}">✏️</button>
        <button type="button" class="btn btn-danger btn-sm" data-list-action="delete-news" data-idx="${i}">🗑️</button>
      </div>
    </div>
  `).join("");

  document.getElementById("adminSafetyList").innerHTML = state.safety.map((s, i) => `
    <div class="admin-item-row">
      <div><strong>${escapeHTML(s.title)}</strong></div>
      <div style="display:flex;gap:6px;">
        <button type="button" class="btn btn-outline btn-sm" data-list-action="edit-safety" data-idx="${i}">✏️</button>
        <button type="button" class="btn btn-danger btn-sm" data-list-action="delete-safety" data-idx="${i}">🗑️</button>
      </div>
    </div>
  `).join("");
}

function exportPortalConfigJSON() {
  const jsonStr = JSON.stringify(state, null, 2);
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(jsonStr).then(() => showToast("📋 已複製首頁設定 JSON！"));
  }
}

function openLightbox(url, caption) {
  const safeUrl = sanitizeHttpUrl(url);
  if (!safeUrl) return;
  document.getElementById("lightboxImg").src = safeUrl;
  document.getElementById("lightboxCaption").textContent = String(caption || "");
  document.getElementById("lightbox").classList.add("open");
}

function closeLightbox() {
  document.getElementById("lightbox").classList.remove("open");
  document.getElementById("lightboxImg").src = "";
}

function showToast(msg) {
  const el = document.getElementById("toastMsg");
  el.textContent = msg;
  el.style.display = "block";
  clearTimeout(el._timer);
  el._timer = setTimeout(() => { el.style.display = "none"; }, 2800);
}

function sanitizeHttpUrl(url) {
  const s = String(url || "").trim();
  if (!s) return "";
  if (/^https?:\/\//i.test(s)) return s;
  return "";
}

function escapeHTML(str) {
  return String(str || "").replace(/[&<>"']/g, m => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[m]));
}

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".tab-btn[data-tab]").forEach(btn => {
    btn.addEventListener("click", () => {
      switchTab(btn.getAttribute("data-tab"), btn);
    });
  });

  loadPortalState();
  renderAll();
  syncAdminForms();
  syncPortalFromCloud(true);

  const mainTitle = document.getElementById("mainTitle");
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

  const adminCodeInput = document.getElementById("adminCodeInput");
  if (adminCodeInput) {
    adminCodeInput.addEventListener("keydown", e => {
      if (e.key === "Enter") confirmAdminAuth();
    });
  }

  const lightbox = document.getElementById("lightbox");
  if (lightbox) {
    lightbox.addEventListener("click", e => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  const lightboxCloseBtn = document.getElementById("lightboxCloseBtn");
  if (lightboxCloseBtn) {
    lightboxCloseBtn.addEventListener("click", closeLightbox);
  }

  document.addEventListener("click", e => {
    const adminSubBtn = e.target.closest(".admin-subtab[data-admin-subtab]");
    if (adminSubBtn) {
      switchAdminSubtab(adminSubBtn.getAttribute("data-admin-subtab"), adminSubBtn);
      return;
    }

    const yearBtn = e.target.closest(".year-tab[data-year]");
    if (yearBtn) {
      setYear(yearBtn.getAttribute("data-year"));
      return;
    }

    const lbTrigger = e.target.closest("[data-lightbox-url]");
    if (lbTrigger) {
      openLightbox(
        lbTrigger.getAttribute("data-lightbox-url"),
        lbTrigger.getAttribute("data-lightbox-caption")
      );
      return;
    }

    const actionBtn = e.target.closest("[data-action]");
    if (actionBtn) {
      const act = actionBtn.getAttribute("data-action");
      switch (act) {
        case "jump-codes": jumpToAdmin("codes"); break;
        case "sync-cloud": syncPortalFromCloud(); break;
        case "export-json": exportPortalConfigJSON(); break;
        case "exit-admin": exitAdminMode(); break;
        case "save-review": saveReviewItem(); break;
        case "reset-review": resetReviewForm(); break;
        case "save-about": saveAboutData(); break;
        case "save-news": saveNewsItem(); break;
        case "reset-news": resetNewsForm(); break;
        case "save-safety": saveSafetyItem(); break;
        case "reset-safety": resetSafetyForm(); break;
        case "add-code": addAdminCode(); break;
        case "load-codes": loadAdminCodes(); break;
        case "close-auth": closeAdminAuthModal(); break;
        case "confirm-auth": confirmAdminAuth(); break;
      }
      return;
    }

    const listBtn = e.target.closest("[data-list-action]");
    if (listBtn) {
      const act = listBtn.getAttribute("data-list-action");
      const idx = Number(listBtn.getAttribute("data-idx"));
      switch (act) {
        case "edit-review": editReviewItem(idx); break;
        case "delete-review": deleteReviewItem(idx); break;
        case "edit-news": editNewsItem(idx); break;
        case "delete-news": deleteNewsItem(idx); break;
        case "edit-safety": editSafetyItem(idx); break;
        case "delete-safety": deleteSafetyItem(idx); break;
      }
      return;
    }

    const codeBtn = e.target.closest("[data-code-action]");
    if (codeBtn) {
      const act = codeBtn.getAttribute("data-code-action");
      const row = Number(codeBtn.getAttribute("data-row"));
      const label = codeBtn.getAttribute("data-label") || "";
      switch (act) {
        case "reveal": toggleRevealCode(row); break;
        case "edit": editAdminCode(row, label); break;
        case "toggle": toggleAdminCode(row, codeBtn.getAttribute("data-active") === "1"); break;
        case "delete": deleteAdminCode(row, label); break;
      }
    }
  });
});
