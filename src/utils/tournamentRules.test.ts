import test from 'node:test';
import assert from 'node:assert/strict';
import {
  detectSportAssets,
  validateAthleteCount,
  validateDelegationInfo,
  parseQuickPasteAthletes,
  calculateQuotaProgress,
  generateLocalQrSvgDataUri,
  VO_CO_TRUYEN_2026_EVENTS,
  validateVoCoTruyenRoster,
  parseMultiTableAthleteRoster,
} from './tournamentRules';

test('detectSportAssets classifies Vietnamese sports accurately', () => {
  const tkd = detectSportAssets('Taekwondo (Đối Kháng & Poomsae Quyền)');
  assert.equal(tkd.cat, 'VO_THUAT');
  assert.equal(tkd.iconCode, 'MARTIAL_ARTS');

  const soccer = detectSportAssets('Bóng Đá Mini Sân 5');
  assert.equal(soccer.cat, 'BONG');
  assert.equal(soccer.iconCode, 'SOCCER');

  const badminton = detectSportAssets('Cầu Lông Đôi Nam Nữ');
  assert.equal(badminton.cat, 'VOT');
  assert.equal(badminton.iconCode, 'RACKET');
});

test('validateAthleteCount enforces min and max athlete boundaries', () => {
  const under = validateAthleteCount(4, 5, 14);
  assert.equal(under.valid, false);
  assert.equal(under.status, 'UNDER_MIN');
  assert.equal(under.remainingToMin, 1);

  const ok = validateAthleteCount(7, 5, 14);
  assert.equal(ok.valid, true);
  assert.equal(ok.status, 'VALID');

  const over = validateAthleteCount(15, 5, 14);
  assert.equal(over.valid, false);
  assert.equal(over.status, 'OVER_MAX');
});

test('validateDelegationInfo checks required fields and phone format', () => {
  const invalid = validateDelegationInfo({ donVi: '', truongDoan: 'Nguyễn Văn A', sdt: '12345' });
  assert.equal(invalid.valid, false);
  assert.equal(invalid.errors.length, 2);

  const valid = validateDelegationInfo({
    donVi: 'UBND Phường Tân Khai',
    truongDoan: 'Nguyễn Văn Tuấn',
    sdt: '0984.724.131',
  });
  assert.equal(valid.valid, true);
  assert.equal(valid.errors.length, 0);
});

test('parseQuickPasteAthletes parses tab and comma separated athlete rows', () => {
  const sample = [
    '1\tNguyễn Văn An\t1998\tNam\t070098001111\tThủ môn - Số áo 1',
    '2, Lê Thị Mai, 2005, Nữ, 070305002222, Đối kháng Nữ 52kg',
  ].join('\n');

  const parsed = parseQuickPasteAthletes(sample);
  assert.equal(parsed.length, 2);
  assert.equal(parsed[0].name, 'Nguyễn Văn An');
  assert.equal(parsed[0].yob, '1998');
  assert.equal(parsed[0].gender, 'Nam');
  assert.equal(parsed[1].name, 'Lê Thị Mai');
  assert.equal(parsed[1].gender, 'Nữ');
});

test('calculateQuotaProgress computes percentage and full state', () => {
  const half = calculateQuotaProgress(8, 16);
  assert.equal(half.percent, 50);
  assert.equal(half.isFull, false);
  assert.equal(half.remaining, 8);

  const full = calculateQuotaProgress(16, 16);
  assert.equal(full.percent, 100);
  assert.equal(full.isFull, true);
  assert.equal(full.remaining, 0);
});

test('generateLocalQrSvgDataUri returns valid SVG data URI', () => {
  const uri = generateLocalQrSvgDataUri('DK-BD5-001');
  assert.equal(uri.startsWith('data:image/svg+xml;utf8,'), true);
  assert.equal(uri.includes('%3Csvg'), true);
});

test('VO_CO_TRUYEN_2026_EVENTS defines exact 21 official events across 4 categories', () => {
  const total =
    VO_CO_TRUYEN_2026_EVENTS.DOI_KHANG.Nam.length +
    VO_CO_TRUYEN_2026_EVENTS.DOI_KHANG.Nữ.length +
    VO_CO_TRUYEN_2026_EVENTS.QUYEN_QUY_DINH.Nam.length +
    VO_CO_TRUYEN_2026_EVENTS.QUYEN_QUY_DINH.Nữ.length +
    VO_CO_TRUYEN_2026_EVENTS.QUYEN_TU_CHON.Nam.length +
    VO_CO_TRUYEN_2026_EVENTS.QUYEN_TU_CHON.Nữ.length +
    VO_CO_TRUYEN_2026_EVENTS.DOI_LUYEN_DONG_DOI.length;
  assert.equal(total, 21);
});

