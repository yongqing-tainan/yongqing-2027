const REWARDS_API_URL = "https://script.google.com/macros/s/AKfycbzWSl9huABTDV3vk7dZxNdmqYBdo18E64OwAnQn07xB2TKdZdw4NutkFQMIvDcSHeB-/exec";
const AUTH_API_URL = "https://script.google.com/macros/s/AKfycbwr-91obEP4nGYaxQNJdv0M0mixZwmtN8Whwv8ybeBkyoHLoVmY1SnDwL5QI9-8Ruvm4g/exec";

let titleClickCount = 0;
let titleClickTimer = null;
let adminCodeVerified = "";
let adminLeaderboardCache = [];
let editingRowIndex = null;
let bulkParsedRecords = [];
let memberDirectoryCache = [];
const expandedKeys = new Set();


function normalizeMemberStatus_(val) {
  const s = String(val || "").trim();
  if (s === "會員") return "會員";
  if (s === "非會員") return "非會員";
  return "待確認";
}

function getMemberBadgeHtml_(status) {
  const st = normalizeMemberStatus_(status);
  const cls = st === "會員" ? "badge-member" : (st === "非會員" ? "badge-non" : "badge-pending");
  return `<span class="member-badge ${cls}">${escapeHTML(st)}</span>`;
}

function buildEncouragementHtml_(person) {
  const st = normalizeMemberStatus_(person.memberStatus);
  const total = Number(person.totalCount) || 0;
  if (st === "會員") {
    const r = person.reward || {};
    const nextText = r.nextTarget
      ? `距離 ${r.nextTarget} 次還差 ${r.diff} 次`
      : "🎉 已達最高獎勵級距！";
    return `
      <div style="display:flex;justify-content:space-between;font-size:13.5px;font-weight:700;color:var(--primary);">
        <span>目前狀態：${escapeHTML(r.tier || "累積中")}</span>
        <span>${nextText}</span>
      </div>
      <div class="progress-bar-wrap">
        <div class="progress-bar-fill" style="width:${Math.min(100, Math.round((total / 30) * 100))}%;"></div>
      </div>
    `;
  }
  if (st === "非會員") {
    const msg = total >= 10
      ? `您目前已累計 ${total} 次（非會員不列入鼓勵金發放），歡迎加入永青會員，未來年度即可參與獎勵計算（依當年辦法為準）。`
      : `爬山累計次數快 10 次了（目前 ${total} 次）！快加入永青會員拿鼓勵金，非會員可查詢明細但無獎勵。`;
    return `<div class="promo-box">💡 ${escapeHTML(msg)}</div>`;
  }
  return `<div class="promo-box">⏳ 會員身分「待確認」：目前先顯示爬山明細與次數，鼓勵金資格將於幹部核對山友基本資料後認定。</div>`;
}

function closeAdminModal() {
  document.getElementById("adminModal").style.display = "none";
}

