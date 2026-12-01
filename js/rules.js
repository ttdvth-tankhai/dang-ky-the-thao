/**
 * HỆ THỐNG QUY TẮC & TIỆN ÍCH NGHIỆP VỤ THỂ THAO PHƯỜNG TÂN KHAI
 * Pure JS Module (dùng chung cho trình duyệt window.TournamentRules & Node unit test)
 */
(function (root) {
  'use strict';

  var LOCAL_SPORT_PHOTOS = {
    HERO_STADIUM: 'assets/images/hero_banner_sports_arena_1796098503013.jpg',
    MARTIAL_ARTS: 'assets/images/vo_co_truyen_viet_nam_1796098499171.jpg',
    TAEKWONDO: 'assets/images/taekwondo_doi_khang_1796098498196.jpg',
    VO_CO_TRUYEN: 'assets/images/vo_co_truyen_viet_nam_1796098499171.jpg',
    VOVINAM: 'assets/images/vovinam_viet_vo_dao_1796098500777.jpg',
    KARATE: 'assets/images/karate_kumite_kata_1796098501896.jpg',
    SOCCER: 'assets/images/bong_da_mini_san_5_1796098496865.jpg',
    VOLLEY: 'assets/images/sport_volleyball_court_1796096429503.jpg',
    BASKET: 'assets/images/sport_volleyball_court_1796096429503.jpg',
    RACKET: 'assets/images/sport_racket_badminton_1796096427183.jpg',
    PADDLE: 'assets/images/sport_racket_badminton_1796096427183.jpg',
    TENNIS: 'assets/images/sport_racket_badminton_1796096427183.jpg',
    RUNNER: 'assets/images/sport_athletics_running_1796096428898.jpg',
    TUG: 'assets/images/sport_martial_arts_1796096427309.jpg',
    CHESS: 'assets/images/sport_athletics_running_1796096428898.jpg',
    SWIM: 'assets/images/sport_athletics_running_1796096428898.jpg'
  };

  var VO_CO_TRUYEN_2026_EVENTS = {
    DOI_KHANG: {
      Nam: ['Đối kháng Nam >42-45kg', 'Đối kháng Nam >45-48kg', 'Đối kháng Nam >48-51kg'],
      'Nữ': ['Đối kháng Nữ >45-48kg', 'Đối kháng Nữ >48-51kg', 'Đối kháng Nữ >51-54kg']
    },
    QUYEN_QUY_DINH: {
      Nam: ['Hùng Kê Quyền (Nam)', 'Thái Sơn Côn (Nam)', 'Thanh Long Độc Kiếm (Nam)'],
      'Nữ': ['Hùng Kê Quyền (Nữ)', 'Thái Sơn Côn (Nữ)', 'Thanh Long Độc Kiếm (Nữ)']
    },
    QUYEN_TU_CHON: {
      Nam: ['Quyền tay không tự chọn (Nam)', 'Binh khí ngắn tự chọn (Nam)', 'Binh khí dài tự chọn (Nam)'],
      'Nữ': ['Quyền tay không tự chọn (Nữ)', 'Binh khí ngắn tự chọn (Nữ)', 'Binh khí dài tự chọn (Nữ)']
    },
    DOI_LUYEN_DONG_DOI: [
      'Đối luyện Tay không - Tay không (2-4 VĐV)',
      'Đối luyện Tay không - Binh khí (2-4 VĐV)',
      'Bài quyền đồng đội 27 động tác (5 VĐV/đội)'
    ]
  };

  function detectSportAssets(sportName, photoDb) {
    var db = photoDb || LOCAL_SPORT_PHOTOS;
    var lower = String(sportName || '').toLowerCase().trim();

    if (lower.includes('taekwondo') || lower.includes('tae kwon do') || lower.includes('tkd')) {
      return { iconCode: 'MARTIAL_ARTS', photo: db.TAEKWONDO || LOCAL_SPORT_PHOTOS.TAEKWONDO, cat: 'VO_THUAT' };
    }
    if (lower.includes('cổ truyền') || lower.includes('võ cổ truyền') || lower.includes('binh khí')) {
      return { iconCode: 'MARTIAL_ARTS', photo: db.VO_CO_TRUYEN || LOCAL_SPORT_PHOTOS.VO_CO_TRUYEN, cat: 'VO_THUAT' };
    }
    if (lower.includes('vovinam') || lower.includes('việt võ đạo')) {
      return { iconCode: 'MARTIAL_ARTS', photo: db.VOVINAM || LOCAL_SPORT_PHOTOS.VOVINAM, cat: 'VO_THUAT' };
    }
    if (lower.includes('karate') || lower.includes('karatedo')) {
      return { iconCode: 'MARTIAL_ARTS', photo: db.KARATE || LOCAL_SPORT_PHOTOS.KARATE, cat: 'VO_THUAT' };
    }
    if (lower.includes('võ') || lower.includes('martial') || lower.includes('wushu') || lower.includes('judo') || lower.includes('boxing') || lower.includes('đối kháng')) {
      return { iconCode: 'MARTIAL_ARTS', photo: db.MARTIAL_ARTS || LOCAL_SPORT_PHOTOS.MARTIAL_ARTS, cat: 'VO_THUAT' };
    }
    if (lower.includes('bóng đá') || lower.includes('futsal') || lower.includes('sân 7') || lower.includes('sân 5') || lower.includes('soccer') || lower.includes('football')) {
      return { iconCode: 'SOCCER', photo: db.SOCCER || LOCAL_SPORT_PHOTOS.SOCCER, cat: 'BONG' };
    }
    if (lower.includes('bóng chuyền') || lower.includes('chuyền da') || lower.includes('chuyền hơi') || lower.includes('volleyball')) {
      return { iconCode: 'VOLLEY', photo: db.VOLLEY || LOCAL_SPORT_PHOTOS.VOLLEY, cat: 'BONG' };
    }
    if (lower.includes('bóng rổ') || lower.includes('basketball')) {
      return { iconCode: 'BASKET', photo: db.BASKET || LOCAL_SPORT_PHOTOS.BASKET, cat: 'BONG' };
    }
    if (lower.includes('cầu lông') || lower.includes('badminton')) {
      return { iconCode: 'RACKET', photo: db.RACKET || LOCAL_SPORT_PHOTOS.RACKET, cat: 'VOT' };
    }
    if (lower.includes('bóng bàn') || lower.includes('ping pong') || lower.includes('table tennis') || lower.includes('pickleball')) {
      return { iconCode: 'PADDLE', photo: db.PADDLE || LOCAL_SPORT_PHOTOS.PADDLE, cat: 'VOT' };
    }
    if (lower.includes('tennis') || lower.includes('quần vợt')) {
      return { iconCode: 'TENNIS', photo: db.TENNIS || LOCAL_SPORT_PHOTOS.TENNIS, cat: 'VOT' };
    }
    if (lower.includes('chạy') || lower.includes('việt dã') || lower.includes('điền kinh') || lower.includes('marathon')) {
      return { iconCode: 'RUNNER', photo: db.RUNNER || LOCAL_SPORT_PHOTOS.RUNNER, cat: 'DIEN_KINH' };
    }
    if (lower.includes('kéo co') || lower.includes('tug') || lower.includes('bao bố') || lower.includes('đẩy gậy')) {
      return { iconCode: 'TUG', photo: db.TUG || LOCAL_SPORT_PHOTOS.TUG, cat: 'DAN_GIAN' };
    }
    if (lower.includes('cờ tướng') || lower.includes('cờ vua') || lower.includes('cờ') || lower.includes('chess')) {
      return { iconCode: 'CHESS', photo: db.CHESS || LOCAL_SPORT_PHOTOS.CHESS, cat: 'DAN_GIAN' };
    }
    if (lower.includes('bơi') || lower.includes('swimming')) {
      return { iconCode: 'SWIM', photo: db.SWIM || LOCAL_SPORT_PHOTOS.SWIM, cat: 'DIEN_KINH' };
    }

    return { iconCode: 'SOCCER', photo: db.SOCCER || LOCAL_SPORT_PHOTOS.SOCCER, cat: 'BONG' };
  }

  function validateAthleteCount(count, minVdv, maxVdv) {
    var safeMin = Math.max(1, minVdv || 1);
    var safeMax = Math.max(safeMin, maxVdv || 30);
    if (count < safeMin) return { valid: false, status: 'UNDER_MIN', remainingToMin: safeMin - count };
    if (count > safeMax) return { valid: false, status: 'OVER_MAX', remainingToMin: 0 };
    return { valid: true, status: 'VALID', remainingToMin: 0 };
  }

  function validateDelegationInfo(input) {
    var errors = [];
    var donVi = String((input && input.donVi) || '').trim();
    var truongDoan = String((input && input.truongDoan) || '').trim();
    var cleanPhone = String((input && input.sdt) || '').replace(/[\s.-]/g, '');
    if (!donVi) errors.push('Vui lòng nhập Tên Đoàn / Đơn Vị đăng ký.');
    if (!truongDoan) errors.push('Vui lòng nhập Họ tên Trưởng đoàn / Lãnh đội.');
    if (!/^0\d{8,10}$/.test(cleanPhone)) errors.push('Số điện thoại liên hệ không hợp lệ (cần 9-11 chữ số bắt đầu bằng 0).');
    return { valid: errors.length === 0, errors: errors };
  }

  function validateVoCoTruyenRoster(athletes) {
    var errors = [];
    var eventCountsByAthlete = {};
    (athletes || []).forEach(function (a) {
      var cleanName = String((a && a.name) || '').trim().toLowerCase();
      if (!cleanName) return;
      eventCountsByAthlete[cleanName] = (eventCountsByAthlete[cleanName] || 0) + 1;
      if (eventCountsByAthlete[cleanName] > 2) {
        errors.push('VĐV "' + a.name + '" đăng ký quá 02 nội dung trong giải.');
      }
      var evType = String((a && a.eventType) || '').toLowerCase();
      var evName = String((a && a.event) || '').toLowerCase();
      var isDoiKhang = evType.includes('đối kháng') || evName.includes('đối kháng') || evName.includes('kg');
      if (isDoiKhang) {
        if (a.yob < 2009 || a.yob > 2012) {
          errors.push('VĐV "' + a.name + '" (' + a.yob + ') thi đấu Đối kháng phải thuộc lứa tuổi 14–17 (sinh năm 2009–2012).');
        }
      } else {
        if (a.yob < 2009 || a.yob > 2020) {
          errors.push('VĐV "' + a.name + '" (' + a.yob + ') thi đấu Quyền / Đối luyện / Đồng đội phải thuộc lứa tuổi 06–17 (sinh năm 2009–2020).');
        }
      }
    });
    return { valid: errors.length === 0, errors: errors };
  }

  function parseQuickPasteAthletes(rawText) {
    var lines = String(rawText || '').split(/\r?\n/).map(function (l) { return l.trim(); }).filter(Boolean);
    var results = [];
    lines.forEach(function (line) {
      var cols = line.indexOf('\t') !== -1 ? line.split('\t') : line.split(',');
      cols = cols.map(function (c) { return c.trim(); });
      if (!cols.length) return;
      var offset = /^\d+$/.test(cols[0]) ? 1 : 0;
      var name = cols[offset] || '';
      if (!name) return;
      var yobRaw = cols[offset + 1] || '2005';
      var yobMatch = yobRaw.match(/\d{4}/);
      var yob = yobMatch ? yobMatch[0] : '2005';
      var genderRaw = (cols[offset + 2] || 'Nam').toLowerCase();
      var gender = (genderRaw.includes('nữ') || genderRaw === 'nu' || genderRaw === 'f') ? 'Nữ' : 'Nam';
      var cccd = cols[offset + 3] || '';
      var note = cols.slice(offset + 4).join(' ').trim();
      results.push({ name: name, yob: yob, gender: gender, cccd: cccd, note: note });
    });
    return results;
  }

  function calculateQuotaProgress(registered, quota) {
    var safeQuota = Math.max(1, quota || 16);
    var safeReg = Math.max(0, registered || 0);
    var percent = Math.min(100, Math.round((safeReg / safeQuota) * 100));
    return { percent: percent, isFull: safeReg >= safeQuota, remaining: Math.max(0, safeQuota - safeReg) };
  }

  function generateLocalQrSvgDataUri(code) {
    var safeCode = String(code || 'DK-TDTT-2026');
    var hash = 2166136261;
    for (var i = 0; i < safeCode.length; i++) {
      hash ^= safeCode.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }
    var size = 21;
    var rects = [];
    function addFinder(ox, oy) {
      rects.push('<rect x="' + ox + '" y="' + oy + '" width="7" height="7" fill="#06301a"/>');
      rects.push('<rect x="' + (ox + 1) + '" y="' + (oy + 1) + '" width="5" height="5" fill="#ffffff"/>');
      rects.push('<rect x="' + (ox + 2) + '" y="' + (oy + 2) + '" width="3" height="3" fill="#06301a"/>');
    }
    addFinder(0, 0);
    addFinder(size - 7, 0);
    addFinder(0, size - 7);
    var seed = hash >>> 0;
    for (var y = 0; y < size; y++) {
      for (var x = 0; x < size; x++) {
        var inTopLeft = x < 8 && y < 8;
        var inTopRight = x >= size - 8 && y < 8;
        var inBotLeft = x < 8 && y >= size - 8;
        if (inTopLeft || inTopRight || inBotLeft) continue;
        seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
        if ((seed & 1) === 1 || ((x + y) % 5 === 0 && (seed & 2) === 2)) {
          rects.push('<rect x="' + x + '" y="' + y + '" width="1" height="1" fill="#06301a"/>');
        }
      }
    }
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-1 -1 ' + (size + 2) + ' ' + (size + 2) + '" shape-rendering="crispEdges"><rect x="-1" y="-1" width="' + (size + 2) + '" height="' + (size + 2) + '" fill="#ffffff"/>' + rects.join('') + '</svg>';
    return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
  }

  function pad2(n) {
    return (n < 10 ? '0' : '') + n;
  }

  function formatDateDDMMYYYY(input) {
    if (!input) return '';
    if (input instanceof Date) {
      if (isNaN(input.getTime())) return '';
      return pad2(input.getDate()) + '/' + pad2(input.getMonth() + 1) + '/' + input.getFullYear();
    }
    var str = String(input).trim();
    var vnMatch = str.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})(?:\s+(\d{1,2}):(\d{1,2}))?$/);
    if (vnMatch) {
      return pad2(parseInt(vnMatch[1], 10)) + '/' + pad2(parseInt(vnMatch[2], 10)) + '/' + vnMatch[3];
    }
    var isoMatch = str.match(/^(\d{4})-(\d{1,2})-(\d{1,2})(?:[T\s](\d{1,2}):(\d{1,2}))?/);
    if (isoMatch) {
      return pad2(parseInt(isoMatch[3], 10)) + '/' + pad2(parseInt(isoMatch[2], 10)) + '/' + isoMatch[1];
    }
    var d = new Date(str);
    if (!isNaN(d.getTime())) {
      return pad2(d.getDate()) + '/' + pad2(d.getMonth() + 1) + '/' + d.getFullYear();
    }
    return str;
  }

  function formatDateTimeDDMMYYYY(input) {
    if (!input) return '';
    if (input instanceof Date) {
      if (isNaN(input.getTime())) return '';
      return pad2(input.getDate()) + '/' + pad2(input.getMonth() + 1) + '/' + input.getFullYear() + ' ' + pad2(input.getHours()) + ':' + pad2(input.getMinutes());
    }
    var str = String(input).trim();
    var vnMatch = str.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})(?:\s+(\d{1,2}):(\d{1,2}))?$/);
    if (vnMatch) {
      var hh = vnMatch[4] !== undefined ? pad2(parseInt(vnMatch[4], 10)) : '23';
      var mm = vnMatch[5] !== undefined ? pad2(parseInt(vnMatch[5], 10)) : '59';
      return pad2(parseInt(vnMatch[1], 10)) + '/' + pad2(parseInt(vnMatch[2], 10)) + '/' + vnMatch[3] + ' ' + hh + ':' + mm;
    }
    var isoMatch = str.match(/^(\d{4})-(\d{1,2})-(\d{1,2})(?:[T\s](\d{1,2}):(\d{1,2}))?/);
    if (isoMatch) {
      var ihh = isoMatch[4] !== undefined ? pad2(parseInt(isoMatch[4], 10)) : '23';
      var imm = isoMatch[5] !== undefined ? pad2(parseInt(isoMatch[5], 10)) : '59';
      return pad2(parseInt(isoMatch[3], 10)) + '/' + pad2(parseInt(isoMatch[2], 10)) + '/' + isoMatch[1] + ' ' + ihh + ':' + imm;
    }
    var d = new Date(str);
    if (!isNaN(d.getTime())) {
      return pad2(d.getDate()) + '/' + pad2(d.getMonth() + 1) + '/' + d.getFullYear() + ' ' + pad2(d.getHours()) + ':' + pad2(d.getMinutes());
    }
    return str;
  }

  function parseVietnamDateTimeToIso(input) {
    var str = String(input || '').trim();
    if (!str) return null;
    var dd, mm, yyyy, hh = 23, min = 59;
    var vnMatch = str.match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})(?:[T\s]+(\d{1,2}):(\d{1,2}))?$/);
    var isoMatch = str.match(/^(\d{4})-(\d{1,2})-(\d{1,2})(?:[T\s]+(\d{1,2}):(\d{1,2}))?$/);
    if (vnMatch) {
      dd = parseInt(vnMatch[1], 10);
      mm = parseInt(vnMatch[2], 10);
      yyyy = parseInt(vnMatch[3], 10);
      if (vnMatch[4] !== undefined) hh = parseInt(vnMatch[4], 10);
      if (vnMatch[5] !== undefined) min = parseInt(vnMatch[5], 10);
    } else if (isoMatch) {
      yyyy = parseInt(isoMatch[1], 10);
      mm = parseInt(isoMatch[2], 10);
      dd = parseInt(isoMatch[3], 10);
      if (isoMatch[4] !== undefined) hh = parseInt(isoMatch[4], 10);
      if (isoMatch[5] !== undefined) min = parseInt(isoMatch[5], 10);
    } else {
      return null;
    }
    if (mm < 1 || mm > 12 || dd < 1 || dd > 31 || hh < 0 || hh > 23 || min < 0 || min > 59) return null;
    var probe = new Date(yyyy, mm - 1, dd, hh, min, 0, 0);
    if (probe.getFullYear() !== yyyy || probe.getMonth() !== mm - 1 || probe.getDate() !== dd) return null;
    return yyyy + '-' + pad2(mm) + '-' + pad2(dd) + 'T' + pad2(hh) + ':' + pad2(min);
  }

  var api = {
    LOCAL_SPORT_PHOTOS: LOCAL_SPORT_PHOTOS,
    VO_CO_TRUYEN_2026_EVENTS: VO_CO_TRUYEN_2026_EVENTS,
    detectSportAssets: detectSportAssets,
    validateAthleteCount: validateAthleteCount,
    validateDelegationInfo: validateDelegationInfo,
    validateVoCoTruyenRoster: validateVoCoTruyenRoster,
    parseQuickPasteAthletes: parseQuickPasteAthletes,
    calculateQuotaProgress: calculateQuotaProgress,
    generateLocalQrSvgDataUri: generateLocalQrSvgDataUri,
    formatDateDDMMYYYY: formatDateDDMMYYYY,
    formatDateTimeDDMMYYYY: formatDateTimeDDMMYYYY,
    parseVietnamDateTimeToIso: parseVietnamDateTimeToIso
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
  if (root) {
    root.TournamentRules = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
