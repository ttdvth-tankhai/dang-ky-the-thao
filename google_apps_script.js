/**
 * =========================================================================
 * MÃ NGUỒN GOOGLE APPS SCRIPT - ĐỒNG BỘ 2 CHIỀU (V2.0)
 * CỔNG ĐĂNG KÝ & QUẢN LÝ THI ĐẤU THỂ THAO ĐA MÔN
 * =========================================================================
 * TÍNH NĂNG:
 * 1. Lưu toàn bộ cấu hình giải (tên giải, môn mở/khóa, điều lệ, banner,
 *    lịch & kết quả thi đấu) + danh sách hồ sơ VĐV thành file JSON trong
 *    thư mục Google Drive "HeThong_QuanLy_TDTT_Data" (không giới hạn 50k ký tự).
 * 2. Dự phòng lưu thêm trong Sheet ẩn "_SyncState" để luôn đọc được kể cả
 *    khi chưa cấp quyền DriveApp.
 * 3. Tự động ghi & cập nhật Google Sheets đẹp cho BTC:
 *    - Sheet [TongHop_TatCa]: Tổng hợp các đoàn, trạng thái duyệt.
 *    - Các Sheet riêng theo từng môn: Danh sách VĐV chuẩn bị bốc thăm.
 * 4. Hỗ trợ doGet() để BẤT KỲ MÁY NÀO mở web lên cũng tự tải cấu hình &
 *    danh sách VĐV mới nhất từ Google Drive của bạn.
 * =========================================================================
 * CẬP NHẬT LÊN LINK /exec CŨ (KHÔNG ĐỔI ĐƯỜNG DẪN):
 * 1. Dán toàn bộ mã này đè lên mã cũ trong Apps Script -> Lưu (Ctrl+S).
 * 2. Bấm "Triển khai" (Deploy) -> "Quản lý các bản triển khai" (Manage deployments).
 * 3. Bấm biểu tượng cây bút (Edit) -> Phiên bản: chọn "Phiên bản mới" (New version)
 *    -> Bấm "Triển khai" (Deploy) -> Cấp quyền Drive + Sheets nếu Google hỏi.
 * =========================================================================
 */

var DRIVE_FOLDER_NAME = "HeThong_QuanLy_TDTT_Data";
var SYNC_SHEET_NAME = "_SyncState";
var CHUNK_SIZE = 40000;