async function queryMemberRewards() {
  const name = document.getElementById("qName").value.trim();
  const year = document.getElementById("qYear").value;

  if (!name) {
    showToast("⚠️ 請先輸入山友大名！");
    document.getElementById("qName").focus();
    return;
  }

  const btn = document.getElementById("queryBtn");
  const container = document.getElementById("resultContainer");
  btn.disabled = true;
  btn.textContent = "⏳ 查詢中...";

  try {
    const res = await fetch(REWARDS_API_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ action: "queryMember", name: name, year: year })
    });
    const result = await res.json();
    if (!result.ok) {
      container.innerHTML = "";
      showToast("❌ " + (result.error || "查無資料"));
      return;
    }

    const list = result.results || [];
    const hasDup = list.length > 1;
    const yearLabel = result.year === "ALL" ? "全部年度" : `${result.year} 年`;

    let html = "";
    if (hasDup) {
      html += `<div class="dup-notice">ℹ️ 系統查到 ${list.length} 位同名山友，已於名字後方括弧註記手機後 4 碼供辨識。</div>`;
    }

    html += list.map(person => {
      const r = person.reward;
      const displayName = (hasDup || person.phoneLast4)
        ? `${escapeHTML(person.name)}${person.phoneLast4 ? `（${escapeHTML(person.phoneLast4)}）` : (hasDup ? "（未註記後4碼）" : "")}`
        : escapeHTML(person.name);
      const st = normalizeMemberStatus_(person.memberStatus);
      const rewardAmount = st === "會員" ? (Number(r.amount) || 0) : 0;
      const rewardLabel = st === "會員" ? `$${rewardAmount.toLocaleString()}` : "無鼓勵金";

      const recordsHtml = person.records.map(rec => `
        <div class="record-item">
          <div>
            <div class="record-trip">${escapeHTML(rec.tripName)}</div>
            <div class="record-date">${escapeHTML(rec.date)}${rec.note ? " ｜ " + escapeHTML(rec.note) : ""}</div>
          </div>
          <span class="pts-badge ${rec.points >= 2 ? "pts-2" : "pts-1"}">${escapeHTML(rec.type)} +${rec.points}</span>
        </div>
      `).join("");

      return `
        <section class="surface-card">
          <h2 class="section-title">📊 ${displayName}｜${yearLabel} ${getMemberBadgeHtml_(st)}</h2>
          <div class="summary-grid">
            <div class="stat-card">
              <div class="stat-label">累計次數</div>
              <div class="stat-value">${person.totalCount} 次</div>
            </div>
            <div class="stat-card">
              <div class="stat-label">目前達標獎金</div>
              <div class="stat-value accent">${rewardLabel}</div>
            </div>
          </div>
          <div style="margin:12px 0 16px;">
            ${buildEncouragementHtml_(person)}
          <h3 style="margin:14px 0 8px;font-size:16px;color:var(--primary);">📝 行程明細</h3>
          ${recordsHtml}
        </section>
      `;
    }).join("");

    container.innerHTML = html;
    container.scrollIntoView({ behavior: "smooth", block: "nearest" });
  } catch (err) {
    showToast("⚠️ 連線失敗，請確認 API 網址是否已設定並正確部署");
  } finally {
    btn.disabled = false;
    btn.textContent = "🔍 立即查詢";
  }
}

async function confirmAdminCode() {
  const code = document.getElementById("adminCodeInput").value.trim();
  if (!code) {
    showToast("⚠️ 請輸入幹部驗證碼！");
    return;
  }
  const btn = document.getElementById("adminVerifyBtn");
  btn.disabled = true;
  btn.textContent = "⏳ 驗證中...";

  try {
    // 四段式驗證：幹部當下輸入 → HTTPS POST 傳碼 → GAS 查表比對 → 回傳權限結果
    const authRes = await fetch(AUTH_API_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ action: "adminListCodes", adminCode: code })
    });
    const authResult = await authRes.json();
    if (!authResult.ok) {
      showToast("❌ " + (authResult.error || "幹部驗證碼錯誤或已停用"));
      return;
    }

    adminCodeVerified = code;
    closeAdminModal();
    document.getElementById("queryScreen").style.display = "none";
    document.getElementById("resultContainer").innerHTML = "";
    document.getElementById("adminScreen").style.display = "block";
    document.getElementById("lbSearch").value = "";
    resetBulkImportUI();
    await loadAdminLeaderboard();
    showToast("✅ 驗證通過，已解鎖幹部後台");
  } catch (err) {
    showToast("⚠️ 驗證連線失敗，請確認後端已部署");
  } finally {
    btn.disabled = false;
    btn.textContent = "驗證解鎖";
  }
}

function exitAdminMode() {
  adminCodeVerified = "";
  adminLeaderboardCache = [];
  cancelEditRecord();
  resetBulkImportUI();
  document.getElementById("adminScreen").style.display = "none";
  document.getElementById("queryScreen").style.display = "block";
}

function resetBulkImportUI() {
  bulkParsedRecords = [];
  document.getElementById("bulkFileInput").value = "";
  document.getElementById("bulkPasteArea").value = "";
  document.getElementById("bulkPreviewSummary").style.display = "none";
  document.getElementById("bulkPreviewTableWrap").style.display = "none";
  const matchBtn = document.getElementById("matchMemberBulkBtn");
  if (matchBtn) matchBtn.disabled = true;
  document.getElementById("bulkImportBtn").disabled = true;
}

