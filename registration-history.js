const SYSTEM_CONFIG = {
  HISTORY_API_URL: "https://script.google.com/macros/s/AKfycbxeGo_fErJw2tzomSrliyrsax2Obm1KaWzNSnIk-KSTPROEGM7A-rqhBT7fGvX1nrM7/exec",
  PROFILE_API_URL: "https://script.google.com/macros/s/AKfycbw48lerqd_KIff52z4mbXtFAdkDm4b-lzfUXzZAk4W52q_hMiiM5N2YFncO0p4sXi6cIg/exec",
  AUTH_API_URL: "https://script.google.com/macros/s/AKfycbwr-91obEP4nGYaxQNJdv0M0mixZwmtN8Whwv8ybeBkyoHLoVmY1SnDwL5QI9-8Ruvm4g/exec",
  PORTAL_URL: "https://yongqing-tainan.github.io/yongqing-2027/"
};

let allRecords = [];
let currentFilter = "ALL";
let titleClickCount = 0;
let titleClickTimer = null;
let adminCodeVerified = "";
let currentAdminLabel = "";
let isSuperAdmin = false;
let revealedCodeRows = {};
let adminRawRows = [];
let adminProfiles = [];
let adminMergedItems = [];
let adminCodesList = [];
let activeReportType = "insurance";
let editingRowIndex = -1;
let cancelTarget = null;

function showOnly(id) {
  ["loginScreen", "resultScreen", "adminScreen"].forEach(s => {
    document.getElementById(s).style.display = (s === id) ? "block" : "none";
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function logoutToLogin() {
  allRecords = [];
  currentFilter = "ALL";
  document.getElementById("loginContact").value = "";
  showOnly("loginScreen");
}

function setStatusFilter(filter, btn) {
  currentFilter = filter;
  document.querySelectorAll("#statusFilters .chip").forEach(c => c.classList.remove("active"));
  if (btn) btn.classList.add("active");
  renderRecords();
}

async function queryRegistrationHistory() {
  const name = document.getElementById("loginName").value.trim();
  const contact = document.getElementById("loginContact").value.trim();
  if (!name) { showToast("⚠️ 請輸入報名時的姓名！"); return; }
  if (!contact) { showToast("⚠️ 請輸入行動電話或 Email！"); return; }

  const btn = document.getElementById("loginBtn");
  btn.disabled = true; btn.textContent = "⏳ 驗證身分並查詢紀錄中...";
  try {
    const res = await fetch(SYSTEM_CONFIG.HISTORY_API_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ action: "queryHistory", name, contact })
    });
    const result = await res.json();
    if (!result.ok) { showToast("❌ " + (result.error || "查無符合的報名資料")); return; }

    document.getElementById("welcomeLabel").textContent = `👤 ${result.name || name}`;
    allRecords = consolidateTripRecords(Array.isArray(result.records) ? result.records : []);
    currentFilter = "ALL";
    document.querySelectorAll("#statusFilters .chip").forEach((c, idx) => c.classList.toggle("active", idx === 0));
    updateStats();
    renderRecords();
    showOnly("resultScreen");
    showToast(`✅ 查詢成功，共 ${allRecords.length} 筆紀錄`);
  } catch (err) {
    showToast("⚠️ 連線失敗，請稍後再試");
  } finally {
    btn.disabled = false; btn.textContent = "🔍 驗證並查詢我的報名紀錄";
  }
}

function isCanceledStatus(status) { return String(status || "").includes("取消"); }
function isWaitlistStatus(status) { return String(status || "").includes("候補"); }

function extractTripGroupKey(r) {
  const dateStr = String((r && r.tripDate) || "").trim();
  const titleStr = String((r && r.tripTitle) || "").trim();
  const m = (String((r && r.tripId) || "") + " " + dateStr + " " + titleStr).match(/\b(R\d+)\b/i);
  if (m) return m[1].toUpperCase();
  return (dateStr + "|" + titleStr).replace(/\s+/g, " ").trim();
}

function parseRecordTimestamp(val) {
  const s = String(val || "").replace(/-/g, "/").trim();
  const t = new Date(s).getTime();
  return isNaN(t) ? 0 : t;
}

function consolidateTripRecords(rawList) {
  const groups = new Map();
  rawList.forEach((r, idx) => {
    const key = extractTripGroupKey(r);
    const rawStatus = String((r && r.status) || "已報名").trim();
    const isReEnroll = rawStatus.includes("再報") || rawStatus.includes("重新報名");
    const hasCancelTime = !!String((r && r.cancelTime) || "").trim();
    const evStatus = (!isReEnroll && (isCanceledStatus(rawStatus) || (hasCancelTime && !rawStatus.includes("已報名"))))
      ? "已取消"
      : rawStatus;

    const safeTitle = (r && r.tripTitle && r.tripTitle !== "未命名行程")
      ? r.tripTitle
      : String((r && r.tripDate) || "").replace(/\[正取登記\]|\[候補登記\]|\[已取消\]|\[重新報名\]/g, "").trim() || "未命名行程";

    if (!groups.has(key)) {
      groups.set(key, {
        key,
        tripDate: (r && r.tripDate) || "日期未註記",
        tripTitle: safeTitle,
        events: [],
        notes: [],
        latestStatus: evStatus,
        latestTs: -1,
        order: idx
      });
    }
    const g = groups.get(key);
    if (r && r.tripDate && g.tripDate === "日期未註記") g.tripDate = r.tripDate;
    if (g.tripTitle === "未命名行程" && safeTitle !== "未命名行程") g.tripTitle = safeTitle;

    const regTs = parseRecordTimestamp(r && r.registerTime);
    const cancelTs = parseRecordTimestamp(r && r.cancelTime);
    const eventTs = (isCanceledStatus(evStatus) && cancelTs > 0) ? Math.max(regTs, cancelTs) : regTs;

    g.events.push({
      type: isCanceledStatus(evStatus) ? "cancel" : (isWaitlistStatus(evStatus) ? "waitlist" : "register"),
      status: evStatus,
      registerTime: (r && r.registerTime) || "",
      cancelTime: isCanceledStatus(evStatus) ? ((r && r.cancelTime) || "") : "",
      ts: eventTs,
      seq: idx
    });

    if (r && r.note && r.note !== "無") {
      r.note.split(/[;；]+/).map(s => s.trim()).filter(Boolean).forEach(n => {
        if (!g.notes.includes(n)) g.notes.push(n);
      });
    }

    if (eventTs >= g.latestTs) {
      g.latestTs = eventTs;
      g.latestStatus = evStatus;
    }
  });

  return Array.from(groups.values())
    .map(g => {
      g.events.sort((a, b) => (a.ts - b.ts) || (a.seq - b.seq));
      const latestEv = g.events[g.events.length - 1] || {};
      const hasCanceledHistory = g.events.some(e => isCanceledStatus(e.status) || !!e.cancelTime);

      let finalStatus = latestEv.status || g.latestStatus || "已報名";
      const rawIsCancel = isCanceledStatus(latestEv.status);
      const isReEnrolledActive = (!rawIsCancel && hasCanceledHistory)
        || (String(finalStatus).includes("曾取消後再報") && !String(finalStatus).startsWith("已取消"));
      const latestIsCancel = !isReEnrolledActive && rawIsCancel;

      if (isReEnrolledActive && !finalStatus.includes("再報")) {
        finalStatus = `${finalStatus.replace(/（曾取消後再報）/g, "")}（曾取消後再報）`;
      }

      return {
        tripDate: g.tripDate,
        tripTitle: g.tripTitle,
        status: finalStatus,
        isCurrentlyCanceled: latestIsCancel,
        isReEnrolledActive,
        hasCanceledHistory,
        events: g.events,
        note: g.notes.join("；"),
        sortTs: g.latestTs,
        order: g.order
      };
    })
    .sort((a, b) => (b.sortTs - a.sortTs) || (b.order - a.order));
}