function doGet(e) {
  try {
    var params = (e && e.parameter) ? e.parameter : {};
    var rawSlug = params.slug ? String(params.slug).trim() : "";
    var indexList = listStoredTournaments();
    var slug = rawSlug ? sanitizeSlug(rawSlug) : "";

    if (!slug) {
      if (indexList.length > 0) {
        slug = indexList[0].slug;
      } else {
        slug = "giai-vo-co-truyen-tan-khai-2026";
      }
    }

    var state = readTournamentState(slug);

    // Fallback: đọc tạm từ TongHop_TatCa nếu chưa từng lưu state v2
    var legacyRows = [];
    if (!state) {
      legacyRows = readLegacyTongHopRows();
    }

    var payload = {
      success: true,
      mode: "two_way_v2",
      slug: slug,
      tournaments: indexList,
      config: state ? (state.config || null) : null,
      registrations: state ? (state.registrations || null) : null,
      updatedAt: state ? (state.updatedAt || "") : "",
      data: legacyRows
    };

    return jsonOutput(payload);
  } catch (err) {
    return jsonOutput({
      success: false,
      mode: "two_way_v2",
      error: err.toString()
    });
  }
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.tryLock(15000);

  try {
    var raw = (e && e.postData && e.postData.contents) ? e.postData.contents : "{}";
    var body = JSON.parse(raw);
    var action = body.action || (body.record ? "SUBMIT_REGISTRATION" : "SYNC_ALL");
    var tournamentName = body.tournamentName || (body.config && body.config.tenGiai) || "GIẢI THỂ THAO";
    var slug = sanitizeSlug(body.slug || body.tournamentId || (body.config && (body.config.slug || body.config.id)) || "giai-the-thao");

    var ss = SpreadsheetApp.getActiveSpreadsheet();
    renameSpreadsheetIfNeeded(ss, tournamentName);

    var existingState = readTournamentState(slug) || {
      slug: slug,
      tenGiai: tournamentName,
      config: null,
      registrations: [],
      updatedAt: ""
    };

    if (action === "SYNC_CONFIG") {
      if (body.config) {
        existingState.config = body.config;
        existingState.tenGiai = body.config.tenGiai || tournamentName;
      }
      if (Array.isArray(body.registrations)) {
        existingState.registrations = body.registrations;
      }
      existingState.updatedAt = new Date().toISOString();
      writeTournamentState(slug, existingState);

      return jsonOutput({
        success: true,
        mode: "two_way_v2",
        action: action,
        slug: slug,
        updatedAt: existingState.updatedAt,
        message: "Đã đồng bộ cấu hình giải lên Google Drive!"
      });
    }

    if (action === "SYNC_ALL" || action === "SYNC_REGISTRATIONS") {
      if (body.config) {
        existingState.config = body.config;
        existingState.tenGiai = body.config.tenGiai || tournamentName;
      }
      if (Array.isArray(body.registrations)) {
        existingState.registrations = body.registrations;
      }
      existingState.updatedAt = new Date().toISOString();
      writeTournamentState(slug, existingState);
      rebuildSheetsFromRegistrations(ss, existingState.registrations || []);

      return jsonOutput({
        success: true,
        mode: "two_way_v2",
        action: action,
        slug: slug,
        updatedAt: existingState.updatedAt,
        count: (existingState.registrations || []).length,
        message: "Đã đồng bộ toàn bộ cấu hình & hồ sơ lên Google Drive!"
      });
    }

    if (action === "UPDATE_STATUS") {
      var code = String(body.code || body.id || "").trim();
      var regs = Array.isArray(existingState.registrations) ? existingState.registrations : [];
      if (code) {
        if (body.deleted) {
          regs = regs.filter(function(r) { return (r.code || r.id) !== code; });
        } else {
          var found = false;
          for (var i = 0; i < regs.length; i++) {
            if ((regs[i].code || regs[i].id) === code) {
              regs[i].status = body.status || regs[i].status || "PENDING";
              if (body.rejectReason !== undefined) regs[i].rejectReason = body.rejectReason;
              found = true;
              break;
            }
          }
          if (!found && body.record) {
            regs.unshift(normalizeRecordForStorage(body.record));
          }
        }
      }
      if (body.config) {
        existingState.config = body.config;
      }
      existingState.registrations = regs;
      existingState.updatedAt = new Date().toISOString();
      writeTournamentState(slug, existingState);
      rebuildSheetsFromRegistrations(ss, regs);

      return jsonOutput({
        success: true,
        mode: "two_way_v2",
        action: action,
        slug: slug,
        updatedAt: existingState.updatedAt
      });
    }

    // Mặc định: SUBMIT_REGISTRATION (Đoàn mới nộp hồ sơ hoặc gửi thử)
    var rec = normalizeRecordForStorage(body.record || body);
    var isTestRecord = String(rec.code || "").indexOf("TEST-") === 0;

    if (!isTestRecord) {
      var curRegs = Array.isArray(existingState.registrations) ? existingState.registrations : [];
      curRegs = curRegs.filter(function(r) { return (r.code || r.id) !== rec.code; });
      curRegs.unshift(rec);
      existingState.registrations = curRegs;
      if (body.config) {
        existingState.config = body.config;
      }
      existingState.updatedAt = new Date().toISOString();
      writeTournamentState(slug, existingState);
    }

    appendSingleRecordToSheets(ss, rec);

    return jsonOutput({
      success: true,
      mode: "two_way_v2",
      action: "SUBMIT_REGISTRATION",
      message: "Đã lưu hồ sơ thành công vào Google Drive & Google Sheets!",
      id: rec.code,
      slug: slug,
      tournament: tournamentName
    });

  } catch (err) {
    return jsonOutput({
      success: false,
      mode: "two_way_v2",
      error: err.toString()
    });
  } finally {
    lock.releaseLock();
  }
}

/* =========================================================================
 * CHUẨN HÓA HỒ SƠ & GHI GOOGLE SHEETS
 * ========================================================================= */

function normalizeRecordForStorage(raw) {
  raw = raw || {};
  var code = String(raw.code || raw.id || ("DK-" + Date.now())).trim();
  var athletes = Array.isArray(raw.athletes) ? raw.athletes.map(function(a) {
    a = a || {};
    return {
      name: a.name || a.hoTen || "",
      yob: String(a.yob || a.namSinh || ""),
      gender: a.gender || a.gioiTinh || "Nam",
      cccd: String(a.cccd || ""),
      eventType: a.eventType || a.eventGroup || "",
      event: a.event || a.eventName || a.vaiTro || "",
      position: a.position || "",
      role: a.role || a.loaiVdv || "",
      jersey: String(a.jersey || a.soAo || ""),
      roleOrEvent: a.roleOrEvent || a.event || a.eventName || a.vaiTro || a.position || "",
      note: a.note || a.partner || ""
    };
  }) : [];

  return {
    code: code,
    sportId: raw.sportId || "SPORT",
    sportName: raw.sportName || "Môn Thi Đấu",
    donVi: raw.donVi || "",
    truongDoan: raw.truongDoan || "",
    sdt: String(raw.sdt || ""),
    hlv: raw.hlv || "",
    mauAo: raw.mauAo || raw.ghiChu || "",
    time: raw.time || raw.createdAt || Utilities.formatDate(new Date(), "GMT+7", "dd/MM/yyyy HH:mm"),
    status: raw.status || "PENDING",
    rejectReason: raw.rejectReason || "",
    athletes: athletes
  };
}

