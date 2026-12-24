const PROFILE_CONFIG = {
  PROFILE_API_URL: "https://script.google.com/macros/s/AKfycbw48lerqd_KIff52z4mbXtFAdkDm4b-lzfUXzZAk4W52q_hMiiM5N2YFncO0p4sXi6cIg/exec",
  AUTH_API_URL: "https://script.google.com/macros/s/AKfycbwr-91obEP4nGYaxQNJdv0M0mixZwmtN8Whwv8ybeBkyoHLoVmY1SnDwL5QI9-8Ruvm4g/exec",
  PORTAL_URL: "https://yongqing-tainan.github.io/yongqing-2027/"
};

const MEMBER_STATUS_OPTIONS = ["非會員", "會員"];
const IMPORT_HEADERS = [
  "姓名", "身分證號碼", "出生年月日", "電話", "通訊地址",
  "緊急聯絡人", "緊急聯絡人電話", "Email", "慣用搭車地點", "葷素食", "其他備註", "會員身分"
];


const PICKUP_OPTIONS = [
  "仁德區公所",
  "永大路麥當勞",
  "龍埔街口",
  "永康交流道7-11",
  "麻豆交流道",
  "安定交流道",
  "新營麥當勞",
  "秋月火雞肉飯",
  "路竹交流道",
  "岡山統聯",
  "楠梓少年法庭",
  "中正體育場",
  "南州7-11壽元門市"
];

function togglePickupOtherUI() {
  const sel = document.getElementById("mPickup");
  const wrap = document.getElementById("mPickupOtherWrap");
  if (!sel || !wrap) return;
  wrap.style.display = sel.value === "其他" ? "block" : "none";
}

function setPickupFieldValue(val) {
  const v = String(val || "").trim();
  const sel = document.getElementById("mPickup");
  const other = document.getElementById("mPickupOther");
  if (!sel || !other) return;

  if (!v) {
    sel.value = "";
    other.value = "";
  } else if (PICKUP_OPTIONS.includes(v)) {
    sel.value = v;
    other.value = "";
  } else {
    sel.value = "其他";
    other.value = v;
  }
  togglePickupOtherUI();
}

function getPickupFieldValue() {
  const sel = document.getElementById("mPickup");
  const other = document.getElementById("mPickupOther");
  if (!sel) return "";
  if (sel.value === "其他") {
    return other ? other.value.trim() : "";
  }
  return sel.value.trim();
}

let currentMode = "create";
let currentMemberStatus = "非會員";
let verifiedPassword = "";
let isSubmitting = false;

let titleClickCount = 0;
let titleClickTimer = null;
let adminCodeVerified = "";
let currentAdminLabel = "";
let isSuperAdmin = false;
let revealedCodeRows = {};
let adminCodesList = [];
let adminProfilesCache = [];
let bulkParsedRows = [];

function openAdminModal() {
  document.getElementById("adminCodeInput").value = "";
  document.getElementById("adminModal").style.display = "flex";
  setTimeout(() => document.getElementById("adminCodeInput").focus(), 100);
}

function closeAdminModal() {
  document.getElementById("adminModal").style.display = "none";
}

async function confirmAdminCode() {
  const code = document.getElementById("adminCodeInput").value.trim();
  if (!code) { showToast("⚠️ 請輸入幹部驗證碼！"); return; }
  const btn = document.getElementById("adminVerifyBtn");
  btn.disabled = true;
  btn.textContent = "⏳ 驗證中...";

  try {
    const authRes = await fetch(PROFILE_CONFIG.AUTH_API_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ action: "adminListCodes", adminCode: code })
    });
    const authResult = await authRes.json();
    if (!authResult.ok) {
      showToast("❌ " + (authResult.error || "驗證碼錯誤"));
      return;
    }

    adminCodeVerified = code;
    const matched = (authResult.codes || []).find(c => c.active && c.code === code);
    currentAdminLabel = authResult.currentUser || (matched ? matched.label : "");
    isSuperAdmin = authResult.isSuperAdmin === true;
    revealedCodeRows = {};
    adminCodesList = Array.isArray(authResult.codes) ? authResult.codes : [];
    if (!isSuperAdmin && currentAdminLabel) {
      adminCodesList = adminCodesList.filter(c => c.label === currentAdminLabel);
    }

    document.getElementById("adminHeaderLabel").textContent =
      `🛠️ 幹部後台（${currentAdminLabel || "已驗證"}${isSuperAdmin ? "・最高管理員" : ""}）`;

    const res = await fetch(PROFILE_CONFIG.PROFILE_API_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ action: "adminListProfiles", adminCode: adminCodeVerified })
    });
    const result = await res.json();
    if (result && result.ok && Array.isArray(result.profiles)) {
      adminProfilesCache = result.profiles;
      showToast(`✅ 已解鎖幹部後台（載入 ${adminProfilesCache.length} 筆）`);
    } else {
      adminProfilesCache = [];
      showToast("❌ 幹部清單讀取失敗：" + ((result && result.error) || "驗證未通過或回傳空陣列"));
    }

    closeAdminModal();
    document.getElementById("adminSearch").value = "";
    document.getElementById("adminFilterStatus").value = "ALL";
    renderAdminList();
    renderAdminCodes();
    showOnly("adminScreen");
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
  adminCodesList = [];
  adminProfilesCache = [];
  bulkParsedRows = [];
  const panel = document.getElementById("adminCodesPanel");
  if (panel) panel.style.display = "none";
  showOnly("entryScreen");
}

