const CONFIG = {
  VOTE_API_URL: "https://script.google.com/macros/s/AKfycbznr_y4Ux1-vCMsy4EkDOw3VmRNYxEEeCGliajsZm6Se5DTV3fwneA9aMJ3W4f-3PPneA/exec",
  AUTH_API_URL: "https://script.google.com/macros/s/AKfycbwr-91obEP4nGYaxQNJdv0M0mixZwmtN8Whwv8ybeBkyoHLoVmY1SnDwL5QI9-8Ruvm4g/exec",
  PORTAL_URL: "https://yongqing-tainan.github.io/yongqing-2027/",
  MAX_VOTES: 6,
  HOT_THRESHOLD: 8,
  OK_THRESHOLD: 4,
  STORAGE_MEMBER_KEY: "yq_2027_q2_member_v8",
  STORAGE_CADRE_KEY: "yq_2027_q2_cadre_v8"
};

const TRIPS_DATA = [
  { id: "T01", month: "5月", date: "2027/05/09 (日)", title: "【南投魚池】日月潭線：澀水親水步道", days: "1日", category: "綜合主題", difficulty: "初階休閒", bus: "43人座大巴", desc: "漫步水上平台與竹林瀑布，聽著潺潺溪水森呼吸，夏日最療癒的清涼親子路線！" },
  { id: "T02", month: "5月", date: "2027/05/15 (六)", title: "【嘉義阿里山】阿里山線：水漾森林秘境健行", days: "1日", category: "中級山單日", difficulty: "中階健腳", bus: "9人座小巴×2", desc: "枯木倒映碧綠湖水的夢幻仙境！穿過蒼鬱杉林，親眼見證台灣最迷人的高山堰塞湖。" },
  { id: "T03", month: "5月", date: "2027/05/30 (日)", title: "【嘉義阿里山】阿里山線：特富野古道柳杉林避暑", days: "1日", category: "綜合主題", difficulty: "初階休閒", bus: "43人座大巴", desc: "踏著歷史舊鐵道與木橋，沉浸在高海拔参天柳杉霧林中，吹著天然冷氣輕鬆健行。" },
  { id: "T04", month: "5月", date: "2027/05 連假旗艦", title: "【台中/宜蘭】南湖群峰（5天7百岳旗艦縱走）", days: "5日", category: "百岳旗艦", difficulty: "高階百岳", bus: "9人座小巴接駁", desc: "走進帝王之山的冰河圈谷與壯麗稜線！一次完登 7 座百岳，寫下最震撼的高山史詩。" },
  { id: "T05", month: "6月", date: "2027/06 旗艦團", title: "【高雄/南投】玉山後四峰（4天4百岳旗艦團）", days: "4日", category: "百岳旗艦", difficulty: "高階百岳", bus: "9人座小巴接駁", desc: "夜宿全台最高圓峰山屋，從容用 4 天探訪南玉山、鹿山、東小南山與玉山南峰的蒼茫雲海。" },
  { id: "T06", month: "6月", date: "2027/06/27 (日)", title: "【南投魚池】日月潭雙岳小百岳集章（貓囒山＋後尖山）", days: "1日", category: "小百岳集章", difficulty: "初階休閒", bus: "43人座大巴", desc: "一次打包兩座小百岳！漫遊紅檜紅茶園、俯瞰日月潭碧波絕景，輕鬆集章超有成就感。" },
  { id: "T07", month: "7月", date: "2027/07/04 (日)", title: "【嘉義/雲林】阿豐縱走（阿里山接豐山秘境）", days: "1日", category: "中級山單日", difficulty: "中階健腳", bus: "9人座小巴×2", desc: "從阿里山一路縱走下切豐山，沿途盡覽原始溪谷、巨木與飛瀑，專為熱愛探秘的健腳打造。" },
  { id: "T08", month: "8月", date: "2027/08/01 (日)", title: "【雲林古坑】草嶺竹林秘境O型：嘉南雲峰＋石壁山(#055)＋好望角", days: "1日", category: "小百岳集章", difficulty: "初階休閒（A/B雙線）", bus: "9人座小巴×2", desc: "穿梭翠綠如海的孟宗竹林與峽谷奇景，A 線挑戰竹海O型、B 線悠遊木馬古道與萬年峽谷。" },
  { id: "T09", month: "8月", date: "2027/08/07 (六)–08/08 (日)", title: "【宜蘭大同】松蘿湖（十七歲少女之湖）免背公糧帳篷秘境團", days: "2日", category: "中級山縱走", difficulty: "中階健腳", bus: "9人座小巴×2（玉蘭茶園進出）", desc: "一睹薄霧輕籠的高山湖泊倒影！免背公糧帳篷輕鬆住湖畔，下山還能順泡礁溪溫泉。" },
  { id: "T10", month: "8月", date: "2027/08/15 (日)", title: "【苗栗南庄】加哈縱走：加里山(#034小百岳之王)＋哈堪尼山O型", days: "1日", category: "中級山單日", difficulty: "中階健腳（A/B雙線）", bus: "9人座小巴×2", desc: "在台版富士山巨木森林中穿梭攀爬！A 線完走加哈 O 型大滿足，B 線經典單攻小百岳之王。" },
  { id: "T11", month: "8月", date: "2027/08/21 (六)–08/22 (日)", title: "【台東/花蓮】花東雙金針花海（太麻里山#097＋六十石山）＆萬人山(#095)＋瓦拉米吊橋", days: "2日", category: "綜合主題", difficulty: "初階休閒", bus: "9人座小巴×2（宿池上或富里）", desc: "季節限定金黃色花毯！一次走遍兩大金針花海、兩座小百岳與壯觀的瓦拉米山風吊橋。" },
  { id: "T12", month: "8月", date: "2027/08/29 (日)", title: "【台中和平】大雪山・鳶嘴稍來山縱走", days: "1日", category: "中級山縱走", difficulty: "中階健腳（岩稜攀爬）", bus: "9人座小巴×2（27K進、35K出）", desc: "心跳加速的鳶嘴尖聳岩稜攀爬，接續稍來山雲端紅檜步道，風景與刺激感滿點的經典名稜！" }
];

let currentMonthFilter = "ALL";
let currentCatFilter = "ALL";
let titleClickCount = 0;
let titleClickTimer = null;
let adminCodeVerified = "";
let currentAdminLabel = "";
let isSuperAdmin = false;
let revealedCodeRows = {};
let adminCodesList = [];
let isSubmitting = false;
let isReceiptShowing = false;

let memberState = {
  name: "",
  selectedIds: [],
  wish1: { name: "", days: "2日", note: "" },
  wish2: { name: "", days: "1日", note: "" }
};

