export interface SportAssetMatch {
  iconCode: 'MARTIAL_ARTS' | 'SOCCER' | 'VOLLEY' | 'BASKET' | 'RACKET' | 'PADDLE' | 'TENNIS' | 'RUNNER' | 'TUG' | 'CHESS' | 'SWIM';
  photo: string;
  cat: 'VO_THUAT' | 'BONG' | 'VOT' | 'DIEN_KINH' | 'DAN_GIAN';
}

export const LOCAL_SPORT_PHOTOS: Record<string, string> = {
  HERO_STADIUM: '/src/assets/images/hero_banner_sports_arena_1796098503013.jpg',
  MARTIAL_ARTS: '/src/assets/images/vo_co_truyen_viet_nam_1796098499171.jpg',
  TAEKWONDO: '/src/assets/images/taekwondo_doi_khang_1796098498196.jpg',
  VO_CO_TRUYEN: '/src/assets/images/vo_co_truyen_viet_nam_1796098499171.jpg',
  VOVINAM: '/src/assets/images/vovinam_viet_vo_dao_1796098500777.jpg',
  KARATE: '/src/assets/images/karate_kumite_kata_1796098501896.jpg',
  SOCCER: '/src/assets/images/bong_da_mini_san_5_1796098496865.jpg',
  VOLLEY: '/src/assets/images/sport_volleyball_court_1796096429503.jpg',
  BASKET: '/src/assets/images/sport_volleyball_court_1796096429503.jpg',
  RACKET: '/src/assets/images/sport_racket_badminton_1796096427183.jpg',
  PADDLE: '/src/assets/images/sport_racket_badminton_1796096427183.jpg',
  TENNIS: '/src/assets/images/sport_racket_badminton_1796096427183.jpg',
  RUNNER: '/src/assets/images/sport_athletics_running_1796096428898.jpg',
  TUG: '/src/assets/images/sport_athletics_running_1796096428898.jpg',
  CHESS: '/src/assets/images/sport_athletics_running_1796096428898.jpg',
  SWIM: '/src/assets/images/sport_athletics_running_1796096428898.jpg',
};

export const VO_CO_TRUYEN_2026_EVENTS = {
  DOI_KHANG: {
    Nam: ['Đối kháng Nam >42-45kg', 'Đối kháng Nam >45-48kg', 'Đối kháng Nam >48-51kg'],
    Nữ: ['Đối kháng Nữ >45-48kg', 'Đối kháng Nữ >48-51kg', 'Đối kháng Nữ >51-54kg'],
  },
  QUYEN_QUY_DINH: {
    Nam: ['Hùng Kê Quyền (Nam)', 'Thái Sơn Côn (Nam)', 'Thanh Long Độc Kiếm (Nam)'],
    Nữ: ['Hùng Kê Quyền (Nữ)', 'Thái Sơn Côn (Nữ)', 'Thanh Long Độc Kiếm (Nữ)'],
  },
  QUYEN_TU_CHON: {
    Nam: ['Quyền tay không tự chọn (Nam)', 'Binh khí ngắn tự chọn (Nam)', 'Binh khí dài tự chọn (Nam)'],
    Nữ: ['Quyền tay không tự chọn (Nữ)', 'Binh khí ngắn tự chọn (Nữ)', 'Binh khí dài tự chọn (Nữ)'],
  },
  DOI_LUYEN_DONG_DOI: [
    'Đối luyện Tay không - Tay không (2-4 VĐV)',
    'Đối luyện Tay không - Binh khí (2-4 VĐV)',
    'Bài quyền đồng đội 27 động tác (5 VĐV/đội)',
  ],
} as const;