function toggleAdminCodesPanel() {
  const panel = document.getElementById("adminCodesPanel");
  if (!panel) return;
  const open = panel.style.display === "none";
  panel.style.display = open ? "block" : "none";
  if (open && adminCodeVerified) loadAdminCodes();
}

async function loadAdminCodes() {
  const box = document.getElementById("adminCodesList");
  if (!box) return;
  box.innerHTML = `<div class="hint">載入驗證碼中...</div>`;
  try {
    const res = await fetch(PROFILE_CONFIG.AUTH_API_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ action: "adminListCodes", adminCode: adminCodeVerified })
    });
    const result = await res.json();
    if (!result.ok) {
      box.innerHTML = `<div class="hint" style="color:var(--danger);">讀取失敗：${escapeHTML(result.error || "")}</div>`;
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
    box.innerHTML = `<div class="hint" style="color:var(--danger);">連線失敗，請稍後再試</div>`;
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
    box.innerHTML = `<div class="hint">目前尚無驗證碼資料</div>`;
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
         <button type="button" class="btn btn-accent btn-sm" data-code-action="delete" data-row="${safeRowIdx}" data-label="${escapeHTML(c.label)}">🗑️</button>`
      : "";
    return `
      <div class="admin-member-card" style="border-left:4px solid ${c.active ? "var(--primary)" : "#94A3B8"};margin-top:8px;">
        <div class="admin-card-head">
          <span class="admin-name">${escapeHTML(c.label)}</span>
          <span class="member-badge ${c.active ? "badge-member" : "badge-non"}">${c.active ? "啟用中" : "已停用"}</span>
        </div>
        <div class="admin-meta">驗證碼：<code>${displayCode}</code></div>
        <div class="admin-actions-row">
          <div class="pill-group">
            ${eyeBtn}
            <button type="button" class="btn btn-outline btn-sm" data-code-action="edit" data-row="${safeRowIdx}" data-label="${escapeHTML(c.label)}">✏️ 修改</button>
            ${superBtns}
          </div>
        </div>
      </div>
    `;
  }).join("");
}

async function addAdminCode() {
  const label = document.getElementById("newCodeLabel").value.trim();
  const code = document.getElementById("newCodeValue").value.trim();
  if (!label || !code) { showToast("⚠️ 請輸入幹部名稱與驗證碼！"); return; }
  const res = await fetch(PROFILE_CONFIG.AUTH_API_URL, {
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
}

async function editAdminCode(rowIndex, label) {
  const newCode = prompt(`請輸入「${label}」的新驗證碼：`);
  if (newCode === null || !newCode.trim()) return;
  const trimmed = newCode.trim();
  const res = await fetch(PROFILE_CONFIG.AUTH_API_URL, {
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
}

async function toggleAdminCode(rowIndex, nextActive) {
  const res = await fetch(PROFILE_CONFIG.AUTH_API_URL, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify({ action: "adminToggleCode", adminCode: adminCodeVerified, rowIndex: Number(rowIndex), active: nextActive })
  });
  const result = await res.json();
  if (!result.ok) { showToast("❌ " + (result.error || "更新失敗")); return; }
  showToast(nextActive ? "✅ 已啟用該驗證碼" : "⏸ 已停用該驗證碼");
  await loadAdminCodes();
}

async function deleteAdminCode(rowIndex, label) {
  if (!confirm(`確定要刪除「${label}」的驗證碼嗎？`)) return;
  const res = await fetch(PROFILE_CONFIG.AUTH_API_URL, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify({ action: "adminDeleteCode", adminCode: adminCodeVerified, rowIndex: Number(rowIndex) })
  });
  const result = await res.json();
  if (!result.ok) { showToast("❌ " + (result.error || "刪除失敗")); return; }
  showToast("🗑️ 已刪除驗證碼");
  await loadAdminCodes();
}

function getMemberBadgeClass(status) {
  return status === "會員" ? "badge-member" : "badge-non";
}

function updateReadonlyMemberBadge(status) {
  const finalStatus = MEMBER_STATUS_OPTIONS.includes(status) ? status : "非會員";
  currentMemberStatus = finalStatus;
  const el = document.getElementById("mMemberBadge");
  el.textContent = finalStatus;
  el.className = "member-badge " + getMemberBadgeClass(finalStatus);
}

function getFilteredAdminProfiles() {
  const q = document.getElementById("adminSearch").value.trim().toUpperCase();
  const filterStatus = document.getElementById("adminFilterStatus").value;
  return adminProfilesCache.filter(p => {
    const st = p.memberStatus === "會員" ? "會員" : "非會員";
    if (filterStatus !== "ALL" && st !== filterStatus) return false;
    if (!q) return true;
    return String(p.name || "").toUpperCase().includes(q) ||
      String(p.idNo || "").toUpperCase().includes(q) ||
      String(p.phone || "").toUpperCase().includes(q);
  });
}

function renderAdminList() {
  const container = document.getElementById("adminListContainer");
  const filtered = getFilteredAdminProfiles();
  document.getElementById("adminCountHint").textContent = `共顯示 ${filtered.length} / ${adminProfilesCache.length} 筆山友資料`;
  if (filtered.length === 0) {
    container.innerHTML = `<div style="text-align:center;color:var(--text-sub);padding:20px;">查無符合條件的山友資料</div>`;
    return;
  }
  container.innerHTML = filtered.map(p => {
    const st = p.memberStatus === "會員" ? "會員" : "非會員";
    const maskedId = p.idNo ? (p.idNo.slice(0, 3) + "****" + p.idNo.slice(-3)) : "";
    const safeId = escapeHTML(p.idNo);
    const buttonsHtml = MEMBER_STATUS_OPTIONS.map(opt =>
      `<button type="button" class="status-pill-btn ${st === opt ? "active" : ""}" data-status-id="${safeId}" data-status-val="${opt}">${opt}</button>`
    ).join("");
    return `
      <div class="admin-member-card">
        <div class="admin-card-head">
          <span class="admin-name">${escapeHTML(p.name || "未填姓名")}</span>
          <span class="member-badge ${getMemberBadgeClass(st)}">${escapeHTML(st)}</span>
        </div>
        <div class="admin-meta">身分證：${escapeHTML(maskedId)} ｜ 電話：${escapeHTML(p.phone || "無")}</div>
        <div class="admin-actions-row">
          <div class="pill-group">${buttonsHtml}</div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button type="button" class="btn btn-outline btn-sm" data-edit-id="${safeId}">✏️ 編輯完整資料</button>
            <button type="button" class="btn btn-danger btn-sm" data-delete-id="${safeId}" data-delete-name="${escapeHTML(p.name || p.idNo)}">🗑️ 刪除</button>
          </div>
        </div>
      </div>
    `;
  }).join("");
}

function openAllMembersTable() {
  const list = adminProfilesCache;
  document.getElementById("adminTableCountHint").textContent = `共 ${list.length} 筆山友完整資料（左右滑動可查看全部欄位）`;
  const wrap = document.getElementById("allMembersTableWrap");
  if (list.length === 0) {
    wrap.innerHTML = `<div style="text-align:center;color:var(--text-sub);padding:20px;">目前尚無山友資料</div>`;
  } else {
    const thead = `<tr>${IMPORT_HEADERS.map(h => `<th>${escapeHTML(h)}</th>`).join("")}</tr>`;
    const tbody = list.map(p => {
      const st = p.memberStatus === "會員" ? "會員" : "非會員";
      return `<tr><td><strong>${escapeHTML(p.name || "")}</strong></td><td>${escapeHTML(p.idNo || "")}</td><td>${escapeHTML(formatBirthDisplay(p.birth))}</td><td>${escapeHTML(p.phone || "")}</td><td class="wrap-cell">${escapeHTML(p.address || "")}</td><td>${escapeHTML(p.emergencyName || "")}</td><td>${escapeHTML(p.emergencyPhone || "")}</td><td>${escapeHTML(p.email || "")}</td><td class="wrap-cell">${escapeHTML(p.pickup || "")}</td><td>${escapeHTML(normalizeDiet(p.diet))}</td><td class="wrap-cell">${escapeHTML(p.other || "")}</td><td><span class="member-badge ${getMemberBadgeClass(st)}">${escapeHTML(st)}</span></td></tr>`;
    }).join("");
    wrap.innerHTML = `<table class="data-table"><thead>${thead}</thead><tbody>${tbody}</tbody></table>`;
  }
  showOnly("adminTableScreen");
}

function sanitizeCsvFormulaCell(val) {
  const s = String(val || "");
  return /^[=+\-@\t\r]/.test(s) ? "'" + s : s;
}

function csvCell(val) {
  return `"${sanitizeCsvFormulaCell(val).replace(/"/g, '""')}"`;
}