function csvCell(val) {
  const s = String(val || "").replace(/"/g, '""');
  return `"${s}"`;
}

function downloadBulkTemplateCSV() {
  const headers = ["姓名", "手機後4碼", "行程日期", "行程名稱", "行程類型", "備註"];
  const sample = ["王大明", "5678", "2026-03-14", "北大武山", "多日", "嚮導"];
  const lines = [headers.map(csvCell).join(","), sample.map(csvCell).join(",")];
  const bom = "\uFEFF";
  const blob = new Blob([bom + lines.join("\r\n")], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "永青_爬山次數大量匯入範本.csv";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  showToast("📄 已下載大量匯入範本 CSV！");
}

function handleBulkFileUpload(event) {
  const file = event.target.files && event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function(e) {
    document.getElementById("bulkPasteArea").value = String(e.target.result || "");
    parseBulkRecordsPreview();
  };
  reader.readAsText(file, "UTF-8");
}

function splitDelimitedLine(line, delimiter) {
  const result = [];
  let current = "";
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === delimiter && !inQuotes) {
      result.push(current.trim());
      current = "";
    } else {
      current += ch;
    }
  }
  result.push(current.trim());
  return result;
}

function parseBulkRecordsPreview() {
  const raw = document.getElementById("bulkPasteArea").value.replace(/^\uFEFF/, "").trim();
  if (!raw) {
    showToast("⚠️ 請先選擇 CSV 檔案或貼上資料！");
    return;
  }

  const lines = raw.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
  const delimiter = lines[0].includes("\t") ? "\t" : ",";
  const firstCols = splitDelimitedLine(lines[0], delimiter);
  const isHeader = firstCols.some(c => c.includes("姓名") || c.includes("行程名稱"));
  const dataLines = isHeader ? lines.slice(1) : lines;

  const defaultDate = document.getElementById("adDate").value || new Date().toISOString().slice(0, 10);
  bulkParsedRecords = [];
  let validCount = 0;
  let invalidCount = 0;

  dataLines.forEach(line => {
    const cols = splitDelimitedLine(line, delimiter);
    const name = String(cols[0] || "").trim();
    const phoneLast4 = String(cols[1] || "").replace(/\D/g, "").slice(-4);
    const rawDate = String(cols[2] || "").trim().replace(/\//g, "-");
    const tripDate = /^\d{4}-\d{1,2}-\d{1,2}$/.test(rawDate) ? rawDate : defaultDate;
    const tripName = String(cols[3] || "").trim();
    const rawType = String(cols[4] || "單日").trim();
    const tripType = rawType.includes("多") || rawType === "2" ? "多日" : "單日";
    const note = String(cols[5] || "").trim();

    const isValid = Boolean(name && tripName);
    if (isValid) validCount++;
    else invalidCount++;

    bulkParsedRecords.push({
      name, phoneLast4, tripDate, tripName, tripType, note,
      points: tripType === "多日" ? 2 : 1,
      isValid,
      matchedStatus: "未比對",
      matchedNote: ""
    });
  });

  applyMemberMatchToBulkRecords_(false);
  renderBulkPreviewTable_();
  showToast(`已解析 ${bulkParsedRecords.length} 筆紀錄，請確認會員比對結果！`);
}

function extractMemberDirectoryFromLeaderboard_(list) {
  const map = new Map();
  (list || []).forEach(person => {
    const name = String(person.name || "").trim();
    if (!name) return;
    const last4 = String(person.phoneLast4 || "").replace(/\D/g, "").slice(-4);
    const st = normalizeMemberStatus_(person.memberStatus);
    const key = `${name}__${last4}`;
    if (!map.has(key)) {
      map.set(key, { name, phoneLast4: last4, memberStatus: st });
    }
  });
  return Array.from(map.values());
}

function applyMemberMatchToBulkRecords_(showFeedback) {
  const manualMode = document.getElementById("adMemberStatus")?.value || "AUTO";
  const dir = memberDirectoryCache.length ? memberDirectoryCache : extractMemberDirectoryFromLeaderboard_(adminLeaderboardCache);

  let okCount = 0;
  let dupCount = 0;
  let missCount = 0;

  bulkParsedRecords.forEach(rec => {
    if (!rec.isValid) {
      rec.matchedStatus = "缺欄位";
      rec.matchedNote = "需補姓名或行程";
      return;
    }

    if (manualMode !== "AUTO") {
      rec.matchedStatus = manualMode;
      rec.matchedNote = "手動指定";
      okCount++;
      return;
    }

    const byName = dir.filter(d => d.name === rec.name);
    if (!byName.length) {
      rec.matchedStatus = "待確認";
      rec.matchedNote = "查無建檔";
      missCount++;
      return;
    }

    if (rec.phoneLast4) {
      const exact = byName.filter(d => d.phoneLast4 === rec.phoneLast4);
      if (exact.length === 1) {
        rec.matchedStatus = exact[0].memberStatus;
        rec.matchedNote = "姓名＋後4碼命中";
        okCount++;
        return;
      }
      if (exact.length > 1) {
        rec.matchedStatus = exact[0].memberStatus;
        rec.matchedNote = `多筆同名(${exact.length})`;
        dupCount++;
        return;
      }
      rec.matchedStatus = "待確認";
      rec.matchedNote = "後4碼不符";
      missCount++;
      return;
    }

    if (byName.length === 1) {
      rec.matchedStatus = byName[0].memberStatus;
      rec.matchedNote = "姓名命中";
      okCount++;
    } else {
      rec.matchedStatus = "待確認";
      rec.matchedNote = `同名${byName.length}筆需後4碼`;
      dupCount++;
    }
  });

  if (showFeedback) {
    showToast(`🪪 比對完成：命中 ${okCount} 筆｜同名/待核 ${dupCount} 筆｜查無 ${missCount} 筆`);
  }
}

function renderBulkPreviewTable_() {
  const validCount = bulkParsedRecords.filter(r => r.isValid).length;
  const invalidCount = bulkParsedRecords.length - validCount;
  const okCount = bulkParsedRecords.filter(r => r.isValid && (r.matchedStatus === "會員" || r.matchedStatus === "非會員")).length;
  const pendingCount = bulkParsedRecords.filter(r => r.isValid && r.matchedStatus === "待確認").length;

  const summaryEl = document.getElementById("bulkPreviewSummary");
  const wrapEl = document.getElementById("bulkPreviewTableWrap");
  summaryEl.style.display = "block";
  summaryEl.textContent = `共 ${bulkParsedRecords.length} 筆｜可匯入 ${validCount} 筆（缺漏 ${invalidCount}）｜已比對身分 ${okCount} 筆｜待確認 ${pendingCount} 筆`;

  const headers = ["次數", "會員比對", "姓名", "後4碼", "日期", "行程名稱", "類型", "備註"];
  const thead = `<tr>${headers.map(h => `<th>${escapeHTML(h)}</th>`).join("")}</tr>`;
  const tbody = bulkParsedRecords.map(r => {
    let badgeCls = "match-miss";
    if (r.matchedStatus === "會員") badgeCls = "match-ok";
    else if (r.matchedStatus === "非會員") badgeCls = "match-manual";
    else if (r.matchedNote.includes("同名")) badgeCls = "match-dup";
    const matchLabel = r.matchedNote ? `${r.matchedStatus}（${r.matchedNote}）` : r.matchedStatus;
    return `
      <tr>
        <td><span class="pts-badge ${r.isValid ? (r.points >= 2 ? "pts-2" : "pts-1") : "pts-err"}">${r.isValid ? `+${r.points} 次` : "缺欄位"}</span></td>
        <td><span class="match-badge ${badgeCls}">${escapeHTML(matchLabel)}</span></td>
        <td><strong>${escapeHTML(r.name)}</strong></td>
        <td>${escapeHTML(r.phoneLast4)}</td>
        <td>${escapeHTML(r.tripDate)}</td>
        <td>${escapeHTML(r.tripName)}</td>
        <td>${escapeHTML(r.tripType)}</td>
        <td>${escapeHTML(r.note)}</td>
      </tr>
    `;
  }).join("");

  wrapEl.innerHTML = `<table class="preview-table"><thead>${thead}</thead><tbody>${tbody}</tbody></table>`;
  wrapEl.style.display = "block";

  const matchBtn = document.getElementById("matchMemberBulkBtn");
  if (matchBtn) matchBtn.disabled = validCount === 0;
  document.getElementById("bulkImportBtn").disabled = validCount === 0;
}

async function matchBulkRecordsWithMembers() {
  if (!bulkParsedRecords.length) {
    showToast("⚠️ 請先解析並預覽匯入資料！");
    return;
  }
  const btn = document.getElementById("matchMemberBulkBtn");
  if (btn) {
    btn.disabled = true;
    btn.textContent = "⏳ 比對中...";
  }
  try {
    const names = Array.from(new Set(bulkParsedRecords.filter(r => r.isValid).map(r => r.name)));
    const res = await fetch(REWARDS_API_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({
        action: "adminMatchMembers",
        adminCode: adminCodeVerified,
        names
      })
    });
    const result = await res.json();
    if (result && result.ok && Array.isArray(result.members)) {
      memberDirectoryCache = result.members.map(m => ({
        name: String(m.name || "").trim(),
        phoneLast4: String(m.phoneLast4 || "").replace(/\D/g, "").slice(-4),
        memberStatus: normalizeMemberStatus_(m.memberStatus)
      }));
    }
  } catch (e) {
    // Fallback to leaderboard cache when backend action is not deployed yet
  } finally {
    applyMemberMatchToBulkRecords_(true);
    renderBulkPreviewTable_();
    if (btn) {
      btn.disabled = bulkParsedRecords.filter(r => r.isValid).length === 0;
      btn.textContent = "🪪 比對會員身分";
    }
  }
}