export function detectSportAssets(
  sportName: string,
  photoDb: Record<string, string> = LOCAL_SPORT_PHOTOS
): SportAssetMatch {
  const lower = (sportName || '').toLowerCase().trim();

  if (lower.includes('taekwondo') || lower.includes('tae kwon do') || lower.includes('tkd')) {
    return { iconCode: 'MARTIAL_ARTS', photo: photoDb.TAEKWONDO || LOCAL_SPORT_PHOTOS.TAEKWONDO, cat: 'VO_THUAT' };
  }
  if (lower.includes('cổ truyền') || lower.includes('võ cổ truyền') || lower.includes('binh khí')) {
    return { iconCode: 'MARTIAL_ARTS', photo: photoDb.VO_CO_TRUYEN || LOCAL_SPORT_PHOTOS.VO_CO_TRUYEN, cat: 'VO_THUAT' };
  }
  if (lower.includes('vovinam') || lower.includes('việt võ đạo')) {
    return { iconCode: 'MARTIAL_ARTS', photo: photoDb.VOVINAM || LOCAL_SPORT_PHOTOS.VOVINAM, cat: 'VO_THUAT' };
  }
  if (lower.includes('karate') || lower.includes('karatedo')) {
    return { iconCode: 'MARTIAL_ARTS', photo: photoDb.KARATE || LOCAL_SPORT_PHOTOS.KARATE, cat: 'VO_THUAT' };
  }
  if (
    lower.includes('võ') ||
    lower.includes('martial') ||
    lower.includes('wushu') ||
    lower.includes('judo') ||
    lower.includes('boxing') ||
    lower.includes('đối kháng')
  ) {
    return { iconCode: 'MARTIAL_ARTS', photo: photoDb.MARTIAL_ARTS || LOCAL_SPORT_PHOTOS.MARTIAL_ARTS, cat: 'VO_THUAT' };
  }
  if (
    lower.includes('bóng đá') ||
    lower.includes('futsal') ||
    lower.includes('sân 7') ||
    lower.includes('sân 5') ||
    lower.includes('soccer') ||
    lower.includes('football')
  ) {
    return { iconCode: 'SOCCER', photo: photoDb.SOCCER || LOCAL_SPORT_PHOTOS.SOCCER, cat: 'BONG' };
  }
  if (lower.includes('bóng chuyền') || lower.includes('chuyền da') || lower.includes('chuyền hơi') || lower.includes('volleyball')) {
    return { iconCode: 'VOLLEY', photo: photoDb.VOLLEY || LOCAL_SPORT_PHOTOS.VOLLEY, cat: 'BONG' };
  }
  if (lower.includes('bóng rổ') || lower.includes('basketball')) {
    return { iconCode: 'BASKET', photo: photoDb.BASKET || LOCAL_SPORT_PHOTOS.BASKET, cat: 'BONG' };
  }
  if (lower.includes('cầu lông') || lower.includes('badminton')) {
    return { iconCode: 'RACKET', photo: photoDb.RACKET || LOCAL_SPORT_PHOTOS.RACKET, cat: 'VOT' };
  }
  if (lower.includes('bóng bàn') || lower.includes('ping pong') || lower.includes('table tennis') || lower.includes('pickleball')) {
    return { iconCode: 'PADDLE', photo: photoDb.PADDLE || LOCAL_SPORT_PHOTOS.PADDLE, cat: 'VOT' };
  }
  if (lower.includes('tennis') || lower.includes('quần vợt')) {
    return { iconCode: 'TENNIS', photo: photoDb.TENNIS || LOCAL_SPORT_PHOTOS.TENNIS, cat: 'VOT' };
  }
  if (lower.includes('chạy') || lower.includes('việt dã') || lower.includes('điền kinh') || lower.includes('marathon')) {
    return { iconCode: 'RUNNER', photo: photoDb.RUNNER || LOCAL_SPORT_PHOTOS.RUNNER, cat: 'DIEN_KINH' };
  }
  if (lower.includes('kéo co') || lower.includes('tug') || lower.includes('bao bố') || lower.includes('đẩy gậy')) {
    return { iconCode: 'TUG', photo: photoDb.TUG || LOCAL_SPORT_PHOTOS.TUG, cat: 'DAN_GIAN' };
  }
  if (lower.includes('cờ tướng') || lower.includes('cờ vua') || lower.includes('cờ') || lower.includes('chess')) {
    return { iconCode: 'CHESS', photo: photoDb.CHESS || LOCAL_SPORT_PHOTOS.CHESS, cat: 'DAN_GIAN' };
  }
  if (lower.includes('bơi') || lower.includes('swimming')) {
    return { iconCode: 'SWIM', photo: photoDb.SWIM || LOCAL_SPORT_PHOTOS.SWIM, cat: 'DIEN_KINH' };
  }

  return { iconCode: 'SOCCER', photo: photoDb.SOCCER || LOCAL_SPORT_PHOTOS.SOCCER, cat: 'BONG' };
}