function downloadProfilesCSV(list, label) {
  if (!list || list.length === 0) { showToast("⚠️ 目前沒有可匯出的山友資料"); return; }
  const lines = [IMPORT_HEADERS.map(csvCell).join(",")];
  list.forEach(p => {
    const st = p.memberStatus === "會員" ? "會員" : "非會員";
    lines.push([
      p.name || "", p.idNo || "", formatBirthDisplay(p.birth), p.phone || "", p.address || "",
      p.emergencyName || "", p.emergencyPhone || "", p.email || "", p.pickup || "",
      normalizeDiet(p.diet), p.other || "", st
    ].map(csvCell).join(","));
  });
  const blob = new Blob(["\uFEFF" + lines.join("\r\n")], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `永青_山友基本資料_${label}_${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(a); a.click(); document.body.removeChild(a); URL.revokeObjectURL(url);
  showToast(`📥 已匯出 ${list.length} 筆山友資料 CSV！`);
}

function exportAllProfilesCSV() { downloadProfilesCSV(adminProfilesCache, "全部"); }
function exportFilteredProfilesCSV() { downloadProfilesCSV(getFilteredAdminProfiles(), "篩選"); }

function openBulkImportScreen() {
  bulkParsedRows = [];
  document.getElementById("bulkFileInput").value = "";
  document.getElementById("bulkPasteArea").value = "";
  document.getElementById("bulkPreviewSection").style.display = "none";
  showOnly("adminImportScreen");
}

function downloadImportTemplateCSV() {
  const sample = ["王大明", "A123456789", "1980/01/01", "0912345678", "台南市中西區中正路1號", "陳小華", "0987654321", "example@gmail.com", "永康交流道7-11", "葷", "", "會員"];
  const blob = new Blob(["\uFEFF" + [IMPORT_HEADERS.map(csvCell).join(","), sample.map(csvCell).join(",")].join("\r\n")], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a"); a.href = url; a.download = "永青_山友大量匯入範本.csv";
  document.body.appendChild(a); a.click(); document.body.removeChild(a); URL.revokeObjectURL(url);
  showToast("📄 已下載大量匯入範本 CSV！");
}

function handleBulkFileUpload(event) {
  const file = event.target.files && event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function(e) {
    document.getElementById("bulkPasteArea").value = String(e.target.result || "");
    parseBulkInputAndPreview();
  };
  reader.readAsText(file, "UTF-8");
}

function splitDelimitedLine(line, delimiter) {
  const result = []; let current = ""; let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') { current += '"'; i++; }
      else inQuotes = !inQuotes;
    } else if (ch === delimiter && !inQuotes) {
      result.push(current.trim()); current = "";
    } else {
      current += ch;
    }
  }
  result.push(current.trim());
  return result;
}

function parseBulkInputAndPreview() {
  const raw = document.getElementById("bulkPasteArea").value.replace(/^\uFEFF/, "").trim();
  if (!raw) { showToast("⚠️ 請先選擇 CSV 檔案或貼上資料！"); return; }
  const lines = raw.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
  const delimiter = lines[0].includes("\t") ? "\t" : ",";
  const firstCols = splitDelimitedLine(lines[0], delimiter);
  const dataLines = firstCols.some(c => c.includes("姓名") || c.includes("身分證")) ? lines.slice(1) : lines;
  const existingIds = new Set(adminProfilesCache.map(p => String(p.idNo || "").trim().toUpperCase()));
  const seenInBatch = new Set();
  bulkParsedRows = [];
  let validCount = 0, dupCount = 0, invalidCount = 0;
  dataLines.forEach(line => {
    const cols = splitDelimitedLine(line, delimiter);
    const name = String(cols[0] || "").trim();
    const idNo = String(cols[1] || "").trim().toUpperCase().replace(/\s+/g, "");
    const birth = String(cols[2] || "").trim();
    const phone = String(cols[3] || "").trim();
    const address = String(cols[4] || "").trim();
    const emergencyName = String(cols[5] || "").trim();
    const emergencyPhone = String(cols[6] || "").trim();
    const email = String(cols[7] || "").trim();
    const pickup = String(cols[8] || "").trim();
    const diet = normalizeDiet(cols[9]);
    const other = String(cols[10] || "").trim();
    const memberStatus = String(cols[11] || "").trim() === "會員" ? "會員" : "非會員";
    let checkTag = "ok", checkMsg = "可新增";
    if (!name || !idNo || !isValidTaiwanID(idNo)) { checkTag = "err"; checkMsg = !name ? "缺姓名" : "身分證格式誤"; invalidCount++; }
    else if (seenInBatch.has(idNo)) { checkTag = "err"; checkMsg = "批次內重複"; invalidCount++; }
    else if (existingIds.has(idNo)) { checkTag = "dup"; checkMsg = "資料庫已存在"; dupCount++; validCount++; }
    else validCount++;
    if (idNo) seenInBatch.add(idNo);
    bulkParsedRows.push({ name, idNo, birth, phone, address, emergencyName, emergencyPhone, email, pickup, diet, other, memberStatus, checkTag, checkMsg });
  });
  const dupMode = document.getElementById("bulkDupMode").value;
  document.getElementById("bulkPreviewSummary").textContent = `共解析 ${bulkParsedRows.length} 筆｜格式正確 ${validCount} 筆（含重複 ${dupCount} 筆，將「${dupMode === "overwrite" ? "覆蓋更新" : "略過"}」）｜格式有誤 ${invalidCount} 筆`;
  const thead = `<tr>${["檢查結果", ...IMPORT_HEADERS].map(h => `<th>${escapeHTML(h)}</th>`).join("")}</tr>`;
  const tbody = bulkParsedRows.map(r => `<tr><td><span class="member-badge ${r.checkTag === "ok" ? "badge-member" : (r.checkTag === "dup" ? "badge-warn" : "badge-err")}">${escapeHTML(r.checkMsg)}</span></td><td><strong>${escapeHTML(r.name)}</strong></td><td>${escapeHTML(r.idNo)}</td><td>${escapeHTML(formatBirthDisplay(r.birth))}</td><td>${escapeHTML(r.phone)}</td><td class="wrap-cell">${escapeHTML(r.address)}</td><td>${escapeHTML(r.emergencyName)}</td><td>${escapeHTML(r.emergencyPhone)}</td><td>${escapeHTML(r.email)}</td><td class="wrap-cell">${escapeHTML(r.pickup)}</td><td>${escapeHTML(r.diet)}</td><td class="wrap-cell">${escapeHTML(r.other)}</td><td>${escapeHTML(r.memberStatus)}</td></tr>`).join("");
  document.getElementById("bulkPreviewTableWrap").innerHTML = `<table class="data-table"><thead>${thead}</thead><tbody>${tbody}</tbody></table>`;
  document.getElementById("bulkPreviewSection").style.display = "block";
}

async function confirmBulkImport() {
  const validProfiles = bulkParsedRows
    .filter(r => r.checkTag !== "err")
    .map(({ checkTag, checkMsg, ...rest }) => ({
      ...rest,
      name: sanitizeCsvFormulaCell(rest.name),
      address: sanitizeCsvFormulaCell(rest.address),
      emergencyName: sanitizeCsvFormulaCell(rest.emergencyName),
      pickup: sanitizeCsvFormulaCell(rest.pickup),
      other: sanitizeCsvFormulaCell(rest.other)
    }));
  if (validProfiles.length === 0) { showToast("⚠️ 沒有符合格式可匯入的資料！"); return; }
  const dupMode = document.getElementById("bulkDupMode").value;
  const btn = document.getElementById("bulkConfirmBtn");
  btn.disabled = true; btn.textContent = "⏳ 正在大量匯入資料庫...";
  try {
    const res = await fetch(PROFILE_CONFIG.PROFILE_API_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({
        action: "adminBulkImportProfiles",
        adminCode: adminCodeVerified,
        mode: dupMode,
        profiles: validProfiles
      })
    });
    const result = await res.json();
    if (!result.ok) { showToast("❌ " + (result.error || "大量匯入失敗")); return; }
    const listRes = await fetch(PROFILE_CONFIG.PROFILE_API_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ action: "adminListProfiles", adminCode: adminCodeVerified })
    });
    const listResult = await listRes.json();
    if (listResult.ok && Array.isArray(listResult.profiles)) adminProfilesCache = listResult.profiles;
    renderAdminList(); showOnly("adminScreen");
    showToast(`✅ 匯入完成！新增 ${result.added || 0} 筆、更新 ${result.updated || 0} 筆、略過 ${result.skipped || 0} 筆`);
  } catch (err) {
    showToast("⚠️ 連線失敗，請確認 GAS 後端已更新並部署新版本！");
  } finally {
    btn.disabled = false; btn.textContent = "🚀 確認大量匯入至資料庫";
  }
}

function openAdminEditProfile(idNo) {
  const target = adminProfilesCache.find(p => p.idNo === idNo);
  if (!target) { showToast("⚠️ 找不到該筆山友資料"); return; }
  currentMode = "adminEdit";
  document.getElementById("mName").value = target.name || "";
  document.getElementById("mIdNo").value = target.idNo || "";
  document.getElementById("mIdNo").readOnly = true;
  document.getElementById("mBirth").value = toDateInputValue(target.birth);
  document.getElementById("mAddress").value = target.address || "";
  document.getElementById("mPhone").value = target.phone || "";
  document.getElementById("mEmergencyName").value = target.emergencyName || "";
  document.getElementById("mEmergencyPhone").value = target.emergencyPhone || "";
  document.getElementById("mEmail").value = target.email || "";
  setPickupFieldValue(target.pickup || "");
  document.getElementById("mDiet").value = normalizeDiet(target.diet);
  document.getElementById("mOther").value = target.other || "";
  document.getElementById("memberReadonlyWrap").style.display = "none";
  document.getElementById("memberAdminSelectWrap").style.display = "block";
  document.getElementById("mMemberStatusAdmin").value = target.memberStatus === "會員" ? "會員" : "非會員";
  document.getElementById("privacyBoxWrap").style.display = "none";
  document.getElementById("idHint").textContent = "幹部編輯模式已鎖定身分證號碼（索引鍵）";
  document.getElementById("formModeBar").style.background = "#FDF3E7";
  document.getElementById("formModeBar").style.borderLeftColor = "var(--accent)";
  document.getElementById("formModeBar").style.color = "#7C2D12";
  document.getElementById("formModeLabel").textContent = `🛠️ 幹部編輯：${target.name || target.idNo}`;
  document.getElementById("submitBtn").textContent = "💾 儲存幹部修改並返回列表";
  showOnly("formWorkspace");
}


async function deleteMemberProfileByAdmin(idNo, name, btnEl) {
  if (!adminCodeVerified) { showToast("⚠️ 驗證已逾時，請重新解鎖"); return; }
  const label = name ? `${name}（${idNo.slice(0, 3)}****${idNo.slice(-3)}）` : idNo;
  if (!confirm(`確定要刪除「${label}」的基本資料嗎？`)) return;
  if (!confirm(`⚠️ 再次確認：刪除後「${label}」的資料將無法復原，確定要永久刪除嗎？`)) return;

  const card = btnEl.closest(".admin-member-card");
  const btns = card ? card.querySelectorAll("button") : [];
  btns.forEach(b => b.disabled = true);
  try {
    const res = await fetch(PROFILE_CONFIG.PROFILE_API_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({
        action: "adminDeleteProfile",
        adminCode: adminCodeVerified,
        idNo: idNo
      })
    });
    const result = await res.json();
    if (!result.ok) {
      showToast("❌ " + (result.error || "刪除失敗（請確認 GAS 後端已支援 adminDeleteProfile）"));
      return;
    }
    adminProfilesCache = adminProfilesCache.filter(item => item.idNo !== idNo);
    renderAdminList();
    showToast(`🗑️ 已刪除「${name || idNo}」的資料`);
  } catch (err) {
    showToast("⚠️ 連線失敗，請稍後再試");
  } finally {
    btns.forEach(b => b.disabled = false);
  }
}

async function updateMemberStatusByAdmin(idNo, newStatus, btnEl) {
  if (!adminCodeVerified) { showToast("⚠️ 驗證已逾時，請重新解鎖"); return; }
  const btns = btnEl.closest(".admin-member-card").querySelectorAll("button");
  btns.forEach(b => b.disabled = true);
  try {
    const res = await fetch(PROFILE_CONFIG.PROFILE_API_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({
        action: "adminUpdateMemberStatus",
        adminCode: adminCodeVerified,
        idNo: idNo,
        memberStatus: newStatus
      })
    });
    const result = await res.json();
    if (!result.ok) { showToast("❌ " + (result.error || "更新失敗")); return; }
    const target = adminProfilesCache.find(item => item.idNo === idNo);
    if (target) target.memberStatus = newStatus;
    renderAdminList(); showToast(`✅ 已更新為「${newStatus}」`);
  } catch (err) {
    showToast("⚠️ 連線失敗，請稍後再試");
  } finally {
    btns.forEach(b => b.disabled = false);
  }
}

function togglePasswordVisibility() {
  const input = document.getElementById("loginPwd");
  const btn = document.getElementById("togglePwdBtn");
  if (input.type === "password") { input.type = "text"; btn.textContent = "🙈 隱藏"; }
  else { input.type = "password"; btn.textContent = "👁 顯示"; }
}

function showOnly(sectionId) {
  ["entryScreen", "loginScreen", "formWorkspace", "receiptScreen", "adminScreen", "adminTableScreen", "adminImportScreen"].forEach(id => {
    document.getElementById(id).style.display = (id === sectionId) ? "block" : "none";
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function cancelFormWorkspace() {
  if (currentMode === "adminEdit") showOnly("adminScreen");
  else backToEntry();
}

function backToEntry() {
  verifiedPassword = "";
  document.getElementById("loginPwd").type = "password";
  document.getElementById("togglePwdBtn").textContent = "👁 顯示";
  showOnly("entryScreen");
}

function restoreMemberFormUI() {
  document.getElementById("memberReadonlyWrap").style.display = "block";
  document.getElementById("memberAdminSelectWrap").style.display = "none";
  document.getElementById("privacyBoxWrap").style.display = "block";
  document.getElementById("formModeBar").style.background = "";
  document.getElementById("formModeBar").style.borderLeftColor = "";
  document.getElementById("formModeBar").style.color = "";
}

function resetFormFields() {
  ["mName","mIdNo","mBirth","mAddress","mPhone","mEmergencyName","mEmergencyPhone","mEmail","mOther"].forEach(id => {
    document.getElementById(id).value = "";
  });
  setPickupFieldValue("");
  document.getElementById("mDiet").value = "葷食";
  document.getElementById("privacyAgree").checked = false;
  updateReadonlyMemberBadge("非會員");
}

function openCreateMode() {
  currentMode = "create"; verifiedPassword = ""; restoreMemberFormUI(); resetFormFields();
  document.getElementById("mIdNo").readOnly = false;
  document.getElementById("idHint").textContent = "系統以身分證號碼建立唯一資料（已建檔者請改用維護模式）";
  document.getElementById("formModeLabel").textContent = "➕ 新增山友資料模式";
  document.getElementById("submitBtn").textContent = "💾 送出新增基本資料";
  showOnly("formWorkspace");
}

function openLoginScreen() {
  document.getElementById("loginIdNo").value = "";
  document.getElementById("loginPwd").value = "";
  document.getElementById("loginPwd").type = "password";
  document.getElementById("togglePwdBtn").textContent = "👁 顯示";
  showOnly("loginScreen");
}


function formatBirthDisplay(val) {
  const s = String(val || "").trim();
  if (!s) return "";
  if (/^\d{4}[\/\-]\d{1,2}[\/\-]\d{1,2}$/.test(s)) {
    const parts = s.split(/[\/\-]/);
    return `${parts[0]}/${String(parts[1]).padStart(2, "0")}/${String(parts[2]).padStart(2, "0")}`;
  }
  const d = new Date(s);
  if (!isNaN(d.getTime())) {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}/${m}/${day}`;
  }
  return s;
}