let cadreState = {
  cadreName: "",
  voterRecords: {},
  claims: {},
  wishClaims: {},
  remoteWishClaims: {}
};

function syncFromCloud(silent) {
  if (!CONFIG.VOTE_API_URL || !CONFIG.VOTE_API_URL.startsWith("http")) {
    if (!silent) showToast("ℹ️ 尚未填入 VOTE_API_URL，請幹部於 CONFIG 區設定！");
    return;
  }
  fetch(CONFIG.VOTE_API_URL + "?t=" + Date.now(), { cache: "no-store" })
    .then(res => res.json())
    .then(data => {
      if (data && data.ok) {
        const incomingVoters = data.voterRecords || data.voters || {};
        cadreState.voterRecords = incomingVoters;
        if (data.claims && typeof data.claims === "object") {
          Object.keys(data.claims).forEach(tid => {
            const remoteC = data.claims[tid];
            const localC = cadreState.claims[tid];
            if (!localC || !localC.dirty) {
              const keepGuide = (remoteC.guide || "").trim() || (localC && localC.guide ? localC.guide : "");
              const keepMonth = (remoteC.month || "").trim() || (localC && localC.month ? localC.month : "");
              const keepLeader = (remoteC.leader || "").trim() || (localC && localC.leader ? localC.leader : "");
              const keepReroute = (remoteC.reroute && remoteC.reroute.active)
                ? remoteC.reroute
                : ((localC && localC.reroute && localC.reroute.active) ? localC.reroute : { active: false });
              cadreState.claims[tid] = {
                leader: keepLeader,
                guide: keepGuide,
                month: keepMonth,
                reroute: keepReroute,
                dirty: false,
                lastSync: (localC && localC.lastSync) ? localC.lastSync : ""
              };
            }
          });
        }
        if (data.wishClaims && typeof data.wishClaims === "object") {
          cadreState.remoteWishClaims = data.wishClaims;
        }
        saveCadreStorage();
        renderTrips();
        renderAggregatedWishes();
        if (activeInspectorMode) renderCadreInspector_();
        const count = Object.keys(cadreState.voterRecords).length;
        const summary = document.getElementById("parseSummary");
        if (summary) summary.textContent = "";
        if (!silent) showToast(`☁️ 同步成功！共 ${count} 位山友紀錄`);
      }
    })
    .catch(() => {
      if (!silent) showToast("⚠️ 無法連線至試算表 API，請確認 Apps Script 已部署");
    });
}

function setupFooterScrollObserver() {
  const target = document.getElementById("finalSubmitWrapper");
  const footer = document.getElementById("stickyFooter");
  if (!target || !footer || !("IntersectionObserver" in window)) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting || isReceiptShowing) {
        footer.classList.add("hidden-by-scroll");
      } else {
        footer.classList.remove("hidden-by-scroll");
      }
    });
  }, { threshold: 0.15 });
  observer.observe(target);
}