test('validateVoCoTruyenRoster enforces 2009-2012 for Đối kháng, 2009-2020 for Quyền, and max 2 events per athlete', () => {
  const ok = validateVoCoTruyenRoster([
    { name: 'Trần Minh Quân', yob: 2010, gender: 'Nam', eventType: 'Đối kháng', event: 'Đối kháng Nam >45-48kg' },
    { name: 'Trần Minh Quân', yob: 2010, gender: 'Nam', eventType: 'Quyền quy định', event: 'Hùng Kê Quyền (Nam)' },
    { name: 'Lê Bảo Ngọc', yob: 2018, gender: 'Nữ', eventType: 'Quyền tự chọn', event: 'Quyền tay không tự chọn (Nữ)' },
  ]);
  assert.equal(ok.valid, true);

  const invalid = validateVoCoTruyenRoster([
    { name: 'Bé Nhỏ', yob: 2016, gender: 'Nam', eventType: 'Đối kháng', event: 'Đối kháng Nam >42-45kg' },
    { name: 'Trần Minh Quân', yob: 2010, gender: 'Nam', eventType: 'Đối kháng', event: 'Đối kháng Nam >45-48kg' },
    { name: 'Trần Minh Quân', yob: 2010, gender: 'Nam', eventType: 'Quyền quy định', event: 'Hùng Kê Quyền (Nam)' },
    { name: 'Trần Minh Quân', yob: 2010, gender: 'Nam', eventType: 'Quyền tự chọn', event: 'Binh khí ngắn tự chọn (Nam)' },
  ]);
  assert.equal(invalid.valid, false);
  assert.equal(invalid.errors.length, 2);
});

test('parseMultiTableAthleteRoster parses 4 consecutive tables and does not confuse "tự chọn" with "họ tên"', () => {
  const rows = [
    ['Đơn vị: CLB Võ Cổ Truyền Khu Phố Tân Minh'],
    ['Trưởng đoàn: Nguyễn Văn Tuấn', 'Huấn luyện viên: Võ Sư Lê Hùng', 'SĐT: 0984724131'],
    ['1. Nội dung Đối kháng (Sinh năm 2009 - 2012)'],
    ['STT', 'Họ và tên VĐV', 'Năm sinh', 'Giới tính', 'Số CCCD', 'Hạng cân Đối kháng', 'Ghi chú'],
    ['1', 'Nguyễn Quốc Bảo', '2010', 'Nam', '070210001122', 'Đối kháng Nam >45-48kg', ''],
    ['2. Nội dung Quyền quy định (Sinh năm 2009 - 2020)'],
    ['STT', 'Họ và tên VĐV', 'Năm sinh', 'Giới tính', 'Số CCCD', 'Bài Quyền quy định', 'Ghi chú'],
    ['1', 'Lê Thị Thu Hà', '2014', 'Nữ', '070314002233', 'Thái Sơn Côn (Nữ)', ''],
    ['3. Nội dung Quyền tự chọn (Ghi rõ tên bài)'],
    ['STT', 'Nhóm Quyền tự chọn', 'Họ và tên VĐV', 'Năm sinh', 'Giới tính', 'Số CCCD', 'Tên bài tự chọn'],
    ['1', 'Binh khí ngắn tự chọn (Nam)', 'Phạm Gia Huy', '2012', 'Nam', '070212003344', 'Lão Hổ Thượng Sơn Đao'],
    ['4. Nội dung Đối luyện và Đồng đội'],
    ['STT', 'Họ và tên VĐV', 'Năm sinh', 'Giới tính', 'Số CCCD', 'Nội dung thi đấu', 'Đồng đội'],
    ['1', 'Đặng Minh Khôi', '2013', 'Nam', '070213004455', 'Bài quyền đồng đội 27 động tác (5 VĐV/đội)', 'Đội 1'],
  ];

  const parsed = parseMultiTableAthleteRoster(rows);
  assert.equal(parsed.donVi, 'CLB Võ Cổ Truyền Khu Phố Tân Minh');
  assert.equal(parsed.truongDoan, 'Nguyễn Văn Tuấn');
  assert.equal(parsed.hlv, 'Võ Sư Lê Hùng');
  assert.equal(parsed.sdt, '0984724131');
  assert.equal(parsed.athletes.length, 4);
  assert.equal(parsed.athletes[0].name, 'Nguyễn Quốc Bảo');
  assert.equal(parsed.athletes[0].eventType, 'Đối kháng');
  assert.equal(parsed.athletes[1].name, 'Lê Thị Thu Hà');
  assert.equal(parsed.athletes[1].eventType, 'Quyền quy định');
  assert.equal(parsed.athletes[2].name, 'Phạm Gia Huy');
  assert.equal(parsed.athletes[2].eventType, 'Quyền tự chọn');
  assert.equal(parsed.athletes[2].partner.includes('Lão Hổ Thượng Sơn Đao'), true);
  assert.equal(parsed.athletes[3].name, 'Đặng Minh Khôi');
  assert.equal(parsed.athletes[3].eventType, 'Đối luyện & Đồng đội');
});