function toDateInputValue(val) {
  const formatted = formatBirthDisplay(val);
  if (/^\d{4}\/\d{2}\/\d{2}$/.test(formatted)) {
    return formatted.replace(/\//g, "-");
  }
  return "";
}

function normalizeDiet(val) {
  const s = String(val || "").trim();
  return s.includes("素") ? "素食" : "葷食";
}

function isValidTaiwanID(id) {
  return /^[A-Z][1289]\d{8}$/.test(id) || /^[A-Z][A-D]\d{8}$/.test(id);
}

function isValidPhone(raw) {
  const digits = String(raw || "").replace(/[\s\-()]/g, "");
  if (!digits || !/^\d+$/.test(digits)) return false;

  // 1. 行動電話：09 開頭，必須剛好 10 碼
  if (digits.startsWith("09")) {
    return /^09\d{8}$/.test(digits);
  }

  // 2. 市話 10 碼區碼：02（台北/新北/基隆）、04（台中/彰化，部分 9 碼）
  if (/^02\d{8}$/.test(digits)) return true;
  if (/^04\d{7,8}$/.test(digits)) return true;

  // 3. 市話 9 碼（含 03, 05, 06, 07, 08 等；不含 04 已處理）
  if (/^0[35678]\d{7}$/.test(digits)) return true;

  return false;
}

async function verifyAndLoadProfile() {
  const idNo = document.getElementById("loginIdNo").value.trim().toUpperCase();
  const pwd = document.getElementById("loginPwd").value.trim().toUpperCase();
  if (!isValidTaiwanID(idNo)) { showToast("⚠️ 身分證／居留證號碼格式不正確！"); return; }
  if (pwd.length !== 8) { showToast("⚠️ 密碼應為 8 碼（身分證後4碼 + 手機後4碼）！"); return; }
  const btn = document.getElementById("loginBtn"); btn.disabled = true; btn.textContent = "⏳ 驗證身分並載入資料中...";
  try {
    const res = await fetch(PROFILE_CONFIG.PROFILE_API_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ action: "loginProfile", idNo: idNo, password: pwd })
    });
    const result = await res.json();
    if (!result.ok) { showToast("❌ " + (result.error || "驗證失敗")); return; }
    const d = result.profile || {};
    currentMode = "update"; verifiedPassword = pwd; restoreMemberFormUI();
    document.getElementById("mName").value = d.name || "";
    document.getElementById("mIdNo").value = d.idNo || idNo;
    document.getElementById("mIdNo").readOnly = true;
    document.getElementById("mBirth").value = toDateInputValue(d.birth);
    document.getElementById("mAddress").value = d.address || "";
    document.getElementById("mPhone").value = d.phone || "";
    document.getElementById("mEmergencyName").value = d.emergencyName || "";
    document.getElementById("mEmergencyPhone").value = d.emergencyPhone || "";
    document.getElementById("mEmail").value = d.email || "";
    setPickupFieldValue(d.pickup || "");
    document.getElementById("mDiet").value = normalizeDiet(d.diet);
    document.getElementById("mOther").value = d.other || "";
    document.getElementById("privacyAgree").checked = false;
    updateReadonlyMemberBadge(d.memberStatus === "會員" ? "會員" : "非會員");
    document.getElementById("idHint").textContent = "維護模式下已鎖定身分證號碼，防止誤改";
    document.getElementById("formModeLabel").textContent = "✏️ 維護模式（已帶出原資料）";
    document.getElementById("submitBtn").textContent = "💾 儲存更新基本資料";
    showOnly("formWorkspace");
  } catch (err) {
    showToast("⚠️ 連線失敗，請稍後再試");
  } finally {
    btn.disabled = false; btn.textContent = "🔓 驗證並帶出我的基本資料";
  }
}