function scrollToSubmitArea() {
  const el = document.getElementById("wishAndSubmitSection");
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

function loadFromStorage() {
  try {
    const mRaw = localStorage.getItem(CONFIG.STORAGE_MEMBER_KEY);
    if (mRaw) memberState = { ...memberState, ...JSON.parse(mRaw) };
    const cRaw = localStorage.getItem(CONFIG.STORAGE_CADRE_KEY);
    if (cRaw) cadreState = { ...cadreState, ...JSON.parse(cRaw) };
  } catch (e) {}
}

function saveMemberDraft() {
  memberState.name = document.getElementById("memberName").value.trim();
  memberState.wish1 = {
    name: document.getElementById("wish1Name").value.trim(),
    days: document.getElementById("wish1Days").value,
    note: document.getElementById("wish1Note").value.trim()
  };
  memberState.wish2 = {
    name: document.getElementById("wish2Name").value.trim(),
    days: document.getElementById("wish2Days").value,
    note: document.getElementById("wish2Note").value.trim()
  };
  localStorage.setItem(CONFIG.STORAGE_MEMBER_KEY, JSON.stringify(memberState));
}

function syncMemberFormUI() {
  document.getElementById("memberName").value = memberState.name || "";
  document.getElementById("wish1Name").value = memberState.wish1?.name || "";
  document.getElementById("wish1Days").value = memberState.wish1?.days || "2日";
  document.getElementById("wish1Note").value = memberState.wish1?.note || "";
  document.getElementById("wish2Name").value = memberState.wish2?.name || "";
  document.getElementById("wish2Days").value = memberState.wish2?.days || "1日";
  document.getElementById("wish2Note").value = memberState.wish2?.note || "";
}

function saveCadreStorage() {
  localStorage.setItem(CONFIG.STORAGE_CADRE_KEY, JSON.stringify(cadreState));
  updateCadrePendingBadge();
}

function saveCadreName() {
  cadreState.cadreName = document.getElementById("cadreNameInput").value.trim();
  saveCadreStorage();
}

function updateCadrePendingBadge() {
  let count = 0;
  Object.values(cadreState.claims || {}).forEach(c => { if (c && c.dirty) count++; });
  Object.values(cadreState.wishClaims || {}).forEach(wc => { if (wc && wc.dirty) count++; });
  const el = document.getElementById("pendingCadreCount");
  if (el) el.textContent = count;
}

function setMonthFilter(month, btn) {
  currentMonthFilter = month;
  document.querySelectorAll("#monthFilters .chip").forEach(c => c.classList.remove("active"));
  if (btn) btn.classList.add("active");
  renderTrips();
}

function setCatFilter(cat, btn) {
  currentCatFilter = cat;
  document.querySelectorAll("#catFilters .chip").forEach(c => c.classList.remove("active"));
  if (btn) btn.classList.add("active");
  renderTrips();
}

function getVoteCounts() {
  const counts = {};
  TRIPS_DATA.forEach(t => counts[t.id] = 0);
  const norm = (s) => String(s || "").replace(/\s+/g, "").trim();

  Object.values(cadreState.voterRecords || {}).forEach(rec => {
    const rawList = Array.isArray(rec?.votes)
      ? rec.votes
      : String(rec?.votes || "").split(/[、,，;；\r\n]+/);

    const tokens = [];
    rawList.forEach(item => {
      String(item || "")
        .split(/[、,，;；\r\n]+/)
        .forEach(part => {
          const p = part.trim();
          if (p) tokens.push(p);
        });
    });

    const seenInRecord = new Set();
    tokens.forEach(val => {
      if (counts[val] !== undefined) {
        if (!seenInRecord.has(val)) {
          counts[val]++;
          seenInRecord.add(val);
        }
        return;
      }
      const codeMatch = val.match(/\b(T\d{1,2})\b/i) || val.match(/(T\d{1,2})/i);
      if (codeMatch) {
        const code = codeMatch[1].toUpperCase();
        if (counts[code] !== undefined && !seenInRecord.has(code)) {
          counts[code]++;
          seenInRecord.add(code);
        }
        return;
      }
      const nVal = norm(val);
      const byTitle = TRIPS_DATA.find(t => norm(t.title) === nVal || nVal.includes(norm(t.title)));
      if (byTitle && !seenInRecord.has(byTitle.id)) {
        counts[byTitle.id]++;
        seenInRecord.add(byTitle.id);
      }
    });
  });
  return counts;
}

function renderTrips() {
  const container = document.getElementById("tripListContainer");
  const voteCounts = getVoteCounts();
  const isMaxReached = memberState.selectedIds.length >= CONFIG.MAX_VOTES;

  const filtered = TRIPS_DATA.filter(trip => {
    const matchMonth = currentMonthFilter === "ALL" || trip.month === currentMonthFilter;
    const matchCat = currentCatFilter === "ALL" || trip.category === currentCatFilter;
    return matchMonth && matchCat;
  });

  if (filtered.length === 0) {
    container.innerHTML = `<div class="surface-card" style="text-align:center;color:var(--text-sub);">目前篩選條件無對應行程，請切換其他月份或類型。</div>`;
    return;
  }

  container.innerHTML = filtered.map(trip => {
    const isSelected = memberState.selectedIds.includes(trip.id);
    const isLocked = !isSelected && isMaxReached;
    const votes = voteCounts[trip.id] || 0;

    let heatBadge = `<span class="badge heat-cold">❄️ 冷門待觀察 (${votes} 票)</span>`;
    if (votes >= CONFIG.HOT_THRESHOLD) heatBadge = `<span class="badge heat-hot">🔥 熱門爆團 (${votes} 票)</span>`;
    else if (votes >= CONFIG.OK_THRESHOLD) heatBadge = `<span class="badge heat-ok">✨ 穩定成團 (${votes} 票)</span>`;

    const claim = cadreState.claims[trip.id] || { leader: "", guide: "", month: "", reroute: { active: false }, dirty: false, lastSync: "" };
    let statusHtml = "";
    if (claim.guide) {
      statusHtml += `<div>✅ <strong>認領狀態</strong>：嚮導「${escapeHTML(claim.guide)}」${claim.month ? `｜預計排入：${escapeHTML(claim.month)}` : ""}</div>`;
    } else {
      statusHtml += `<div style="color:var(--text-sub);">⏳ 尚無人認領嚮導</div>`;
    }
    if (claim.reroute && claim.reroute.active) {
      statusHtml += `<div style="color:#B45309;margin-top:4px;">🔄 <strong>建議改帶</strong>（${escapeHTML(claim.reroute.proposer)}）：改帶「<strong>${escapeHTML(claim.reroute.route)}</strong>」（${escapeHTML(claim.reroute.days)}）— ${escapeHTML(claim.reroute.reason)}</div>`;
    }
    if (claim.dirty) statusHtml += `<div><span class="pending-tag">⏳ 待送出異動</span></div>`;

    return `
      <article class="trip-card ${isSelected ? "selected" : ""} ${isLocked ? "locked" : ""}">
        <div class="trip-top-bar">
          <div class="cadre-only">${heatBadge}</div>
        </div>
        <div class="badge-row">
          <span class="badge badge-cat">${escapeHTML(trip.category)}</span>
          <span class="badge badge-days">${escapeHTML(trip.days)}</span>
          <span class="badge badge-diff">${escapeHTML(trip.difficulty)}</span>
          <span class="badge badge-bus">${escapeHTML(trip.bus)}</span>
        </div>
        <h3 class="trip-title">${escapeHTML(trip.id)} ${escapeHTML(trip.title)}</h3>
        <p class="trip-desc">${escapeHTML(trip.desc)}</p>

        <div class="member-only">
          <button type="button" class="vote-btn" data-vote-id="${escapeHTML(trip.id)}">
            ${isSelected ? "❤️ 已心動勾選（點擊取消）" : (isLocked ? `🔒 已達 ${CONFIG.MAX_VOTES} 票上限` : "🤍 我想參加（心動投票）")}
          </button>
        </div>

        <div class="cadre-panel cadre-only">
          <div class="claim-status-box">${statusHtml}</div>
          <div class="cadre-actions">
            <button type="button" class="btn btn-sm btn-accent" data-claim-trip="${escapeHTML(trip.id)}" data-claim-role="guide">🧭 認領嚮導</button>
            <button type="button" class="btn btn-sm btn-outline" data-reroute-toggle="${escapeHTML(trip.id)}">🔄 建議改帶</button>
          </div>
          <div class="reroute-form" id="reroute-form-${escapeHTML(trip.id)}">
            <label>建議改帶路線名稱 *</label>
            <input type="text" id="rr-route-${escapeHTML(trip.id)}" value="${escapeHTML(claim.reroute?.route || "")}" placeholder="例：霞喀羅古道養老段" />
            <div style="display:grid;grid-template-columns:1fr 2fr;gap:8px;margin-top:8px;">
              <div>
                <label>天數 *</label>
                <input type="text" id="rr-days-${escapeHTML(trip.id)}" value="${escapeHTML(claim.reroute?.days || trip.days)}" placeholder="例：1日" />
              </div>
              <div>
                <label>改帶理由 *</label>
                <input type="text" id="rr-reason-${escapeHTML(trip.id)}" value="${escapeHTML(claim.reroute?.reason || "")}" placeholder="例：考量午後雷雨風險" />
              </div>
            </div>
            <div style="display:flex;gap:8px;margin-top:10px;">
              <button type="button" class="btn btn-sm btn-accent" data-reroute-save="${escapeHTML(trip.id)}">📌 暫存此改帶提案</button>
              ${claim.reroute?.active ? `<button type="button" class="btn btn-sm btn-danger" data-reroute-clear="${escapeHTML(trip.id)}">取消改帶</button>` : ""}
            </div>
          </div>
        </div>
      </article>
    `;
  }).join("");
}

function toggleVote(tripId) {
  const idx = memberState.selectedIds.indexOf(tripId);
  if (idx > -1) {
    memberState.selectedIds.splice(idx, 1);
  } else {
    if (memberState.selectedIds.length >= CONFIG.MAX_VOTES) {
      showToast(`已達每人 ${CONFIG.MAX_VOTES} 票上限，取消任一項即可改投！`);
      return;
    }
    memberState.selectedIds.push(tripId);
  }
  saveMemberDraft();
  renderTrips();
  updateVoteCounterUI();
}

function updateVoteCounterUI() {
  document.getElementById("selectedCount").textContent = memberState.selectedIds.length;
}

function submitToGoogleSheet() {
  if (isSubmitting) return;
  saveMemberDraft();

  if (!memberState.name) {
    showToast("⚠️ 請先在最上方填寫您的「姓名或 LINE 暱稱」！");
    document.getElementById("memberName").focus();
    return;
  }
  if (memberState.selectedIds.length === 0 && !memberState.wish1.name && !memberState.wish2.name) {
    showToast("⚠️ 請至少勾選 1 趟行程或填寫 1 項許願！");
    return;
  }

  const sortedVotes = [...memberState.selectedIds].sort();
  const voteStr = sortedVotes.length > 0
    ? sortedVotes.map(id => {
        const found = TRIPS_DATA.find(t => t.id === id);
        return found ? `${found.id} ${found.title}` : id;
      }).join("、")
    : "無";
  const formatWish = (w) => (!w || !w.name) ? "無" : `${w.name}(${w.days}${w.note ? "/" + w.note : ""})`;
  const w1Str = formatWish(memberState.wish1);
  const w2Str = formatWish(memberState.wish2);

  isSubmitting = true;
  const mainBtn = document.getElementById("mainSubmitBtn");
  mainBtn.disabled = true;
  mainBtn.textContent = "⏳ 資料傳送至協會統計表中...";

  const finish = (synced) => {
    isSubmitting = false;
    mainBtn.disabled = false;
    mainBtn.textContent = "✅ 確認送出投票";

    const tripTitles = sortedVotes.map(id => {
      const found = TRIPS_DATA.find(t => t.id === id);
      return found ? `• ${found.id} ${found.title}` : `• ${id}`;
    });

    document.getElementById("receiptTitleText").textContent = "投票已成功送出！";
    document.getElementById("receiptSubtitleText").innerHTML = synced
      ? ``
      : `目前尚未綁定 VOTE_API_URL，資料已暫存於本機瀏覽器。`;
    document.getElementById("receiptDetailBox").innerHTML = `
      <div style="font-size:13px;color:var(--text-sub);border-bottom:1px dashed var(--border);padding-bottom:6px;margin-bottom:8px;">送出時間：${getNowTimeStr()}</div>
      <div><strong>👤 登記山友：</strong>${escapeHTML(memberState.name)}</div>
      <div style="margin-top:8px;"><strong>❤️ 心動票選（共 ${sortedVotes.length} 票）：</strong><br>${tripTitles.length ? tripTitles.map(escapeHTML).join("<br>") : "無"}</div>
      <div style="margin-top:8px;"><strong>🌠 許願 1：</strong>${escapeHTML(w1Str)}</div>
      <div style="margin-top:4px;"><strong>🌠 許願 2：</strong>${escapeHTML(w2Str)}</div>
    `;

    isReceiptShowing = true;
    document.getElementById("memberVotingWorkspace").style.display = "none";
    document.getElementById("stickyFooter").classList.add("hidden-by-scroll");
    document.getElementById("receiptScreen").style.display = "block";
    window.scrollTo({ top: 0, behavior: "smooth" });
    showToast("🎉 投票已成功送出！");
  };

  if (CONFIG.VOTE_API_URL && CONFIG.VOTE_API_URL.startsWith("http")) {
    fetch(CONFIG.VOTE_API_URL, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({
        action: "vote",
        name: memberState.name,
        votes: voteStr,
        wish1: w1Str,
        wish2: w2Str
      })
    })
    .then(() => finish(true))
    .catch(() => finish(false));
  } else {
    setTimeout(() => finish(false), 500);
  }
}