function appendSingleRecordToSheets(ss, rec) {
  var sheetTongHop = getOrCreateSheet(ss, "TongHop_TatCa", [
    "Mã Hồ Sơ", "Tên Đơn Vị / CLB", "Môn Thi Đấu", "Số VĐV",
    "Trưởng Đoàn", "Số Điện Thoại", "Màu Áo / Ghi Chú", "Thời Gian Nộp", "Trạng Thái"
  ]);

  sheetTongHop.appendRow([
    rec.code || "",
    rec.donVi || "",
    rec.sportName || "",
    (rec.athletes ? rec.athletes.length : 0),
    rec.truongDoan || "",
    "'" + (rec.sdt || ""),
    rec.mauAo || "",
    rec.time || "",
    formatStatusText(rec.status)
  ]);

  writeAthletesToSportSheet(ss, rec, false);
}

function rebuildSheetsFromRegistrations(ss, regs) {
  var sheetTongHop = getOrCreateSheet(ss, "TongHop_TatCa", [
    "Mã Hồ Sơ", "Tên Đơn Vị / CLB", "Môn Thi Đấu", "Số VĐV",
    "Trưởng Đoàn", "Số Điện Thoại", "Màu Áo / Ghi Chú", "Thời Gian Nộp", "Trạng Thái"
  ]);

  clearSheetDataRows(sheetTongHop);

  var summaryRows = [];
  var bySport = {};

  (regs || []).forEach(function(item) {
    var rec = normalizeRecordForStorage(item);
    summaryRows.push([
      rec.code || "",
      rec.donVi || "",
      rec.sportName || "",
      (rec.athletes ? rec.athletes.length : 0),
      rec.truongDoan || "",
      "'" + (rec.sdt || ""),
      rec.mauAo || "",
      rec.time || "",
      formatStatusText(rec.status)
    ]);

    var sKey = sanitizeSheetName(rec.sportName || "MonKhac");
    if (!bySport[sKey]) bySport[sKey] = [];
    bySport[sKey].push(rec);
  });

  if (summaryRows.length > 0) {
    sheetTongHop.getRange(2, 1, summaryRows.length, summaryRows[0].length).setValues(summaryRows);
  }

  Object.keys(bySport).forEach(function(sKey) {
    var list = bySport[sKey];
    var sample = list[0];
    var isFootball = isFootballSport(sample);
    var headers = getSportHeaders(isFootball);
    var sheetSport = getOrCreateSheet(ss, sKey, headers);
    clearSheetDataRows(sheetSport);

    var rows = [];
    var stt = 1;
    list.forEach(function(rec) {
      (rec.athletes || []).forEach(function(a) {
        rows.push(buildAthleteSheetRow(stt++, rec, a, isFootball));
      });
    });

    if (rows.length > 0) {
      sheetSport.getRange(2, 1, rows.length, rows[0].length).setValues(rows);
    }
  });
}

function writeAthletesToSportSheet(ss, rec, clearFirst) {
  var safeSportSheetName = sanitizeSheetName(rec.sportName || "MonKhac");
  var isFootball = isFootballSport(rec);
  var sheetSport = getOrCreateSheet(ss, safeSportSheetName, getSportHeaders(isFootball));
  if (clearFirst) clearSheetDataRows(sheetSport);

  if (rec.athletes && rec.athletes.length > 0) {
    var rows = [];
    var startStt = sheetSport.getLastRow();
    rec.athletes.forEach(function(a, idx) {
      rows.push(buildAthleteSheetRow(startStt + idx, rec, a, isFootball));
    });
    sheetSport.getRange(sheetSport.getLastRow() + 1, 1, rows.length, rows[0].length).setValues(rows);
  }
}

function isFootballSport(rec) {
  var id = String((rec && rec.sportId) || "").toLowerCase();
  var name = String((rec && rec.sportName) || "").toLowerCase();
  return id.indexOf("bong") !== -1 || name.indexOf("bóng đá") !== -1 || name.indexOf("futsal") !== -1;
}

