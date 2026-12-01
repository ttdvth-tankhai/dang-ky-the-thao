import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const rules = require('../js/rules.js');

test('detectSportAssets classifies Vietnamese sports with relative paths', () => {
  const tkd = rules.detectSportAssets('Taekwondo (Đối Kháng & Poomsae Quyền)');
  assert.equal(tkd.cat, 'VO_THUAT');
  assert.equal(tkd.photo.startsWith('assets/images/'), true);

  const soccer = rules.detectSportAssets('Bóng Đá Mini Sân 5');
  assert.equal(soccer.cat, 'BONG');
  assert.equal(soccer.photo, 'assets/images/bong_da_mini_san_5_1796098496865.jpg');
});

test('VO_CO_TRUYEN_2026_EVENTS has exact 21 official events', () => {
  const e = rules.VO_CO_TRUYEN_2026_EVENTS;
  const total =
    e.DOI_KHANG.Nam.length + e.DOI_KHANG['Nữ'].length +
    e.QUYEN_QUY_DINH.Nam.length + e.QUYEN_QUY_DINH['Nữ'].length +
    e.QUYEN_TU_CHON.Nam.length + e.QUYEN_TU_CHON['Nữ'].length +
    e.DOI_LUYEN_DONG_DOI.length;
  assert.equal(total, 21);
});

test('validateVoCoTruyenRoster checks age bands and 2-event cap', () => {
  const ok = rules.validateVoCoTruyenRoster([
    { name: 'Trần Minh Quân', yob: 2010, eventType: 'Đối kháng', event: 'Đối kháng Nam >45-48kg' },
    { name: 'Trần Minh Quân', yob: 2010, eventType: 'Quyền quy định', event: 'Hùng Kê Quyền (Nam)' }
  ]);
  assert.equal(ok.valid, true);

  const bad = rules.validateVoCoTruyenRoster([
    { name: 'Bé Nhỏ', yob: 2016, eventType: 'Đối kháng', event: 'Đối kháng Nam >42-45kg' }
  ]);
  assert.equal(bad.valid, false);
});

test('generateLocalQrSvgDataUri produces valid SVG data URI offline', () => {
  const uri = rules.generateLocalQrSvgDataUri('DK-BD5-001');
  assert.equal(uri.startsWith('data:image/svg+xml;utf8,'), true);
  assert.equal(uri.includes('%3Csvg'), true);
});

test('Vietnam dd/mm/yyyy date formatting and parsing helpers work cleanly', () => {
  assert.equal(rules.formatDateDDMMYYYY('2026-12-30T23:59'), '30/12/2026');
  assert.equal(rules.formatDateTimeDDMMYYYY('2026-12-01T07:30'), '01/12/2026 07:30');
  assert.equal(rules.parseVietnamDateTimeToIso('30/12/2026 23:59'), '2026-12-30T23:59');
  assert.equal(rules.parseVietnamDateTimeToIso('1/2/2026'), '2026-02-01T23:59');
  assert.equal(rules.parseVietnamDateTimeToIso('31/02/2026 10:00'), null);
});