function sanitizeCsvFormulaCell(val) {
  const s = String(val || "").trim();
  return /^[=+\-@\t\r]/.test(s) ? "'" + s : s;
}

async function confirmBulkRecordsImport() {
  const validRecords = bulkParsedRecords
    .filter(r => r.isValid)
    .map(({ isValid, points, ...rest }) => ({
      ...rest,
      name: sanitizeCsvFormulaCell(rest.name),
      tripName: sanitizeCsvFormulaCell(rest.tripName),
      note: sanitizeCsvFormulaCell(rest.note)
    }));

  if (!validRecords.length) {
    showToast("⚠️ 沒有可匯入的有效紀錄！");
    return;
  }

  const btn = document.getElementById("bulkImportBtn");
  btn.disabled = true;
  btn.textContent = "⏳ 匯入中...";

  try {
    const res = await fetch(REWARDS_API_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({
        action: "adminBulkImportRecords",
        adminCode: adminCodeVerified,
        memberStatusMode: document.getElementById("adMemberStatus")?.value || "AUTO",
        records: validRecords.map((r, idx) => ({
          ...r,
          memberStatus: bulkParsedRecords.filter(x => x.isValid)[idx]?.matchedStatus || "AUTO"
        }))
      })
    });
    const result = await res.json();
    if (!result.ok) {
      showToast("❌ " + (result.error || "大量匯入失敗"));
      btn.disabled = false;
      btn.textContent = "🚀 確認大量匯入";
      return;
    }
    showToast(`✅ 已成功匯入 ${result.imported || validRecords.length} 筆登山紀錄！`);
    resetBulkImportUI();
    await loadAdminLeaderboard();
  } catch (err) {
    showToast("⚠️ 連線失敗，請確認 GAS 後端已部署 adminBulkImportRecords");
    btn.disabled = false;
    btn.textContent = "🚀 確認大量匯入";
  }
}