function getSportHeaders(isFootball) {
  return isFootball
    ? ["STT", "Mã Hồ Sơ", "Đơn Vị", "Họ và Tên Cầu Thủ", "Năm Sinh", "Giới Tính", "Số CCCD", "Vị Trí", "Số Áo", "Vai Trò"]
    : ["STT", "Mã Hồ Sơ", "Đơn Vị", "Họ và Tên VĐV", "Năm Sinh", "Giới Tính", "Số CCCD", "Nội Dung / Hạng Cân", "Số Áo", "Đội Hình / Ghi Chú"];
}

function buildAthleteSheetRow(stt, rec, a, isFootball) {
  var eventOrPos = a.roleOrEvent || a.event || a.position || a.eventType || "";
  var roleOrNote = isFootball ? (a.role || "Chính thức") : (a.note || a.role || "");
  return [
    stt,
    rec.code || "",
    rec.donVi || "",
    a.name || "",
    "'" + (a.yob || ""),
    a.gender || "",
    "'" + (a.cccd || ""),
    eventOrPos,
    "'" + (a.jersey || ""),
    roleOrNote
  ];
}

function formatStatusText(st) {
  if (st === "APPROVED") return "Đã duyệt";
  if (st === "REJECTED") return "Từ chối";
  return "Chờ duyệt";
}

function clearSheetDataRows(sheet) {
  var lastRow = sheet.getLastRow();
  if (lastRow > 1) {
    sheet.getRange(2, 1, lastRow - 1, sheet.getLastColumn()).clearContent();
  }
}

/* =========================================================================
 * LƯU & ĐỌC TRẠNG THÁI TOÀN GIẢI TRÊN GOOGLE DRIVE (+ FALLBACK _SyncState)
 * ========================================================================= */

function writeTournamentState(slug, stateObj) {
  var jsonStr = JSON.stringify(stateObj);
  var savedToDrive = false;

  try {
    var folder = getOrCreateDriveFolder();
    var fileName = slug + ".json";
    var files = folder.getFilesByName(fileName);
    if (files.hasNext()) {
      var file = files.next();
      file.setContent(jsonStr);
    } else {
      folder.createFile(fileName, jsonStr, MimeType.PLAIN_TEXT);
    }
    savedToDrive = true;
  } catch (driveErr) {
    // Nếu chưa cấp quyền DriveApp, fallback bên dưới vẫn lưu an toàn vào Sheet _SyncState
  }

  // Luôn lưu bản dự phòng chia mảnh (chunked) trong Sheet ẩn _SyncState
  try {
    writeSyncStateToSheet(slug, stateObj.tenGiai || slug, stateObj.updatedAt || "", jsonStr);
  } catch (sheetErr) {
    if (!savedToDrive) throw sheetErr;
  }
}

function readTournamentState(slug) {
  try {
    var folder = getOrCreateDriveFolder();
    var files = folder.getFilesByName(slug + ".json");
    if (files.hasNext()) {
      var txt = files.next().getBlob().getDataAsString("UTF-8");
      if (txt) return JSON.parse(txt);
    }
  } catch (driveErr) {
    // Fallback sang _SyncState sheet
  }

  return readSyncStateFromSheet(slug);
}

function listStoredTournaments() {
  var map = {};

  try {
    var folder = getOrCreateDriveFolder();
    var files = folder.getFiles();
    while (files.hasNext()) {
      var f = files.next();
      var name = f.getName();
      if (/\.json$/i.test(name)) {
        var slug = name.replace(/\.json$/i, "");
        var updated = f.getLastUpdated() ? f.getLastUpdated().toISOString() : "";
        var tenGiai = slug;
        try {
          var parsed = JSON.parse(f.getBlob().getDataAsString("UTF-8"));
          if (parsed && parsed.tenGiai) tenGiai = parsed.tenGiai;
          if (parsed && parsed.updatedAt) updated = parsed.updatedAt;
        } catch (parseErr) {}
        map[slug] = { slug: slug, tenGiai: tenGiai, updatedAt: updated };
      }
    }
  } catch (driveErr) {}

  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var syncSheet = ss.getSheetByName(SYNC_SHEET_NAME);
    if (syncSheet && syncSheet.getLastRow() > 1) {
      var rows = syncSheet.getRange(2, 1, syncSheet.getLastRow() - 1, 3).getValues();
      rows.forEach(function(r) {
        var s = String(r[0] || "").trim();
        if (s && !map[s]) {
          map[s] = {
            slug: s,
            tenGiai: String(r[1] || s),
            updatedAt: String(r[2] || "")
          };
        }
      });
    }
  } catch (sheetErr) {}

  return Object.keys(map).map(function(k) { return map[k]; }).sort(function(a, b) {
    return String(b.updatedAt || "").localeCompare(String(a.updatedAt || ""));
  });
}