function updateStats() {
  const total = allRecords.length;
  const canceled = allRecords.filter(r => r.isCurrentlyCanceled).length;
  document.getElementById("statTotal").textContent = total;
  document.getElementById("statActive").textContent = total - canceled;
  document.getElementById("statCanceled").textContent = canceled;
}

function renderRecords() {
  const box = document.getElementById("recordsContainer");
  const filtered = allRecords.filter(r => {
    if (currentFilter === "ACTIVE") return !r.isCurrentlyCanceled;
    if (currentFilter === "CANCELED") return r.isCurrentlyCanceled || r.hasCanceledHistory;
    return true;
  });

  if (filtered.length === 0) {
    box.innerHTML = `<div class="empty-box">目前篩選條件下尚無報名紀錄。</div>`;
    return;
  }

  box.innerHTML = filtered.map(r => {
    const isReEnrolledActive = !!r.isReEnrolledActive || (String(r.status || "").includes("曾取消後再報") && !String(r.status || "").startsWith("已取消"));
    const canceled = !isReEnrolledActive && r.isCurrentlyCanceled;
    const waitlist = !canceled && isWaitlistStatus(r.status);
    const cardClass = canceled ? "canceled" : (waitlist ? "waitlist" : "");
    const badgeClass = canceled ? "status-cancel" : (waitlist ? "status-wait" : "status-ok");

    const eventsHtml = (r.events || []).map((ev, i) => {
      const prefix = `第 ${i + 1} 筆`;
      const isLast = i === (r.events.length - 1);
      if (isReEnrolledActive && isLast) {
        return `<div>✔ ${prefix}・重新報名：${escapeHTML(ev.registerTime || "未紀錄")}</div>`;
      }
      if (isCanceledStatus(ev.status)) {
        const detail = ev.cancelTime ? `${ev.cancelTime}（原報名：${ev.registerTime || "未紀錄"}）` : (ev.registerTime || "未紀錄");
        return `<div class="timeline-cancel">✖ ${prefix}・已取消：${escapeHTML(detail)}</div>`;
      }
      const tag = isWaitlistStatus(ev.status) ? "候補登記" : "報名時間";
      return `<div>✔ ${prefix}・${tag}：${escapeHTML(ev.registerTime || "未紀錄")}</div>`;
    }).join("");

    const noteLine = r.note ? `<div class="record-note">📝 備註：${escapeHTML(r.note)}</div>` : "";

    return `
      <article class="record-card ${cardClass}">
        <div class="record-top">
          <span class="trip-date-pill">${escapeHTML(r.tripDate || "日期未註記")}</span>
          <span class="status-badge ${badgeClass}">${escapeHTML(r.status || "已報名")}</span>
        </div>
        <h3 class="record-title">${escapeHTML(r.tripTitle || "未命名行程")}</h3>
        <div class="timeline-box">${eventsHtml}</div>
        ${noteLine}
      </article>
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

async function fetchAdminRegistrations_() {
  const res = await fetch(SYSTEM_CONFIG.HISTORY_API_URL, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify({ action: "adminListRegistrations", adminCode: adminCodeVerified })
  });
  const result = await res.json();
  if (!result.ok) { showToast("❌ 讀取報名紀錄失敗：" + (result.error || "驗證未通過")); return []; }
  return Array.isArray(result.rows) ? result.rows : [];
}

async function confirmAdminAuth() {
  const code = document.getElementById("adminCodeInput").value.trim();
  if (!code) { showToast("⚠️ 請輸入幹部驗證碼！"); return; }
  const btn = document.getElementById("adminAuthBtn"); btn.disabled = true; btn.textContent = "⏳ 驗證中...";
  try {
    const authRes = await fetch(SYSTEM_CONFIG.AUTH_API_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ action: "adminListCodes", adminCode: code })
    });
    const authResult = await authRes.json();
    if (!authResult.ok) { showToast("❌ " + (authResult.error || "驗證碼錯誤")); return; }
    adminCodeVerified = code;
    const matched = (authResult.codes || []).find(c => c.active && c.code === code);
    currentAdminLabel = authResult.currentUser || (matched ? matched.label : "");
    isSuperAdmin = authResult.isSuperAdmin === true;
    revealedCodeRows = {};
    adminCodesList = Array.isArray(authResult.codes) ? authResult.codes : [];
    if (!isSuperAdmin && currentAdminLabel) adminCodesList = adminCodesList.filter(c => c.label === currentAdminLabel);
    document.getElementById("adminHeaderTitle").textContent = `🛠️ 幹部後台（${currentAdminLabel || "已驗證"}${isSuperAdmin ? "・最高管理員" : ""}）`;
    adminRawRows = [];
    adminProfiles = [];
    adminMergedItems = [];
    closeAdminAuthModal();
    document.getElementById("adminRecordCount").textContent = "尚未載入報名紀錄；請按「載入報名紀錄」或切換分頁載入。";
    document.getElementById("adminRecordsList").innerHTML = "";
    document.getElementById("cancelRecordsList").innerHTML = `<div class="empty-box">尚未載入名單，請按上方「載入報名紀錄」載入。</div>`;
    document.getElementById("exportTableWrap").innerHTML = `<div class="empty-box" style="border:none;">尚未載入清冊，請按上方「載入報名紀錄」載入。</div>`;
    renderAdminCodes();
    showOnly("adminScreen");
    showToast("✅ 已進入幹部後台（延後載入模式）");
  } catch (err) {
    showToast("⚠️ 驗證連線失敗，請稍後再試");
  } finally {
    btn.disabled = false; btn.textContent = "驗證解鎖";
  }
}

async function refreshAdminData() {
  if (!adminCodeVerified) return;
  try {
    adminRawRows = await fetchAdminRegistrations_();
    await loadAdminProfiles();
    rebuildMergedItems();
    renderAdminRecords(); renderCancelList(); renderExportReport();
    showToast("✅ 資料已更新");
  } catch (err) {
    showToast("⚠️ 資料更新失敗，請稍後再試");
  }
}

function normalizeProfileRow_(p) {
  if (!p || typeof p !== "object") return null;
  const pick = (keys) => {
    for (let i = 0; i < keys.length; i++) {
      const k = keys[i];
      if (p[k] !== undefined && p[k] !== null && String(p[k]).trim() !== "") return String(p[k]).trim();
    }
    return "";
  };
  return {
    name: pick(["name", "姓名"]),
    phone: pick(["phone", "電話", "行動電話"]),
    email: pick(["email", "Email"]),
    idNo: pick(["idNo", "身分證號碼", "身分證字號"]),
    birth: pick(["birth", "出生年月日"]),
    address: pick(["address", "通訊地址", "地址"]),
    emergencyName: pick(["emergencyName", "緊急聯絡人"]),
    emergencyPhone: pick(["emergencyPhone", "緊急聯絡人電話"]),
    pickup: pick(["pickup", "慣用搭車地點", "搭車地點"]),
    diet: pick(["diet", "葷素食"]),
    memberStatus: pick(["memberStatus", "會員身分"]) || "非會員",
    other: pick(["other", "其他備註", "備註"])
  };
}

async function loadAdminProfiles() {
  const hint = document.getElementById("profileMergeHint");
  try {
    const res = await fetch(SYSTEM_CONFIG.PROFILE_API_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ action: "adminListProfiles", adminCode: adminCodeVerified })
    });
    const result = await res.json();
    const rawList = Array.isArray(result.profiles) ? result.profiles : (Array.isArray(result.rows) ? result.rows : []);
    if (result.ok && rawList.length > 0) {
      adminProfiles = rawList.map(normalizeProfileRow_).filter(Boolean);
      if (hint) hint.textContent = `✅ 已同步山友基本資料庫（共 ${adminProfiles.length} 筆）`;
      populateDraftProfileSelect_("");
    } else {
      adminProfiles = [];
      if (hint) hint.textContent = `⚠️ 無法讀取山友基本資料庫（${result.error || "回傳空資料"}）`;
    }
  } catch (e) {
    adminProfiles = [];
    if (hint) hint.textContent = "⚠️ 山友基本資料庫連線異常";
  }
}

function exitAdminMode() {
  adminCodeVerified = ""; currentAdminLabel = ""; isSuperAdmin = false; revealedCodeRows = {};
  adminRawRows = []; adminProfiles = []; adminMergedItems = []; adminCodesList = [];
  showOnly("loginScreen");
}

function switchAdminTab(tabName, btn) {
  document.querySelectorAll(".admin-tab-btn").forEach(b => b.classList.remove("active"));
  if (btn) btn.classList.add("active");
  ["manage", "cancel", "export", "codes"].forEach(t => {
    document.getElementById("adminTab-" + t).style.display = (t === tabName) ? "block" : "none";
  });
  if (tabName === "codes") loadAdminCodes();
  else if ((tabName === "cancel" || tabName === "export") && adminRawRows.length === 0 && adminCodeVerified) {
    refreshAdminData();
  }
}

function getPersonKey(name, phone, email) {
  return String(name || "").trim() + "|" + (String(phone || "").replace(/\D/g, "") || String(email || "").trim().toLowerCase());
}

function findProfile(name, phone, email) {
  const nClean = String(name || "").trim();
  const pDigits = String(phone || "").replace(/\D/g, "");
  const eClean = String(email || "").trim().toLowerCase();
  return adminProfiles.find(p => String(p.name || "").trim() === nClean && ((pDigits.length >= 7 && String(p.phone || "").replace(/\D/g, "") === pDigits) || (eClean && String(p.email || "").trim().toLowerCase() === eClean)))
    || adminProfiles.find(p => String(p.name || "").trim() === nClean)
    || null;
}

function parseTripLabel(item) {
  const clean = String(item || "").trim();
  let status = "已報名";
  if (clean.includes("取消")) status = "已取消";
  else if (clean.includes("候補")) status = "候補登記";
  else if (clean.includes("正取")) status = "正取登記";
  const m = clean.match(/^(R\d+)\s*(.*)$/);
  return {
    raw: clean,
    tripKey: m ? m[1].toUpperCase() : clean.split(/\s+/)[0] || clean,
    tripTitle: clean.replace(/\[正取登記\]|\[候補登記\]|\[已取消\]/g, "").trim(),
    status
  };
}

function rebuildMergedItems() {
  const rawExpanded = [];
  const tripSet = new Map();
  const sortedRows = adminRawRows.slice().sort((a, b) => (parseRecordTimestamp(a.registerTime) - parseRecordTimestamp(b.registerTime)) || ((a.rowIndex || 0) - (b.rowIndex || 0)));
  sortedRows.forEach(row => {
    const items = String(row.tripsSummary || "").split(/[;；]+/).map(s => s.trim()).filter(Boolean);
    const prof = findProfile(row.name, row.phone, row.email);
    const cancelStr = String(row.cancelTime || "").trim();
    items.forEach((rawItem, idx) => {
      const parsed = parseTripLabel(rawItem);
      tripSet.set(parsed.tripKey, parsed.tripTitle);
      const rowHasCancelForTrip = cancelStr !== "" && (items.length === 1 || cancelStr.toUpperCase().includes(parsed.tripKey.toUpperCase()));
      const effectiveStatus = (rowHasCancelForTrip && !rawItem.includes("再報") && !rawItem.includes("重新報名"))
        ? "已取消"
        : parsed.status;
      rawExpanded.push({
        rowIndex: Number(row.rowIndex) || 0, itemIndex: idx, registerTime: row.registerTime || "", cancelTime: row.cancelTime || "",
        name: row.name || "", phone: row.phone || (prof ? prof.phone : ""), email: row.email || (prof ? prof.email : ""),
        regNote: row.note || "", profileNote: prof ? (prof.other || "") : "", tripsRaw: row.tripsSummary || "",
        tripKey: parsed.tripKey, tripTitle: parsed.tripTitle, status: effectiveStatus, hasProfile: !!prof,
        idNo: prof ? (prof.idNo || "") : "", birth: prof ? (prof.birth || "") : "", address: prof ? (prof.address || "") : "",
        emergencyName: prof ? (prof.emergencyName || "") : "", emergencyPhone: prof ? (prof.emergencyPhone || "") : "",
        pickup: prof ? (prof.pickup || "") : "", diet: prof ? (prof.diet || "") : "", memberStatus: prof ? (prof.memberStatus || "非會員") : "未建檔"
      });
    });
  });
  const dedupMap = new Map();
  rawExpanded.forEach(item => {
    const key = item.tripKey + "|" + getPersonKey(item.name, item.phone, item.email);
    const prev = dedupMap.get(key);
    if (!prev) {
      dedupMap.set(key, item);
      return;
    }
    const prevTs = parseRecordTimestamp(prev.cancelTime) || parseRecordTimestamp(prev.registerTime);
    const curTs = parseRecordTimestamp(item.cancelTime) || parseRecordTimestamp(item.registerTime);
    if (curTs >= prevTs) {
      dedupMap.set(key, item);
    } else if (isCanceledStatus(item.status) && !isCanceledStatus(prev.status) && !String(prev.status || "").includes("再報")) {
      dedupMap.set(key, item);
    }
  });
  adminMergedItems = Array.from(dedupMap.values());
  const sel = document.getElementById("exportTripSelect");
  const prevVal = sel.value;
  const options = [`<option value="ALL">全部行程</option>`];
  Array.from(tripSet.entries()).sort((a, b) => a[0].localeCompare(b[0])).forEach(([k, title]) => {
    options.push(`<option value="${escapeHTML(k)}">${escapeHTML(title)}</option>`);
  });
  sel.innerHTML = options.join("");
  if (prevVal && (prevVal === "ALL" || tripSet.has(prevVal))) sel.value = prevVal;
}

function renderAdminRecords() {
  const q = (document.getElementById("adminSearch").value || "").trim().toLowerCase();
  const box = document.getElementById("adminRecordsList");
  const filtered = adminRawRows.filter(r => !q || [r.name, r.phone, r.email, r.tripsSummary, r.note].some(v => String(v || "").toLowerCase().includes(q)));
  document.getElementById("adminRecordCount").textContent = `共 ${filtered.length} / ${adminRawRows.length} 筆原始報名紀錄（表格可左右滑動檢視完整欄位）`;
  if (!filtered.length) {
    box.innerHTML = `<div class="empty-box">查無符合條件的報名紀錄。</div>`;
    return;
  }
  const rowsHtml = filtered.slice().reverse().map((r, idx) => {
    const safeRow = Number(r.rowIndex) || 0;
    const statusBadge = r.cancelTime
      ? `<span class="status-badge status-cancel">有取消</span>`
      : `<span class="status-badge status-ok">正常</span>`;
    return `
      <tr>
        <td>#${idx + 1}</td>
        <td><strong>${escapeHTML(r.name || "")}</strong></td>
        <td>${escapeHTML(r.phone || "")}</td>
        <td>${escapeHTML(r.registerTime || "")}</td>
        <td>${escapeHTML(r.tripsSummary || "")}</td>
        <td>${statusBadge}</td>
        <td class="admin-actions-cell">
          <button type="button" class="btn btn-outline btn-sm" data-rec-action="edit" data-row="${safeRow}">修改</button>
          <button type="button" class="btn btn-danger btn-sm" data-rec-action="delete" data-row="${safeRow}" data-name="${escapeHTML(r.name || "")}">刪除</button>
        </td>
      </tr>
    `;
  }).join("");

  box.innerHTML = `
    <div class="admin-table-wrap">
      <table class="admin-compact-table">
        <thead>
          <tr>
            <th>#</th>
            <th>姓名</th>
            <th>電話</th>
            <th>報名時間</th>
            <th>報名行程明細</th>
            <th>狀態</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>${rowsHtml}</tbody>
      </table>
    </div>
  `;
}

function openRecordModal(rowIndex) {
  editingRowIndex = Number(rowIndex);
  const row = editingRowIndex > 0 ? adminRawRows.find(r => Number(r.rowIndex) === editingRowIndex) : null;
  document.getElementById("recordModalTitle").textContent = editingRowIndex > 0 ? `✏️ 修改報名紀錄（第 ${editingRowIndex} 列）` : "➕ 新增報名紀錄";
  document.getElementById("recName").value = row ? (row.name || "") : "";
  document.getElementById("recPhone").value = row ? (row.phone || "") : "";
  document.getElementById("recEmail").value = row ? (row.email || "") : "";
  document.getElementById("recProfileDone").value = row ? (row.profileDone || "是（已確認）") : "是（已確認）";
  document.getElementById("recNote").value = row ? (row.note || "") : "";
  document.getElementById("recTrips").value = row ? (row.tripsSummary || "") : "";
  document.getElementById("recCancelTime").value = row ? (row.cancelTime || "") : "";
  document.getElementById("recordEditModal").style.display = "flex";
}

function closeRecordModal() {
  document.getElementById("recordEditModal").style.display = "none";
}

async function saveAdminRecord() {
  const payload = {
    action: editingRowIndex > 0 ? "adminUpdateRegistration" : "adminCreateRegistration",
    adminCode: adminCodeVerified, rowIndex: editingRowIndex,
    name: document.getElementById("recName").value.trim(), phone: document.getElementById("recPhone").value.trim(),
    email: document.getElementById("recEmail").value.trim(), profileDone: document.getElementById("recProfileDone").value,
    note: document.getElementById("recNote").value.trim() || "無", tripsSummary: document.getElementById("recTrips").value.trim(),
    cancelTime: document.getElementById("recCancelTime").value.trim()
  };
  if (!payload.name || !payload.phone || !payload.tripsSummary) { showToast("⚠️ 姓名、電話與報名行程明細為必填！"); return; }
  const btn = document.getElementById("saveRecordBtn");
  btn.disabled = true; btn.textContent = "⏳ 儲存中...";
  try {
    const res = await fetch(SYSTEM_CONFIG.HISTORY_API_URL, {
      method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload)
    });
    const result = await res.json();
    if (!result.ok) { showToast("❌ " + (result.error || "儲存失敗")); return; }
    closeRecordModal(); showToast("✅ 已儲存紀錄"); await refreshAdminData();
  } catch (err) {
    showToast("⚠️ 連線失敗，請稍後再試");
  } finally {
    btn.disabled = false; btn.textContent = "💾 儲存紀錄";
  }
}

async function deleteAdminRecord(rowIndex, name) {
  const safeRow = Number(rowIndex) || 0;
  if (!confirm(`確定刪除「${name}」第 ${safeRow} 列？`)) return;
  try {
    const res = await fetch(SYSTEM_CONFIG.HISTORY_API_URL, {
      method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ action: "adminDeleteRegistration", adminCode: adminCodeVerified, rowIndex: safeRow })
    });
    const result = await res.json();
    if (!result.ok) { showToast("❌ " + (result.error || "刪除失敗")); return; }
    showToast("🗑️ 已刪除"); await refreshAdminData();
  } catch (err) {
    showToast("⚠️ 連線失敗，請稍後再試");
  }
}

function renderCancelList() {
  const q = (document.getElementById("cancelSearch").value || "").trim().toLowerCase();
  const list = adminMergedItems.filter(it => !q || [it.name, it.phone, it.tripTitle].some(v => v.toLowerCase().includes(q)));
  document.getElementById("cancelRecordsList").innerHTML = list.length ? list.slice().reverse().map(it => {
    const canceled = isCanceledStatus(it.status);
    const isWait = !canceled && isWaitlistStatus(it.status);
    const safeRow = Number(it.rowIndex) || 0;
    const safeItem = Number(it.itemIndex) || 0;
    const borderColor = canceled ? "var(--danger)" : (isWait ? "var(--accent)" : "var(--primary)");
    const badgeClass = canceled ? "status-cancel" : (isWait ? "status-wait" : "status-ok");
    return `
      <div class="cancel-card" style="border-left-color:${borderColor};">
        <div class="cancel-card-top">
          <div class="cancel-person-meta">
            <span>${escapeHTML(it.name)}</span>
            <span class="cancel-phone">(${escapeHTML(it.phone)})</span>
          </div>
          <span class="status-badge ${badgeClass}">${escapeHTML(it.status)}</span>
        </div>
        <div class="cancel-trip-title">${escapeHTML(it.tripTitle)}</div>
        ${!canceled ? `
          <div class="cancel-card-footer">
            ${isWait ? `<button type="button" class="btn btn-primary btn-sm" data-cancel-action="promote" data-row="${safeRow}" data-item="${safeItem}">⬆ 升為正取並寄通知</button>` : ""}
            <button type="button" class="btn btn-danger btn-sm" data-cancel-action="open" data-row="${safeRow}" data-item="${safeItem}">✖ 登記取消</button>
          </div>` : ""}
      </div>
    `;
  }).join("") : `<div class="empty-box">找不到符合的行程報名項目。</div>`;
}

async function promoteWaitlist(rowIndex, itemIndex) {
  const target = adminMergedItems.find(it => Number(it.rowIndex) === Number(rowIndex) && Number(it.itemIndex) === Number(itemIndex));
  if (!target || !confirm(`將「${target.name}」的「${target.tripTitle}」升為正取？`)) return;
  try {
    const res = await fetch(SYSTEM_CONFIG.HISTORY_API_URL, {
      method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({
        action: "adminPromoteWaitlist", adminCode: adminCodeVerified,
        rowIndex: target.rowIndex, itemIndex: target.itemIndex,
        name: target.name, email: target.email, tripTitle: target.tripTitle
      })
    });
    const result = await res.json();
    if (!result.ok) { showToast("❌ " + (result.error || "遞補失敗")); return; }
    showToast("✅ 已升為正取"); await refreshAdminData();
  } catch (err) {
    showToast("⚠️ 連線失敗，請稍後再試");
  }
}

function openCancelModal(rowIndex, itemIndex) {
  const target = adminMergedItems.find(it => Number(it.rowIndex) === Number(rowIndex) && Number(it.itemIndex) === Number(itemIndex));
  if (!target) return;
  cancelTarget = target;
  const now = new Date();
  document.getElementById("cancelTargetInfo").innerHTML = `<strong>山友：</strong>${escapeHTML(target.name)}<br><strong>行程：</strong>${escapeHTML(target.tripTitle)}`;
  document.getElementById("cancelTimeInput").value = `${now.getFullYear()}/${String(now.getMonth() + 1).padStart(2, "0")}/${String(now.getDate()).padStart(2, "0")} ${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
  document.getElementById("cancelReasonInput").value = "";
  document.getElementById("cancelActionModal").style.display = "flex";
}

function closeCancelModal() {
  document.getElementById("cancelActionModal").style.display = "none";
  cancelTarget = null;
}

async function confirmTripCancel() {
  if (!cancelTarget) return;
  const cancelTime = document.getElementById("cancelTimeInput").value.trim();
  const reason = document.getElementById("cancelReasonInput").value.trim();
  const row = adminRawRows.find(r => Number(r.rowIndex) === Number(cancelTarget.rowIndex));
  if (!row) return;
  const items = String(row.tripsSummary || "").split(/[;；]+/).map(s => s.trim()).filter(Boolean);
  if (items[cancelTarget.itemIndex]) {
    items[cancelTarget.itemIndex] = items[cancelTarget.itemIndex].replace(/\[正取登記\]|\[候補登記\]|\[已取消\]/g, "").trim() + "[已取消]";
  }
  const btn = document.getElementById("confirmCancelBtn");
  btn.disabled = true; btn.textContent = "⏳ 處理中...";
  try {
    const res = await fetch(SYSTEM_CONFIG.HISTORY_API_URL, {
      method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({
        action: "adminUpdateRegistration", adminCode: adminCodeVerified, rowIndex: row.rowIndex,
        name: row.name, phone: row.phone, email: row.email,
        profileDone: row.profileDone || "是（已確認）", note: row.note || "無",
        tripsSummary: items.join("；"),
        cancelTime: row.cancelTime ? `${row.cancelTime}；${cancelTime}` : `${cancelTarget.tripKey} ${cancelTime}`,
        sendCancelEmail: true, canceledTripTitle: cancelTarget.tripTitle,
        cancelTimeDisplay: cancelTime, cancelReason: reason
      })
    });
    const result = await res.json();
    if (!result.ok) { showToast("❌ " + (result.error || "取消登記失敗")); return; }
    closeCancelModal(); showToast("✅ 已登記取消"); await refreshAdminData();
  } catch (err) {
    showToast("⚠️ 連線失敗，請稍後再試");
  } finally {
    btn.disabled = false; btn.textContent = "確認登記取消";
  }
}


let draftOverrides = { removedKeys: new Set(), addedItems: [], editedMap: {} };
let draftScopeKey = "";

function ensureDraftScope_() {
  const tripVal = document.getElementById("exportTripSelect")?.value || "ALL";
  const scope = document.getElementById("exportIncludeCanceled")?.value || "ACTIVE";
  const key = tripVal + "|" + scope;
  if (key !== draftScopeKey) {
    draftScopeKey = key;
    draftOverrides = { removedKeys: new Set(), addedItems: [], editedMap: {} };
  }
  return key;
}

function populateDraftProfileSelect_(query) {
  const sel = document.getElementById("draftProfileSelect");
  const dl = document.getElementById("draftProfileDatalist");
  const hint = document.getElementById("draftProfileCountHint");
  if (!sel) return;

  const q = String(query || document.getElementById("draftProfileSearch")?.value || "").trim().toLowerCase();
  const matched = [];
  adminProfiles.forEach((p, idx) => {
    if (!p || !p.name) return;
    const phone = String(p.phone || "");
    const label = `${p.name}（${phone || "無電話"}）`;
    if (!q || p.name.toLowerCase().includes(q) || phone.includes(q) || label.toLowerCase().includes(q)) {
      matched.push({ idx, p, label });
    }
  });

  if (dl) {
    dl.innerHTML = matched.slice(0, 80).map(m => `<option value="${escapeHTML(m.label)}"></option>`).join("");
  }

  const maxSelect = 300;
  const opts = [`<option value="">${matched.length ? "請選擇已建檔山友" : "查無符合山友"}</option>`];
  matched.slice(0, maxSelect).forEach(m => {
    opts.push(`<option value="${m.idx}">${escapeHTML(m.label)}</option>`);
  });
  sel.innerHTML = opts.join("");
  if (matched.length === 1 && sel.value === "") sel.value = String(matched[0].idx);

  if (hint) {
    if (!adminProfiles.length) {
      hint.textContent = "尚未載入山友基本資料（請先驗證幹部後台或按重整）";
    } else if (matched.length > maxSelect) {
      hint.textContent = `已同步 ${adminProfiles.length} 筆｜符合 ${matched.length} 筆（下拉顯示前 ${maxSelect} 筆，請輸入關鍵字精準搜尋）`;
    } else {
      hint.textContent = `已同步 ${adminProfiles.length} 筆｜符合 ${matched.length} 筆`;
    }
  }
}

function toggleDraftPanel() {
  const panel = document.getElementById("draftOverridePanel");
  if (!panel) return;
  const isHidden = window.getComputedStyle(panel).display === "none";
  panel.style.display = isHidden ? "block" : "none";
  if (isHidden) populateDraftProfileSelect_();
}

function resetDraftOverrides() {
  draftOverrides = { removedKeys: new Set(), addedItems: [], editedMap: {} };
  renderExportReport();
  showToast("↺ 已還原為原始報名底帳");
}

function getDraftItemKey_(item, idx) {
  return item._draftKey || (item.tripKey + "|" + getPersonKey(item.name, item.phone, item.email) + "|" + idx);
}

function withUnregisteredNote_(note, isManual) {
  const clean = String(note || "").replace(/【未建檔補登】/g, "").trim();
  if (!isManual) return clean;
  return clean ? `【未建檔補登】${clean}` : "【未建檔補登】";
}

function addDraftFromProfile() {
  ensureDraftScope_();
  const sel = document.getElementById("draftProfileSelect");
  const searchVal = String(document.getElementById("draftProfileSearch")?.value || "").trim();
  let idx = sel && sel.value !== "" ? Number(sel.value) : -1;
  if ((!Number.isInteger(idx) || !adminProfiles[idx]) && searchVal) {
    const foundIdx = adminProfiles.findIndex(p => {
      if (!p || !p.name) return false;
      const lbl = `${p.name}（${p.phone || "無電話"}）`;
      return lbl === searchVal || p.name === searchVal;
    });
    if (foundIdx !== -1) idx = foundIdx;
  }
  if (!Number.isInteger(idx) || idx < 0 || !adminProfiles[idx]) {
    showToast("⚠️ 請先搜尋或選擇一位已建檔山友");
    return;
  }
  const p = adminProfiles[idx];
  const tripVal = document.getElementById("exportTripSelect")?.value || "ALL";
  const tripLabel = document.getElementById("exportTripSelect")?.selectedOptions?.[0]?.textContent || "全部行程";
  const item = {
    _draftKey: "draft-p-" + Date.now() + "-" + Math.random().toString(36).slice(2, 6),
    _isDraftAdded: true,
    _isManualUnregistered: false,
    rowIndex: 0,
    itemIndex: 0,
    registerTime: "",
    cancelTime: "",
    name: p.name || "",
    phone: p.phone || "",
    email: p.email || "",
    regNote: "【臨時加入】",
    profileNote: p.other || "",
    tripsRaw: "",
    tripKey: tripVal,
    tripTitle: tripLabel,
    status: "正取登記",
    hasProfile: true,
    idNo: p.idNo || "",
    birth: p.birth || "",
    address: p.address || "",
    emergencyName: p.emergencyName || "",
    emergencyPhone: p.emergencyPhone || "",
    pickup: p.pickup || "",
    diet: p.diet || "",
    memberStatus: p.memberStatus || "會員"
  };
  draftOverrides.addedItems.push(item);
  renderExportReport();
  showToast(`➕ 已加入「${item.name}」至本次匯出清單`);
}

function addDraftManual() {
  ensureDraftScope_();
  const name = document.getElementById("draftName")?.value.trim() || "";
  const phone = document.getElementById("draftPhone")?.value.trim() || "";
  if (!name || !phone) {
    showToast("⚠️ 手填未建檔資料需填寫姓名與電話");
    return;
  }
  const tripVal = document.getElementById("exportTripSelect")?.value || "ALL";
  const tripLabel = document.getElementById("exportTripSelect")?.selectedOptions?.[0]?.textContent || "全部行程";
  const noteRaw = document.getElementById("draftNote")?.value.trim() || "";
  const item = {
    _draftKey: "draft-m-" + Date.now() + "-" + Math.random().toString(36).slice(2, 6),
    _isDraftAdded: true,
    _isManualUnregistered: true,
    rowIndex: 0,
    itemIndex: 0,
    registerTime: "",
    cancelTime: "",
    name,
    phone,
    email: document.getElementById("draftEmail")?.value.trim() || "",
    regNote: withUnregisteredNote_(noteRaw, true),
    profileNote: "",
    tripsRaw: "",
    tripKey: tripVal,
    tripTitle: tripLabel,
    status: "正取登記",
    hasProfile: false,
    idNo: document.getElementById("draftIdNo")?.value.trim() || "",
    birth: document.getElementById("draftBirth")?.value.trim() || "",
    address: document.getElementById("draftAddress")?.value.trim() || "",
    emergencyName: document.getElementById("draftEmergencyName")?.value.trim() || "",
    emergencyPhone: document.getElementById("draftEmergencyPhone")?.value.trim() || "",
    pickup: document.getElementById("draftPickup")?.value.trim() || "",
    diet: document.getElementById("draftDiet")?.value || "葷食",
    memberStatus: document.getElementById("draftMemberStatus")?.value || "未建檔"
  };
  draftOverrides.addedItems.push(item);
  ["draftName", "draftPhone", "draftIdNo", "draftBirth", "draftEmail", "draftAddress", "draftEmergencyName", "draftEmergencyPhone", "draftPickup", "draftNote"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = "";
  });
  renderExportReport();
  showToast(`➕ 已加入未建檔補登「${name}」`);
}

function removeDraftItem(key) {
  draftOverrides.removedKeys.add(key);
  draftOverrides.addedItems = draftOverrides.addedItems.filter(it => it._draftKey !== key);
  renderExportReport();
  showToast("已從本次匯出清單剔除");
}

let activeDraftEditKey = "";
let lastExportItemsCache = [];

function openDraftEditModal(key) {
  const item = lastExportItemsCache.find(it => it._draftKey === key);
  if (!item) { showToast("⚠️ 找不到該筆名單資料"); return; }
  activeDraftEditKey = key;
  document.getElementById("deName").value = item.name || "";
  document.getElementById("dePhone").value = item.phone || "";
  document.getElementById("deIdNo").value = item.idNo || "";
  document.getElementById("deBirth").value = item.birth || "";
  document.getElementById("deEmergencyName").value = item.emergencyName || "";
  document.getElementById("deEmergencyPhone").value = item.emergencyPhone || "";
  document.getElementById("dePickup").value = item.pickup || "";
  document.getElementById("deDiet").value = item.diet === "素食" ? "素食" : "葷食";
  document.getElementById("deMemberStatus").value = ["會員", "非會員", "未建檔"].includes(item.memberStatus) ? item.memberStatus : "非會員";
  document.getElementById("deNote").value = String(item.regNote || "").replace(/【未建檔補登】/g, "").trim();
  document.getElementById("draftEditModal").style.display = "flex";
}

function closeDraftEditModal() {
  document.getElementById("draftEditModal").style.display = "none";
  activeDraftEditKey = "";
}

function saveDraftEditModal() {
  if (!activeDraftEditKey) return;
  const item = lastExportItemsCache.find(it => it._draftKey === activeDraftEditKey);
  const isManual = !!(item && item._isManualUnregistered);
  const rawNote = document.getElementById("deNote").value.trim();
  draftOverrides.editedMap[activeDraftEditKey] = {
    name: document.getElementById("deName").value.trim(),
    phone: document.getElementById("dePhone").value.trim(),
    idNo: document.getElementById("deIdNo").value.trim(),
    birth: document.getElementById("deBirth").value.trim(),
    emergencyName: document.getElementById("deEmergencyName").value.trim(),
    emergencyPhone: document.getElementById("deEmergencyPhone").value.trim(),
    pickup: document.getElementById("dePickup").value.trim(),
    diet: document.getElementById("deDiet").value,
    memberStatus: document.getElementById("deMemberStatus").value,
    note: withUnregisteredNote_(rawNote, isManual)
  };
  closeDraftEditModal();
  renderExportReport();
  showToast("✅ 已套用修改至本次匯出");
}

const REPORT_DEFS = {
  insurance: { title: "山友保險清冊", headers: ["項次", "行程", "姓名", "身分證字號", "出生年月日", "電話", "緊急聯絡人", "緊急聯絡電話"], mapRow: (r, idx) => [idx + 1, r.tripTitle, r.name, r.idNo || "未建檔", r.birth || "未建檔", r.phone, r.emergencyName || "未建檔", r.emergencyPhone || "未建檔"] },
  park: { title: "山友入園申請資料", headers: ["項次", "行程", "姓名", "身分證字號", "出生年月日", "通訊地址", "電話", "Email", "緊急聯絡人", "緊急聯絡電話"], mapRow: (r, idx) => [idx + 1, r.tripTitle, r.name, r.idNo || "未建檔", r.birth || "未建檔", r.address || "未建檔", r.phone, r.email, r.emergencyName || "未建檔", r.emergencyPhone || "未建檔"] },
  mountain: { title: "山友入山申請資料", headers: ["項次", "行程", "姓名", "身分證字號", "出生年月日", "通訊地址", "電話", "緊急聯絡人", "緊急聯絡電話"], mapRow: (r, idx) => [idx + 1, r.tripTitle, r.name, r.idNo || "未建檔", r.birth || "未建檔", r.address || "未建檔", r.phone, r.emergencyName || "未建檔", r.emergencyPhone || "未建檔"] },
  pickup: { title: "山友搭車地點", headers: ["項次", "行程", "姓名", "電話", "慣用搭車地點", "報名備註"], mapRow: (r, idx) => [idx + 1, r.tripTitle, r.name, r.phone, r.pickup || "未建檔", r.regNote] },
  contact: { title: "山友名字及電話", headers: ["項次", "行程", "姓名", "電話", "Email"], mapRow: (r, idx) => [idx + 1, r.tripTitle, r.name, r.phone, r.email] },
  diet: { title: "山友葷素食", headers: ["項次", "行程", "姓名", "葷素食", "電話", "報名備註"], mapRow: (r, idx) => [idx + 1, r.tripTitle, r.name, r.diet || "未建檔", r.phone, r.regNote] },
  note: { title: "山友註記事項", headers: ["項次", "行程", "姓名", "電話", "報名備註", "個資其他備註", "取消紀錄"], mapRow: (r, idx) => [idx + 1, r.tripTitle, r.name, r.phone, r.regNote, r.profileNote, r.cancelTime] },
  full: {
    title: "行程山友完整資料",
    headers: ["項次", "行程", "姓名", "身分證字號", "出生年月日", "電話", "Email", "通訊地址", "緊急聯絡人", "緊急聯絡電話", "搭車地點", "葷素食", "會員身分", "狀態", "備註"],
    mapRow: (r, idx) => [idx + 1, r.tripTitle, r.name, r.idNo || "未建檔", r.birth || "未建檔", r.phone, r.email, r.address || "未建檔", r.emergencyName || "未建檔", r.emergencyPhone || "未建檔", r.pickup || "未建檔", r.diet || "未建檔", r.memberStatus, r.status, r.regNote]
  }
};

function selectReportType(type, btn) {
  activeReportType = type;
  document.querySelectorAll("#reportPills .report-pill").forEach(p => p.classList.remove("active"));
  if (btn) btn.classList.add("active");
  renderExportReport();
}

function getFilteredExportItems() {
  ensureDraftScope_();
  const tripVal = document.getElementById("exportTripSelect").value;
  const scope = document.getElementById("exportIncludeCanceled").value;
  const base = adminMergedItems
    .filter(it =>
      (tripVal === "ALL" || it.tripKey === tripVal) &&
      (scope === "ALL" || (scope === "ACTIVE" ? !isCanceledStatus(it.status) : (!isCanceledStatus(it.status) && !isWaitlistStatus(it.status))))
    )
    .map((it, idx) => {
      const k = getDraftItemKey_(it, idx);
      if (draftOverrides.removedKeys.has(k)) return null;
      const ed = draftOverrides.editedMap[k];
      return Object.assign({}, it, ed || {}, { _draftKey: k });
    })
    .filter(Boolean);

  const extra = draftOverrides.addedItems
    .filter(it => !draftOverrides.removedKeys.has(it._draftKey))
    .map(it => {
      const ed = draftOverrides.editedMap[it._draftKey];
      return Object.assign({}, it, ed || {}, { regNote: withUnregisteredNote_((ed && ed.note !== undefined) ? ed.note : it.regNote, !!it._isManualUnregistered) });
    });

  return base.concat(extra);
}

function renderExportReport() {
  const def = REPORT_DEFS[activeReportType];
  const items = getFilteredExportItems();
  lastExportItemsCache = items;
  const wrap = document.getElementById("exportTableWrap");
  const draftCount = draftOverrides.addedItems.length + draftOverrides.removedKeys.size + Object.keys(draftOverrides.editedMap).length;
  document.getElementById("exportCountHint").textContent = `【${def.title}】共 ${items.length} 筆資料（含未建檔補登計數${draftCount ? "・已微調 " + draftCount + " 項" : ""}）`;
  const colClassFor_ = (h, i) => {
    if (String(h) === "項次") return "idx-col";
    if (String(h).includes("行程")) return "trip-col";
    if (String(h).includes("姓名")) return "name-col";
    if (String(h).includes("地址")) return "addr-col";
    return "";
  };
  const headersHtml = def.headers.map((h, i) => `<th class="${colClassFor_(h, i)}">${escapeHTML(h)}</th>`).join("") + "<th>微調</th>";
  const rowsHtml = items.map((r, rowIdx) => {
    const k = r._draftKey || "";
    const cells = def.mapRow(r, rowIdx).map((v, i) => {
      const h = def.headers[i] || "";
      const cls = colClassFor_(h, i);
      const badge = (String(h).includes("姓名") && r._isManualUnregistered) ? '<span class="draft-tag">未建檔補登</span>' : "";
      return `<td class="${cls}">${escapeHTML(v || "")}${badge}</td>`;
    }).join("");
    return `<tr>${cells}<td class="draft-actions-cell"><button type="button" class="btn btn-outline btn-sm" data-draft-edit="${escapeHTML(k)}">修改</button><button type="button" class="btn btn-danger btn-sm" data-draft-remove="${escapeHTML(k)}">剔除</button></td></tr>`;
  }).join("");
  wrap.innerHTML = items.length
    ? `<table class="export-table"><thead><tr>${headersHtml}</tr></thead><tbody>${rowsHtml}</tbody></table>`
    : `<div class="empty-box" style="border:none;">目前篩選條件下無資料。</div>`;
}

function sanitizeCsvFormulaCell(val) {
  const s = String(val || "");
  return /^[=+\-@\t\r]/.test(s) ? "'" + s : s;
}

function csvCell(val) {
  return `"${sanitizeCsvFormulaCell(val).replace(/"/g, '""')}"`;
}

function downloadCurrentReportCSV() {
  const def = REPORT_DEFS[activeReportType];
  const items = getFilteredExportItems();
  if (!items.length) { showToast("⚠️ 無資料可匯出"); return; }
  const blob = new Blob(["\uFEFF" + [def.headers.map(csvCell).join(","), ...items.map((r, idx) => def.mapRow(r, idx).map(csvCell).join(","))].join("\r\n")], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `永青_${def.title}_${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(a); a.click(); document.body.removeChild(a); URL.revokeObjectURL(url);
}

function copyCurrentReportText() {
  const def = REPORT_DEFS[activeReportType];
  const items = getFilteredExportItems();
  if (!items.length) { showToast("⚠️ 無資料可複製"); return; }
  navigator.clipboard?.writeText([`【永青｜${def.title}（共 ${items.length} 人）】`, ...items.map((r, i) => `${def.mapRow(r, i).filter(v => v !== "" && v !== "無").join(" / ")}`)].join("\n"));
  showToast("📋 已複製純文字");
}

async function loadAdminCodes() {
  const box = document.getElementById("adminCodesList");
  if (!box) return;
  try {
    const res = await fetch(SYSTEM_CONFIG.AUTH_API_URL, {
      method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ action: "adminListCodes", adminCode: adminCodeVerified })
    });
    const result = await res.json();
    if (!result.ok) { showToast("❌ 讀取驗證碼失敗：" + (result.error || "")); return; }
    if (result.currentUser) currentAdminLabel = result.currentUser;
    if (typeof result.isSuperAdmin === "boolean") isSuperAdmin = result.isSuperAdmin;
    adminCodesList = Array.isArray(result.codes) ? result.codes : [];
    if (!isSuperAdmin && currentAdminLabel) adminCodesList = adminCodesList.filter(c => c.label === currentAdminLabel);
    renderAdminCodes();
  } catch (err) {
    showToast("⚠️ 驗證碼連線失敗，請稍後再試");
  }
}

function toggleRevealCode(rowIndex) {
  revealedCodeRows[rowIndex] = !revealedCodeRows[rowIndex];
  renderAdminCodes();
}

function renderAdminCodes() {
  document.getElementById("adminAddCodeForm").style.display = isSuperAdmin ? "block" : "none";
  document.getElementById("adminCodesList").innerHTML = adminCodesList.length ? adminCodesList.map(c => {
    const safeRow = Number(c.rowIndex) || 0;
    const show = isSuperAdmin || revealedCodeRows[safeRow];
    return `
      <div class="admin-card">
        <div class="admin-card-head">
          <strong>${escapeHTML(c.label)}</strong>
          <span class="status-badge ${c.active ? "status-ok" : "status-cancel"}">${c.active ? "啟用中" : "已停用"}</span>
        </div>
        <div style="font-size:13.5px;margin-bottom:8px;">驗證碼：<code>${show ? escapeHTML(c.code) : "••••••"}</code></div>
        <div class="admin-card-actions">
          ${!isSuperAdmin ? `<button type="button" class="btn btn-outline btn-sm" data-code-action="reveal" data-row="${safeRow}">${show ? "隱藏" : "顯示"}</button>` : ""}
          <button type="button" class="btn btn-outline btn-sm" data-code-action="edit" data-row="${safeRow}" data-label="${escapeHTML(c.label)}">修改</button>
          ${isSuperAdmin ? `<button type="button" class="btn btn-outline btn-sm" data-code-action="toggle" data-row="${safeRow}" data-active="${c.active ? "0" : "1"}">${c.active ? "停用" : "啟用"}</button><button type="button" class="btn btn-danger btn-sm" data-code-action="delete" data-row="${safeRow}" data-label="${escapeHTML(c.label)}">刪除</button>` : ""}
        </div>
      </div>
    `;
  }).join("") : `<div class="empty-box">目前尚無驗證碼資料</div>`;
}

async function addAdminCode() {
  const label = document.getElementById("newCodeLabel").value.trim();
  const code = document.getElementById("newCodeValue").value.trim();
  if (!label || !code) { showToast("⚠️ 請輸入幹部名稱與驗證碼！"); return; }
  try {
    const res = await fetch(SYSTEM_CONFIG.AUTH_API_URL, {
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
  const next = prompt(`請輸入「${label}」新驗證碼：`);
  if (next === null) return;
  const trimmed = next.trim();
  if (!trimmed) { showToast("⚠️ 驗證碼不可空白！"); return; }
  try {
    const res = await fetch(SYSTEM_CONFIG.AUTH_API_URL, {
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

async function toggleAdminCode(rowIndex, active) {
  try {
    const res = await fetch(SYSTEM_CONFIG.AUTH_API_URL, {
      method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ action: "adminToggleCode", adminCode: adminCodeVerified, rowIndex: Number(rowIndex), active: Boolean(active) })
    });
    const result = await res.json();
    if (!result.ok) { showToast("❌ " + (result.error || "更新失敗")); return; }
    showToast(active ? "✅ 已啟用該驗證碼" : "⏸ 已停用該驗證碼");
    await loadAdminCodes();
  } catch (err) {
    showToast("⚠️ 連線失敗，請稍後再試");
  }
}

async function deleteAdminCode(rowIndex, label) {
  if (!confirm(`確定刪除「${label}」？`)) return;
  try {
    const res = await fetch(SYSTEM_CONFIG.AUTH_API_URL, {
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
  const el = document.getElementById("toastMsg");
  el.textContent = msg; el.style.display = "block";
  clearTimeout(el._timer);
  el._timer = setTimeout(() => { el.style.display = "none"; }, 3200);
}

function escapeHTML(str) {
  return String(str || "").replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
}

document.addEventListener("DOMContentLoaded", () => {
  const mainTitle = document.getElementById("mainTitle");
  if (mainTitle) {
    mainTitle.addEventListener("click", () => {
      titleClickCount++;
      clearTimeout(titleClickTimer);
      titleClickTimer = setTimeout(() => { titleClickCount = 0; }, 1800);
      if (titleClickCount >= 5) {
        titleClickCount = 0;
        openAdminAuthModal();
      }
    });
  }

  document.getElementById("adminSearch")?.addEventListener("input", renderAdminRecords);
  document.getElementById("draftProfileSearch")?.addEventListener("input", e => populateDraftProfileSelect_(e.target.value));
  document.getElementById("cancelSearch")?.addEventListener("input", renderCancelList);
  document.getElementById("exportTripSelect")?.addEventListener("change", renderExportReport);
  document.getElementById("exportIncludeCanceled")?.addEventListener("change", renderExportReport);
  document.getElementById("adminCodeInput")?.addEventListener("keydown", e => {
    if (e.key === "Enter") confirmAdminAuth();
  });

  document.addEventListener("click", e => {
    const filterBtn = e.target.closest("#statusFilters .chip[data-filter]");
    if (filterBtn) {
      setStatusFilter(filterBtn.getAttribute("data-filter"), filterBtn);
      return;
    }

    const tabBtn = e.target.closest(".admin-tab-btn[data-atab]");
    if (tabBtn) {
      switchAdminTab(tabBtn.getAttribute("data-atab"), tabBtn);
      return;
    }

    const repBtn = e.target.closest("#reportPills .report-pill[data-rep]");
    if (repBtn) {
      selectReportType(repBtn.getAttribute("data-rep"), repBtn);
      return;
    }

    const recBtn = e.target.closest("[data-rec-action]");
    if (recBtn) {
      const act = recBtn.getAttribute("data-rec-action");
      const row = Number(recBtn.getAttribute("data-row")) || 0;
      if (act === "edit") openRecordModal(row);
      else if (act === "delete") deleteAdminRecord(row, recBtn.getAttribute("data-name") || "");
      return;
    }

    const cancelBtn = e.target.closest("[data-cancel-action]");
    if (cancelBtn) {
      const act = cancelBtn.getAttribute("data-cancel-action");
      const row = Number(cancelBtn.getAttribute("data-row")) || 0;
      const item = Number(cancelBtn.getAttribute("data-item")) || 0;
      if (act === "promote") promoteWaitlist(row, item);
      else if (act === "open") openCancelModal(row, item);
      return;
    }

    const codeBtn = e.target.closest("[data-code-action]");
    if (codeBtn) {
      const act = codeBtn.getAttribute("data-code-action");
      const row = Number(codeBtn.getAttribute("data-row")) || 0;
      const label = codeBtn.getAttribute("data-label") || "";
      switch (act) {
        case "reveal": toggleRevealCode(row); break;
        case "edit": editAdminCode(row, label); break;
        case "toggle": toggleAdminCode(row, codeBtn.getAttribute("data-active") === "1"); break;
        case "delete": deleteAdminCode(row, label); break;
      }
      return;
    }

    const draftEditBtn = e.target.closest("[data-draft-edit]");
    if (draftEditBtn) { openDraftEditModal(draftEditBtn.getAttribute("data-draft-edit")); return; }
    const draftRemBtn = e.target.closest("[data-draft-remove]");
    if (draftRemBtn) { removeDraftItem(draftRemBtn.getAttribute("data-draft-remove")); return; }

    const actionBtn = e.target.closest("[data-action]");
    if (actionBtn) {
      switch (actionBtn.getAttribute("data-action")) {
        case "query-history": queryRegistrationHistory(); break;
        case "logout": logoutToLogin(); break;
        case "new-record": openRecordModal(-1); break;
        case "refresh-admin": refreshAdminData(); break;
        case "export-csv": downloadCurrentReportCSV(); break;
        case "toggle-draft-panel": toggleDraftPanel(); break;
        case "reset-draft": resetDraftOverrides(); break;
        case "add-draft-profile": addDraftFromProfile(); break;
        case "add-draft-manual": addDraftManual(); break;
        case "close-draft-edit": closeDraftEditModal(); break;
        case "save-draft-edit": saveDraftEditModal(); break;
        case "add-code": addAdminCode(); break;
        case "load-codes": loadAdminCodes(); break;
        case "exit-admin": exitAdminMode(); break;
        case "close-admin-auth": closeAdminAuthModal(); break;
        case "confirm-admin-auth": confirmAdminAuth(); break;
        case "close-record-modal": closeRecordModal(); break;
        case "save-record": saveAdminRecord(); break;
        case "close-cancel-modal": closeCancelModal(); break;
        case "confirm-cancel": confirmTripCancel(); break;
      }
    }
  });
});