function startEditRecord(rowIndex) {
  let targetRec = null;
  let targetPerson = null;
  for (const person of adminLeaderboardCache) {
    const found = (person.records || []).find(r => Number(r.rowIndex) === Number(rowIndex));
    if (found) {
      targetRec = found;
      targetPerson = person;
      break;
    }
  }
  if (!targetRec || !targetPerson) {
    showToast("⚠️ 找不到該筆紀錄");
    return;
  }

  editingRowIndex = Number(rowIndex);
  document.getElementById("adName").value = targetPerson.name || "";
  document.getElementById("adLast4").value = targetPerson.phoneLast4 || "";
  document.getElementById("adDate").value = targetRec.date || "";
  document.getElementById("adType").value = targetRec.type === "多日" ? "多日" : "單日";
  document.getElementById("adTrip").value = targetRec.tripName || "";
  document.getElementById("adNote").value = targetRec.note || "";
  document.getElementById("adMemberStatus").value = normalizeMemberStatus_(targetPerson.memberStatus);

  document.getElementById("adFormTitle").textContent = "✏️ 修改登山紀錄";
  document.getElementById("editingText").textContent = `正在修改：${targetPerson.name} - ${targetRec.tripName}`;
  document.getElementById("editingBanner").style.display = "flex";
  document.getElementById("adSubmitBtn").textContent = "💾 儲存修改";
  document.getElementById("adSubmitBtn").className = "btn btn-accent";
  document.getElementById("adminScreen").scrollIntoView({ behavior: "smooth", block: "start" });
}