export interface AthleteCountValidation {
  valid: boolean;
  status: 'UNDER_MIN' | 'VALID' | 'OVER_MAX';
  remainingToMin: number;
}

export function validateAthleteCount(count: number, minVdv: number, maxVdv: number): AthleteCountValidation {
  const safeMin = Math.max(1, minVdv || 1);
  const safeMax = Math.max(safeMin, maxVdv || 30);

  if (count < safeMin) {
    return {
      valid: false,
      status: 'UNDER_MIN',
      remainingToMin: safeMin - count,
    };
  }
  if (count > safeMax) {
    return {
      valid: false,
      status: 'OVER_MAX',
      remainingToMin: 0,
    };
  }
  return {
    valid: true,
    status: 'VALID',
    remainingToMin: 0,
  };
}

export interface DelegationValidationResult {
  valid: boolean;
  errors: string[];
}

export function validateDelegationInfo(input: {
  donVi: string;
  truongDoan: string;
  sdt: string;
}): DelegationValidationResult {
  const errors: string[] = [];
  const donVi = (input.donVi || '').trim();
  const truongDoan = (input.truongDoan || '').trim();
  const cleanPhone = (input.sdt || '').replace(/[\s.-]/g, '');

  if (!donVi) {
    errors.push('Vui lòng nhập Tên Đoàn / Đơn Vị đăng ký.');
  }
  if (!truongDoan) {
    errors.push('Vui lòng nhập Họ tên Trưởng đoàn / Lãnh đội.');
  }
  if (!/^0\d{8,10}$/.test(cleanPhone)) {
    errors.push('Số điện thoại liên hệ không hợp lệ (cần 9-11 chữ số bắt đầu bằng 0).');
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}

export interface VoCoTruyenAthleteEntry {
  name: string;
  yob: number;
  gender: 'Nam' | 'Nữ';
  eventType: string;
  event: string;
}

export function validateVoCoTruyenRoster(athletes: VoCoTruyenAthleteEntry[]): {
  valid: boolean;
  errors: string[];
} {
  const errors: string[] = [];
  const eventCountsByAthlete: Record<string, number> = {};

  for (const a of athletes) {
    const cleanName = (a.name || '').trim().toLowerCase();
    if (!cleanName) continue;
    eventCountsByAthlete[cleanName] = (eventCountsByAthlete[cleanName] || 0) + 1;
    if (eventCountsByAthlete[cleanName] > 2) {
      errors.push(`VĐV "${a.name}" đăng ký quá 02 nội dung trong giải.`);
    }

    const isDoiKhang =
      (a.eventType || '').toLowerCase().includes('đối kháng') ||
      (a.event || '').toLowerCase().includes('đối kháng') ||
      (a.event || '').toLowerCase().includes('kg');

    if (isDoiKhang) {
      if (a.yob < 2009 || a.yob > 2012) {
        errors.push(`VĐV "${a.name}" (${a.yob}) thi đấu Đối kháng phải thuộc lứa tuổi 14–17 (sinh năm 2009–2012).`);
      }
    } else {
      if (a.yob < 2009 || a.yob > 2020) {
        errors.push(`VĐV "${a.name}" (${a.yob}) thi đấu Quyền / Đối luyện / Đồng đội phải thuộc lứa tuổi 06–17 (sinh năm 2009–2020).`);
      }
    }
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}

export interface ParsedMultiTableRoster {
  donVi: string;
  truongDoan: string;
  hlv: string;
  sdt: string;
  athletes: Array<{
    name: string;
    yob: string;
    gender: 'Nam' | 'Nữ';
    cccd: string;
    eventType: string;
    event: string;
    partner: string;
  }>;
}

export function parseMultiTableAthleteRoster(rows: unknown[][]): ParsedMultiTableRoster {
  const result: ParsedMultiTableRoster = {
    donVi: '',
    truongDoan: '',
    hlv: '',
    sdt: '',
    athletes: [],
  };

  if (!rows || !Array.isArray(rows) || rows.length === 0) return result;

  let currentSectionType = 'Đối kháng';
  let colMap = {
    stt: -1,
    name: -1,
    yob: -1,
    gender: -1,
    cccd: -1,
    eventType: -1,
    event: -1,
    customFormName: -1,
    partner: -1,
  };
  let hasActiveTable = false;

  for (let r = 0; r < rows.length; r++) {
    const row = rows[r];
    if (!Array.isArray(row)) continue;
    const rowText = row
      .map((c) => String(c ?? '').trim())
      .filter(Boolean)
      .join(' ');
    if (!rowText) continue;
    const lowerRow = rowText.toLowerCase();

    // 1. Metadata extraction
    if (!result.donVi) {
      const mDonVi = rowText.match(/(?:đoàn\s*[/-]?\s*đơn vị|đơn vị|câu lạc bộ|clb|đoàn|trường)\s*[:-]\s*([^\n\r,;]+)/i);
      if (mDonVi && mDonVi[1].trim().length > 1) {
        result.donVi = mDonVi[1].replace(/\s*(?:trưởng đoàn|hlv|huấn luyện viên|sđt).*$/i, '').trim();
      }
    }
    if (!result.truongDoan) {
      const mTd = rowText.match(/(?:trưởng đoàn|lãnh đội|đại diện)\s*[:-]\s*([^\n\r,;0-9]+)/i);
      if (mTd && mTd[1].trim().length > 1) {
        result.truongDoan = mTd[1].replace(/\s*(?:hlv|huấn luyện viên|sđt|đt|điện thoại).*$/i, '').trim();
      }
    }
    if (!result.hlv) {
      const mHlv = rowText.match(/(?:huấn luyện viên|hlv)\s*[:-]\s*([^\n\r,;0-9]+)/i);
      if (mHlv && mHlv[1].trim().length > 1) {
        result.hlv = mHlv[1].replace(/\s*(?:sđt|đt|điện thoại|zalo).*$/i, '').trim();
      }
    }
    if (!result.sdt) {
      const mSdt = rowText.match(/(?:0|\+84)[35789]\d{8}\b/);
      if (mSdt) {
        result.sdt = mSdt[0].replace('+84', '0');
      }
    }

    // 2. Detect section headers across 4-table format
    if (/^[1I]\.\s*nội dung đối kháng|bảng\s*1.*đối kháng/i.test(lowerRow)) {
      currentSectionType = 'Đối kháng';
      continue;
    }
    if (/^[2II]+\.\s*nội dung quyền quy định|bảng\s*2.*quyền quy định/i.test(lowerRow)) {
      currentSectionType = 'Quyền quy định';
      continue;
    }
    if (/^[3III]+\.\s*nội dung quyền tự chọn|bảng\s*3.*quyền tự chọn/i.test(lowerRow)) {
      currentSectionType = 'Quyền tự chọn';
      continue;
    }
    if (/^(?:[4IV]+\.\s*nội dung đối luyện|bảng\s*4.*đối luyện)/i.test(lowerRow) && !lowerRow.includes('stt')) {
      currentSectionType = 'Đối luyện & Đồng đội';
      continue;
    }

    // 3. Detect table header rows (supports multiple tables in 1 sheet!)
    let headerMatches = 0;
    row.forEach((cell) => {
      const cStr = String(cell ?? '').trim().toLowerCase();
      if (!cStr) return;
      if (
        cStr === 'họ và tên' ||
        cStr === 'họ tên' ||
        cStr.includes('họ và tên vđv') ||
        cStr.includes('họ tên vđv') ||
        cStr === 'tên vđv' ||
        cStr.includes('cầu thủ')
      ) {
        headerMatches += 2;
      }
      if (cStr.includes('năm sinh') || cStr.includes('ngày sinh') || cStr === 'ns') headerMatches++;
      if (cStr.includes('giới tính') || cStr.includes('nam/nữ')) headerMatches++;
      if (cStr.includes('hạng cân') || cStr.includes('nội dung') || cStr.includes('bài quyền')) headerMatches++;
    });

    if (headerMatches >= 2) {
      hasActiveTable = true;
      colMap = {
        stt: -1,
        name: -1,
        yob: -1,
        gender: -1,
        cccd: -1,
        eventType: -1,
        event: -1,
        customFormName: -1,
        partner: -1,
      };
      row.forEach((cell, cIdx) => {
        const cStr = String(cell ?? '').trim().toLowerCase();
        if (!cStr) return;
        if (cStr === 'stt' || cStr === 'tt' || cStr === 'thứ tự') colMap.stt = cIdx;
        else if (
          (cStr.includes('họ và tên') ||
            cStr.includes('họ tên') ||
            cStr.includes('tên vđv') ||
            cStr.includes('cầu thủ') ||
            cStr === 'vđv') &&
          !cStr.includes('tự chọn') &&
          !cStr.includes('tên bài')
        ) {
          colMap.name = cIdx;
        } else if (cStr.includes('năm sinh') || cStr.includes('ngày sinh') || cStr === 'ns' || cStr.includes('tuổi')) {
          colMap.yob = cIdx;
        } else if (cStr.includes('giới tính') || cStr.includes('nam/nữ') || cStr === 'phái') {
          colMap.gender = cIdx;
        } else if (cStr.includes('cccd') || cStr.includes('cmnd') || cStr.includes('định danh')) {
          colMap.cccd = cIdx;
        } else if (cStr.includes('thể loại') || cStr.includes('nhóm nội dung')) {
          colMap.eventType = cIdx;
        } else if (cStr.includes('tên bài') && colMap.event >= 0) {
          colMap.customFormName = cIdx;
        } else if (
          cStr.includes('hạng cân') ||
          cStr.includes('nội dung') ||
          cStr.includes('bài quyền') ||
          cStr.includes('nhóm tự chọn') ||
          cStr.includes('cự ly')
        ) {
          colMap.event = cIdx;
        } else if (cStr.includes('ghi chú') || cStr.includes('đồng đội') || cStr.includes('tên bài')) {
          colMap.partner = cIdx;
        }
      });
      continue;
    }

    if (!hasActiveTable || colMap.name < 0) continue;

    const nameVal = String(row[colMap.name] ?? '').trim();
    if (!nameVal) continue;
    const lowerName = nameVal.toLowerCase();
    if (
      lowerName.includes('tổng cộng') ||
      lowerName.includes('trưởng đoàn') ||
      lowerName.includes('huấn luyện viên') ||
      lowerName.includes('người lập') ||
      lowerName.includes('ban tổ chức') ||
      lowerName.includes('ký tên') ||
      /^[1234]\.\s*nội dung/i.test(lowerName)
    ) {
      continue;
    }

    let yobVal = '2010';
    if (colMap.yob >= 0 && row[colMap.yob]) {
      const mYear = String(row[colMap.yob]).match(/\b(19\d{2}|20\d{2})\b/);
      if (mYear) yobVal = mYear[0];
    }

    let genderVal: 'Nam' | 'Nữ' = 'Nam';
    if (colMap.gender >= 0 && row[colMap.gender]) {
      const gStr = String(row[colMap.gender]).trim().toLowerCase();
      if (gStr.includes('nữ') || gStr === 'nu' || gStr === 'f') genderVal = 'Nữ';
    }

    let cccdVal = '';
    if (colMap.cccd >= 0 && row[colMap.cccd]) {
      const digits = String(row[colMap.cccd]).replace(/\D/g, '');
      if (digits.length >= 8) cccdVal = digits;
    }

    let eventVal = colMap.event >= 0 ? String(row[colMap.event] ?? '').trim() : '';
    const customForm = colMap.customFormName >= 0 ? String(row[colMap.customFormName] ?? '').trim() : '';
    let partnerVal = colMap.partner >= 0 ? String(row[colMap.partner] ?? '').trim() : '';
    if (customForm && !partnerVal) {
      partnerVal = `Tên bài: ${customForm}`;
    } else if (customForm && partnerVal) {
      partnerVal = `Tên bài: ${customForm} (${partnerVal})`;
    }

    let eventTypeVal = currentSectionType;
    if (colMap.eventType >= 0 && row[colMap.eventType]) {
      eventTypeVal = String(row[colMap.eventType]).trim() || currentSectionType;
    } else if (eventVal) {
      const evLow = eventVal.toLowerCase();
      if (evLow.includes('đối kháng') || evLow.includes('kg')) eventTypeVal = 'Đối kháng';
      else if (evLow.includes('tự chọn')) eventTypeVal = 'Quyền tự chọn';
      else if (evLow.includes('đối luyện') || evLow.includes('27 động tác') || evLow.includes('đồng đội')) {
        eventTypeVal = 'Đối luyện & Đồng đội';
      } else if (evLow.includes('hùng kê') || evLow.includes('thái sơn') || evLow.includes('thanh long') || evLow.includes('quyền')) {
        eventTypeVal = currentSectionType === 'Đối kháng' ? 'Quyền quy định' : currentSectionType;
      }
    }

    if (!eventVal) {
      eventVal = eventTypeVal;
    }

    result.athletes.push({
      name: nameVal,
      yob: yobVal,
      gender: genderVal,
      cccd: cccdVal,
      eventType: eventTypeVal,
      event: eventVal,
      partner: partnerVal,
    });
  }

  return result;
}

export interface ParsedAthleteRow {
  name: string;
  yob: string;
  gender: 'Nam' | 'Nữ';
  cccd: string;
  roleOrEvent: string;
}

export function parseQuickPasteAthletes(rawText: string): ParsedAthleteRow[] {
  if (!rawText || !rawText.trim()) return [];
  const lines = rawText
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l.length > 0);

  const results: ParsedAthleteRow[] = [];

  for (const line of lines) {
    const parts = line
      .split(/\t|,|\|/)
      .map((p) => p.trim())
      .filter((p) => p.length > 0);

    if (parts.length > 0 && /^(stt|họ và tên|ho ten|tên vđv)$/i.test(parts[0])) {
      continue;
    }

    const cols = /^\d{1,3}$/.test(parts[0]) && parts.length > 1 ? parts.slice(1) : parts;
    const name = cols[0] || '';
    if (!name) continue;

    const yobMatch = cols.find((c) => /^(19\d\d|20\d\d)$/.test(c));
    const yob = yobMatch || '2000';
    const genderCol = cols.find((c) => /^(nam|nữ|nu)$/i.test(c));
    const gender: 'Nam' | 'Nữ' = genderCol && /^(nữ|nu)$/i.test(genderCol) ? 'Nữ' : 'Nam';
    const cccdMatch = cols.find((c) => /^\d{9,12}$/.test(c));
    const cccd = cccdMatch || '';
    const roleOrEvent =
      cols.find((c) => c !== name && c !== yob && c !== genderCol && c !== cccdMatch) || 'Vận động viên';

    results.push({
      name,
      yob,
      gender,
      cccd,
      roleOrEvent,
    });
  }

  return results;
}

export function calculateQuotaProgress(registeredCount: number, quota: number): {
  percent: number;
  isFull: boolean;
  remaining: number;
} {
  const safeQuota = Math.max(1, quota || 16);
  const safeCount = Math.max(0, registeredCount || 0);
  const percent = Math.min(100, Math.round((safeCount / safeQuota) * 100));
  return {
    percent,
    isFull: safeCount >= safeQuota,
    remaining: Math.max(0, safeQuota - safeCount),
  };
}

export function generateLocalQrSvgDataUri(text: string): string {
  const seedStr = text || 'CỔNG-THỂ-THAO-2026';
  let hash = 2166136261;
  for (let i = 0; i < seedStr.length; i++) {
    hash ^= seedStr.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }

  const size = 21;
  const cell = 6;
  const pad = 12;
  const total = size * cell + pad * 2;
  let rects = '';

  const isFinder = (r: number, c: number) =>
    (r < 7 && c < 7) || (r < 7 && c >= size - 7) || (r >= size - 7 && c < 7);

  const isFinderDark = (r: number, c: number) => {
    const lr = r >= size - 7 ? r - (size - 7) : r;
    const lc = c >= size - 7 ? c - (size - 7) : c;
    if (lr === 0 || lr === 6 || lc === 0 || lc === 6) return true;
    if (lr >= 2 && lr <= 4 && lc >= 2 && lc <= 4) return true;
    return false;
  };

  let state = Math.abs(hash) || 123456789;
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      let dark = false;
      if (isFinder(r, c)) {
        dark = isFinderDark(r, c);
      } else {
        state = (state * 1664525 + 1013904223) >>> 0;
        dark = (state & 1) === 1;
      }
      if (dark) {
        rects += `<rect x="${pad + c * cell}" y="${pad + r * cell}" width="${cell}" height="${cell}" fill="#06301a" rx="1"/>`;
      }
    }
  }

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${total} ${total}" width="160" height="160"><rect width="100%" height="100%" fill="#ffffff" rx="8"/>${rects}</svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}