async function submitMemberProfile() {
  if (isSubmitting) return;
  const isAdminEdit = currentMode === "adminEdit";
  const data = {
    action: isAdminEdit ? "adminUpdateProfile" : (currentMode === "update" ? "updateProfile" : "createProfile"),
    adminCode: isAdminEdit ? adminCodeVerified : "",
    password: currentMode === "update" ? verifiedPassword : "",
    name: document.getElementById("mName").value.trim(),
    idNo: document.getElementById("mIdNo").value.trim().toUpperCase(),
    birth: formatBirthDisplay(document.getElementById("mBirth").value),
    address: document.getElementById("mAddress").value.trim(),
    phone: document.getElementById("mPhone").value.trim(),
    emergencyName: document.getElementById("mEmergencyName").value.trim(),
    emergencyPhone: document.getElementById("mEmergencyPhone").value.trim(),
    email: document.getElementById("mEmail").value.trim(),
    pickup: getPickupFieldValue(),
    diet: document.getElementById("mDiet").value,
    other: document.getElementById("mOther").value.trim(),
    memberStatus: isAdminEdit ? document.getElementById("mMemberStatusAdmin").value : currentMemberStatus
  };
  if (document.getElementById("mPickup").value === "其他" && !data.pickup) {
    showToast("⚠️ 選擇「其他」時，請填寫慣用搭車地點！");
    document.getElementById("mPickupOther")?.focus();
    return;
  }
  if (!data.name || !data.idNo || !data.birth || !data.address || !data.phone || !data.emergencyName || !data.emergencyPhone || !data.email || !data.pickup) {
    showToast("⚠️ 請完整填寫所有標註 * 的必填欄位！"); return;
  }
  if (!isValidTaiwanID(data.idNo)) { showToast("⚠️ 身分證／居留證號碼格式不正確！"); return; }
  if (!/^\d{4}[\/-]\d{1,2}[\/-]\d{1,2}$/.test(data.birth)) { showToast("⚠️ 出生年月日請使用 YYYY/MM/DD 格式！"); return; }
  if (!isValidPhone(data.phone)) { showToast("⚠️ 電話（手機）格式不正確！請輸入 09 開頭手機（10碼）或市話（含區碼 9–10 碼）"); return; }
  if (!isValidPhone(data.emergencyPhone)) { showToast("⚠️ 緊急聯絡人電話格式不正確！請輸入手機（10碼）或市話（含區碼 9–10 碼）"); return; }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) { showToast("⚠️ 電子信箱 Email 格式有誤！"); return; }
  if (!isAdminEdit && !document.getElementById("privacyAgree").checked) { showToast("⚠️ 請勾選同意個人資料使用說明！"); return; }

  isSubmitting = true;
  const btn = document.getElementById("submitBtn"); btn.disabled = true; btn.textContent = "⏳ 正在安全寫入資料庫...";
  try {
    const res = await fetch(PROFILE_CONFIG.PROFILE_API_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(data)
    });
    const result = await res.json();
    if (!result.ok) { showToast("❌ " + (result.error || "送出失敗")); return; }
    if (isAdminEdit) {
      const idx = adminProfilesCache.findIndex(p => p.idNo === data.idNo);
      if (idx !== -1) adminProfilesCache[idx] = { name: data.name, idNo: data.idNo, birth: data.birth, address: data.address, phone: data.phone, emergencyName: data.emergencyName, emergencyPhone: data.emergencyPhone, email: data.email, pickup: data.pickup, diet: data.diet, other: data.other, memberStatus: data.memberStatus };
      renderAdminList(); showOnly("adminScreen"); showToast(`✅ 已更新「${data.name}」的完整資料！`); return;
    }
    const maskedId = data.idNo.slice(0, 3) + "****" + data.idNo.slice(-3);
    document.getElementById("receiptTitle").textContent = currentMode === "update" ? "個人基本資料已更新！" : "新會員資料建檔完成！";
    document.getElementById("receiptDetailBox").innerHTML = `<div><strong>1. 姓名：</strong>${escapeHTML(data.name)}</div><div><strong>2. 身分證號碼：</strong>${escapeHTML(maskedId)}</div><div><strong>3. 出生年月日：</strong>${escapeHTML(data.birth)}</div><div><strong>5. 電話：</strong>${escapeHTML(data.phone)}</div><div><strong>8. Email：</strong>${escapeHTML(data.email)}</div>`;
    verifiedPassword = ""; showOnly("receiptScreen"); showToast("✅ 已完成儲存！");
  } catch (err) {
    showToast("⚠️ 連線失敗，請稍後再試！");
  } finally {
    isSubmitting = false; btn.disabled = false;
    btn.textContent = isAdminEdit ? "💾 儲存幹部修改並返回列表" : (currentMode === "update" ? "💾 儲存更新基本資料" : "💾 送出新增基本資料");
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
        openAdminModal();
      }
    });
  }

  ["loginIdNo", "mIdNo"].forEach(id => {
    document.getElementById(id)?.addEventListener("input", e => {
      e.target.value = e.target.value.toUpperCase().replace(/\s+/g, "");
    });
  });

  document.getElementById("adminSearch")?.addEventListener("input", renderAdminList);
  document.getElementById("adminFilterStatus")?.addEventListener("change", renderAdminList);
  document.getElementById("mPickup")?.addEventListener("change", () => {
    togglePickupOtherUI();
    if (document.getElementById("mPickup").value === "其他") {
      document.getElementById("mPickupOther")?.focus();
    }
  });
  document.getElementById("bulkFileInput")?.addEventListener("change", handleBulkFileUpload);
  document.getElementById("adminCodeInput")?.addEventListener("keydown", e => {
    if (e.key === "Enter") confirmAdminCode();
  });

  document.addEventListener("click", e => {
    const statusBtn = e.target.closest("[data-status-id][data-status-val]");
    if (statusBtn) {
      updateMemberStatusByAdmin(
        statusBtn.getAttribute("data-status-id"),
        statusBtn.getAttribute("data-status-val"),
        statusBtn
      );
      return;
    }

    const editBtn = e.target.closest("[data-edit-id]");
    if (editBtn) {
      openAdminEditProfile(editBtn.getAttribute("data-edit-id"));
      return;
    }

    const delProfileBtn = e.target.closest("[data-delete-id]");
    if (delProfileBtn) {
      deleteMemberProfileByAdmin(
        delProfileBtn.getAttribute("data-delete-id"),
        delProfileBtn.getAttribute("data-delete-name") || "",
        delProfileBtn
      );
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

    const actionBtn = e.target.closest("[data-action]");
    if (actionBtn) {
      switch (actionBtn.getAttribute("data-action")) {
        case "open-create": openCreateMode(); break;
        case "open-login": openLoginScreen(); break;
        case "back-entry": backToEntry(); break;
        case "toggle-pwd": togglePasswordVisibility(); break;
        case "verify-login": verifyAndLoadProfile(); break;
        case "cancel-form": cancelFormWorkspace(); break;
        case "submit-profile": submitMemberProfile(); break;
        case "toggle-codes": toggleAdminCodesPanel(); break;
        case "add-code": addAdminCode(); break;
        case "load-codes": loadAdminCodes(); break;
        case "open-table": openAllMembersTable(); break;
        case "export-all-csv": exportAllProfilesCSV(); break;
        case "export-filtered-csv": exportFilteredProfilesCSV(); break;
        case "open-import": openBulkImportScreen(); break;
        case "exit-admin": exitAdminMode(); break;
        case "show-admin": showOnly("adminScreen"); break;
        case "download-template": downloadImportTemplateCSV(); break;
        case "parse-bulk": parseBulkInputAndPreview(); break;
        case "confirm-bulk": confirmBulkImport(); break;
        case "close-admin-modal": closeAdminModal(); break;
        case "confirm-admin": confirmAdminCode(); break;
      }
    }
  });
});