function cancelEditRecord() {
  editingRowIndex = null;
  document.getElementById("adName").value = "";
  document.getElementById("adLast4").value = "";
  document.getElementById("adTrip").value = "";
  document.getElementById("adNote").value = "";
  document.getElementById("adType").value = "單日";
  if (document.getElementById("adMemberStatus")) document.getElementById("adMemberStatus").value = "AUTO";
  document.getElementById("adDate").value = new Date().toISOString().slice(0, 10);

  document.getElementById("adFormTitle").textContent = "➕ 新增一筆登山紀錄";
  document.getElementById("editingBanner").style.display = "none";
  document.getElementById("adSubmitBtn").textContent = "💾 寫入登山紀錄";
  document.getElementById("adSubmitBtn").className = "btn btn-primary";
}

async function adminSaveRecord() {
  const name = document.getElementById("adName").value.trim();
  const phoneLast4 = document.getElementById("adLast4").value.replace(/\D/g, "").slice(-4);
  const tripDate = document.getElementById("adDate").value.trim();
  const tripName = document.getElementById("adTrip").value.trim();
  const tripType = document.getElementById("adType").value;
  const note = document.getElementById("adNote").value.trim();

  if (!name || !tripName) {
    showToast("⚠️ 請填寫山友大名與行程名稱！");
    return;
  }
  if (phoneLast4 && phoneLast4.length !== 4) {
    showToast("⚠️ 手機後 4 碼若要填寫，請輸入完整 4 碼（或直接留白）！");
    return;
  }

  const isEdit = editingRowIndex !== null;
  const btn = document.getElementById("adSubmitBtn");
  btn.disabled = true;
  btn.textContent = isEdit ? "⏳ 儲存修改中..." : "⏳ 寫入中...";

  try {
    const res = await fetch(REWARDS_API_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({
        action: isEdit ? "adminUpdateRecord" : "adminAddRecord",
        rowIndex: editingRowIndex,
        adminCode: adminCodeVerified,
        name: name,
        phoneLast4: phoneLast4,
        tripDate: tripDate,
        tripName: tripName,
        tripType: tripType,
        note: note,
        memberStatus: document.getElementById("adMemberStatus")?.value || "AUTO"
      })
    });
    const result = await res.json();
    if (!result.ok) {
      showToast("❌ " + (result.error || "操作失敗"));
      return;
    }
    showToast(isEdit ? "✅ 修改已儲存！" : `✅ 已成功新增（+${result.points} 次）`);
    cancelEditRecord();
    await loadAdminLeaderboard();
  } catch (err) {
    showToast("⚠️ 連線失敗，請稍後再試");
  } finally {
    btn.disabled = false;
    if (editingRowIndex === null) {
      btn.textContent = "💾 寫入登山紀錄";
    }
  }
}

async function adminDeleteRecord(rowIndex, labelText) {
  if (!confirm(`確定要刪除「${labelText}」這筆紀錄嗎？\n刪除後將直接從試算表移除。`)) return;

  try {
    const res = await fetch(REWARDS_API_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({
        action: "adminDeleteRecord",
        adminCode: adminCodeVerified,
        rowIndex: Number(rowIndex)
      })
    });
    const result = await res.json();
    if (!result.ok) {
      showToast("❌ " + (result.error || "刪除失敗"));
      return;
    }
    if (editingRowIndex === Number(rowIndex)) cancelEditRecord();
    showToast("🗑️ 已刪除該筆紀錄");
    await loadAdminLeaderboard();
  } catch (err) {
    showToast("⚠️ 連線失敗，請稍後再試");
  }
}

async function loadAdminLeaderboard() {
  const box = document.getElementById("lbContainer");
  box.textContent = "載入中...";
  try {
    const res = await fetch(REWARDS_API_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({
        action: "adminLeaderboard",
        adminCode: adminCodeVerified,
        year: document.getElementById("lbYear").value
      })
    });
    const result = await res.json();
    if (!result.ok) {
      box.textContent = "無法載入：" + (result.error || "");
      return;
    }
    adminLeaderboardCache = result.leaderboard || [];
    renderLeaderboard();
  } catch (err) {
    box.textContent = "連線失敗";
  }
}

function toggleLbDetails(key) {
  if (expandedKeys.has(key)) expandedKeys.delete(key);
  else expandedKeys.add(key);
  renderLeaderboard();
}


function getFilteredLeaderboard_() {
  const q = (document.getElementById("lbSearch")?.value || "").trim().toUpperCase();
  const mFilter = document.getElementById("lbMemberFilter")?.value || "ALL";
  return adminLeaderboardCache.filter(item => {
    const st = normalizeMemberStatus_(item.memberStatus);
    if (mFilter !== "ALL" && st !== mFilter) return false;
    if (!q) return true;
    return String(item.name || "").toUpperCase().includes(q) ||
           String(item.phoneLast4 || "").includes(q);
  });
}