function returnToEditForm() {
  isReceiptShowing = false;
  document.getElementById("receiptScreen").style.display = "none";
  document.getElementById("memberVotingWorkspace").style.display = "block";
  if (!document.body.classList.contains("cadre-mode")) {
    document.getElementById("stickyFooter").classList.remove("hidden-by-scroll");
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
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
  if (!code) { showToast("⚠️ 請輸入驗證碼！"); return; }

  const btn = document.getElementById("adminAuthBtn");
  btn.disabled = true;
  btn.textContent = "⏳ 驗證中...";

  try {
    const res = await fetch(CONFIG.AUTH_API_URL, {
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
    adminCodesList = Array.isArray(result.codes) ? result.codes : [];
    const matched = adminCodesList.find(c => c.active && c.code === code);
    currentAdminLabel = result.currentUser || (matched ? matched.label : "");
    isSuperAdmin = result.isSuperAdmin === true;
    revealedCodeRows = {};
    if (!isSuperAdmin && currentAdminLabel) {
      adminCodesList = adminCodesList.filter(c => c.label === currentAdminLabel);
    }

    document.getElementById("cadreBannerLabel").textContent =
      `🛡️ 幹部認領模式（${currentAdminLabel || "已驗證"}${isSuperAdmin ? "・最高管理員" : ""}）`;
    
    closeAdminAuthModal();
    enterCadreMode();
  } catch (err) {
    showToast("⚠️ 驗證連線失敗，請確認網路與後端已部署");
  } finally {
    btn.disabled = false;
    btn.textContent = "驗證解鎖";
  }
}

function enterCadreMode() {
  document.body.classList.add("cadre-mode");
  isReceiptShowing = false;
  document.getElementById("receiptScreen").style.display = "none";
  document.getElementById("memberVotingWorkspace").style.display = "block";
  renderTrips();
  renderAggregatedWishes();
  renderAdminCodes();
  updateCadrePendingBadge();
  window.scrollTo({ top: 0, behavior: "smooth" });
  showToast("🛡️ 已進入幹部認領模式");
}

function exitCadreMode() {
  document.body.classList.remove("cadre-mode");
  adminCodeVerified = "";
  currentAdminLabel = "";
  isSuperAdmin = false;
  revealedCodeRows = {};
  document.getElementById("cadreCodesPanel").style.display = "none";
  renderTrips();
  showToast("已切換回山友票選模式");
}

function toggleCadreCodesPanel() {
  const panel = document.getElementById("cadreCodesPanel");
  const open = panel.style.display === "none";
  panel.style.display = open ? "block" : "none";
  if (open && adminCodeVerified) loadAdminCodes();
}

async function loadAdminCodes() {
  const box = document.getElementById("adminCodesList");
  box.innerHTML = `<div style="font-size:13px;color:var(--text-sub);">載入驗證碼中...</div>`;
  try {
    const res = await fetch(CONFIG.AUTH_API_URL, {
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
      ? `<button type="button" class="btn btn-outline btn-sm" style="min-height:34px;padding:4px 10px;font-size:13px;" data-code-action="reveal" data-row="${safeRowIdx}">${isRevealed ? "🙈 隱藏" : "👁️ 顯示"}</button>`
      : "";
    const superBtns = isSuperAdmin
      ? `<button type="button" class="btn btn-outline btn-sm" style="min-height:34px;padding:4px 10px;font-size:13px;" data-code-action="toggle" data-row="${safeRowIdx}" data-active="${c.active ? "0" : "1"}">${c.active ? "⏸ 停用" : "▶ 啟用"}</button>
         <button type="button" class="btn btn-danger btn-sm" style="min-height:34px;padding:4px 10px;font-size:13px;" data-code-action="delete" data-row="${safeRowIdx}" data-label="${escapeHTML(c.label)}">🗑️ 刪除</button>`
      : "";

    return `
      <div class="code-card" style="border-left:4px solid ${c.active ? "var(--primary)" : "#94A3B8"};">
        <div>
          <strong>${escapeHTML(c.label)}</strong>
          <span class="status-badge ${c.active ? "status-ok" : "status-cancel"}" style="margin-left:6px;">${c.active ? "啟用中" : "已停用"}</span>
          <div style="font-size:13px;color:var(--text-sub);margin-top:2px;">驗證碼：<code>${displayCode}</code></div>
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          ${eyeBtn}
          <button type="button" class="btn btn-outline btn-sm" style="min-height:34px;padding:4px 10px;font-size:13px;" data-code-action="edit" data-row="${safeRowIdx}" data-label="${escapeHTML(c.label)}">✏️ 修改密碼</button>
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
    const res = await fetch(CONFIG.AUTH_API_URL, {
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
    const res = await fetch(CONFIG.AUTH_API_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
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
    const res = await fetch(CONFIG.AUTH_API_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ action: "adminToggleCode", adminCode: adminCodeVerified, rowIndex: Number(rowIndex), active: nextActive })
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
    const res = await fetch(CONFIG.AUTH_API_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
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

function ensureCadreName() {
  const name = document.getElementById("cadreNameInput").value.trim();
  if (!name) {
    showToast("⚠️ 請先輸入幹部姓名！");
    document.getElementById("cadreNameInput").focus();
    return null;
  }
  cadreState.cadreName = name;
  saveCadreStorage();
  return name;
}

function claimRole(tripId, role) {
  const cadreName = ensureCadreName();
  if (!cadreName) return;
  if (!cadreState.claims[tripId]) {
    cadreState.claims[tripId] = { leader: "", guide: "", month: "", reroute: { active: false }, dirty: false, lastSync: "" };
  }
  const cur = cadreState.claims[tripId];
  const nextVal = (cur[role] === cadreName) ? "" : cadreName;
  let targetMonth = cur.month || "";

  if (role === "guide" && nextVal) {
    const m = prompt("行程預計排何時?", targetMonth || "");
    if (m === null) return;
    targetMonth = m.trim();
  } else if (role === "guide" && !nextVal) {
    targetMonth = "";
  }

  cur[role] = nextVal;
  cur.month = targetMonth;
  cur.dirty = true;
  saveCadreStorage();
  renderTrips();
  if (activeInspectorMode === "claims") renderCadreInspector_();
}

function toggleRerouteForm(tripId) {
  document.getElementById(`reroute-form-${tripId}`)?.classList.toggle("open");
}

function saveReroute(tripId) {
  const cadreName = ensureCadreName();
  if (!cadreName) return;
  const route = document.getElementById(`rr-route-${tripId}`).value.trim();
  const days = document.getElementById(`rr-days-${tripId}`).value.trim();
  const reason = document.getElementById(`rr-reason-${tripId}`).value.trim();
  if (!route || !days || !reason) {
    showToast("⚠️ 請完整填寫改帶路線、天數與理由！");
    return;
  }
  if (!cadreState.claims[tripId]) cadreState.claims[tripId] = { leader: "", guide: "", month: "", reroute: {}, dirty: false, lastSync: "" };
  cadreState.claims[tripId].reroute = { active: true, route, days, reason, proposer: cadreName };
  cadreState.claims[tripId].dirty = true;
  saveCadreStorage();
  renderTrips();
  const tripObj = TRIPS_DATA.find(t => t.id === tripId);
  showToast(`📌 已暫存「${tripObj ? `${tripObj.id} ${tripObj.title}` : tripId}」改帶提案`);
}

function clearReroute(tripId) {
  const cadreName = ensureCadreName();
  if (!cadreName) return;
  if (cadreState.claims[tripId]) {
    cadreState.claims[tripId].reroute = { active: false, route: "", days: "", reason: "", proposer: "" };
    cadreState.claims[tripId].dirty = true;
    saveCadreStorage();
    renderTrips();
  }
}

function renderAggregatedWishes() {
  const container = document.getElementById("aggregatedWishList");
  const allWishes = [];
  Object.values(cadreState.voterRecords || {}).forEach(rec => {
    (rec.wishes || []).forEach(w => allWishes.push({ voter: rec.name, detail: w }));
  });
  if (allWishes.length === 0) {
    container.innerHTML = `<div style="color:var(--text-sub);font-size:14.5px;">尚無許願資料。</div>`;
    return;
  }
  const rowsHtml = allWishes.map((item, idx) => {
    const localWc = cadreState.wishClaims[idx];
    const remoteWc = (cadreState.remoteWishClaims && cadreState.remoteWishClaims[item.detail]) || {};
    const wClaim = (localWc && (localWc.guide || localWc.month || localWc.dirty))
      ? localWc
      : { leader: "", guide: remoteWc.guide || "", month: remoteWc.month || "", dirty: false };
    const guideTxt = wClaim.guide || "待認領";
    const monthTxt = wClaim.month || "未填";
    const hasAny = !!(wClaim.guide || wClaim.month);
    const statusBadge = hasAny
      ? `<span class="status-badge status-ok">${wClaim.dirty ? "待送出" : "已認領"}</span>`
      : `<span class="status-badge" style="background:#F3F4F6;color:#4B5563;">待認領</span>`;
    return `
      <tr>
        <td>#${idx + 1}</td>
        <td><strong>${escapeHTML(item.detail)}</strong></td>
        <td>${escapeHTML(item.voter)}</td>
        <td>${escapeHTML(guideTxt)}</td>
        <td>${escapeHTML(monthTxt)}</td>
        <td>${statusBadge}</td>
        <td class="wish-actions-cell">
          <button type="button" class="btn btn-sm btn-accent" data-wish-claim-idx="${idx}" data-wish-role="guide" data-wish-detail="${escapeHTML(item.detail)}">認領嚮導</button>
          ${hasAny ? `<button type="button" class="btn btn-sm btn-outline" data-wish-clear-idx="${idx}">清除</button>` : ""}
        </td>
      </tr>
    `;
  }).join("");

  container.innerHTML = `
    <div style="font-size:12.5px;color:var(--text-sub);margin-bottom:8px;">共 ${allWishes.length} 筆許願（表格可左右滑動檢視完整欄位）</div>
    <div class="wish-table-wrap">
      <table class="wish-export-table">
        <thead>
          <tr>
            <th>#</th>
            <th>許願路線／內容</th>
            <th>許願山友</th>
            <th>嚮導</th>
            <th>預計排入</th>
            <th>狀態</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>${rowsHtml}</tbody>
      </table>
    </div>
  `;
}

function claimWishRole(idx, role, wishDetail) {
  const cadreName = ensureCadreName();
  if (!cadreName) return;
  const cur = cadreState.wishClaims[idx] || { leader: "", guide: "", month: "", detail: wishDetail, dirty: false };
  const nextVal = (cur[role] === cadreName) ? "" : cadreName;
  let targetMonth = cur.month || "";
  if (nextVal) {
    const m = prompt("行程預計排何時?", targetMonth || "");
    if (m === null) return;
    targetMonth = m.trim();
  } else {
    targetMonth = "";
  }
  cadreState.wishClaims[idx] = {
    leader: "",
    guide: role === "guide" ? nextVal : (cur.guide || ""),
    month: targetMonth,
    detail: wishDetail || cur.detail || "",
    dirty: true
  };
  saveCadreStorage();
  renderAggregatedWishes();
  if (activeInspectorMode === "claims") renderCadreInspector_();
}

function clearWishClaim(idx) {
  if (!confirm("確定清除此許願的認領紀錄嗎？")) return;
  delete cadreState.wishClaims[idx];
  saveCadreStorage();
  renderAggregatedWishes();
  if (activeInspectorMode === "claims") renderCadreInspector_();
}

function submitAllCadreClaims() {
  if (isSubmitting) return;
  const cadreName = ensureCadreName();
  if (!cadreName) return;

  const rows = [];
  TRIPS_DATA.forEach(t => {
    const c = cadreState.claims[t.id];
    if (!c || !c.dirty) return;
    const parts = [];
    if (c.guide) parts.push(`嚮導:${c.guide}`);
    if (c.month) parts.push(`排入${c.month}`);
    const tripLabel = `${t.id} ${t.title}`;
    if (c.reroute && c.reroute.active) {
      rows.push({ type: "建議改帶", target: tripLabel, detail: `${c.reroute.route}(${c.reroute.days})｜改帶理由：${c.reroute.reason}`, note: "" });
    }
    if (parts.length > 0) {
      rows.push({ type: "帶隊認領", target: tripLabel, detail: parts.join("｜"), note: "" });
    }
  });
  Object.values(cadreState.wishClaims || {}).forEach(wc => {
    if (!wc || !wc.dirty) return;
    const wRoles = [];
    if (wc.guide) wRoles.push(`嚮導:${wc.guide}`);
    const detailTxt = [wRoles.join("、"), wc.month ? `排入${wc.month}` : ""].filter(Boolean).join("｜");
    rows.push({ type: "許願認領", target: wc.detail, detail: detailTxt || "已認領", note: "" });
  });

  if (rows.length === 0) {
    showToast("⚠️ 目前沒有尚未送出的異動！");
    return;
  }

  if (!CONFIG.VOTE_API_URL || !CONFIG.VOTE_API_URL.startsWith("http")) {
    showToast("⚠️ 尚未設定 VOTE_API_URL");
    return;
  }

  isSubmitting = true;
  const payload = JSON.stringify({ action: "claim", passcode: adminCodeVerified, cadreName, rows });

  fetch(CONFIG.VOTE_API_URL, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: payload
  })
  .then(res => res.json())
  .then(result => {
    isSubmitting = false;
    if (!result || !result.ok) {
      showToast("❌ 後端寫入失敗：" + (result && result.error ? result.error : "請檢查 Apps Script"));
      return;
    }
    const syncTime = getShortTimeStr();
    TRIPS_DATA.forEach(t => {
      if (cadreState.claims[t.id]?.dirty) {
        cadreState.claims[t.id].dirty = false;
        cadreState.claims[t.id].lastSync = `已於 ${syncTime} 寫入試算表`;
      }
    });
    Object.values(cadreState.wishClaims || {}).forEach(wc => { if (wc?.dirty) wc.dirty = false; });
    saveCadreStorage();
    renderTrips();
    renderAggregatedWishes();
    showToast(`🎉 已寫入 ${rows.length} 筆紀錄至試算表！`);
    syncFromCloud(true);
  })
  .catch(() => {
    fetch(CONFIG.VOTE_API_URL, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: payload
    })
    .then(() => {
      isSubmitting = false;
      const syncTime = getShortTimeStr();
      TRIPS_DATA.forEach(t => {
        if (cadreState.claims[t.id]?.dirty) {
          cadreState.claims[t.id].dirty = false;
          cadreState.claims[t.id].lastSync = `已送出 (${syncTime}，請核對試算表)`;
        }
      });
      saveCadreStorage();
      renderTrips();
      showToast("⚠️ 已送出（瀏覽器未回傳狀態），請至試算表核對");
    })
    .catch(() => {
      isSubmitting = false;
      showToast("❌ 連線失敗，請檢查網路與部署網址");
    });
  });
}

function clearMemberDraft() {
  if (!confirm("確定清空姓名、已勾選的票數與許願暫存嗎？")) return;
  memberState = {
    name: "",
    selectedIds: [],
    wish1: { name: "", days: "2日", note: "" },
    wish2: { name: "", days: "1日", note: "" }
  };
  try {
    localStorage.removeItem(CONFIG.STORAGE_MEMBER_KEY);
    localStorage.setItem(CONFIG.STORAGE_MEMBER_KEY, JSON.stringify(memberState));
  } catch (e) {}
  const nameEl = document.getElementById("memberName");
  if (nameEl) nameEl.value = "";
  syncMemberFormUI();
  renderTrips();
  updateVoteCounterUI();
  showToast("🧹 已清空投票暫存");
}

function resetAllCadreData() {
  if (!confirm("確定清空本機認領暫存資料嗎？")) return;
  cadreState.claims = {};
  cadreState.wishClaims = {};
  saveCadreStorage();
  renderTrips();
  renderAggregatedWishes();
  showToast("🧹 已清空認領暫存");
}

function copyLineConfirmList() {
  const counts = getVoteCounts();
  const lines = ["【台南市永青山岳協會｜2027年5-8月票選與幹部認領定案表】", ""];
  TRIPS_DATA.forEach(t => {
    const c = cadreState.claims[t.id] || {};
    lines.push(`${t.title}（${counts[t.id] || 0}票）`);
    lines.push(`   └ 嚮導：${c.guide || "待認領"}${c.month ? `（預計排入：${c.month}）` : ""}`);
  });
  copyToClipboard(lines.join("\n"), "📋 已複製 LINE 確認清單！");
}

function sanitizeCsvFormulaCell(val) {
  const s = String(val || "").trim();
  return /^[=+\-@\t\r]/.test(s) ? "'" + s : s;
}


let activeInspectorMode = "";

function getVoterRowsForExport_() {
  const titleMap = {};
  TRIPS_DATA.forEach(t => { titleMap[t.id] = `${t.id} ${t.title}`; });
  const entries = Object.values(cadreState.voterRecords || {});
  return entries.map(rec => {
    const votes = Array.isArray(rec.votes) ? rec.votes : [];
    const voteNames = votes.map(id => titleMap[id] || id);
    const wishes = Array.isArray(rec.wishes) ? rec.wishes : [];
    return {
      name: rec.name || "",
      voteCount: votes.length,
      voteTitles: voteNames.join("；"),
      wish1: wishes[0] || "無",
      wish2: wishes[1] || "無"
    };
  });
}

function getClaimRowsForExport_() {
  const counts = getVoteCounts();
  const tripRows = TRIPS_DATA.map(t => {
    const c = cadreState.claims[t.id] || {};
    const rr = c.reroute && c.reroute.active
      ? `${c.reroute.route || ""}（${c.reroute.days || ""}）— ${c.reroute.reason || ""}`
      : "無";
    return {
      category: "行程票選",
      title: `${t.id} ${t.title}`,
      votes: counts[t.id] || 0,
      guide: c.guide || "待認領",
      month: c.month || "未填",
      reroute: rr
    };
  });

  const wishRows = [];
  let wishIdx = 0;
  Object.values(cadreState.voterRecords || {}).forEach(rec => {
    (rec.wishes || []).forEach(w => {
      const localWc = (cadreState.wishClaims && cadreState.wishClaims[wishIdx]) || {};
      const remoteWc = (cadreState.remoteWishClaims && cadreState.remoteWishClaims[w]) || {};
      const wGuide = localWc.guide || remoteWc.guide || "待認領";
      const wMonth = localWc.month || remoteWc.month || "未填";
      wishRows.push({
        category: "山友許願",
        title: `${w}（${rec.name || ""}）`,
        votes: "-",
        guide: wGuide,
        month: wMonth,
        reroute: "無"
      });
      wishIdx++;
    });
  });

  return tripRows.concat(wishRows);
}

function renderCadreInspector_() {
  const panel = document.getElementById("cadreInspectorPanel");
  const titleEl = document.getElementById("cadreInspectorTitle");
  const bodyEl = document.getElementById("cadreInspectorBody");
  if (!panel || !titleEl || !bodyEl) return;

  if (!activeInspectorMode) {
    panel.classList.remove("open");
    return;
  }
  panel.classList.add("open");

  if (activeInspectorMode === "voters") {
    const rows = getVoterRowsForExport_();
    titleEl.textContent = `👥 山友行程投票與許願情況（共 ${rows.length} 人）`;
    if (!rows.length) {
      bodyEl.innerHTML = `<div style="padding:14px;color:var(--text-sub);font-size:13.5px;">尚無山友投票與許願紀錄。</div>`;
      return;
    }
    bodyEl.innerHTML = `
      <table class="inspector-table">
        <thead>
          <tr>
            <th>姓名／暱稱</th>
            <th>票數</th>
            <th>勾選行程</th>
            <th>許願 1</th>
            <th>許願 2</th>
          </tr>
        </thead>
        <tbody>
          ${rows.map(r => `
            <tr>
              <td><strong>${escapeHTML(r.name)}</strong></td>
              <td>${r.voteCount}</td>
              <td>${escapeHTML(r.voteTitles || "無")}</td>
              <td>${escapeHTML(r.wish1)}</td>
              <td>${escapeHTML(r.wish2)}</td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    `;
    return;
  }

  const rows = getClaimRowsForExport_();
  titleEl.textContent = `🧭 行程投票及許願之幹部認領狀態（共 ${rows.length} 項）`;
  bodyEl.innerHTML = `
    <table class="inspector-table">
      <thead>
        <tr>
          <th>類別</th>
          <th>路線／許願</th>
          <th>票數</th>
          <th>嚮導</th>
          <th>預計排入</th>
          <th>建議改帶</th>
        </tr>
      </thead>
      <tbody>
        ${rows.map(r => `
          <tr>
            <td>${escapeHTML(r.category)}</td>
            <td><strong>${escapeHTML(r.title)}</strong></td>
            <td>${escapeHTML(String(r.votes))}</td>
            <td>${escapeHTML(r.guide)}</td>
            <td>${escapeHTML(r.month)}</td>
            <td>${escapeHTML(r.reroute)}</td>
          </tr>
        `).join("")}
      </tbody>
    </table>
  `;
}

function toggleCadreInspector(mode) {
  activeInspectorMode = (activeInspectorMode === mode) ? "" : mode;
  renderCadreInspector_();
}

function closeCadreInspector() {
  activeInspectorMode = "";
  renderCadreInspector_();
}

function exportInspectorCSV() {
  const stamp = getNowTimeStr().slice(0, 10).replace(/\//g, "-");
  if (activeInspectorMode === "voters") {
    const rows = getVoterRowsForExport_();
    if (!rows.length) { showToast("⚠️ 目前沒有山友投票與許願資料可匯出"); return; }
    const headers = ["姓名或暱稱", "票數", "勾選行程", "許願1", "許願2"];
    const csvLines = rows.map(r => [r.name, r.voteCount, r.voteTitles, r.wish1, r.wish2]
      .map(v => `"${sanitizeCsvFormulaCell(v).replace(/"/g, '""')}"`).join(","));
    downloadFile("\uFEFF" + [headers.join(","), ...csvLines].join("\n"), `永青_2027夏季山友投票與許願明細_${stamp}.csv`, "text/csv;charset=utf-8;");
    showToast("📥 已匯出山友投票與許願 CSV");
    return;
  }

  const rows = getClaimRowsForExport_();
  const headers = ["類別", "路線或許願", "票數", "嚮導", "預計排入", "建議改帶"];
  const csvLines = rows.map(r => [r.category, r.title, r.votes, r.guide, r.month, r.reroute]
    .map(v => `"${sanitizeCsvFormulaCell(v).replace(/"/g, '""')}"`).join(","));
  downloadFile("\uFEFF" + [headers.join(","), ...csvLines].join("\n"), `永青_2027夏季幹部認領狀態總表_${stamp}.csv`, "text/csv;charset=utf-8;");
  showToast("📥 已匯出幹部認領狀態 CSV");
}

function exportCSV() {
  const counts = getVoteCounts();
  const headers = ["月份", "路線名稱", "天數", "分類", "預估難度", "票數", "嚮導", "預計排入"];
  const rows = TRIPS_DATA.map(t => {
    const c = cadreState.claims[t.id] || {};
    return [
      t.month, t.title, t.days, t.category, t.difficulty,
      counts[t.id] || 0, c.guide || "", c.month || ""
    ].map(v => `"${sanitizeCsvFormulaCell(v).replace(/"/g, '""')}"`).join(",");
  });
  downloadFile("\uFEFF" + [headers.join(","), ...rows].join("\n"), "永青山岳協會_2027夏季票選與認領總表.csv", "text/csv;charset=utf-8;");
}

function exportJSONForHandbook() {
  const counts = getVoteCounts();
  const data = TRIPS_DATA.map(t => ({ 路線: t.title, 票選熱度: counts[t.id] || 0 }));
  downloadFile(JSON.stringify(data, null, 2), "yongqing_2027_q2_handbook.json", "application/json");
}

function getNowTimeStr() {
  const now = new Date();
  return `${now.getFullYear()}/${String(now.getMonth() + 1).padStart(2, "0")}/${String(now.getDate()).padStart(2, "0")} ${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
}
function getShortTimeStr() {
  const now = new Date();
  return `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
}
function downloadFile(content, filename, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = filename;
  document.body.appendChild(a); a.click(); document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
function copyToClipboard(text, successMsg) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => showToast(successMsg));
  }
}
function showToast(msg) {
  const el = document.getElementById("toastMsg");
  el.textContent = msg; el.style.display = "block";
  clearTimeout(el._timer);
  el._timer = setTimeout(() => { el.style.display = "none"; }, 2800);
}
function escapeHTML(str) {
  return String(str || "").replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
}

document.addEventListener("DOMContentLoaded", () => {
  loadFromStorage();
  syncMemberFormUI();
  document.getElementById("cadreNameInput").value = cadreState.cadreName || "";
  renderTrips();
  renderAggregatedWishes();
  updateVoteCounterUI();
  updateCadrePendingBadge();
  setupFooterScrollObserver();
  syncFromCloud(true);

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

  document.getElementById("cadreNameInput")?.addEventListener("input", saveCadreName);
  ["memberName", "wish1Name", "wish1Note", "wish2Name", "wish2Note"].forEach(id => {
    document.getElementById(id)?.addEventListener("input", saveMemberDraft);
  });
  ["wish1Days", "wish2Days"].forEach(id => {
    document.getElementById(id)?.addEventListener("change", saveMemberDraft);
  });
  document.getElementById("adminCodeInput")?.addEventListener("keydown", e => {
    if (e.key === "Enter") confirmAdminAuth();
  });

  document.addEventListener("click", e => {
    const monthBtn = e.target.closest("#monthFilters .chip[data-month]");
    if (monthBtn) {
      setMonthFilter(monthBtn.getAttribute("data-month"), monthBtn);
      return;
    }

    const catBtn = e.target.closest("#catFilters .chip[data-cat]");
    if (catBtn) {
      setCatFilter(catBtn.getAttribute("data-cat"), catBtn);
      return;
    }

    const voteBtn = e.target.closest("[data-vote-id]");
    if (voteBtn) {
      toggleVote(voteBtn.getAttribute("data-vote-id"));
      return;
    }

    const claimBtn = e.target.closest("[data-claim-trip]");
    if (claimBtn) {
      claimRole(claimBtn.getAttribute("data-claim-trip"), claimBtn.getAttribute("data-claim-role"));
      return;
    }

    const rrToggle = e.target.closest("[data-reroute-toggle]");
    if (rrToggle) {
      toggleRerouteForm(rrToggle.getAttribute("data-reroute-toggle"));
      return;
    }

    const rrSave = e.target.closest("[data-reroute-save]");
    if (rrSave) {
      saveReroute(rrSave.getAttribute("data-reroute-save"));
      return;
    }

    const rrClear = e.target.closest("[data-reroute-clear]");
    if (rrClear) {
      clearReroute(rrClear.getAttribute("data-reroute-clear"));
      return;
    }

    const wishClaimBtn = e.target.closest("[data-wish-claim-idx]");
    if (wishClaimBtn) {
      claimWishRole(
        Number(wishClaimBtn.getAttribute("data-wish-claim-idx")),
        wishClaimBtn.getAttribute("data-wish-role") || "guide",
        wishClaimBtn.getAttribute("data-wish-detail") || ""
      );
      return;
    }
    const wishClearBtn = e.target.closest("[data-wish-clear-idx]");
    if (wishClearBtn) {
      clearWishClaim(Number(wishClearBtn.getAttribute("data-wish-clear-idx")));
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
        case "submit-cadre": submitAllCadreClaims(); break;
        case "sync-cloud": syncFromCloud(); break;
        case "copy-line": copyLineConfirmList(); break;
        case "toggle-voter-inspector": toggleCadreInspector("voters"); break;
        case "toggle-claim-inspector": toggleCadreInspector("claims"); break;
        case "export-inspector-csv": exportInspectorCSV(); break;
        case "close-inspector": closeCadreInspector(); break;
        case "export-csv": exportCSV(); break;
        case "export-json": exportJSONForHandbook(); break;
        case "toggle-codes": toggleCadreCodesPanel(); break;
        case "clear-member-draft": clearMemberDraft(); break;
        case "reset-cadre": resetAllCadreData(); break;
        case "add-code": addAdminCode(); break;
        case "submit-vote": submitToGoogleSheet(); break;
        case "close-auth": closeAdminAuthModal(); break;
        case "confirm-auth": confirmAdminAuth(); break;
        case "scroll-submit": scrollToSubmitArea(); break;
      }
    }
  });
});