function getOrCreateDriveFolder() {
  var folders = DriveApp.getFoldersByName(DRIVE_FOLDER_NAME);
  if (folders.hasNext()) return folders.next();
  return DriveApp.createFolder(DRIVE_FOLDER_NAME);
}

function writeSyncStateToSheet(slug, tenGiai, updatedAt, jsonStr) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SYNC_SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SYNC_SHEET_NAME);
    sheet.appendRow(["slug", "tenGiai", "updatedAt", "chunkCount", "chunks..."]);
    try { sheet.hideSheet(); } catch (e) {}
  }

  var chunks = [];
  for (var i = 0; i < jsonStr.length; i += CHUNK_SIZE) {
    chunks.push(jsonStr.substring(i, i + CHUNK_SIZE));
  }
  if (chunks.length === 0) chunks.push("{}");

  var rowValues = [slug, tenGiai, updatedAt, chunks.length].concat(chunks);
  var targetRow = -1;
  var lastRow = sheet.getLastRow();
  if (lastRow > 1) {
    var slugCol = sheet.getRange(2, 1, lastRow - 1, 1).getValues();
    for (var r = 0; r < slugCol.length; r++) {
      if (String(slugCol[r][0]) === slug) {
        targetRow = r + 2;
        break;
      }
    }
  }
  if (targetRow === -1) targetRow = lastRow + 1;

  var existingCols = sheet.getLastColumn();
  if (existingCols > rowValues.length) {
    sheet.getRange(targetRow, 1, 1, existingCols).clearContent();
  }
  sheet.getRange(targetRow, 1, 1, rowValues.length).setValues([rowValues]);
}

function readSyncStateFromSheet(slug) {
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName(SYNC_SHEET_NAME);
    if (!sheet || sheet.getLastRow() < 2) return null;
    var data = sheet.getDataRange().getValues();
    for (var i = 1; i < data.length; i++) {
      if (String(data[i][0]) === slug) {
        var count = Number(data[i][3]) || 0;
        var joined = "";
        for (var c = 0; c < count; c++) {
          joined += String(data[i][4 + c] || "");
        }
        return joined ? JSON.parse(joined) : null;
      }
    }
  } catch (e) {}
  return null;
}

function readLegacyTongHopRows() {
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName("TongHop_TatCa");
    if (!sheet || sheet.getLastRow() < 2) return [];
    var data = sheet.getDataRange().getValues();
    var list = [];
    for (var i = 1; i < data.length; i++) {
      list.push({
        id: data[i][0],
        donVi: data[i][1],
        sportName: data[i][2],
        soVdv: data[i][3],
        truongDoan: data[i][4],
        sdt: data[i][5],
        ghiChu: data[i][6],
        createdAt: data[i][7],
        status: data[i][8]
      });
    }
    return list;
  } catch (e) {
    return [];
  }
}

function renameSpreadsheetIfNeeded(ss, tournamentName) {
  if (!tournamentName) return;
  var cleanTitle = String(tournamentName).replace(/\r?\n/g, " - ").trim();
  if (cleanTitle && ss.getName().indexOf(cleanTitle) === -1) {
    try { ss.rename("Danh Sách Đăng Ký - " + cleanTitle); } catch (e) {}
  }
}

function getOrCreateSheet(ss, sheetName, headers) {
  var sheet = ss.getSheetByName(sheetName);
  if (!sheet) {
    sheet = ss.insertSheet(sheetName);
    sheet.appendRow(headers);
    var range = sheet.getRange(1, 1, 1, headers.length);
    range.setBackground("#06301a");
    range.setFontColor("#8be33a");
    range.setFontWeight("bold");
    sheet.setFrozenRows(1);
    for (var col = 1; col <= headers.length; col++) {
      sheet.autoResizeColumn(col);
    }
  }
  return sheet;
}

function sanitizeSheetName(name) {
  var clean = String(name || "").replace(/[\/\\\?\*\]\[:]/g, "").trim();
  if (clean.length > 28) clean = clean.substring(0, 28);
  return clean || "MonThiDau";
}

function sanitizeSlug(slug) {
  return String(slug || "")
    .toLowerCase()
    .replace(/[^a-z0-9\-_]/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "") || "giai-phong-trao-2026";
}

function jsonOutput(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