function downloadCsvFile_(filename, headers, rows) {
  const lines = [headers.map(csvCell).join(",")];
  rows.forEach(r => lines.push(r.map(csvCell).join(",")));
  const blob = new Blob(["\uFEFF" + lines.join("\r\n")], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function exportLeaderboardCSV() {
  const list = getFilteredLeaderboard_();
  if (!list.length) { showToast("⚠️ 目前沒有可匯出的排行榜資料"); return; }
  const year = document.getElementById("lbYear")?.value || "ALL";
  const rows = list.map((item, idx) => [
    idx + 1,
    item.name || "",
    item.phoneLast4 || "",
    item.trips || 0,
    item.totalCount || 0,
    item.reward?.tier || "",
    item.reward?.amount || 0
  ]);
  downloadCsvFile_(
    `永青_爬山次數排行榜_${year}_${new Date().toISOString().slice(0, 10)}.csv`,
    ["名次", "山友大名", "手機後4碼", "趟數", "累計次數", "獎勵級距", "達標獎金"],
    rows
  );
  showToast(`📥 已匯出 ${rows.length} 筆排行榜 CSV`);
}

function exportDetailsCSV() {
  const list = getFilteredLeaderboard_();
  if (!list.length) { showToast("⚠️ 目前沒有可匯出的明細資料"); return; }
  const year = document.getElementById("lbYear")?.value || "ALL";
  const rows = [];
  list.forEach(item => {
    (item.records || []).forEach(rec => {
      rows.push([
        item.name || "",
        item.phoneLast4 || "",
        rec.date || "",
        rec.tripName || "",
        rec.type || "",
        rec.points || 0,
        rec.note || ""
      ]);
    });
  });
  if (!rows.length) { showToast("⚠️ 目前沒有可匯出的明細資料"); return; }
  downloadCsvFile_(
    `永青_爬山次數明細_${year}_${new Date().toISOString().slice(0, 10)}.csv`,
    ["山友大名", "手機後4碼", "行程日期", "行程名稱", "行程類型", "計算次數", "備註"],
    rows
  );
  showToast(`📄 已匯出 ${rows.length} 筆行程明細 CSV`);
}

function renderLeaderboard() {
  const box = document.getElementById("lbContainer");
  const filtered = getFilteredLeaderboard_();

  if (!filtered.length) {
    box.innerHTML = `<div style="text-align:center;padding:12px;">查無符合條件的紀錄</div>`;
    return;
  }

  box.innerHTML = filtered.map((item, idx) => {
    const key = `${item.name}__${item.phoneLast4}`;
    const isOpen = expandedKeys.has(key);
    const nameLabel = item.phoneLast4
      ? `${escapeHTML(item.name)}（${escapeHTML(item.phoneLast4)}）`
      : escapeHTML(item.name);

    const recordsHtml = (item.records || []).map(rec => {
      const safeRowIdx = Number(rec.rowIndex) || 0;
      const delLabel = `${item.name || ""} - ${rec.tripName || ""}`;
      return `
      <div class="record-item" style="margin-bottom:6px;padding:10px;">
        <div>
          <div class="record-trip-row">
            <span class="record-trip" style="font-size:14.5px;">${escapeHTML(rec.tripName)}</span>
            ${rec.date ? `<span class="record-trip-inline-date">${escapeHTML(rec.date)}</span>` : ""}
          </div>
          ${rec.note ? `<div class="record-date">${escapeHTML(rec.note)}</div>` : ""}
        </div>
        <div class="admin-rec-actions">
          <span class="pts-badge ${rec.points >= 2 ? "pts-2" : "pts-1"}">${escapeHTML(rec.type)} +${rec.points}</span>
          <button type="button" class="btn btn-outline btn-xs" data-lb-action="edit" data-row="${safeRowIdx}">✏️ 修改</button>
          <button type="button" class="btn btn-danger btn-xs" data-lb-action="delete" data-row="${safeRowIdx}" data-label="${escapeHTML(delLabel)}">🗑️</button>
        </div>
      </div>
    `;
    }).join("");

    return `
      <div class="lb-card">
        <div class="lb-header" data-lb-toggle="${escapeHTML(key)}">
          <div class="lb-header-left">
            <strong>#${idx + 1} ${nameLabel}</strong> ${getMemberBadgeHtml_(item.memberStatus)}
            <span class="lb-header-caret">${isOpen ? "▲" : "▼"}</span>
          </div>
          <div class="lb-header-stats">
            <strong style="color:var(--primary);">${item.totalCount} 次</strong>
            <span style="color:var(--text-sub);">｜</span>
            <strong style="color:var(--accent);">$${item.reward.amount.toLocaleString()}</strong>
          </div>
        </div>
        <div class="lb-details ${isOpen ? "open" : ""}">
          ${recordsHtml}
        </div>
      </div>
    `;
  }).join("");
}

function showToast(msg) {
  const el = document.getElementById("toastMsg");
  el.textContent = msg;
  el.style.display = "block";
  clearTimeout(el._timer);
  el._timer = setTimeout(() => { el.style.display = "none"; }, 3000);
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
  const adDate = document.getElementById("adDate");
  if (adDate) adDate.value = new Date().toISOString().slice(0, 10);

  const mainTitle = document.getElementById("mainTitle");
  if (mainTitle) {
    mainTitle.addEventListener("click", () => {
      titleClickCount++;
      clearTimeout(titleClickTimer);
      titleClickTimer = setTimeout(() => { titleClickCount = 0; }, 1800);
      if (titleClickCount >= 5) {
        titleClickCount = 0;
        document.getElementById("adminCodeInput").value = "";
        document.getElementById("adminModal").style.display = "flex";
        setTimeout(() => document.getElementById("adminCodeInput").focus(), 100);
      }
    });
  }

  document.getElementById("qName")?.addEventListener("keydown", e => {
    if (e.key === "Enter") queryMemberRewards();
  });
  document.getElementById("queryBtn")?.addEventListener("click", queryMemberRewards);
  document.getElementById("cancelEditBtn")?.addEventListener("click", cancelEditRecord);
  document.getElementById("adLast4")?.addEventListener("input", e => {
    e.target.value = e.target.value.replace(/\D/g, "").slice(0, 4);
  });
  document.getElementById("adSubmitBtn")?.addEventListener("click", adminSaveRecord);
  document.getElementById("downloadTemplateBtn")?.addEventListener("click", downloadBulkTemplateCSV);
  document.getElementById("bulkFileInput")?.addEventListener("change", handleBulkFileUpload);
  document.getElementById("parseBulkBtn")?.addEventListener("click", parseBulkRecordsPreview);
  document.getElementById("matchMemberBulkBtn")?.addEventListener("click", matchBulkRecordsWithMembers);
  document.getElementById("adMemberStatus")?.addEventListener("change", () => {
    if (bulkParsedRecords.length) {
      applyMemberMatchToBulkRecords_(false);
      renderBulkPreviewTable_();
    }
  });
  document.getElementById("bulkImportBtn")?.addEventListener("click", confirmBulkRecordsImport);
  document.getElementById("lbYear")?.addEventListener("change", loadAdminLeaderboard);
  document.getElementById("lbSearch")?.addEventListener("input", renderLeaderboard);
  document.getElementById("exportLbCsvBtn")?.addEventListener("click", exportLeaderboardCSV);
  document.getElementById("exportDetailsCsvBtn")?.addEventListener("click", exportDetailsCSV);
  document.getElementById("exitAdminBtn")?.addEventListener("click", exitAdminMode);
  document.getElementById("exitAdminTopBtn")?.addEventListener("click", exitAdminMode);
  document.getElementById("adminCodeInput")?.addEventListener("keydown", e => {
    if (e.key === "Enter") confirmAdminCode();
  });
  document.getElementById("closeAdminModalBtn")?.addEventListener("click", closeAdminModal);
  document.getElementById("adminVerifyBtn")?.addEventListener("click", confirmAdminCode);

  document.getElementById("lbContainer")?.addEventListener("click", e => {
    const actionBtn = e.target.closest("[data-lb-action]");
    if (actionBtn) {
      e.stopPropagation();
      const act = actionBtn.getAttribute("data-lb-action");
      const row = Number(actionBtn.getAttribute("data-row")) || 0;
      if (act === "edit") {
        startEditRecord(row);
      } else if (act === "delete") {
        adminDeleteRecord(row, actionBtn.getAttribute("data-label") || "");
      }
      return;
    }

    const header = e.target.closest("[data-lb-toggle]");
    if (header) {
      toggleLbDetails(header.getAttribute("data-lb-toggle"));
    }
  });
});
