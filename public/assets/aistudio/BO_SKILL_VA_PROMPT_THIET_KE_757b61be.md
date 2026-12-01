# BỘ SKILL, QUY CHUẨN XÂY DỰNG CODE & KHO PROMPT UX/UI — CỔNG ĐĂNG KÝ THI ĐẤU THỂ THAO

> Tài liệu đóng gói toàn bộ quy trình phát triển, quy chuẩn thiết kế giao diện (Design System), quy tắc nghiệp vụ thể thao/hành chính Việt Nam, bộ bóc tách dữ liệu và **13 Lucian UX/UI Prompts nguyên bản** dùng để xây dựng và bảo trì hệ thống **Cổng Đăng Ký Thi Đấu Thể Thao Phường Tân Khai**.

---

## MỤC LỤC NHANH
1. [Phần 1: Hệ thống Quy chuẩn, Kiến trúc Code & Skill Dự án](#phần-1-hệ-thống-quy-chuẩn-kiến-trúc-code--skill-dự-án)
   - [1.1. Ngăn xếp công nghệ (Tech Stack Single-File)](#11-ngăn-xếp-công-nghệ-tech-stack-single-file)
   - [1.2. Hệ màu & Typography (Athletic Pine Design System)](#12-hệ-màu--typography-athletic-pine-design-system)
   - [1.3. Quy tắc UX/UI & Chống Pop-up Trình Duyệt](#13-quy-tắc-uxui--chống-pop-up-trình-duyệt)
   - [1.4. Quy chuẩn Văn bản Hành chính & PDF (Nghị định 30/2020/NĐ-CP)](#14-quy-chuẩn-văn-bản-hành-chính--pdf-nghị-định-302020nđ-cp)
   - [1.5. Nghiệp vụ Môn thi đấu & Điều lệ Võ Cổ Truyền Tân Khai 2026](#15-nghiệp-vụ-môn-thi-đấu--điều-lệ-võ-cổ-truyền-tân-khai-2026)
   - [1.6. Skill Bóc tách File Excel/CSV/Text Đa Bảng](#16-skill-bóc-tách-file-excelcsvtext-đa-bảng)
   - [1.7. Checklist Kiểm thử & Triển khai (Verification Loop)](#17-checklist-kiểm-thử--triển-khai-verification-loop)
2. [Phần 2: Kho 13 UX/UI Prompts Nguyên Bản (Lucian UX/UI)](#phần-2-kho-13-uxui-prompts-nguyên-bản-lucian-uxui)
3. [Phần 3: Master Prompt Tái Sử Dụng Nhanh Cho Các Dự Án Mới](#phần-3-master-prompt-tái-sử-dụng-nhanh-cho-các-dự-án-mới)

---

## PHẦN 1: HỆ THỐNG QUY CHUẨN, KIẾN TRÚC CODE & SKILL DỰ ÁN

### 1.1. Ngăn xếp công nghệ (Tech Stack Single-File)
- **Kiến trúc:** Single-File Web Application (`index.html`) chạy ngay không cần backend phức tạp, triển khai trực tiếp qua **GitHub Pages**.
- **Giao diện:** HTML5 + Tailwind CSS + Lucian UX/UI CSS variables (`--ux-*` & `.uNNN` scoped classes).
- **Xử lý bảng tính tại trình duyệt:** `SheetJS` (`xlsx.full.min.js` lưu cục bộ trong repo để đảm bảo chạy ổn định 100% không phụ thuộc CDN ngoài).
- **Xuất PDF & In ấn:** `html2pdf.js` + stylesheet `@media print` chuyên biệt cho khổ A4.
- **Lưu trữ & Đồng bộ 3 lớp:**
  1. `localStorage` (`STORAGE_KEY_CONFIG`, `STORAGE_KEY_REGS`) để thao tác tức thì.
  2. File cấu hình tĩnh `tournaments/<slug>.json` + `tournaments/tournaments-list.json` ghi trực tiếp lên GitHub qua **GitHub REST API** (PAT).
  3. **Google Apps Script Web App (`google_apps_script.js`)** đồng bộ hồ sơ đăng ký về Google Sheets trên Google Drive theo từng giải/môn.

### 1.2. Hệ màu & Typography (Athletic Pine Design System)
- **Bảng màu chủ đạo:**
  - Nền chính đậm (Hero / Header / Card BTC): `#06301a` (Athletic Pine) và `#041f11` (Deep Pine).
  - Điểm nhấn hành động (Neon Accent): `#8be33a` (Lime Neon) trên nền tối.
  - Nút kêu gọi chính (CTA): `#ea580c` (Burnt Orange) & `#06301a`.
  - Nền trang sáng: `#f8faf8`, Card phụ: `#f4f7f5`, Viền chuẩn: `#d6e0d8`, Chữ chính: `#0e1f14`, Chữ phụ: `#6b7f72`.
  - Trạng thái: Mở (`#10b981` / emerald), Đang thi đấu (`#e11d48` / rose), Khóa (`zinc`), Cảnh báo (`#d97706` / amber).
- **Typography & Bố cục:**
  - Font: `'Be Vietnam Pro'` (hỗ trợ dấu tiếng Việt rõ nét, cân đối).
  - Tiêu đề giải đấu dùng `clamp()` tự co giãn mượt theo số dòng và kích thước màn hình (`adjustTournamentTitleFontSize()`).
  - Các tab, pill, badge và nút bấm luôn giữ `white-space: nowrap` để chữ không bị gãy xuống dòng lộn xộn.
  - Khung Thời gian, Khai mạc, Địa điểm trên Hero phải đủ lớn, tương phản rõ và dễ đọc trên cả desktop lẫn mobile.
  - Logo cổng: dùng file ảnh tròn trong suốt (`logo_portal.png`) căn giữa gọn gàng.

### 1.3. Quy tắc UX/UI & Chống Pop-up Trình Duyệt
1. **Tuyệt đối không dùng `window.alert()`, `window.confirm()`, `window.prompt()`** vì hộp thoại gốc của trình duyệt xuất hiện trên đỉnh màn hình rất xấu và chặn luồng thao tác:
   - *Thông báo thường / Lỗi:* Dùng **In-App Toast (`showToast`)** trượt mượt ở góc phải màn hình.
   - *Nhập liệu nhanh / Xác nhận (Thêm giải mới, Đổi tên sân, Lý do từ chối, Kết thúc đăng ký...):* Dùng **In-App Modal (`#uxActionModal`)** kết hợp nút biến hình **Lucian #438** (thu gọn → xoay → dấu tích xanh).
   - *Thao tác Xóa (Xóa giải, Xóa môn, Xóa hồ sơ, Xóa sân, Xóa dòng VĐV):* Xóa tức thì kèm thanh **Hoàn tác 5 giây (`#470`)** có vòng tròn SVG đếm ngược ở cuối màn hình; di chuột vào thanh sẽ tạm dừng đếm.
2. **Xác thực Ban Tổ Chức (BTC):**
   - Dùng duy nhất mã xác nhận 4 chữ số **`2444`** thiết kế theo chuẩn **Lucian #406**.
   - Gõ hoặc dán đủ 4 số hệ thống tự kiểm tra; nếu sai thì rung đỏ và **tự động xóa sạch cả 4 ô**, đưa con trỏ về ô đầu (không bắt người dùng xóa từng ô).
3. **Hỗ trợ Accessibility & Reduced Motion:**
   - Luôn tôn trọng `@media (prefers-reduced-motion: reduce)` và hỗ trợ bàn phím (`Esc` để đóng modal, `Backspace`, `ArrowLeft/Right`).

### 1.4. Quy chuẩn Văn bản Hành chính & PDF (Nghị định 30/2020/NĐ-CP)
- Áp dụng cho phiếu xuất lịch thi đấu, biên bản điểm danh và phiếu tiếp nhận hồ sơ in A4:
  - Phông chữ: **Times New Roman** (trong tài liệu hành chính xuất ra), cỡ chữ chuẩn 13pt–14pt, tiêu đề bảng biểu to rõ ràng.
  - Quốc hiệu & Tiêu ngữ căn phải (`CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM` / `Độc lập - Tự do - Hạnh phúc`), Cơ quan ban hành căn trái (`UBND PHƯỜNG TÂN KHAI` / `BAN TỔ CHỨC GIẢI`).
  - Có phần ngày tháng địa danh, chữ ký xác nhận đơn vị chủ quản / BTC (`Ký tên, đóng dấu`).
  - Lịch thi đấu sau khi bốc thăm luôn sắp xếp **tuần tự từ Trận 1 đến Trận cuối cùng**, rõ ràng thời gian và sân đấu.

### 1.5. Nghiệp vụ Môn thi đấu & Điều lệ Võ Cổ Truyền Tân Khai 2026
- **Nguyên tắc tinh gọn:** Bỏ toàn bộ môn demo dư thừa; giữ **Bóng Đá Mini Sân 5** (`BONG_DA_5`) cùng **Các Môn Võ** (`VO_CO_TRUYEN`, `TAEKWONDO`, `VOVINAM`, `KARATE`).
- **Quy chuẩn Giải Võ thuật cổ truyền thanh thiếu niên phường Tân Khai năm 2026 (21 nội dung):**
  - **Hạn chót đăng ký:** `15/12/2026`; Cân & bốc thăm: `07h30 ngày 17/12/2026`; Thi đấu: `19–20/12/2026` tại **Đình Thần Tân Khai, KP. Tân Minh**.
  - **Độ tuổi:** Đối kháng từ 14–17 tuổi (sinh năm `2009–2012`); Quyền / Đối luyện / Đồng đội từ 06–17 tuổi (sinh năm `2009–2020`).
  - **Giới hạn:** Tối đa 01 VĐV/đơn vị cho 01 hạng cân đối kháng hoặc 01 nội dung quyền; mỗi VĐV tối đa 02 nội dung trong toàn giải.
  - **4 Nhóm nội dung (21 nội dung):**
    1. *Đối kháng (6 hạng cân):* Nam (`>42–45kg`, `>45–48kg`, `>48–51kg`); Nữ (`>45–48kg`, `>48–51kg`, `>51–54kg`).
    2. *Quyền quy định (6 nội dung):* `Hùng Kê Quyền`, `Thái Sơn Côn`, `Thanh Long Độc Kiếm` (Nam/Nữ).
    3. *Quyền tự chọn (6 nội dung — ghi rõ tên bài):* `Quyền tay không`, `Binh khí ngắn`, `Binh khí dài` (Nam/Nữ).
    4. *Đối luyện & Đồng đội (3 nội dung):* `Tay không - Tay không` (2–4 VĐV), `Tay không - Binh khí` (2–4 VĐV), `Bài quyền đồng đội 27 động tác` (5 VĐV/đội).
  - **Mẫu in & File mẫu Excel:** Chia đúng 4 bảng theo mẫu BTC, kèm thông tin **Trưởng đoàn** và **Huấn luyện viên (HLV)**.

### 1.6. Skill Bóc tách File Excel/CSV/Text Đa Bảng
- Cho phép các đoàn kéo thả hoặc chọn file `.xlsx`, `.xls`, `.csv`, `.txt` qua dropzone **Lucian #432**:
  - Tự động đọc thông tin đầu file: `Đơn vị`, `Trưởng đoàn`, `Huấn luyện viên`, `Số điện thoại`.
  - Hỗ trợ **nhiều bảng tiêu đề nối tiếp trong cùng 1 sheet** (nhận diện ranh giới mục `1. Nội dung Đối kháng`, `2. Nội dung Quyền quy định`, `3. Nội dung Quyền tự chọn`, `4. Nội dung Đối luyện và Đồng đội`).
  - Tự động chuẩn hóa cột Họ tên, Năm sinh, Giới tính, CCCD, Hạng cân/Bài quyền (tránh nhầm từ khóa `"tự chọn"` có chứa `"họ"` khi dò cột Họ tên!).
  - Sau khi bóc tách, điền thẳng vào bảng Bước 2 để VĐV/Trưởng đoàn kiểm tra lại trước khi gửi.

### 1.7. Checklist Kiểm thử & Triển khai (Verification Loop)
Trước khi commit và đẩy lên `GitHub Pages`, luôn thực hiện đủ 4 bước kiểm tra:
1. **Kiểm tra cấu trúc HTML:** Đảm bảo không có thẻ `<div>` đóng thừa/thiếu làm vỡ cây DOM.
2. **Kiểm tra Pop-up:** Đảm bảo `0` lời gọi `confirm()` / `prompt()` native còn sót.
3. **Kiểm tra cú pháp JavaScript:** Chạy `node --check` trên toàn bộ khối `<script>`.
4. **Kiểm thử trình duyệt thực tế (Headless Edge / Browser):** Xác nhận 0 lỗi JS lúc tải trang (`window.onerror`), kiểm tra bộ lọc môn, kiểm tra bóc tách mẫu 4 bảng và kiểm tra giao diện các modal.

---

## PHẦN 2: KHO 13 UX/UI PROMPTS NGUYÊN BẢN (LUCIAN UX/UI)

Dưới đây là toàn văn hướng dẫn và mã nguồn gốc của 13 thành phần UX/UI bạn đã cung cấp để dùng lại cho mọi tính năng hoặc dự án khác.

### 1. #406 — Verification Code (Khung nhập mã xác nhận)
- **File gốc:** `Verification code.txt`
- **Trạng thái áp dụng trong dự án:** Đang dùng cho hộp xác thực mã BTC `2444` (chỉnh thành 4 ô, tự xóa sạch khi nhập sai).

<details>
<summary>Xem hướng dẫn tích hợp & mã nguồn đầy đủ (Verification code.txt)</summary>

#### Hướng dẫn tích hợp chuẩn (Prompt Instructions)
```text
[Element] Verification code (406, Sign-in & Sign-up)
[What it does] A six-box verification code input. Digits pop into their boxes and the cursor moves on; pasting fills them all at once. A wrong code shakes the boxes and clears them; the right one draws the six boxes together into a single check.
[How to use it] Try any wrong digits, then type or paste 482915

Please add the UI element below to my project.

[Check first]
1. Find out the project’s framework (React, Next, Vue, Svelte, plain HTML, etc.), styling approach (CSS modules, Tailwind, global CSS) and existing theming approach (data-theme, a dark class, CSS variables).
2. Locate the file and any existing element at the insertion point first, and report where that element is used.

[How to apply]
3. Add it as a new component at the insertion point. If there is a replacement target, replace that element with the one below.
4. Keep existing data, props, event handlers, form values and accessibility attributes (labels, aria, keyboard support) as they are.
5. Port the structure, shapes and motion values (durations, curves, delays) of the code below as they are. Convert it into components and state for the framework, but do not guess a new design.
6. Map the --ux-* color tokens below to the project’s existing theme variables. Keep both the light and dark values and check both themes.
7. Keep styles inside this element’s class (.uNNN) and do not change global CSS or global scripts. Make sure the class names do not clash with existing ones.
8. Replace the sample copy and sample data with the project’s real data. Do not bring over gallery-only screens or demo code. Keep the one-line license comment at the top of the new component file.
9. Check that the feature and its final states still work with prefers-reduced-motion turned on.

[Report when done]
10. List the files you changed, behavior that differs from the old element, what you checked (both themes, mobile width, keyboard) and anything you could not check.

[Insertion point] Write the page or component name here
[Replacement target] Write the file path or component name of the existing element, or "none"
```

#### Mã nguồn gốc (HTML / CSS / JS)
```html
<!-- Lucian UX/UI Prompt #406 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#406 -->
<style>
:root{
  color-scheme:light;
  --ux-page:#F4F2EE;
  --ux-surface:#FFFFFF;
  --ux-surface-2:#F5F3EF;
  --ux-surface-3:#EAE7E1;
  --ux-ink:#16151B;
  --ux-ink-2:#57535F;
  --ux-ink-3:#8E8A97;
  --ux-line:rgba(22,21,27,.09);
  --ux-line-2:rgba(22,21,27,.17);
  --ux-accent:#6A57F2;
  --ux-accent-2:#2F8FE0;
  --ux-accent-soft:rgba(106,87,242,.12);
  --ux-accent-ink:#FFFFFF;
  --ux-mint:#119C72;
  --ux-warn:#D6731E;
  --ux-danger:#D93A55;
  --ux-glass:rgba(255,255,255,.58);
  --ux-glass-line:rgba(255,255,255,.85);
  --ux-shadow:rgba(40,30,80,.14);
  --ux-shadow-strong:rgba(40,30,80,.3);
  --ux-grad:linear-gradient(120deg,#7B61FF,#3D8BFF 55%,#1FB89A);
  --ux-ease:cubic-bezier(.2,.8,.2,1);
  --ux-spring:cubic-bezier(.34,1.45,.64,1);
}
@media (prefers-color-scheme:dark){
  :root:not([data-theme="light"]){
    color-scheme:dark;
    --ux-page:#07080D;
    --ux-surface:#13141C;
    --ux-surface-2:#1A1B25;
    --ux-surface-3:#252632;
    --ux-ink:#F4F0E8;
    --ux-ink-2:rgba(244,240,232,.68);
    --ux-ink-3:rgba(244,240,232,.42);
    --ux-line:rgba(255,255,255,.08);
    --ux-line-2:rgba(255,255,255,.16);
    --ux-accent:#B7A4FF;
    --ux-accent-2:#7DB4FF;
    --ux-accent-soft:rgba(183,164,255,.15);
    --ux-accent-ink:#0B0C12;
    --ux-mint:#7EE8C0;
    --ux-warn:#FFB26B;
    --ux-danger:#FF7D8C;
    --ux-glass:rgba(255,255,255,.07);
    --ux-glass-line:rgba(255,255,255,.18);
    --ux-shadow:rgba(0,0,0,.45);
    --ux-shadow-strong:rgba(0,0,0,.72);
    --ux-grad:linear-gradient(120deg,#B7A4FF,#7DB4FF 55%,#A5F2D3);
  }
}
:root[data-theme="dark"]{
  color-scheme:dark;
  --ux-page:#07080D;
  --ux-surface:#13141C;
  --ux-surface-2:#1A1B25;
  --ux-surface-3:#252632;
  --ux-ink:#F4F0E8;
  --ux-ink-2:rgba(244,240,232,.68);
  --ux-ink-3:rgba(244,240,232,.42);
  --ux-line:rgba(255,255,255,.08);
  --ux-line-2:rgba(255,255,255,.16);
  --ux-accent:#B7A4FF;
  --ux-accent-2:#7DB4FF;
  --ux-accent-soft:rgba(183,164,255,.15);
  --ux-accent-ink:#0B0C12;
  --ux-mint:#7EE8C0;
  --ux-warn:#FFB26B;
  --ux-danger:#FF7D8C;
  --ux-glass:rgba(255,255,255,.07);
  --ux-glass-line:rgba(255,255,255,.18);
  --ux-shadow:rgba(0,0,0,.45);
  --ux-shadow-strong:rgba(0,0,0,.72);
  --ux-grad:linear-gradient(120deg,#B7A4FF,#7DB4FF 55%,#A5F2D3);
}

.ux,.ux *,.ux *::before,.ux *::after{box-sizing:border-box}
.ux{
  font-family:"Pretendard Variable",Pretendard,-apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Segoe UI",Roboto,"Noto Sans KR",sans-serif;
  color:var(--ux-ink);-webkit-font-smoothing:antialiased;letter-spacing:-.01em;
  -webkit-tap-highlight-color:transparent;
  word-break:keep-all;overflow-wrap:break-word;
}

:where(.ux) :is(button,input,textarea,select){font:inherit;color:inherit}
:where(.ux) button{cursor:pointer}
.ux :focus-visible{outline:2px solid var(--ux-accent);outline-offset:3px}
.ux [hidden]{display:none!important}

@media (prefers-reduced-motion:reduce){
  .ux,.ux *,.ux *::before,.ux *::after{
    animation-duration:.001ms!important;animation-iteration-count:1!important;
    transition-duration:.001ms!important;scroll-behavior:auto!important;
  }
}
</style>

<style>
.u406{position:relative;width:340px;height:300px;display:grid;place-items:center}
.u406-row{position:relative;display:grid;grid-template-columns:repeat(6,42px);gap:8px}
.u406-row.is-shake{animation:u406-shake .45s cubic-bezier(.36,.07,.19,.97)}
@keyframes u406-shake{15%{transform:translateX(-8px)}35%{transform:translateX(7px)}55%{transform:translateX(-4px)}75%{transform:translateX(2px)}}
.u406-b{position:relative;width:42px;height:54px;border-radius:12px;background:var(--ux-surface);box-shadow:inset 0 0 0 1px var(--ux-line-2);transition:box-shadow .2s,background .3s,transform .55s var(--ux-spring),opacity .3s;transition-delay:0s,0s,calc(var(--d,0) * 35ms),calc(var(--d,0) * 35ms)}
.u406-b:hover{box-shadow:inset 0 0 0 1px var(--ux-ink-3)}
.u406-b.is-fill{box-shadow:inset 0 0 0 1px var(--ux-ink-3)}
.u406-b.is-cur{box-shadow:inset 0 0 0 1.5px var(--ux-accent),0 0 0 4px var(--ux-accent-soft)}
.u406-in{position:absolute;inset:0;width:100%;height:100%;padding:0;border:0;border-radius:12px;background:none;text-align:center;font-size:22px;color:transparent;caret-color:var(--ux-accent);outline:none}
.u406 .u406-in:focus-visible{outline:none}
.u406-g{position:absolute;inset:0;display:grid;place-items:center;font-size:22px;font-weight:600;font-variant-numeric:tabular-nums;color:var(--ux-ink);pointer-events:none}
.u406-g.is-pop{animation:u406-pop .45s var(--ux-spring)}
@keyframes u406-pop{from{opacity:0;transform:translateY(10px) scale(.4)}}
.u406-row.is-err .u406-b{box-shadow:inset 0 0 0 1px var(--ux-danger);background:color-mix(in srgb,var(--ux-danger) 7%,var(--ux-surface))}
.u406-row.is-busy .u406-b{animation:u406-wave .8s var(--ux-ease) infinite;animation-delay:calc(var(--i) * 70ms)}
@keyframes u406-wave{40%{transform:translateY(-4px)}}
.u406-row.is-merge .u406-b{transform:translateX(var(--mx)) scale(.35);opacity:0;background:var(--ux-mint);box-shadow:none}
.u406-row.is-merge .u406-g{opacity:0;transition:opacity .15s}
.u406-ck{position:absolute;left:50%;top:50%;width:60px;height:60px;margin:-30px 0 0 -30px;opacity:0;transform:scale(.2);pointer-events:none;transition:transform .6s var(--ux-spring) .18s,opacity .2s .18s}
.u406-ck circle{fill:var(--ux-mint)}
.u406-ck path{fill:none;stroke:#FFFFFF;stroke:light-dark(#FFFFFF,#0B0C12);stroke-width:3.4;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:32;stroke-dashoffset:32;transition:stroke-dashoffset .45s var(--ux-ease) .45s}
.u406-row.is-merge+.u406-ck{opacity:1;transform:none}
.u406-row.is-merge+.u406-ck path{stroke-dashoffset:0}
.u406-wrap{position:relative}
.u406-live{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
</style>
<div class="ux u406">
  <div class="u406-wrap">
    <div class="u406-row" role="group" aria-label="6-digit code"></div>
    <svg class="u406-ck" viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="30" r="30"/><path d="M18 30.5l8 8L42.5 22"/></svg>
  </div>
  <p class="u406-live" role="status"></p>
</div>

<script>
(function () {
  var root = document.currentScript.previousElementSibling;
  var rm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var T = { digit: function (k) { return 'Digit ' + k; }, wrong: 'That code didn’t match', ok: 'Verified' };
  var CODE = '482915';
  var row = root.querySelector('.u406-row'), live = root.querySelector('.u406-live');
  var vals = ['', '', '', '', '', ''], busy = false, gen = 0;
  var bs = [], ins = [], gs = [];
  for (var k = 0; k < 6; k++) {
    var b = document.createElement('div');
    b.className = 'u406-b'; b.style.setProperty('--i', k);
    b.style.setProperty('--mx', ((2.5 - k) * 50) + 'px');
    b.style.setProperty('--d', Math.abs(2.5 - k) * 2);
    b.innerHTML = '<input class="u406-in" inputmode="numeric" pattern="[0-9]*" autocomplete="' + (k ? 'off' : 'one-time-code') + '"><span class="u406-g" aria-hidden="true"></span>';
    b.querySelector('input').setAttribute('aria-label', T.digit(k + 1));
    row.appendChild(b); bs.push(b); ins.push(b.querySelector('input')); gs.push(b.querySelector('.u406-g'));
  }
  function later(fn, ms) { var g = gen; setTimeout(function () { if (root.isConnected && g === gen) fn(); }, ms); }
  function render(popAt) {
    ins.forEach(function (d, j) {
      d.value = vals[j]; bs[j].classList.toggle('is-fill', !!vals[j]);
      if (gs[j].textContent !== vals[j]) {
        gs[j].textContent = vals[j];
        if (vals[j] && popAt && popAt.indexOf(j) >= 0) { gs[j].classList.remove('is-pop'); void gs[j].offsetWidth; gs[j].classList.add('is-pop'); }
      }
    });
  }
  function cur(j) {
    bs.forEach(function (b, n) { b.classList.toggle('is-cur', n === j); });
    if (j >= 0 && ins[j]) ins[j].focus({ preventScroll: true });
  }
  function fill(i, text) {
    var ds = String(text).replace(/\D/g, '').split('');
    if (!ds.length) return;
    if (ds.length >= 6) i = 0;
    var changed = [];
    ds.forEach(function (c, j) { if (i + j < 6) { vals[i + j] = c; changed.push(i + j); } });
    row.classList.remove('is-err');
    render(changed);
    var next = vals.indexOf('');
    if (next < 0) { cur(-1); ins[5].blur(); check(); } else cur(Math.max(next, Math.min(5, i + ds.length)));
  }
  function check() {
    busy = true; row.classList.add('is-busy');
    later(function () {
      row.classList.remove('is-busy');
      if (vals.join('') === CODE) {
        row.classList.add('is-merge'); live.textContent = T.ok;
        later(function () {
          vals = ['', '', '', '', '', '']; render();
          row.classList.remove('is-merge'); busy = false;
        }, rm ? 1200 : 2200);
        return;
      }
      row.classList.add('is-err'); live.textContent = T.wrong;
      row.classList.remove('is-shake'); void row.offsetWidth; row.classList.add('is-shake');
      later(function () { vals = ['', '', '', '', '', '']; render(); row.classList.remove('is-err'); busy = false; cur(0); }, rm ? 300 : 700);
    }, rm ? 200 : 700);
  }
  ins.forEach(function (d, i) {
    d.addEventListener('focus', function () { bs.forEach(function (b, n) { b.classList.toggle('is-cur', n === i); }); });
    d.addEventListener('blur', function () { bs[i].classList.remove('is-cur'); });
    d.addEventListener('pointerdown', function () { if (!busy) bs.forEach(function (b, n) { b.classList.toggle('is-cur', n === i); }); });
    d.addEventListener('input', function () {
      if (busy) { render(); return; }
      var v = d.value.replace(/\D/g, ''), old = vals[i];
      if (!v) { vals[i] = ''; render(); return; }
      var add = v;
      if (old && v.length > 1) add = v.indexOf(old) === 0 ? v.slice(old.length) : v.slice(0, v.length - old.length) || v;
      fill(i, add);
    });
    d.addEventListener('paste', function (e) {
      var t = e.clipboardData && e.clipboardData.getData('text');
      if (!t) return;
      e.preventDefault();
      if (!busy) fill(i, t);
    });
    d.addEventListener('keydown', function (e) {
      if (busy) return;
      if (e.key === 'Backspace') {
        e.preventDefault();
        if (vals[i]) { vals[i] = ''; render(); cur(i); } else if (i > 0) { vals[i - 1] = ''; render(); cur(i - 1); }
      } else if (e.key === 'ArrowLeft' && i > 0) { e.preventDefault(); cur(i - 1); }
      else if (e.key === 'ArrowRight' && i < 5) { e.preventDefault(); cur(i + 1); }
    });
  });
})();
</script>
```

[Note] If the lucian-uxui skill is installed, Claude Code can bring in the same element by number: "/lucian-uxui add element #406".

</details>

---

### 2. #432 — File Upload (Kéo thả tải file lên)
- **File gốc:** `File upload.txt`
- **Trạng thái áp dụng trong dự án:** Đang dùng cho khung nạp danh sách VĐV bằng file Excel/CSV/TXT tại Bước 2.

<details>
<summary>Xem hướng dẫn tích hợp & mã nguồn đầy đủ (File upload.txt)</summary>

#### Hướng dẫn tích hợp chuẩn (Prompt Instructions)
```text
[Element] File upload (432, Inputs & Search)
[What it does] A drop zone for files. Drag one over and the border comes alive; let go and a document drops in from above and settles. A ring around it fills as it uploads, and when it’s full a green check pops out.
[How to use it] Drag a file in, or click to choose one

Please add the UI element below to my project.

[Check first]
1. Find out the project’s framework (React, Next, Vue, Svelte, plain HTML, etc.), styling approach (CSS modules, Tailwind, global CSS) and existing theming approach (data-theme, a dark class, CSS variables).
2. Locate the file and any existing element at the insertion point first, and report where that element is used.

[How to apply]
3. Add it as a new component at the insertion point. If there is a replacement target, replace that element with the one below.
4. Keep existing data, props, event handlers, form values and accessibility attributes (labels, aria, keyboard support) as they are.
5. Port the structure, shapes and motion values (durations, curves, delays) of the code below as they are. Convert it into components and state for the framework, but do not guess a new design.
6. Map the --ux-* color tokens below to the project’s existing theme variables. Keep both the light and dark values and check both themes.
7. Keep styles inside this element’s class (.uNNN) and do not change global CSS or global scripts. Make sure the class names do not clash with existing ones.
8. Replace the sample copy and sample data with the project’s real data. Do not bring over gallery-only screens or demo code. Keep the one-line license comment at the top of the new component file.
9. Check that the feature and its final states still work with prefers-reduced-motion turned on.

[Report when done]
10. List the files you changed, behavior that differs from the old element, what you checked (both themes, mobile width, keyboard) and anything you could not check.

[Insertion point] Write the page or component name here
[Replacement target] Write the file path or component name of the existing element, or "none"
```

#### Mã nguồn gốc (HTML / CSS / JS)
```html
<!-- Lucian UX/UI Prompt #432 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#432 -->
<style>
:root{
  color-scheme:light;
  --ux-page:#F4F2EE;
  --ux-surface:#FFFFFF;
  --ux-surface-2:#F5F3EF;
  --ux-surface-3:#EAE7E1;
  --ux-ink:#16151B;
  --ux-ink-2:#57535F;
  --ux-ink-3:#8E8A97;
  --ux-line:rgba(22,21,27,.09);
  --ux-line-2:rgba(22,21,27,.17);
  --ux-accent:#6A57F2;
  --ux-accent-2:#2F8FE0;
  --ux-accent-soft:rgba(106,87,242,.12);
  --ux-accent-ink:#FFFFFF;
  --ux-mint:#119C72;
  --ux-warn:#D6731E;
  --ux-danger:#D93A55;
  --ux-glass:rgba(255,255,255,.58);
  --ux-glass-line:rgba(255,255,255,.85);
  --ux-shadow:rgba(40,30,80,.14);
  --ux-shadow-strong:rgba(40,30,80,.3);
  --ux-grad:linear-gradient(120deg,#7B61FF,#3D8BFF 55%,#1FB89A);
  --ux-ease:cubic-bezier(.2,.8,.2,1);
  --ux-spring:cubic-bezier(.34,1.45,.64,1);
}
@media (prefers-color-scheme:dark){
  :root:not([data-theme="light"]){
    color-scheme:dark;
    --ux-page:#07080D;
    --ux-surface:#13141C;
    --ux-surface-2:#1A1B25;
    --ux-surface-3:#252632;
    --ux-ink:#F4F0E8;
    --ux-ink-2:rgba(244,240,232,.68);
    --ux-ink-3:rgba(244,240,232,.42);
    --ux-line:rgba(255,255,255,.08);
    --ux-line-2:rgba(255,255,255,.16);
    --ux-accent:#B7A4FF;
    --ux-accent-2:#7DB4FF;
    --ux-accent-soft:rgba(183,164,255,.15);
    --ux-accent-ink:#0B0C12;
    --ux-mint:#7EE8C0;
    --ux-warn:#FFB26B;
    --ux-danger:#FF7D8C;
    --ux-glass:rgba(255,255,255,.07);
    --ux-glass-line:rgba(255,255,255,.18);
    --ux-shadow:rgba(0,0,0,.45);
    --ux-shadow-strong:rgba(0,0,0,.72);
    --ux-grad:linear-gradient(120deg,#B7A4FF,#7DB4FF 55%,#A5F2D3);
  }
}
:root[data-theme="dark"]{
  color-scheme:dark;
  --ux-page:#07080D;
  --ux-surface:#13141C;
  --ux-surface-2:#1A1B25;
  --ux-surface-3:#252632;
  --ux-ink:#F4F0E8;
  --ux-ink-2:rgba(244,240,232,.68);
  --ux-ink-3:rgba(244,240,232,.42);
  --ux-line:rgba(255,255,255,.08);
  --ux-line-2:rgba(255,255,255,.16);
  --ux-accent:#B7A4FF;
  --ux-accent-2:#7DB4FF;
  --ux-accent-soft:rgba(183,164,255,.15);
  --ux-accent-ink:#0B0C12;
  --ux-mint:#7EE8C0;
  --ux-warn:#FFB26B;
  --ux-danger:#FF7D8C;
  --ux-glass:rgba(255,255,255,.07);
  --ux-glass-line:rgba(255,255,255,.18);
  --ux-shadow:rgba(0,0,0,.45);
  --ux-shadow-strong:rgba(0,0,0,.72);
  --ux-grad:linear-gradient(120deg,#B7A4FF,#7DB4FF 55%,#A5F2D3);
}

.ux,.ux *,.ux *::before,.ux *::after{box-sizing:border-box}
.ux{
  font-family:"Pretendard Variable",Pretendard,-apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Segoe UI",Roboto,"Noto Sans KR",sans-serif;
  color:var(--ux-ink);-webkit-font-smoothing:antialiased;letter-spacing:-.01em;
  -webkit-tap-highlight-color:transparent;
  word-break:keep-all;overflow-wrap:break-word;
}

:where(.ux) :is(button,input,textarea,select){font:inherit;color:inherit}
:where(.ux) button{cursor:pointer}
.ux :focus-visible{outline:2px solid var(--ux-accent);outline-offset:3px}
.ux [hidden]{display:none!important}

@media (prefers-reduced-motion:reduce){
  .ux,.ux *,.ux *::before,.ux *::after{
    animation-duration:.001ms!important;animation-iteration-count:1!important;
    transition-duration:.001ms!important;scroll-behavior:auto!important;
  }
}
</style>

<style>
.u432{position:relative;width:340px;height:300px;display:grid;place-items:center}
.u432-dz{position:relative;width:280px;height:228px;border-radius:22px;display:grid;place-items:center;background:color-mix(in srgb,var(--ux-ink) 2.5%,transparent);cursor:pointer;transform:scale(var(--k,1));transition:background-color .25s var(--ux-ease),transform .5s cubic-bezier(.3,1.5,.5,1)}
.u432-dz::before{content:"";position:absolute;inset:0;border-radius:inherit;border:1.5px dashed var(--ux-line-2);transition:border-color .25s var(--ux-ease)}
.u432-dz:hover::before{border-color:color-mix(in srgb,var(--ux-ink) 30%,transparent)}
.u432.is-drag .u432-dz{--k:1.03;background:var(--ux-accent-soft)}
.u432.is-drag .u432-dz::before{border-style:solid;border-color:var(--ux-accent)}
.u432 .u432-dz:focus-visible{outline:2px solid var(--ux-accent);outline-offset:3px}
.u432-idle,.u432-up{grid-area:1/1;display:flex;flex-direction:column;align-items:center;text-align:center}
.u432-idle{transition:opacity .25s var(--ux-ease),transform .45s cubic-bezier(.3,1.5,.5,1)}
.u432.is-up .u432-idle{opacity:0;transform:scale(.85);pointer-events:none}
.u432-ar{width:58px;height:58px;margin-bottom:14px;border-radius:18px;display:grid;place-items:center;background:var(--ux-surface);background:light-dark(var(--ux-surface),var(--ux-surface-2));box-shadow:0 0 0 1px var(--ux-line),0 10px 22px -12px var(--ux-shadow-strong);color:var(--ux-ink-2);animation:u432-bob 2.6s ease-in-out infinite;transition:color .2s,transform .4s cubic-bezier(.3,1.6,.5,1)}
.u432-ar svg{width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
@keyframes u432-bob{50%{transform:translateY(-5px)}}
.u432.is-drag .u432-ar{color:var(--ux-accent);animation:none;transform:translateY(-8px) scale(1.08)}
.u432-idle b{font-size:14.5px;font-weight:650;letter-spacing:-.015em}
.u432-idle b+b{display:none;color:var(--ux-accent)}
.u432.is-drag .u432-idle b:first-of-type{display:none}
.u432.is-drag .u432-idle b+b{display:block}
.u432-idle small{margin-top:5px;font-size:12px;color:var(--ux-ink-3)}
.u432-br{padding:0;border:0;background:none;font-weight:650;color:var(--ux-accent);text-decoration:underline;text-underline-offset:3px;text-decoration-color:color-mix(in srgb,var(--ux-accent) 40%,transparent)}
.u432-up{opacity:0;pointer-events:none}
.u432.is-up .u432-up{opacity:1}
.u432.is-out .u432-up{opacity:0;transform:translateY(10px) scale(.94);transition:opacity .3s var(--ux-ease),transform .35s var(--ux-ease)}
.u432-st{position:relative;width:112px;height:112px;display:grid;place-items:center}
.u432-ring{position:absolute;inset:0;width:112px;height:112px;transform:rotate(-90deg)}
.u432-ring circle{fill:none;stroke-width:4;stroke-linecap:round}
.u432-ring .tk{stroke:var(--ux-line)}
.u432-ring .pg{stroke:var(--ux-accent);stroke-dasharray:289;stroke-dashoffset:289;transition:stroke .3s var(--ux-ease)}
.u432.is-done .u432-ring .pg{stroke:var(--ux-mint)}
.u432-doc{width:50px;height:62px;overflow:visible}
.u432.is-up .u432-doc{animation:u432-drop .75s cubic-bezier(.3,1.2,.5,1) both}
@keyframes u432-drop{0%{transform:translateY(-150px) rotate(-14deg);opacity:0}45%{transform:translateY(4px) rotate(2deg) scale(1.06,.9);opacity:1}65%{transform:translateY(-3px) scale(.98,1.03)}100%{transform:none}}
.u432-doc .pp{fill:var(--ux-surface);fill:light-dark(var(--ux-surface),var(--ux-surface-3));stroke:var(--ux-line-2);stroke-width:1.4}
.u432-doc .fd{fill:var(--ux-surface-3);fill:light-dark(var(--ux-surface-3),var(--ux-line-2))}
.u432-doc .ln{fill:var(--ux-line-2)}
.u432-doc .tg{fill:var(--c,#E5484D)}
.u432-doc text{font:800 8.5px/1 system-ui,sans-serif;fill:#fff;letter-spacing:.02em}
.u432-ok{position:absolute;right:18px;bottom:16px;width:28px;height:28px;border-radius:50%;display:grid;place-items:center;background:var(--ux-mint);color:var(--ux-surface);box-shadow:0 0 0 3px var(--ux-surface),0 6px 14px -6px var(--ux-mint);opacity:0;transform:scale(.2)}
.u432-ok svg{width:15px;height:15px;fill:none;stroke:currentColor;stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
.u432.is-done .u432-ok{opacity:1;transform:none;transition:opacity .15s,transform .55s cubic-bezier(.3,1.9,.5,1)}
.u432-nm{margin-top:12px;font-size:13px;font-weight:600;font-variant-numeric:tabular-nums;max-width:240px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.u432-nm small{font-weight:500;color:var(--ux-ink-3)}
.u432.is-err .u432-nm small{color:var(--ux-danger)}
.u432-file{position:absolute;width:1px;height:1px;opacity:0;pointer-events:none}
.u432-live{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
</style>
<div class="ux u432">
  <div class="u432-dz" tabindex="0" role="button" aria-label="Upload a file">
    <div class="u432-idle">
      <span class="u432-ar" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 16V5M7 9.5 12 4.5l5 5"/><path d="M5 15v2.5A2.5 2.5 0 0 0 7.5 20h9a2.5 2.5 0 0 0 2.5-2.5V15"/></svg></span>
      <b>Drop a file here</b><b aria-hidden="true">Let go to upload</b>
      <small>or <button type="button" class="u432-br" tabindex="-1">browse</button> · up to 10 MB</small>
    </div>
    <div class="u432-up" aria-hidden="true">
      <div class="u432-st">
        <svg class="u432-ring" viewBox="0 0 100 100"><circle class="tk" cx="50" cy="50" r="46"/><circle class="pg" cx="50" cy="50" r="46"/></svg>
        <svg class="u432-doc" viewBox="0 0 50 62"><path class="pp" d="M6 1h26l15 15v39a6 6 0 0 1-6 6H6a6 6 0 0 1-6-6V7a6 6 0 0 1 6-6z"/><path class="fd" d="M32 1v10a5 5 0 0 0 5 5h10z"/><rect class="ln" x="9" y="22" width="24" height="3" rx="1.5"/><rect class="ln" x="9" y="29" width="30" height="3" rx="1.5"/><rect class="tg" x="-4" y="40" width="28" height="14" rx="3.5"/><text x="10" y="50" text-anchor="middle">PDF</text></svg>
        <span class="u432-ok"><svg viewBox="0 0 24 24"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg></span>
      </div>
      <p class="u432-nm"></p>
    </div>
    <input class="u432-file" type="file" tabindex="-1" aria-hidden="true">
  </div>
  <p class="u432-live" role="status"></p>
</div>

<script>
(function () {
  var root = document.currentScript.previousElementSibling;
  var q = function (s) { return root.querySelector(s); };
  var dz = q('.u432-dz'), ring = q('.u432-ring .pg'), nm = q('.u432-nm'), tag = q('.u432-doc .tg'), tagT = q('.u432-doc text'), file = q('.u432-file'), live = q('.u432-live');
  var rm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var T = { ok: 'Uploaded', big: 'Over 10 MB' };
  var COL = { pdf: '#E5484D', png: '#8E4EC6', jpg: '#0090FF', jpeg: '#0090FF', doc: '#2B63D9', docx: '#2B63D9', zip: '#C27A12' };
  var busy = false, raf = 0, timers = [];
  function later(fn, ms) { timers.push(setTimeout(function () { if (root.isConnected) fn(); }, ms)); }
  function size(b) { return b < 1048576 ? Math.max(1, Math.round(b / 1024)) + 'KB' : (b / 1048576).toFixed(1) + 'MB'; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function upload(f) {
    if (busy || !f) return;
    busy = true;
    var ext = (/\.([a-z0-9]+)$/i.exec(f.name) || [, 'file'])[1].toLowerCase();
    tag.style.setProperty('--c', COL[ext] || '#6B7280');
    tagT.textContent = ext.slice(0, 4).toUpperCase();
    root.classList.remove('is-done', 'is-out', 'is-err', 'is-drag');
    root.classList.add('is-up');
    ring.style.strokeDashoffset = 289;
    var tooBig = f.size > 10485760;
    nm.innerHTML = esc(f.name) + ' <small>· 0%</small>';
    var t0 = performance.now() + (rm ? 0 : 450), dur = rm ? 300 : 1500;
    cancelAnimationFrame(raf);
    (function step(now) {
      if (!root.isConnected) return;
      var k = Math.max(0, Math.min(1, (now - t0) / dur)), e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
      if (tooBig) e = Math.min(e, .18);
      ring.style.strokeDashoffset = (289 * (1 - e)).toFixed(1);
      nm.querySelector('small').textContent = '· ' + Math.round(e * 100) + '%';
      if (k < 1) { raf = requestAnimationFrame(step); return; }
      if (tooBig) { root.classList.add('is-err'); nm.querySelector('small').textContent = '· ' + T.big; live.textContent = T.big; }
      else { root.classList.add('is-done'); nm.querySelector('small').textContent = '· ' + size(f.size); live.textContent = f.name + ' ' + T.ok; }
      later(function () {
        root.classList.add('is-out');
        later(function () { root.classList.remove('is-up', 'is-done', 'is-out', 'is-err'); busy = false; }, 350);
      }, rm ? 900 : 1700);
    })(performance.now());
  }
  dz.addEventListener('click', function (e) { if (!busy && e.target !== file) file.click(); });
  dz.addEventListener('keydown', function (e) { if ((e.key === 'Enter' || e.key === ' ') && !busy) { e.preventDefault(); file.click(); } });
  file.addEventListener('change', function () { upload(file.files[0]); file.value = ''; });
  var depth = 0;
  dz.addEventListener('dragenter', function (e) { e.preventDefault(); depth++; if (!busy) root.classList.add('is-drag'); });
  dz.addEventListener('dragover', function (e) { e.preventDefault(); if (e.dataTransfer) e.dataTransfer.dropEffect = 'copy'; });
  dz.addEventListener('dragleave', function () { depth = Math.max(0, depth - 1); if (!depth) root.classList.remove('is-drag'); });
  dz.addEventListener('drop', function (e) { e.preventDefault(); depth = 0; root.classList.remove('is-drag'); if (e.dataTransfer && e.dataTransfer.files.length) upload(e.dataTransfer.files[0]); });
})();
</script>
```

[Note] If the lucian-uxui skill is installed, Claude Code can bring in the same element by number: "/lucian-uxui add element #432".

</details>

---

### 3. #438 — Loading to Done Button (Nút xác nhận biến hình)
- **File gốc:** `Loading to done button.txt`
- **Trạng thái áp dụng trong dự án:** Đang dùng cho các hộp thoại hành động trong trang (`#uxActionModal`).

<details>
<summary>Xem hướng dẫn tích hợp & mã nguồn đầy đủ (Loading to done button.txt)</summary>

#### Hướng dẫn tích hợp chuẩn (Prompt Instructions)
```text
[Element] Loading to done button (438, Loading & Progress)
[What it does] Press Publish and the button squishes, its label fades as it shrinks into a circle and starts to spin. When it’s done, a check draws itself inside a mint circle, then the button stretches back to full width and the label returns.
[How to use it] Press the button

Please add the UI element below to my project.

[Check first]
1. Find out the project’s framework (React, Next, Vue, Svelte, plain HTML, etc.), styling approach (CSS modules, Tailwind, global CSS) and existing theming approach (data-theme, a dark class, CSS variables).
2. Locate the file and any existing element at the insertion point first, and report where that element is used.

[How to apply]
3. Add it as a new component at the insertion point. If there is a replacement target, replace that element with the one below.
4. Keep existing data, props, event handlers, form values and accessibility attributes (labels, aria, keyboard support) as they are.
5. Port the structure, shapes and motion values (durations, curves, delays) of the code below as they are. Convert it into components and state for the framework, but do not guess a new design.
6. Map the --ux-* color tokens below to the project’s existing theme variables. Keep both the light and dark values and check both themes.
7. Keep styles inside this element’s class (.uNNN) and do not change global CSS or global scripts. Make sure the class names do not clash with existing ones.
8. Replace the sample copy and sample data with the project’s real data. Do not bring over gallery-only screens or demo code. Keep the one-line license comment at the top of the new component file.
9. Check that the feature and its final states still work with prefers-reduced-motion turned on.

[Report when done]
10. List the files you changed, behavior that differs from the old element, what you checked (both themes, mobile width, keyboard) and anything you could not check.

[Insertion point] Write the page or component name here
[Replacement target] Write the file path or component name of the existing element, or "none"
```

#### Mã nguồn gốc (HTML / CSS / JS)
```html
<!-- Lucian UX/UI Prompt #438 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#438 -->
<style>
:root{
  color-scheme:light;
  --ux-page:#F4F2EE;
  --ux-surface:#FFFFFF;
  --ux-surface-2:#F5F3EF;
  --ux-surface-3:#EAE7E1;
  --ux-ink:#16151B;
  --ux-ink-2:#57535F;
  --ux-ink-3:#8E8A97;
  --ux-line:rgba(22,21,27,.09);
  --ux-line-2:rgba(22,21,27,.17);
  --ux-accent:#6A57F2;
  --ux-accent-2:#2F8FE0;
  --ux-accent-soft:rgba(106,87,242,.12);
  --ux-accent-ink:#FFFFFF;
  --ux-mint:#119C72;
  --ux-warn:#D6731E;
  --ux-danger:#D93A55;
  --ux-glass:rgba(255,255,255,.58);
  --ux-glass-line:rgba(255,255,255,.85);
  --ux-shadow:rgba(40,30,80,.14);
  --ux-shadow-strong:rgba(40,30,80,.3);
  --ux-grad:linear-gradient(120deg,#7B61FF,#3D8BFF 55%,#1FB89A);
  --ux-ease:cubic-bezier(.2,.8,.2,1);
  --ux-spring:cubic-bezier(.34,1.45,.64,1);
}
@media (prefers-color-scheme:dark){
  :root:not([data-theme="light"]){
    color-scheme:dark;
    --ux-page:#07080D;
    --ux-surface:#13141C;
    --ux-surface-2:#1A1B25;
    --ux-surface-3:#252632;
    --ux-ink:#F4F0E8;
    --ux-ink-2:rgba(244,240,232,.68);
    --ux-ink-3:rgba(244,240,232,.42);
    --ux-line:rgba(255,255,255,.08);
    --ux-line-2:rgba(255,255,255,.16);
    --ux-accent:#B7A4FF;
    --ux-accent-2:#7DB4FF;
    --ux-accent-soft:rgba(183,164,255,.15);
    --ux-accent-ink:#0B0C12;
    --ux-mint:#7EE8C0;
    --ux-warn:#FFB26B;
    --ux-danger:#FF7D8C;
    --ux-glass:rgba(255,255,255,.07);
    --ux-glass-line:rgba(255,255,255,.18);
    --ux-shadow:rgba(0,0,0,.45);
    --ux-shadow-strong:rgba(0,0,0,.72);
    --ux-grad:linear-gradient(120deg,#B7A4FF,#7DB4FF 55%,#A5F2D3);
  }
}
:root[data-theme="dark"]{
  color-scheme:dark;
  --ux-page:#07080D;
  --ux-surface:#13141C;
  --ux-surface-2:#1A1B25;
  --ux-surface-3:#252632;
  --ux-ink:#F4F0E8;
  --ux-ink-2:rgba(244,240,232,.68);
  --ux-ink-3:rgba(244,240,232,.42);
  --ux-line:rgba(255,255,255,.08);
  --ux-line-2:rgba(255,255,255,.16);
  --ux-accent:#B7A4FF;
  --ux-accent-2:#7DB4FF;
  --ux-accent-soft:rgba(183,164,255,.15);
  --ux-accent-ink:#0B0C12;
  --ux-mint:#7EE8C0;
  --ux-warn:#FFB26B;
  --ux-danger:#FF7D8C;
  --ux-glass:rgba(255,255,255,.07);
  --ux-glass-line:rgba(255,255,255,.18);
  --ux-shadow:rgba(0,0,0,.45);
  --ux-shadow-strong:rgba(0,0,0,.72);
  --ux-grad:linear-gradient(120deg,#B7A4FF,#7DB4FF 55%,#A5F2D3);
}

.ux,.ux *,.ux *::before,.ux *::after{box-sizing:border-box}
.ux{
  font-family:"Pretendard Variable",Pretendard,-apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Segoe UI",Roboto,"Noto Sans KR",sans-serif;
  color:var(--ux-ink);-webkit-font-smoothing:antialiased;letter-spacing:-.01em;
  -webkit-tap-highlight-color:transparent;
  word-break:keep-all;overflow-wrap:break-word;
}

:where(.ux) :is(button,input,textarea,select){font:inherit;color:inherit}
:where(.ux) button{cursor:pointer}
.ux :focus-visible{outline:2px solid var(--ux-accent);outline-offset:3px}
.ux [hidden]{display:none!important}

@media (prefers-reduced-motion:reduce){
  .ux,.ux *,.ux *::before,.ux *::after{
    animation-duration:.001ms!important;animation-iteration-count:1!important;
    transition-duration:.001ms!important;scroll-behavior:auto!important;
  }
}
</style>

<style>
.u438{position:relative;width:340px;height:300px;display:grid;place-items:center}
.u438-b{--w:auto;position:relative;width:var(--w);height:48px;padding:0;border:0;border-radius:24px;background:var(--ux-accent);color:var(--ux-accent-ink);font-size:15px;font-weight:650;letter-spacing:-.01em;box-shadow:0 1px 0 rgba(255,255,255,.2) inset,0 10px 24px -12px var(--ux-accent),0 2px 4px -2px var(--ux-shadow);cursor:pointer;transform:scale(var(--k,1));transition:width .46s cubic-bezier(.65,0,.35,1),background-color .35s var(--ux-ease),box-shadow .3s var(--ux-ease),transform .5s cubic-bezier(.34,1.7,.5,1)}
.u438-b:hover{--k:1.02}
.u438-b.is-down{--k:.93;transition:width .46s cubic-bezier(.65,0,.35,1),background-color .35s var(--ux-ease),box-shadow .3s var(--ux-ease),transform .12s var(--ux-ease)}
.u438-b.is-grow{transition:width .62s cubic-bezier(.34,1.32,.5,1),background-color .35s var(--ux-ease),box-shadow .3s var(--ux-ease),transform .5s cubic-bezier(.34,1.7,.5,1)}
.u438 .u438-b:focus-visible{outline:2px solid var(--ux-accent);outline-offset:4px}
.u438-l{display:block;padding:0 30px;white-space:nowrap;transition:opacity .22s var(--ux-ease),filter .22s var(--ux-ease),transform .3s var(--ux-ease)}
.u438-b[data-s="busy"] .u438-l,.u438-b[data-s="ok"] .u438-l{opacity:0;filter:blur(4px);transform:scale(.9)}
.u438-b[data-s="idle"].is-grow .u438-l{transition-delay:.16s}
.u438-sp,.u438-ck{position:absolute;left:50%;top:50%;width:22px;height:22px;margin:-11px 0 0 -11px;opacity:0;transform:scale(.4);transition:opacity .2s var(--ux-ease),transform .4s cubic-bezier(.34,1.6,.5,1);pointer-events:none}
.u438-sp{border-radius:50%;border:2.5px solid color-mix(in srgb,currentColor 28%,transparent);border-top-color:currentColor;animation:u438-spin .75s linear infinite}
@keyframes u438-spin{to{rotate:360deg}}
.u438-b[data-s="busy"] .u438-sp{opacity:1;transform:none;transition-delay:.22s}
.u438-ck{fill:none;stroke:currentColor;stroke-width:2.8;stroke-linecap:round;stroke-linejoin:round}
.u438-ck path{stroke-dasharray:20;stroke-dashoffset:20;transition:stroke-dashoffset .38s var(--ux-ease) .12s}
.u438-b[data-s="ok"]{background:var(--ux-mint);box-shadow:0 1px 0 rgba(255,255,255,.2) inset,0 10px 24px -12px var(--ux-mint),0 2px 4px -2px var(--ux-shadow);animation:u438-pop .5s cubic-bezier(.34,1.7,.5,1)}
@keyframes u438-pop{40%{transform:scale(1.12)}}
.u438-b[data-s="ok"] .u438-ck{opacity:1;transform:none}
.u438-b[data-s="ok"] .u438-ck path{stroke-dashoffset:0}
.u438-ring{position:absolute;inset:0;border-radius:inherit;box-shadow:0 0 0 2px var(--ux-mint);opacity:0;pointer-events:none}
.u438-b[data-s="ok"] .u438-ring{animation:u438-ring .7s var(--ux-ease) .1s}
@keyframes u438-ring{0%{opacity:.7;transform:scale(1)}100%{opacity:0;transform:scale(1.7)}}
.u438-live{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
</style>
<div class="ux u438">
  <button type="button" class="u438-b" data-s="idle"><span class="u438-l">Publish</span><i class="u438-sp" aria-hidden="true"></i><svg class="u438-ck" viewBox="0 0 24 24" aria-hidden="true"><path d="m5.5 12.5 4.5 4.5 8.5-9.5"/></svg><i class="u438-ring" aria-hidden="true"></i></button>
  <p class="u438-live" role="status"></p>
</div>

<script>
(function () {
  var root = document.currentScript.previousElementSibling;
  var b = root.querySelector('.u438-b'), lbl = root.querySelector('.u438-l'), live = root.querySelector('.u438-live');
  var rm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var T = { busy: 'Publishing', ok: 'Published' };
  var full = 0, t1 = 0, t2 = 0, t3 = 0;
  function measure() {
    if (b.dataset.s !== 'idle') return;
    b.style.setProperty('--w', 'auto');
    var w = lbl.getBoundingClientRect().width / (root.getBoundingClientRect().width / root.offsetWidth || 1);
    if (!w) { full = 0; return; }
    full = Math.ceil(w);
    b.style.setProperty('--w', full + 'px');
  }
  function set(s) {
    b.dataset.s = s;
    if (s === 'busy') { b.setAttribute('aria-busy', 'true'); b.setAttribute('aria-disabled', 'true'); }
    else b.removeAttribute('aria-busy');
    if (s === 'idle') b.removeAttribute('aria-disabled');
  }
  b.addEventListener('pointerdown', function (e) { if (e.button === 0 && b.dataset.s === 'idle') b.classList.add('is-down'); });
  ['pointerup', 'pointerleave', 'pointercancel'].forEach(function (t) { b.addEventListener(t, function () { b.classList.remove('is-down'); }); });
  b.addEventListener('click', function () {
    if (b.dataset.s !== 'idle') return;
    if (!full) measure();
    b.classList.remove('is-down', 'is-grow');
    set('busy');
    b.style.setProperty('--w', '48px');
    live.textContent = T.busy;
    clearTimeout(t1); clearTimeout(t2); clearTimeout(t3);
    t1 = setTimeout(function () {
      if (!root.isConnected) return;
      set('ok');
      live.textContent = T.ok;
      t2 = setTimeout(function () {
        if (!root.isConnected) return;
        b.classList.add('is-grow');
        set('idle');
        b.style.setProperty('--w', full + 'px');
        t3 = setTimeout(function () { if (root.isConnected) b.classList.remove('is-grow'); }, rm ? 0 : 700);
      }, rm ? 600 : 1000);
    }, rm ? 400 : 1350);
  });
  measure();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (root.isConnected) measure(); });
})();
</script>
```

[Note] If the lucian-uxui skill is installed, Claude Code can bring in the same element by number: "/lucian-uxui add element #438".

</details>

---

### 4. #470 — Undo Button (Hoàn tác 5 giây với vòng tròn đếm ngược)
- **File gốc:** `Undo button.txt`
- **Trạng thái áp dụng trong dự án:** Đang dùng khi xóa giải, xóa môn, xóa hồ sơ, xóa sân hoặc xóa dòng VĐV.

<details>
<summary>Xem hướng dẫn tích hợp & mã nguồn đầy đủ (Undo button.txt)</summary>

#### Hướng dẫn tích hợp chuẩn (Prompt Instructions)
```text
[Element] Undo button (470, Buttons)
[What it does] Press a trash button in the file list and that row slides aside and disappears while the rows below glide up. At the same moment an “Undo” pill springs up at the bottom, its ring shrinking over five seconds as a number counts down. Press it and the row bounces back into place; leave it and the pill drops away as the delete becomes final. Hovering the pill pauses the timer.
[How to use it] Delete a row with the trash button, then press Undo

Please add the UI element below to my project.

[Check first]
1. Find out the project’s framework (React, Next, Vue, Svelte, plain HTML, etc.), styling approach (CSS modules, Tailwind, global CSS) and existing theming approach (data-theme, a dark class, CSS variables).
2. Locate the file and any existing element at the insertion point first, and report where that element is used.

[How to apply]
3. Add it as a new component at the insertion point. If there is a replacement target, replace that element with the one below.
4. Keep existing data, props, event handlers, form values and accessibility attributes (labels, aria, keyboard support) as they are.
5. Port the structure, shapes and motion values (durations, curves, delays) of the code below as they are. Convert it into components and state for the framework, but do not guess a new design.
6. Map the --ux-* color tokens below to the project’s existing theme variables. Keep both the light and dark values and check both themes.
7. Keep styles inside this element’s class (.uNNN) and do not change global CSS or global scripts. Make sure the class names do not clash with existing ones.
8. Replace the sample copy and sample data with the project’s real data. Do not bring over gallery-only screens or demo code. Keep the one-line license comment at the top of the new component file.
9. Check that the feature and its final states still work with prefers-reduced-motion turned on.

[Report when done]
10. List the files you changed, behavior that differs from the old element, what you checked (both themes, mobile width, keyboard) and anything you could not check.

[Insertion point] Write the page or component name here
[Replacement target] Write the file path or component name of the existing element, or "none"
```

#### Mã nguồn gốc (HTML / CSS / JS)
```html
<!-- Lucian UX/UI Prompt #470 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#470 -->
<style>
:root{
  color-scheme:light;
  --ux-page:#F4F2EE;
  --ux-surface:#FFFFFF;
  --ux-surface-2:#F5F3EF;
  --ux-surface-3:#EAE7E1;
  --ux-ink:#16151B;
  --ux-ink-2:#57535F;
  --ux-ink-3:#8E8A97;
  --ux-line:rgba(22,21,27,.09);
  --ux-line-2:rgba(22,21,27,.17);
  --ux-accent:#6A57F2;
  --ux-accent-2:#2F8FE0;
  --ux-accent-soft:rgba(106,87,242,.12);
  --ux-accent-ink:#FFFFFF;
  --ux-mint:#119C72;
  --ux-warn:#D6731E;
  --ux-danger:#D93A55;
  --ux-glass:rgba(255,255,255,.58);
  --ux-glass-line:rgba(255,255,255,.85);
  --ux-shadow:rgba(40,30,80,.14);
  --ux-shadow-strong:rgba(40,30,80,.3);
  --ux-grad:linear-gradient(120deg,#7B61FF,#3D8BFF 55%,#1FB89A);
  --ux-ease:cubic-bezier(.2,.8,.2,1);
  --ux-spring:cubic-bezier(.34,1.45,.64,1);
}
@media (prefers-color-scheme:dark){
  :root:not([data-theme="light"]){
    color-scheme:dark;
    --ux-page:#07080D;
    --ux-surface:#13141C;
    --ux-surface-2:#1A1B25;
    --ux-surface-3:#252632;
    --ux-ink:#F4F0E8;
    --ux-ink-2:rgba(244,240,232,.68);
    --ux-ink-3:rgba(244,240,232,.42);
    --ux-line:rgba(255,255,255,.08);
    --ux-line-2:rgba(255,255,255,.16);
    --ux-accent:#B7A4FF;
    --ux-accent-2:#7DB4FF;
    --ux-accent-soft:rgba(183,164,255,.15);
    --ux-accent-ink:#0B0C12;
    --ux-mint:#7EE8C0;
    --ux-warn:#FFB26B;
    --ux-danger:#FF7D8C;
    --ux-glass:rgba(255,255,255,.07);
    --ux-glass-line:rgba(255,255,255,.18);
    --ux-shadow:rgba(0,0,0,.45);
    --ux-shadow-strong:rgba(0,0,0,.72);
    --ux-grad:linear-gradient(120deg,#B7A4FF,#7DB4FF 55%,#A5F2D3);
  }
}
:root[data-theme="dark"]{
  color-scheme:dark;
  --ux-page:#07080D;
  --ux-surface:#13141C;
  --ux-surface-2:#1A1B25;
  --ux-surface-3:#252632;
  --ux-ink:#F4F0E8;
  --ux-ink-2:rgba(244,240,232,.68);
  --ux-ink-3:rgba(244,240,232,.42);
  --ux-line:rgba(255,255,255,.08);
  --ux-line-2:rgba(255,255,255,.16);
  --ux-accent:#B7A4FF;
  --ux-accent-2:#7DB4FF;
  --ux-accent-soft:rgba(183,164,255,.15);
  --ux-accent-ink:#0B0C12;
  --ux-mint:#7EE8C0;
  --ux-warn:#FFB26B;
  --ux-danger:#FF7D8C;
  --ux-glass:rgba(255,255,255,.07);
  --ux-glass-line:rgba(255,255,255,.18);
  --ux-shadow:rgba(0,0,0,.45);
  --ux-shadow-strong:rgba(0,0,0,.72);
  --ux-grad:linear-gradient(120deg,#B7A4FF,#7DB4FF 55%,#A5F2D3);
}

.ux,.ux *,.ux *::before,.ux *::after{box-sizing:border-box}
.ux{
  font-family:"Pretendard Variable",Pretendard,-apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Segoe UI",Roboto,"Noto Sans KR",sans-serif;
  color:var(--ux-ink);-webkit-font-smoothing:antialiased;letter-spacing:-.01em;
  -webkit-tap-highlight-color:transparent;
  word-break:keep-all;overflow-wrap:break-word;
}

:where(.ux) :is(button,input,textarea,select){font:inherit;color:inherit}
:where(.ux) button{cursor:pointer}
.ux :focus-visible{outline:2px solid var(--ux-accent);outline-offset:3px}
.ux [hidden]{display:none!important}

@media (prefers-reduced-motion:reduce){
  .ux,.ux *,.ux *::before,.ux *::after{
    animation-duration:.001ms!important;animation-iteration-count:1!important;
    transition-duration:.001ms!important;scroll-behavior:auto!important;
  }
}
</style>

<style>
.u470{position:relative;width:340px;height:300px;display:flex;flex-direction:column;align-items:center;padding-top:42px}
.u470-cd{width:284px;padding:6px;border-radius:20px;background:var(--ux-surface);background:light-dark(#FFFFFF,var(--ux-surface-2));box-shadow:0 0 0 1px var(--ux-line),0 22px 44px -24px var(--ux-shadow-strong),0 2px 6px -2px var(--ux-shadow)}
.u470-ls{margin:0;padding:0;list-style:none}
.u470-r{display:grid;grid-template-rows:1fr;transition:grid-template-rows .42s cubic-bezier(.65,0,.35,1) .12s}
.u470-r>div{min-height:0;overflow:hidden}
.u470-in{position:relative;display:flex;align-items:center;gap:11px;height:56px;padding:0 6px 0 9px;border-radius:14px;transition:transform .32s var(--ux-ease),opacity .22s var(--ux-ease),background-color .2s}
.u470-in:hover{background:var(--ux-surface-2)}
.u470-r+.u470-r .u470-in::before{content:"";position:absolute;left:52px;right:10px;top:0;height:1px;background:var(--ux-line)}
.u470-r.is-gone{grid-template-rows:0fr}
.u470-r.is-gone .u470-in{transform:translateX(-46px) scale(.96);opacity:0}
.u470-r.is-back{transition:grid-template-rows .4s cubic-bezier(.2,.8,.2,1)}
.u470-r.is-back .u470-in{transition:transform .62s cubic-bezier(.34,1.56,.64,1) .08s,opacity .3s var(--ux-ease) .08s,background-color .2s}
.u470-ic{flex:none;position:relative;width:32px;height:38px;border-radius:7px 11px 7px 7px;display:grid;place-items:end center;padding-bottom:6px;font-style:normal;font-size:8.5px;font-weight:800;letter-spacing:.03em;color:#FFFFFF;background:var(--u470-c)}
.u470-ic::before{content:"";position:absolute;right:0;top:0;width:10px;height:10px;border-radius:0 11px 0 4px;background:rgba(255,255,255,.35)}
.u470-tx{flex:1;min-width:0}
.u470-tx b{display:block;font-size:13.5px;font-weight:620;letter-spacing:-.01em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.u470-tx small{display:block;margin-top:2px;font-size:11.5px;color:var(--ux-ink-3);white-space:nowrap}
.u470-del{flex:none;width:34px;height:34px;padding:0;border:0;border-radius:10px;display:grid;place-items:center;background:none;color:var(--ux-ink-3);transition:background-color .2s,color .2s,transform .35s var(--ux-spring)}
.u470-del:hover{background:color-mix(in srgb,var(--ux-danger) 12%,transparent);color:var(--ux-danger)}
.u470-del:active{transform:scale(.88)}
.u470 .u470-del:focus-visible{outline:2px solid var(--ux-accent);outline-offset:1px}
.u470-del svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;overflow:visible}
.u470-del .lid{transform-origin:17px 6.5px;transition:transform .35s cubic-bezier(.34,1.8,.5,1)}
.u470-del:hover .lid{transform:translateY(-1.5px) rotate(14deg)}
.u470-em{display:grid;grid-template-rows:0fr;transition:grid-template-rows .4s var(--ux-ease)}
.u470-em>p{min-height:0;overflow:hidden;margin:0;text-align:center;font-size:13px;color:var(--ux-ink-3)}
.u470-em.is-on{grid-template-rows:1fr}
.u470-em.is-on>p{padding:18px 0}
.u470-undo{position:absolute;left:50%;bottom:26px;display:flex;align-items:center;gap:9px;height:42px;padding:0 18px 0 10px;border:0;border-radius:21px;background:var(--ux-ink);color:var(--ux-surface);font-size:13.5px;font-weight:650;white-space:nowrap;box-shadow:0 14px 30px -12px var(--ux-shadow-strong),0 2px 6px -2px var(--ux-shadow);transform:translate(-50%,22px) scale(.86);opacity:0;visibility:hidden;transition:transform .45s var(--ux-ease),opacity .25s var(--ux-ease),visibility 0s .45s}
.u470-undo.is-on{transform:translate(-50%,0) scale(var(--u470-k,1));opacity:1;visibility:visible;transition:transform .55s cubic-bezier(.34,1.56,.64,1),opacity .2s var(--ux-ease),visibility 0s}
.u470-undo.is-on:hover{--u470-k:1.04}
.u470-undo.is-on:active{--u470-k:.94;transition-duration:.12s}
.u470 .u470-undo:focus-visible{outline:2px solid var(--ux-accent);outline-offset:3px}
.u470-rg{position:relative;width:24px;height:24px;display:grid;place-items:center}
.u470-rg svg{position:absolute;inset:0;width:24px;height:24px;transform:rotate(-90deg)}
.u470-rg circle{fill:none;stroke-width:2.4}
.u470-rg .bg{stroke:currentColor;opacity:.2}
.u470-rg .fg{stroke:currentColor;stroke-linecap:round}
.u470-rg b{font-size:10.5px;font-weight:750;font-variant-numeric:tabular-nums}
.u470-ar{width:15px;height:15px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round;transition:transform .5s var(--ux-spring)}
.u470-undo:hover .u470-ar{transform:rotate(-40deg)}
.u470-live{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
</style>
<div class="ux u470">
  <div class="u470-cd">
    <ul class="u470-ls" aria-label="Files">
      <li class="u470-r"><div><div class="u470-in"><i class="u470-ic" style="--u470-c:#E5484D" aria-hidden="true">PDF</i><span class="u470-tx"><b>meeting-notes-nov.pdf</b><small>2.4 MB · Yesterday</small></span><button type="button" class="u470-del" aria-label="Delete meeting-notes-nov.pdf"><svg viewBox="0 0 18 18" aria-hidden="true"><path class="lid" d="M2.5 4.5h13M7 4.5V3a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v1.5"/><path d="M4 6.5l.8 8.2a1.5 1.5 0 0 0 1.5 1.3h5.4a1.5 1.5 0 0 0 1.5-1.3L14 6.5M7.5 9v4M10.5 9v4"/></svg></button></div></div></li>
      <li class="u470-r"><div><div class="u470-in"><i class="u470-ic" style="--u470-c:#7B61FF" aria-hidden="true">FIG</i><span class="u470-tx"><b>brand-guide.fig</b><small>18 MB · 3 days ago</small></span><button type="button" class="u470-del" aria-label="Delete brand-guide.fig"><svg viewBox="0 0 18 18" aria-hidden="true"><path class="lid" d="M2.5 4.5h13M7 4.5V3a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v1.5"/><path d="M4 6.5l.8 8.2a1.5 1.5 0 0 0 1.5 1.3h5.4a1.5 1.5 0 0 0 1.5-1.3L14 6.5M7.5 9v4M10.5 9v4"/></svg></button></div></div></li>
      <li class="u470-r"><div><div class="u470-in"><i class="u470-ic" style="--u470-c:#1F9D62" aria-hidden="true">XLS</i><span class="u470-tx"><b>quote-final.xlsx</b><small>86 KB · Last week</small></span><button type="button" class="u470-del" aria-label="Delete quote-final.xlsx"><svg viewBox="0 0 18 18" aria-hidden="true"><path class="lid" d="M2.5 4.5h13M7 4.5V3a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v1.5"/><path d="M4 6.5l.8 8.2a1.5 1.5 0 0 0 1.5 1.3h5.4a1.5 1.5 0 0 0 1.5-1.3L14 6.5M7.5 9v4M10.5 9v4"/></svg></button></div></div></li>
    </ul>
    <div class="u470-em"><p>No files</p></div>
  </div>
  <button type="button" class="u470-undo" tabindex="-1" aria-hidden="true">
    <span class="u470-rg" aria-hidden="true"><svg viewBox="0 0 24 24"><circle class="bg" cx="12" cy="12" r="10"/><circle class="fg" cx="12" cy="12" r="10"/></svg><b>5</b></span>
    <span>Undo</span>
    <svg class="u470-ar" viewBox="0 0 16 16" aria-hidden="true"><path d="M4.5 3.5 2 6l2.5 2.5"/><path d="M2.5 6h7a4 4 0 0 1 0 8H7"/></svg>
  </button>
  <p class="u470-live" role="status"></p>
</div>

<script>
(function () {
  var root = document.currentScript.previousElementSibling;
  var ls = root.querySelector('.u470-ls'), em = root.querySelector('.u470-em'), undo = root.querySelector('.u470-undo'), fg = root.querySelector('.u470-rg .fg'), num = root.querySelector('.u470-rg b'), live = root.querySelector('.u470-live');
  var rm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var T = {
    del: function (n) { return n + ' deleted. You can undo for 5 seconds'; },
    back: function (n) { return n + ' restored'; }
  };
  var LIFE = 5000, C = 2 * Math.PI * 10, slot = null, raf = 0, last = 0, paused = false, backT = 0;
  function rows() { return [].slice.call(ls.querySelectorAll('.u470-r:not(.is-gone)')); }
  function nameOf(r) { return r.querySelector('.u470-tx b').textContent; }
  function empty() { em.classList.toggle('is-on', !rows().length); }
  function tick(now) {
    raf = 0;
    if (!root.isConnected || !slot) return;
    if (!paused) slot.left -= Math.min(100, now - last);
    last = now;
    var f = Math.max(0, slot.left / LIFE);
    fg.style.strokeDasharray = (C * f).toFixed(2) + ' ' + C.toFixed(2);
    num.textContent = String(Math.max(1, Math.ceil(slot.left / 1000)));
    if (slot.left <= 0) { commit(); return; }
    raf = requestAnimationFrame(tick);
  }
  function showPill(on, keyboard) {
    undo.classList.toggle('is-on', on);
    undo.tabIndex = on ? 0 : -1;
    if (on) undo.removeAttribute('aria-hidden'); else undo.setAttribute('aria-hidden', 'true');
    if (on && keyboard) undo.focus();
  }
  function commit() {
    if (!slot) return;
    var r = slot.row;
    slot = null;
    cancelAnimationFrame(raf); raf = 0;
    if (r.parentNode) r.parentNode.removeChild(r);
    showPill(false);
    empty();
  }
  ls.addEventListener('click', function (e) {
    var b = e.target.closest('.u470-del');
    if (!b) return;
    var r = b.closest('.u470-r');
    if (r.classList.contains('is-gone')) return;
    if (slot) commit();
    var keyboard = e.detail === 0;
    r.classList.remove('is-back');
    r.classList.add('is-gone');
    r.querySelector('.u470-del').tabIndex = -1;
    slot = { row: r, left: LIFE, name: nameOf(r) };
    paused = false;
    last = performance.now();
    fg.style.strokeDasharray = C.toFixed(2) + ' ' + C.toFixed(2);
    num.textContent = '5';
    showPill(true, keyboard);
    live.textContent = T.del(slot.name);
    setTimeout(empty, rm ? 0 : 400);
    raf = requestAnimationFrame(tick);
  });
  undo.addEventListener('click', function (e) {
    if (!slot) return;
    var r = slot.row, n = slot.name, keyboard = e.detail === 0;
    slot = null;
    cancelAnimationFrame(raf); raf = 0;
    clearTimeout(backT);
    r.classList.add('is-back');
    r.classList.remove('is-gone');
    var del = r.querySelector('.u470-del');
    del.tabIndex = 0;
    em.classList.remove('is-on');
    showPill(false);
    live.textContent = T.back(n);
    if (keyboard) del.focus();
    backT = setTimeout(function () { if (root.isConnected) r.classList.remove('is-back'); }, rm ? 0 : 800);
  });
  undo.addEventListener('pointerenter', function () { paused = true; });
  undo.addEventListener('pointerleave', function () { paused = false; });
  undo.addEventListener('focus', function () { paused = true; });
  undo.addEventListener('blur', function () { paused = false; });
})();
</script>
```

[Note] If the lucian-uxui skill is installed, Claude Code can bring in the same element by number: "/lucian-uxui add element #470".

</details>

---

### 5. #408 — Account Menu (Menu bật ra từ Avatar)
- **File gốc:** `Account menu.txt`
- **Trạng thái áp dụng trong dự án:** Đang dùng cho nút Avatar Ban Tổ Chức trên thanh Header.

<details>
<summary>Xem hướng dẫn tích hợp & mã nguồn đầy đủ (Account menu.txt)</summary>

#### Hướng dẫn tích hợp chuẩn (Prompt Instructions)
```text
[Element] Account menu (408, Menus & Tabs)
[What it does] Just an avatar button. Press it and the menu springs out of the avatar: a name line, Profile, Settings and Help, and a red Log out rise in one after another. Press again, hit Esc or click outside and it folds back into the avatar.
[How to use it] Open the menu from the avatar and move with the arrow keys

Please add the UI element below to my project.

[Check first]
1. Find out the project’s framework (React, Next, Vue, Svelte, plain HTML, etc.), styling approach (CSS modules, Tailwind, global CSS) and existing theming approach (data-theme, a dark class, CSS variables).
2. Locate the file and any existing element at the insertion point first, and report where that element is used.

[How to apply]
3. Add it as a new component at the insertion point. If there is a replacement target, replace that element with the one below.
4. Keep existing data, props, event handlers, form values and accessibility attributes (labels, aria, keyboard support) as they are.
5. Port the structure, shapes and motion values (durations, curves, delays) of the code below as they are. Convert it into components and state for the framework, but do not guess a new design.
6. Map the --ux-* color tokens below to the project’s existing theme variables. Keep both the light and dark values and check both themes.
7. Keep styles inside this element’s class (.uNNN) and do not change global CSS or global scripts. Make sure the class names do not clash with existing ones.
8. Replace the sample copy and sample data with the project’s real data. Do not bring over gallery-only screens or demo code. Keep the one-line license comment at the top of the new component file.
9. Check that the feature and its final states still work with prefers-reduced-motion turned on.

[Report when done]
10. List the files you changed, behavior that differs from the old element, what you checked (both themes, mobile width, keyboard) and anything you could not check.

[Insertion point] Write the page or component name here
[Replacement target] Write the file path or component name of the existing element, or "none"
```

#### Mã nguồn gốc (HTML / CSS / JS)
```html
<!-- Lucian UX/UI Prompt #408 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#408 -->
<style>
:root{
  color-scheme:light;
  --ux-page:#F4F2EE;
  --ux-surface:#FFFFFF;
  --ux-surface-2:#F5F3EF;
  --ux-surface-3:#EAE7E1;
  --ux-ink:#16151B;
  --ux-ink-2:#57535F;
  --ux-ink-3:#8E8A97;
  --ux-line:rgba(22,21,27,.09);
  --ux-line-2:rgba(22,21,27,.17);
  --ux-accent:#6A57F2;
  --ux-accent-2:#2F8FE0;
  --ux-accent-soft:rgba(106,87,242,.12);
  --ux-accent-ink:#FFFFFF;
  --ux-mint:#119C72;
  --ux-warn:#D6731E;
  --ux-danger:#D93A55;
  --ux-glass:rgba(255,255,255,.58);
  --ux-glass-line:rgba(255,255,255,.85);
  --ux-shadow:rgba(40,30,80,.14);
  --ux-shadow-strong:rgba(40,30,80,.3);
  --ux-grad:linear-gradient(120deg,#7B61FF,#3D8BFF 55%,#1FB89A);
  --ux-ease:cubic-bezier(.2,.8,.2,1);
  --ux-spring:cubic-bezier(.34,1.45,.64,1);
}
@media (prefers-color-scheme:dark){
  :root:not([data-theme="light"]){
    color-scheme:dark;
    --ux-page:#07080D;
    --ux-surface:#13141C;
    --ux-surface-2:#1A1B25;
    --ux-surface-3:#252632;
    --ux-ink:#F4F0E8;
    --ux-ink-2:rgba(244,240,232,.68);
    --ux-ink-3:rgba(244,240,232,.42);
    --ux-line:rgba(255,255,255,.08);
    --ux-line-2:rgba(255,255,255,.16);
    --ux-accent:#B7A4FF;
    --ux-accent-2:#7DB4FF;
    --ux-accent-soft:rgba(183,164,255,.15);
    --ux-accent-ink:#0B0C12;
    --ux-mint:#7EE8C0;
    --ux-warn:#FFB26B;
    --ux-danger:#FF7D8C;
    --ux-glass:rgba(255,255,255,.07);
    --ux-glass-line:rgba(255,255,255,.18);
    --ux-shadow:rgba(0,0,0,.45);
    --ux-shadow-strong:rgba(0,0,0,.72);
    --ux-grad:linear-gradient(120deg,#B7A4FF,#7DB4FF 55%,#A5F2D3);
  }
}
:root[data-theme="dark"]{
  color-scheme:dark;
  --ux-page:#07080D;
  --ux-surface:#13141C;
  --ux-surface-2:#1A1B25;
  --ux-surface-3:#252632;
  --ux-ink:#F4F0E8;
  --ux-ink-2:rgba(244,240,232,.68);
  --ux-ink-3:rgba(244,240,232,.42);
  --ux-line:rgba(255,255,255,.08);
  --ux-line-2:rgba(255,255,255,.16);
  --ux-accent:#B7A4FF;
  --ux-accent-2:#7DB4FF;
  --ux-accent-soft:rgba(183,164,255,.15);
  --ux-accent-ink:#0B0C12;
  --ux-mint:#7EE8C0;
  --ux-warn:#FFB26B;
  --ux-danger:#FF7D8C;
  --ux-glass:rgba(255,255,255,.07);
  --ux-glass-line:rgba(255,255,255,.18);
  --ux-shadow:rgba(0,0,0,.45);
  --ux-shadow-strong:rgba(0,0,0,.72);
  --ux-grad:linear-gradient(120deg,#B7A4FF,#7DB4FF 55%,#A5F2D3);
}

.ux,.ux *,.ux *::before,.ux *::after{box-sizing:border-box}
.ux{
  font-family:"Pretendard Variable",Pretendard,-apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Segoe UI",Roboto,"Noto Sans KR",sans-serif;
  color:var(--ux-ink);-webkit-font-smoothing:antialiased;letter-spacing:-.01em;
  -webkit-tap-highlight-color:transparent;
  word-break:keep-all;overflow-wrap:break-word;
}

:where(.ux) :is(button,input,textarea,select){font:inherit;color:inherit}
:where(.ux) button{cursor:pointer}
.ux :focus-visible{outline:2px solid var(--ux-accent);outline-offset:3px}
.ux [hidden]{display:none!important}

@media (prefers-reduced-motion:reduce){
  .ux,.ux *,.ux *::before,.ux *::after{
    animation-duration:.001ms!important;animation-iteration-count:1!important;
    transition-duration:.001ms!important;scroll-behavior:auto!important;
  }
}
</style>

<style>
.u408{position:relative;width:340px;height:300px;display:grid;place-items:center}
.u408-w{position:relative;width:232px;height:274px}
.u408-av{position:absolute;left:50%;top:0;width:46px;height:46px;margin-left:-23px;padding:0;border:0;border-radius:50%;background:#FFE1CC;overflow:hidden;box-shadow:0 0 0 0 transparent;transition:box-shadow .3s,transform .45s var(--ux-spring)}
.u408-av:hover{transform:scale(1.05)}
.u408-av:active{transform:scale(.94);transition-duration:.3s,.1s}
.u408-av[aria-expanded="true"]{box-shadow:0 0 0 3px var(--ux-page),0 0 0 5px var(--ux-accent)}
.u408 .u408-av:focus-visible{outline:2px solid var(--ux-accent);outline-offset:3px}
.u408-av svg{display:block;width:46px;height:46px}
.u408-dot{position:absolute;left:50%;top:33px;margin-left:11px;width:12px;height:12px;border-radius:50%;background:var(--ux-mint);box-shadow:0 0 0 2.5px var(--ux-page);pointer-events:none}
.u408-m{position:absolute;left:0;right:0;top:58px;padding:6px;border-radius:16px;background:var(--ux-surface);box-shadow:inset 0 0 0 1px var(--ux-line),0 22px 44px -18px var(--ux-shadow-strong),0 4px 12px -6px var(--ux-shadow);transform-origin:50% -35px;transform:scale(.16);opacity:0;visibility:hidden;transition:transform .28s var(--ux-ease),opacity .2s,visibility 0s .28s}
.u408-m::before{content:"";position:absolute;left:50%;top:-5px;width:10px;height:10px;margin-left:-5px;border-radius:2px;background:var(--ux-surface);box-shadow:-1px -1px 0 0 var(--ux-line);transform:rotate(45deg)}
.u408.is-open .u408-m{transform:none;opacity:1;visibility:visible;transition:transform .55s var(--ux-spring),opacity .15s,visibility 0s}
.u408-m>*{position:relative;opacity:0;transform:translateY(-6px);transition:opacity .15s,transform .35s var(--ux-spring)}
.u408.is-open .u408-m>*{opacity:1;transform:none;transition-delay:calc(70ms + var(--i) * 35ms)}
.u408-hd{display:flex;flex-direction:column;gap:2px;padding:8px 10px 10px}
.u408-hd b{font-size:14px;font-weight:650;letter-spacing:-.01em;color:var(--ux-ink)}
.u408-hd span{font-size:12px;color:var(--ux-ink-3)}
.u408-it{display:flex;align-items:center;gap:10px;width:100%;height:36px;padding:0 10px;border:0;border-radius:10px;background:none;font-size:13.5px;font-weight:500;color:var(--ux-ink);text-align:left}
.u408-it:hover,.u408-it:focus-visible{background:var(--ux-surface-2);outline:none}
.u408-it svg{width:18px;height:18px;flex:none;fill:none;stroke:var(--ux-ink-2);stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
.u408-it.is-out{color:var(--ux-danger)}
.u408-it.is-out svg{stroke:var(--ux-danger)}
.u408-it.is-out:hover,.u408-it.is-out:focus-visible{background:color-mix(in srgb,var(--ux-danger) 10%,transparent)}
.u408-hr{height:1px;margin:5px 4px;background:var(--ux-line)}
</style>
<div class="ux u408">
  <div class="u408-w">
    <button type="button" class="u408-av" aria-label="Open account menu" aria-haspopup="menu" aria-expanded="false">
      <svg viewBox="0 0 46 46" aria-hidden="true"><path d="M7 46c1.6-8.6 7.6-13 16-13s14.4 4.4 16 13z" fill="#6366F1"/><path d="M19.6 29h6.8v5.4a3.4 3.4 0 0 1-6.8 0z" fill="#E9B08C"/><circle cx="23" cy="21" r="9" fill="#F6C6A4"/><path d="M13.6 21.6c-.8-7 3.6-11.6 9.6-11.6s10.2 4.4 9.4 11c-3-.6-5.8-2.6-7.4-5.2-2.6 3.2-7 5.2-11.6 5.8z" fill="#2B2238"/><circle cx="19.6" cy="22.6" r="1" fill="#2B2238"/><circle cx="26.4" cy="22.6" r="1" fill="#2B2238"/><path d="M20.8 25.8c1.3 1 3.1 1 4.4 0" fill="none" stroke="#2B2238" stroke-width="1.2" stroke-linecap="round"/><circle cx="17.4" cy="25" r="1.4" fill="#F49B8A" opacity=".55"/><circle cx="28.6" cy="25" r="1.4" fill="#F49B8A" opacity=".55"/></svg>
    </button>
    <span class="u408-dot" aria-hidden="true"></span>
    <div class="u408-m" role="menu" aria-label="Account menu">
      <div class="u408-hd" style="--i:0"><b>Seoyeon Kim</b><span>seoyeon@lucian.kr</span></div>
      <button type="button" class="u408-it" role="menuitem" tabindex="-1" style="--i:1"><svg viewBox="0 0 18 18" aria-hidden="true"><circle cx="9" cy="6.2" r="3.2"/><path d="M3 16c.6-3.2 3-5 6-5s5.4 1.8 6 5"/></svg><span>Profile</span></button>
      <button type="button" class="u408-it" role="menuitem" tabindex="-1" style="--i:2"><svg viewBox="0 0 18 18" aria-hidden="true"><circle cx="9" cy="9" r="2.4"/><path d="M9 1.8v2M9 14.2v2M1.8 9h2M14.2 9h2M3.9 3.9l1.4 1.4M12.7 12.7l1.4 1.4M3.9 14.1l1.4-1.4M12.7 5.3l1.4-1.4"/></svg><span>Settings</span></button>
      <button type="button" class="u408-it" role="menuitem" tabindex="-1" style="--i:3"><svg viewBox="0 0 18 18" aria-hidden="true"><circle cx="9" cy="9" r="7"/><path d="M7 7a2 2 0 1 1 2.8 1.8c-.5.3-.8.7-.8 1.3v.4"/><path d="M9 12.8v.1"/></svg><span>Help</span></button>
      <div class="u408-hr" role="separator" style="--i:4"></div>
      <button type="button" class="u408-it is-out" role="menuitem" tabindex="-1" style="--i:5"><svg viewBox="0 0 18 18" aria-hidden="true"><path d="M7 3H4.5A1.5 1.5 0 0 0 3 4.5v9A1.5 1.5 0 0 0 4.5 15H7"/><path d="M11.5 12.5 15 9l-3.5-3.5M15 9H7.5"/></svg><span>Log out</span></button>
    </div>
  </div>
</div>

<script>
(function () {
  var root = document.currentScript.previousElementSibling;
  var av = root.querySelector('.u408-av'), m = root.querySelector('.u408-m'), w = root.querySelector('.u408-w');
  var its = [].slice.call(root.querySelectorAll('.u408-it'));
  var uid = 'u408' + Math.random().toString(36).slice(2, 7);
  m.id = uid; av.setAttribute('aria-controls', uid);
  function isOpen() { return root.classList.contains('is-open'); }
  function open(focusAt) {
    root.classList.add('is-open'); av.setAttribute('aria-expanded', 'true');
    if (focusAt != null) its[(focusAt + its.length) % its.length].focus({ preventScroll: true });
  }
  function close(back) {
    if (!isOpen()) return;
    root.classList.remove('is-open'); av.setAttribute('aria-expanded', 'false');
    if (back) av.focus({ preventScroll: true });
  }
  av.addEventListener('click', function () { if (isOpen()) close(); else open(); });
  av.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); open(e.key === 'ArrowDown' ? 0 : -1); }
    else if (e.key === 'Escape' && isOpen()) { e.stopPropagation(); close(); }
  });
  m.addEventListener('keydown', function (e) {
    var i = its.indexOf(document.activeElement);
    if (e.key === 'ArrowDown') { e.preventDefault(); its[(i + 1) % its.length].focus(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); its[(i - 1 + its.length) % its.length].focus(); }
    else if (e.key === 'Home') { e.preventDefault(); its[0].focus(); }
    else if (e.key === 'End') { e.preventDefault(); its[its.length - 1].focus(); }
    else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(true); }
    else if (e.key === 'Tab') close();
  });
  its.forEach(function (it) { it.addEventListener('click', function () { close(true); }); });
  function outside(e) {
    if (!root.isConnected) { document.removeEventListener('pointerdown', outside, true); return; }
    if (isOpen() && !w.contains(e.target)) close();
  }
  document.addEventListener('pointerdown', outside, true);
})();
</script>
```

[Note] If the lucian-uxui skill is installed, Claude Code can bring in the same element by number: "/lucian-uxui add element #408".

</details>

---

### 6. #095 — Bar Chart that Changes Shape (Biểu đồ cột đổi hình dạng)
- **File gốc:** `Bar chart that changes shape.txt`
- **Trạng thái áp dụng trong dự án:** Đang dùng cho biểu đồ thống kê VĐV / Đoàn trong Tab 3 BTC.

<details>
<summary>Xem hướng dẫn tích hợp & mã nguồn đầy đủ (Bar chart that changes shape.txt)</summary>

#### Hướng dẫn tích hợp chuẩn (Prompt Instructions)
```text
[Element] Bar chart that changes shape (095, Widgets & Charts)
[What it does] Switch between week, month and year and the bars don’t regrow; their count, width and height carry over into the new shape while the axis numbers and average line move along. Sweep across the bars and only the one under you darkens while the big number and tooltip switch to its value and change from the previous one.
[How to use it] Move the mouse or sweep a finger across the bars. Click a bar to pin it, and switch the period with W·M·Y in the top right. On a keyboard, use ←/→ on the bars

Please add the UI element below to my project.

[Check first]
1. Find out the project’s framework (React, Next, Vue, Svelte, plain HTML, etc.), styling approach (CSS modules, Tailwind, global CSS) and existing theming approach (data-theme, a dark class, CSS variables).
2. Locate the file and any existing element at the insertion point first, and report where that element is used.

[How to apply]
3. Add it as a new component at the insertion point. If there is a replacement target, replace that element with the one below.
4. Keep existing data, props, event handlers, form values and accessibility attributes (labels, aria, keyboard support) as they are.
5. Port the structure, shapes and motion values (durations, curves, delays) of the code below as they are. Convert it into components and state for the framework, but do not guess a new design.
6. Map the --ux-* color tokens below to the project’s existing theme variables. Keep both the light and dark values and check both themes.
7. Keep styles inside this element’s class (.uNNN) and do not change global CSS or global scripts. Make sure the class names do not clash with existing ones.
8. Replace the sample copy and sample data with the project’s real data. Do not bring over gallery-only screens or demo code. Keep the one-line license comment at the top of the new component file.
9. Check that the feature and its final states still work with prefers-reduced-motion turned on.

[Report when done]
10. List the files you changed, behavior that differs from the old element, what you checked (both themes, mobile width, keyboard) and anything you could not check.

[Insertion point] Write the page or component name here
[Replacement target] Write the file path or component name of the existing element, or "none"
```

#### Mã nguồn gốc (HTML / CSS / JS)
```html
<!-- Lucian UX/UI Prompt #095 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#095 -->
<style>
:root{
  color-scheme:light;
  --ux-page:#F4F2EE;
  --ux-surface:#FFFFFF;
  --ux-surface-2:#F5F3EF;
  --ux-surface-3:#EAE7E1;
  --ux-ink:#16151B;
  --ux-ink-2:#57535F;
  --ux-ink-3:#8E8A97;
  --ux-line:rgba(22,21,27,.09);
  --ux-line-2:rgba(22,21,27,.17);
  --ux-accent:#6A57F2;
  --ux-accent-2:#2F8FE0;
  --ux-accent-soft:rgba(106,87,242,.12);
  --ux-accent-ink:#FFFFFF;
  --ux-mint:#119C72;
  --ux-warn:#D6731E;
  --ux-danger:#D93A55;
  --ux-glass:rgba(255,255,255,.58);
  --ux-glass-line:rgba(255,255,255,.85);
  --ux-shadow:rgba(40,30,80,.14);
  --ux-shadow-strong:rgba(40,30,80,.3);
  --ux-grad:linear-gradient(120deg,#7B61FF,#3D8BFF 55%,#1FB89A);
  --ux-ease:cubic-bezier(.2,.8,.2,1);
  --ux-spring:cubic-bezier(.34,1.45,.64,1);
}
@media (prefers-color-scheme:dark){
  :root:not([data-theme="light"]){
    color-scheme:dark;
    --ux-page:#07080D;
    --ux-surface:#13141C;
    --ux-surface-2:#1A1B25;
    --ux-surface-3:#252632;
    --ux-ink:#F4F0E8;
    --ux-ink-2:rgba(244,240,232,.68);
    --ux-ink-3:rgba(244,240,232,.42);
    --ux-line:rgba(255,255,255,.08);
    --ux-line-2:rgba(255,255,255,.16);
    --ux-accent:#B7A4FF;
    --ux-accent-2:#7DB4FF;
    --ux-accent-soft:rgba(183,164,255,.15);
    --ux-accent-ink:#0B0C12;
    --ux-mint:#7EE8C0;
    --ux-warn:#FFB26B;
    --ux-danger:#FF7D8C;
    --ux-glass:rgba(255,255,255,.07);
    --ux-glass-line:rgba(255,255,255,.18);
    --ux-shadow:rgba(0,0,0,.45);
    --ux-shadow-strong:rgba(0,0,0,.72);
    --ux-grad:linear-gradient(120deg,#B7A4FF,#7DB4FF 55%,#A5F2D3);
  }
}
:root[data-theme="dark"]{
  color-scheme:dark;
  --ux-page:#07080D;
  --ux-surface:#13141C;
  --ux-surface-2:#1A1B25;
  --ux-surface-3:#252632;
  --ux-ink:#F4F0E8;
  --ux-ink-2:rgba(244,240,232,.68);
  --ux-ink-3:rgba(244,240,232,.42);
  --ux-line:rgba(255,255,255,.08);
  --ux-line-2:rgba(255,255,255,.16);
  --ux-accent:#B7A4FF;
  --ux-accent-2:#7DB4FF;
  --ux-accent-soft:rgba(183,164,255,.15);
  --ux-accent-ink:#0B0C12;
  --ux-mint:#7EE8C0;
  --ux-warn:#FFB26B;
  --ux-danger:#FF7D8C;
  --ux-glass:rgba(255,255,255,.07);
  --ux-glass-line:rgba(255,255,255,.18);
  --ux-shadow:rgba(0,0,0,.45);
  --ux-shadow-strong:rgba(0,0,0,.72);
  --ux-grad:linear-gradient(120deg,#B7A4FF,#7DB4FF 55%,#A5F2D3);
}

.ux,.ux *,.ux *::before,.ux *::after{box-sizing:border-box}
.ux{
  font-family:"Pretendard Variable",Pretendard,-apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Segoe UI",Roboto,"Noto Sans KR",sans-serif;
  color:var(--ux-ink);-webkit-font-smoothing:antialiased;letter-spacing:-.01em;
  -webkit-tap-highlight-color:transparent;
  word-break:keep-all;overflow-wrap:break-word;
}

:where(.ux) :is(button,input,textarea,select){font:inherit;color:inherit}
:where(.ux) button{cursor:pointer}
.ux :focus-visible{outline:2px solid var(--ux-accent);outline-offset:3px}
.ux [hidden]{display:none!important}

@media (prefers-reduced-motion:reduce){
  .ux,.ux *,.ux *::before,.ux *::after{
    animation-duration:.001ms!important;animation-iteration-count:1!important;
    transition-duration:.001ms!important;scroll-behavior:auto!important;
  }
}
</style>

<style>
.u095{position:relative;width:340px;height:410px;display:flex;flex-direction:column;padding:20px 18px 14px;border-radius:30px;background:var(--ux-surface);box-shadow:0 0 0 1px var(--ux-line),0 30px 60px -36px var(--ux-shadow-strong);overflow:hidden}
.u095-h{display:flex;align-items:flex-start;justify-content:space-between}
.u095-h small{display:block;font-size:12.5px;font-weight:700;color:var(--ux-ink-3)}
.u095-v{margin-top:2px}
.u095-v b{font-size:29px;font-weight:850;letter-spacing:-.05em;font-variant-numeric:tabular-nums}
.u095-top{display:flex;align-items:baseline;gap:6px}
.u095-dl{font-size:12px;font-weight:800;color:var(--ux-mint);white-space:nowrap}
.u095-dl.dn{color:var(--ux-danger)}
.u095-seg{position:relative;display:flex;padding:3px;border-radius:12px;background:var(--ux-surface-2)}
.u095-seg::before{content:"";position:absolute;top:3px;bottom:3px;left:3px;width:36px;border-radius:9px;background:var(--ux-surface);box-shadow:0 1px 4px -1px var(--ux-shadow-strong);transform:translateX(calc(var(--k,0) * 36px));transition:transform .45s var(--ux-spring)}
.u095-seg button{position:relative;width:36px;height:30px;border:0;padding:0;background:transparent;font-size:12.5px;font-weight:800;color:var(--ux-ink-3);transition:color .2s}
.u095-seg button[aria-pressed="true"]{color:var(--ux-ink)}
.u095-ch{position:relative;flex:1;margin-top:18px;padding-right:44px}
.u095-grid{position:absolute;inset:0 0 26px 0}
.u095-gl{position:absolute;left:0;right:0;height:0;border-top:1px dashed var(--ux-line-2)}
.u095-gl span{position:absolute;right:0;top:-7px;transition:opacity .3s;font-size:10.5px;font-weight:700;color:var(--ux-ink-3);font-variant-numeric:tabular-nums}
.u095-gl:first-child{border-top-style:solid}
.u095-avg{position:absolute;left:0;right:40px;bottom:calc(26px + var(--a,0) * (100% - 26px));height:0;border-top:1.5px dashed var(--ux-accent);transition:bottom .6s var(--ux-spring);z-index:2;pointer-events:none}
.u095-avg span{position:absolute;right:-44px;top:-10px;height:20px;padding:0 6px;border-radius:6px;display:grid;place-items:center;background:var(--ux-accent);color:var(--ux-accent-ink);font-size:10px;font-weight:800}
.u095-bars{position:absolute;left:0;right:44px;top:0;bottom:0;display:flex;align-items:stretch}
.u095-b{position:relative;flex:var(--on,1) 1 0;min-width:0;padding:0 var(--pad,4px);border:0;background:transparent;display:flex;flex-direction:column;justify-content:flex-end;transition:flex-grow .55s var(--ux-ease),padding .55s var(--ux-ease),opacity .3s}
.u095-b.off{--on:0;padding:0;opacity:0;pointer-events:none}
.u095-b i{display:block;height:calc(var(--h,0) * (100% - 26px));margin-bottom:26px;border-radius:8px 8px 4px 4px;background:var(--ux-surface-3);transition:height .65s var(--ux-spring),background-color .25s,opacity .25s;transition-delay:calc(var(--d,0) * 28ms),0s,0s}
.u095-b.last i{background:var(--ux-grad)}
.u095-b em{position:absolute;left:-6px;right:-6px;bottom:4px;font-style:normal;text-align:center;font-size:11px;font-weight:700;color:var(--ux-ink-3);white-space:nowrap;transition:color .2s}
.u095.has .u095-b:not(.on) i{opacity:.5}
.u095-b.on i{background:var(--ux-accent);opacity:1}
.u095-b.on em{color:var(--ux-ink)}
.u095-b.pin i{box-shadow:0 0 0 2px var(--ux-surface),0 0 0 4px var(--ux-accent)}
.u095-b:focus-visible{outline:none}
.u095-b:focus-visible i{box-shadow:0 0 0 2px var(--ux-surface),0 0 0 4px var(--ux-accent)}
.u095-tip{position:absolute;left:0;top:0;z-index:3;height:28px;padding:0 10px;border-radius:9px;display:flex;align-items:center;gap:6px;background:var(--ux-ink);color:var(--ux-page);font-size:12px;font-weight:800;white-space:nowrap;pointer-events:none;transform:translate(var(--tx),var(--ty));opacity:0;transition:opacity .2s,transform .3s var(--ux-ease)}
.u095.has .u095-tip{opacity:1}
.u095-tip small{font-size:11px;font-weight:800;color:var(--ux-mint)}
.u095-tip small.dn{color:#FF8F92}
.u095-seg button:focus-visible{outline:2px solid var(--ux-accent);outline-offset:1px;border-radius:9px}
</style>
<div class="ux u095">
  <div class="u095-h">
    <div><div class="u095-top"><small class="u095-lab">This week</small><span class="u095-dl"></span></div><div class="u095-v"><b>₩0K</b></div></div>
    <div class="u095-seg" role="group" aria-label="Period"><button type="button" aria-pressed="true">W</button><button type="button" aria-pressed="false">M</button><button type="button" aria-pressed="false">Y</button></div>
  </div>
  <div class="u095-ch">
    <div class="u095-grid" aria-hidden="true"></div>
    <div class="u095-bars" role="group" aria-label="Sales bars"></div>
    <div class="u095-avg" aria-hidden="true"><span></span></div>
    <div class="u095-tip" aria-hidden="true"><span></span><small></small></div>
  </div>
</div>

<script>
(function () {
  var root = document.currentScript.previousElementSibling;
  var lab = root.querySelector('.u095-lab'), big = root.querySelector('.u095-v b'), dl = root.querySelector('.u095-dl'), segs = root.querySelectorAll('.u095-seg button');
  var grid = root.querySelector('.u095-grid'), bars = root.querySelector('.u095-bars'), avg = root.querySelector('.u095-avg'), tip = root.querySelector('.u095-tip'), ch = root.querySelector('.u095-ch');
  var rm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var D = [
    { t: 'This week', p: 'vs last week', d: 0.12, l: ['M', 'T', 'W', 'T', 'F', 'S', 'S'], f: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Today'], v: [32, 45, 38, 52, 61, 74, 58] },
    { t: 'October', p: 'vs last month', d: 0.08, l: ['W1', 'W2', 'W3', 'W4', 'W5'], f: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'This week'], v: [210, 245, 198, 276, 302] },
    { t: 'This year', p: 'vs last year', d: -0.04, l: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'], f: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'], v: [1200, 1420, 1080, 1610, 1830, 1700, 2120, 2380, 2210, 2640, 2290, 3100] }
  ];
  var B = [];
  for (var i = 0; i < 12; i++) {
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'u095-b off'; b.tabIndex = -1;
    b.innerHTML = '<i></i><em></em>';
    bars.appendChild(b); B.push(b);
  }
  var G = [0, 1, 2, 3].map(function (k) { var g = document.createElement('div'); g.className = 'u095-gl'; g.style.bottom = (k / 3 * 100).toFixed(3) + '%'; g.innerHTML = '<span></span>'; grid.appendChild(g); return g; });
  var set = 0, act = -1, pin = -1, shown = 0, tw = 0;
  function fmt(v) { return v < 100 ? '₩' + Math.round(v * 10) + 'K' : '₩' + (v / 100).toFixed(v < 1000 ? 2 : 1) + 'M'; }
  function axis(v) { return !v ? '0' : v < 100 ? Math.round(v * 10) + 'K' : +(v / 100).toFixed(1) + 'M'; }
  function nice(m) { var p = Math.pow(10, Math.floor(Math.log10(m / 3))), s = [1, 2, 2.5, 5, 10].map(function (k) { return k * p; }).filter(function (k) { return k * 3 >= m; })[0]; return s * 3; }
  function roll(to) {
    cancelAnimationFrame(tw);
    var from = shown, t0 = performance.now(), dur = rm ? 1 : 420;
    (function f(n) {
      if (!root.isConnected) return;
      var k = Math.min(1, (n - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      shown = from + (to - from) * e; big.textContent = fmt(shown);
      if (k < 1) tw = requestAnimationFrame(f);
    })(t0);
  }
  function pct(a, b) { var r = (a - b) / b; return (r >= 0 ? '+' : '−') + Math.abs(Math.round(r * 100)) + '%'; }
  function header() {
    var d = D[set], idx = act >= 0 ? act : pin;
    if (idx >= 0) {
      lab.textContent = d.f[idx];
      roll(d.v[idx]);
      dl.textContent = idx ? pct(d.v[idx], d.v[idx - 1]) + ' vs previous' : '';
      dl.classList.toggle('dn', idx > 0 && d.v[idx] < d.v[idx - 1]);
    } else {
      var sum = d.v.reduce(function (a, b) { return a + b; }, 0);
      lab.textContent = d.t; roll(sum);
      dl.textContent = (d.d >= 0 ? '+' : '−') + Math.abs(Math.round(d.d * 100)) + '% ' + d.p;
      dl.classList.toggle('dn', d.d < 0);
    }
  }
  function draw(k, first) {
    set = k; act = -1; pin = -1;
    var d = D[k], n = d.v.length, max = nice(Math.max.apply(null, d.v)), mean = d.v.reduce(function (a, b) { return a + b; }, 0) / n;
    segs.forEach(function (s, j) { s.setAttribute('aria-pressed', String(j === k)); });
    root.querySelector('.u095-seg').style.setProperty('--k', k);
    B.forEach(function (b, j) {
      var on = j < n;
      b.classList.toggle('off', !on); b.classList.remove('on', 'pin');
      b.classList.toggle('last', j === n - 1);
      b.style.setProperty('--d', j);
      b.style.setProperty('--pad', n > 8 ? '2.5px' : '5px');
      if (on) {
        b.querySelector('em').textContent = d.l[j];
        b.setAttribute('aria-label', d.f[j] + ' ' + fmt(d.v[j]));
        b.style.setProperty('--h', first ? 0 : (d.v[j] / max).toFixed(3));
      } else b.style.setProperty('--h', 0);
      b.tabIndex = on && j === n - 1 ? 0 : -1;
    });
    if (first) requestAnimationFrame(function () { requestAnimationFrame(function () { B.forEach(function (b, j) { if (j < n) b.style.setProperty('--h', (d.v[j] / max).toFixed(3)); }); }); });
    G.forEach(function (g, j) { g.firstChild.textContent = axis(max * j / 3); g.firstChild.style.opacity = Math.abs(j / 3 - mean / max) < 0.07 ? 0 : 1; });
    avg.style.setProperty('--a', (mean / max).toFixed(3));
    avg.firstChild.textContent = 'Avg';
    root.classList.remove('has');
    header();
  }
  function show(j) {
    act = j;
    B.forEach(function (b, k) { b.classList.toggle('on', k === j || (j < 0 && k === pin)); });
    var idx = j >= 0 ? j : pin;
    root.classList.toggle('has', idx >= 0);
    if (idx >= 0) {
      var d = D[set], b = B[idx], i = b.querySelector('i');
      tip.firstChild.textContent = fmt(d.v[idx]);
      var sm = tip.querySelector('small');
      sm.textContent = idx ? pct(d.v[idx], d.v[idx - 1]) : '';
      sm.classList.toggle('dn', idx > 0 && d.v[idx] < d.v[idx - 1]);
      var cw = ch.clientWidth, tw2 = tip.offsetWidth, cx = b.offsetLeft + b.offsetWidth / 2;
      var hh = parseFloat(b.style.getPropertyValue('--h')) * (ch.clientHeight - 26);
      tip.style.setProperty('--tx', Math.max(0, Math.min(cw - tw2, cx - tw2 / 2)).toFixed(1) + 'px');
      tip.style.setProperty('--ty', Math.max(-6, ch.clientHeight - 26 - hh - 36).toFixed(1) + 'px');
    }
    header();
  }
  function idxAt(x) {
    var n = D[set].v.length, best = 0;
    for (var j = 0; j < n; j++) { var r = B[j].getBoundingClientRect(); if (x >= r.left) best = j; }
    return best;
  }
  bars.addEventListener('pointermove', function (e) { show(idxAt(e.clientX)); });
  bars.addEventListener('pointerdown', function (e) { if (e.pointerType !== 'mouse') { bars.setPointerCapture(e.pointerId); show(idxAt(e.clientX)); } });
  bars.addEventListener('pointerleave', function () { show(-1); });
  bars.addEventListener('click', function (e) {
    var b = e.target.closest('.u095-b'); if (!b) return;
    var j = B.indexOf(b);
    pin = pin === j ? -1 : j;
    B.forEach(function (x, k) { x.classList.toggle('pin', k === pin); });
    show(j);
  });
  bars.addEventListener('keydown', function (e) {
    var n = D[set].v.length, j = B.indexOf(document.activeElement);
    var to = e.key === 'ArrowRight' ? j + 1 : e.key === 'ArrowLeft' ? j - 1 : e.key === 'Home' ? 0 : e.key === 'End' ? n - 1 : null;
    if (to === null) return;
    e.preventDefault();
    to = Math.max(0, Math.min(n - 1, to));
    B.forEach(function (b, k) { b.tabIndex = k === to ? 0 : -1; });
    B[to].focus(); show(to);
  });
  bars.addEventListener('focusin', function (e) { var j = B.indexOf(e.target); if (j >= 0) show(j); });
  bars.addEventListener('focusout', function (e) { if (!bars.contains(e.relatedTarget)) show(-1); });
  segs.forEach(function (s, k) { s.addEventListener('click', function () { if (k !== set) draw(k); }); });
  draw(0, !rm);
})();
</script>
```

[Note] If the lucian-uxui skill is installed, Claude Code can bring in the same element by number: "/lucian-uxui add element #095".

</details>

---

### 7. #097 — Donut that Re-splits (Biểu đồ tròn tự chia lại góc)
- **File gốc:** `Donut that re-splits.txt`
- **Trạng thái áp dụng trong dự án:** Đang dùng cho biểu đồ tỷ lệ trạng thái hồ sơ trong Tab 3 BTC.

<details>
<summary>Xem hướng dẫn tích hợp & mã nguồn đầy đủ (Donut that re-splits.txt)</summary>

#### Hướng dẫn tích hợp chuẩn (Prompt Instructions)
```text
[Element] Donut that re-splits (097, Widgets & Charts)
[What it does] Hover a donut slice and it slides outward and thickens while the center switches to that category’s amount and share. Click a slice or legend item and it drops out as the remaining slices share its angle and close the circle again, with the total rolling along.
[How to use it] Hover a donut slice or a legend item below. Click to remove that category or bring it back

Please add the UI element below to my project.

[Check first]
1. Find out the project’s framework (React, Next, Vue, Svelte, plain HTML, etc.), styling approach (CSS modules, Tailwind, global CSS) and existing theming approach (data-theme, a dark class, CSS variables).
2. Locate the file and any existing element at the insertion point first, and report where that element is used.

[How to apply]
3. Add it as a new component at the insertion point. If there is a replacement target, replace that element with the one below.
4. Keep existing data, props, event handlers, form values and accessibility attributes (labels, aria, keyboard support) as they are.
5. Port the structure, shapes and motion values (durations, curves, delays) of the code below as they are. Convert it into components and state for the framework, but do not guess a new design.
6. Map the --ux-* color tokens below to the project’s existing theme variables. Keep both the light and dark values and check both themes.
7. Keep styles inside this element’s class (.uNNN) and do not change global CSS or global scripts. Make sure the class names do not clash with existing ones.
8. Replace the sample copy and sample data with the project’s real data. Do not bring over gallery-only screens or demo code. Keep the one-line license comment at the top of the new component file.
9. Check that the feature and its final states still work with prefers-reduced-motion turned on.

[Report when done]
10. List the files you changed, behavior that differs from the old element, what you checked (both themes, mobile width, keyboard) and anything you could not check.

[Insertion point] Write the page or component name here
[Replacement target] Write the file path or component name of the existing element, or "none"
```

#### Mã nguồn gốc (HTML / CSS / JS)
```html
<!-- Lucian UX/UI Prompt #097 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#097 -->
<style>
:root{
  color-scheme:light;
  --ux-page:#F4F2EE;
  --ux-surface:#FFFFFF;
  --ux-surface-2:#F5F3EF;
  --ux-surface-3:#EAE7E1;
  --ux-ink:#16151B;
  --ux-ink-2:#57535F;
  --ux-ink-3:#8E8A97;
  --ux-line:rgba(22,21,27,.09);
  --ux-line-2:rgba(22,21,27,.17);
  --ux-accent:#6A57F2;
  --ux-accent-2:#2F8FE0;
  --ux-accent-soft:rgba(106,87,242,.12);
  --ux-accent-ink:#FFFFFF;
  --ux-mint:#119C72;
  --ux-warn:#D6731E;
  --ux-danger:#D93A55;
  --ux-glass:rgba(255,255,255,.58);
  --ux-glass-line:rgba(255,255,255,.85);
  --ux-shadow:rgba(40,30,80,.14);
  --ux-shadow-strong:rgba(40,30,80,.3);
  --ux-grad:linear-gradient(120deg,#7B61FF,#3D8BFF 55%,#1FB89A);
  --ux-ease:cubic-bezier(.2,.8,.2,1);
  --ux-spring:cubic-bezier(.34,1.45,.64,1);
}
@media (prefers-color-scheme:dark){
  :root:not([data-theme="light"]){
    color-scheme:dark;
    --ux-page:#07080D;
    --ux-surface:#13141C;
    --ux-surface-2:#1A1B25;
    --ux-surface-3:#252632;
    --ux-ink:#F4F0E8;
    --ux-ink-2:rgba(244,240,232,.68);
    --ux-ink-3:rgba(244,240,232,.42);
    --ux-line:rgba(255,255,255,.08);
    --ux-line-2:rgba(255,255,255,.16);
    --ux-accent:#B7A4FF;
    --ux-accent-2:#7DB4FF;
    --ux-accent-soft:rgba(183,164,255,.15);
    --ux-accent-ink:#0B0C12;
    --ux-mint:#7EE8C0;
    --ux-warn:#FFB26B;
    --ux-danger:#FF7D8C;
    --ux-glass:rgba(255,255,255,.07);
    --ux-glass-line:rgba(255,255,255,.18);
    --ux-shadow:rgba(0,0,0,.45);
    --ux-shadow-strong:rgba(0,0,0,.72);
    --ux-grad:linear-gradient(120deg,#B7A4FF,#7DB4FF 55%,#A5F2D3);
  }
}
:root[data-theme="dark"]{
  color-scheme:dark;
  --ux-page:#07080D;
  --ux-surface:#13141C;
  --ux-surface-2:#1A1B25;
  --ux-surface-3:#252632;
  --ux-ink:#F4F0E8;
  --ux-ink-2:rgba(244,240,232,.68);
  --ux-ink-3:rgba(244,240,232,.42);
  --ux-line:rgba(255,255,255,.08);
  --ux-line-2:rgba(255,255,255,.16);
  --ux-accent:#B7A4FF;
  --ux-accent-2:#7DB4FF;
  --ux-accent-soft:rgba(183,164,255,.15);
  --ux-accent-ink:#0B0C12;
  --ux-mint:#7EE8C0;
  --ux-warn:#FFB26B;
  --ux-danger:#FF7D8C;
  --ux-glass:rgba(255,255,255,.07);
  --ux-glass-line:rgba(255,255,255,.18);
  --ux-shadow:rgba(0,0,0,.45);
  --ux-shadow-strong:rgba(0,0,0,.72);
  --ux-grad:linear-gradient(120deg,#B7A4FF,#7DB4FF 55%,#A5F2D3);
}

.ux,.ux *,.ux *::before,.ux *::after{box-sizing:border-box}
.ux{
  font-family:"Pretendard Variable",Pretendard,-apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Segoe UI",Roboto,"Noto Sans KR",sans-serif;
  color:var(--ux-ink);-webkit-font-smoothing:antialiased;letter-spacing:-.01em;
  -webkit-tap-highlight-color:transparent;
  word-break:keep-all;overflow-wrap:break-word;
}

:where(.ux) :is(button,input,textarea,select){font:inherit;color:inherit}
:where(.ux) button{cursor:pointer}
.ux :focus-visible{outline:2px solid var(--ux-accent);outline-offset:3px}
.ux [hidden]{display:none!important}

@media (prefers-reduced-motion:reduce){
  .ux,.ux *,.ux *::before,.ux *::after{
    animation-duration:.001ms!important;animation-iteration-count:1!important;
    transition-duration:.001ms!important;scroll-behavior:auto!important;
  }
}
</style>

<style>
.u097{position:relative;width:340px;height:430px;display:flex;flex-direction:column;padding:20px 18px 16px;border-radius:30px;background:var(--ux-surface);box-shadow:0 0 0 1px var(--ux-line),0 30px 60px -36px var(--ux-shadow-strong);overflow:hidden}
.u097-h small{display:block;font-size:12.5px;font-weight:700;color:var(--ux-ink-3)}
.u097-h b{display:block;margin-top:2px;font-size:19px;font-weight:850;letter-spacing:-.04em}
.u097-dn{position:relative;width:216px;height:216px;margin:8px auto 0}
.u097-dn svg{width:216px;height:216px;overflow:visible;transform:rotate(-90deg)}
.u097-trk{fill:none;stroke:var(--ux-surface-2);stroke-width:26}
.u097-sg{fill:none;stroke-width:26;pointer-events:stroke;cursor:pointer;transition:transform .45s var(--ux-spring),stroke-width .45s var(--ux-spring),opacity .25s}
.u097.has .u097-sg:not(.on){opacity:.38}
.u097-sg.on{stroke-width:34}
.u097-c{position:absolute;inset:44px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;pointer-events:none}
.u097-c small{font-size:12px;font-weight:750;color:var(--ux-ink-3)}
.u097-c b{margin-top:2px;font-size:21px;font-weight:850;letter-spacing:-.045em;font-variant-numeric:tabular-nums}
.u097-c span{margin-top:2px;font-size:12px;font-weight:800;color:var(--ux-ink-2);font-variant-numeric:tabular-nums}
.u097-c.sw>*{animation:u097-sw .32s var(--ux-ease)}
@keyframes u097-sw{from{opacity:0;transform:translateY(5px)}}
.u097-lg{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:auto}
.u097-it{display:flex;align-items:center;gap:8px;height:40px;padding:0 10px;border:0;border-radius:13px;background:var(--ux-surface-2);font-size:12.5px;font-weight:750;color:var(--ux-ink);text-align:left;transition:background-color .2s,opacity .25s,transform .3s var(--ux-spring)}
.u097-it:hover,.u097-it.on{background:var(--ux-surface-3)}
.u097-it:active{transform:scale(.96)}
.u097-it i{width:12px;height:12px;flex:none;border-radius:4px;background:var(--c);box-shadow:inset 0 0 0 2px var(--c);transition:background-color .25s}
.u097-it span{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.u097-it small{font-size:11.5px;font-weight:750;color:var(--ux-ink-3);font-variant-numeric:tabular-nums}
.u097-it[aria-pressed="false"]{opacity:.5}
.u097-it[aria-pressed="false"] i{background:transparent}
.u097-it[aria-pressed="false"] span{text-decoration:line-through}
.u097-it:focus-visible{outline:2px solid var(--ux-accent);outline-offset:1px}
</style>
<div class="ux u097">
  <div class="u097-h"><small>October spending</small><b>Where did most of it go?</b></div>
  <div class="u097-dn">
    <svg viewBox="0 0 216 216" aria-hidden="true"><circle class="u097-trk" cx="108" cy="108" r="80"/></svg>
    <div class="u097-c" aria-live="polite"><small></small><b></b><span></span></div>
  </div>
  <div class="u097-lg" role="group" aria-label="Spending categories"></div>
</div>

<script>
(function () {
  var root = document.currentScript.previousElementSibling;
  var svg = root.querySelector('svg'), center = root.querySelector('.u097-c'), cs = center.querySelector('small'), cb = center.querySelector('b'), cp = center.querySelector('span'), lg = root.querySelector('.u097-lg');
  var rm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var D = [['Food', 482000, '#FF8A3D'], ['Shopping', 316000, '#FF6B8B'], ['Transit', 128000, '#3D8BFF'], ['Subscriptions', 89000, '#7B61FF'], ['Other', 65000, '#22C3A6']];
  var R = 80, C = 2 * Math.PI * R, GAP = 3;
  var on = D.map(function () { return true; }), fr = D.map(function () { return 0; }), act = -1, tw = 0, shownTotal = 0, cnt = 0;
  var segs = D.map(function (d, i) {
    var c = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    c.setAttribute('class', 'u097-sg'); c.setAttribute('cx', 108); c.setAttribute('cy', 108); c.setAttribute('r', R);
    c.style.stroke = d[2];
    c.addEventListener('pointerenter', function () { focus(i); });
    c.addEventListener('click', function () { toggle(i); });
    svg.appendChild(c);
    return c;
  });
  var items = D.map(function (d, i) {
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'u097-it'; b.style.setProperty('--c', d[2]); b.setAttribute('aria-pressed', 'true');
    b.innerHTML = '<i aria-hidden="true"></i><span></span><small></small>';
    b.querySelector('span').textContent = d[0];
    b.querySelector('small').textContent = '₩' + Math.round(d[1] / 1000) + 'K';
    b.setAttribute('aria-label', d[0] + ' ₩' + d[1].toLocaleString('ko-KR') + ', included');
    b.addEventListener('pointerenter', function () { focus(i); });
    b.addEventListener('focus', function () { focus(i); });
    b.addEventListener('click', function () { toggle(i); });
    lg.appendChild(b);
    return b;
  });
  svg.addEventListener('pointerleave', function () { focus(-1); });
  lg.addEventListener('pointerleave', function () { if (!lg.contains(document.activeElement)) focus(-1); });
  lg.addEventListener('focusout', function (e) { if (!lg.contains(e.relatedTarget)) focus(-1); });
  function total() { return D.reduce(function (s, d, i) { return s + (on[i] ? d[1] : 0); }, 0); }
  function won(v) { return '₩' + Math.round(v).toLocaleString('ko-KR'); }
  function paint() {
    var acc = 0;
    segs.forEach(function (c, i) {
      var len = fr[i] * C, vis = Math.max(0, len - GAP);
      c.setAttribute('stroke-dasharray', vis.toFixed(2) + ' ' + C.toFixed(2));
      c.setAttribute('stroke-dashoffset', (-acc - GAP / 2).toFixed(2));
      var mid = (acc + len / 2) / C * Math.PI * 2;
      c.style.transform = i === act && on[i] ? 'translate(' + (Math.cos(mid) * 7).toFixed(2) + 'px,' + (Math.sin(mid) * 7).toFixed(2) + 'px)' : '';
      acc += len;
    });
  }
  function morph(stagger) {
    cancelAnimationFrame(tw);
    var t = total(), to = D.map(function (d, i) { return on[i] ? d[1] / t : 0; }), from = fr.slice(), t0 = performance.now(), dur = rm ? 1 : stagger ? 1100 : 600;
    (function f(n) {
      if (!root.isConnected) return;
      var k = Math.min(1, (n - t0) / dur);
      fr = from.map(function (v, i) {
        var kk = stagger ? Math.max(0, Math.min(1, (k - i * 0.1) / 0.6)) : k;
        var e = kk < .5 ? 4 * kk * kk * kk : 1 - Math.pow(-2 * kk + 2, 3) / 2;
        return v + (to[i] - v) * e;
      });
      paint();
      if (k < 1) tw = requestAnimationFrame(f);
    })(t0);
  }
  function rollTotal(to) {
    var from = shownTotal, t0 = performance.now(), dur = rm ? 1 : 600, my = ++cnt;
    (function f(n) {
      if (!root.isConnected || my !== cnt || act >= 0) return;
      var k = Math.min(1, (n - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      shownTotal = from + (to - from) * e; cb.textContent = won(shownTotal);
      if (k < 1) requestAnimationFrame(f);
    })(t0);
  }
  function label() {
    center.classList.remove('sw'); void center.offsetWidth; center.classList.add('sw');
    if (act >= 0 && on[act]) {
      cs.textContent = D[act][0]; cb.textContent = won(D[act][1]);
      cp.textContent = Math.round(D[act][1] / total() * 100) + '% of total';
    } else {
      var n = on.filter(Boolean).length;
      cs.textContent = n === D.length ? 'Total spent' : n + ' selected';
      cb.textContent = won(shownTotal); cp.textContent = n === D.length ? '−8% vs last month' : 'of ' + won(D.reduce(function (s, d) { return s + d[1]; }, 0)) + ' total';
      rollTotal(total());
    }
  }
  function focus(i) {
    if (i === act) return;
    act = i;
    root.classList.toggle('has', i >= 0 && on[i]);
    segs.forEach(function (c, k) { c.classList.toggle('on', k === i && on[k]); });
    items.forEach(function (b, k) { b.classList.toggle('on', k === i); });
    paint(); label();
  }
  function toggle(i) {
    if (on[i] && on.filter(Boolean).length === 1) { items[i].animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-5px)' }, { transform: 'translateX(4px)' }, { transform: 'none' }], { duration: 300 }); return; }
    on[i] = !on[i];
    items[i].setAttribute('aria-pressed', String(on[i]));
    items[i].setAttribute('aria-label', D[i][0] + ' ₩' + D[i][1].toLocaleString('ko-KR') + ', ' + (on[i] ? 'included' : 'excluded'));
    morph(false);
    act = -2; focus(on[i] ? i : -1);
  }
  shownTotal = 0; label();
  morph(!rm);
})();
</script>
```

[Note] If the lucian-uxui skill is installed, Claude Code can bring in the same element by number: "/lucian-uxui add element #097".

</details>

---

### 8. #449 — Pagination (Thanh phân trang 7 vị trí cố định)
- **File gốc:** `Pagination.txt`
- **Trạng thái áp dụng trong dự án:** Đang dùng cho phân trang danh sách hồ sơ trong Tab 3 BTC.

<details>
<summary>Xem hướng dẫn tích hợp & mã nguồn đầy đủ (Pagination.txt)</summary>

#### Hướng dẫn tích hợp chuẩn (Prompt Instructions)
```text
[Element] Pagination (449, Menus & Tabs)
[What it does] Just the page-number bar. The pill around the current page springs over to the next number, and when the window shifts, ellipses and numbers roll up or down into each other. There are always seven slots so the bar never changes width, and the previous and next buttons dim at the ends.
[How to use it] Press next and the page numbers

Please add the UI element below to my project.

[Check first]
1. Find out the project’s framework (React, Next, Vue, Svelte, plain HTML, etc.), styling approach (CSS modules, Tailwind, global CSS) and existing theming approach (data-theme, a dark class, CSS variables).
2. Locate the file and any existing element at the insertion point first, and report where that element is used.

[How to apply]
3. Add it as a new component at the insertion point. If there is a replacement target, replace that element with the one below.
4. Keep existing data, props, event handlers, form values and accessibility attributes (labels, aria, keyboard support) as they are.
5. Port the structure, shapes and motion values (durations, curves, delays) of the code below as they are. Convert it into components and state for the framework, but do not guess a new design.
6. Map the --ux-* color tokens below to the project’s existing theme variables. Keep both the light and dark values and check both themes.
7. Keep styles inside this element’s class (.uNNN) and do not change global CSS or global scripts. Make sure the class names do not clash with existing ones.
8. Replace the sample copy and sample data with the project’s real data. Do not bring over gallery-only screens or demo code. Keep the one-line license comment at the top of the new component file.
9. Check that the feature and its final states still work with prefers-reduced-motion turned on.

[Report when done]
10. List the files you changed, behavior that differs from the old element, what you checked (both themes, mobile width, keyboard) and anything you could not check.

[Insertion point] Write the page or component name here
[Replacement target] Write the file path or component name of the existing element, or "none"
```

#### Mã nguồn gốc (HTML / CSS / JS)
```html
<!-- Lucian UX/UI Prompt #449 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#449 -->
<style>
:root{
  color-scheme:light;
  --ux-page:#F4F2EE;
  --ux-surface:#FFFFFF;
  --ux-surface-2:#F5F3EF;
  --ux-surface-3:#EAE7E1;
  --ux-ink:#16151B;
  --ux-ink-2:#57535F;
  --ux-ink-3:#8E8A97;
  --ux-line:rgba(22,21,27,.09);
  --ux-line-2:rgba(22,21,27,.17);
  --ux-accent:#6A57F2;
  --ux-accent-2:#2F8FE0;
  --ux-accent-soft:rgba(106,87,242,.12);
  --ux-accent-ink:#FFFFFF;
  --ux-mint:#119C72;
  --ux-warn:#D6731E;
  --ux-danger:#D93A55;
  --ux-glass:rgba(255,255,255,.58);
  --ux-glass-line:rgba(255,255,255,.85);
  --ux-shadow:rgba(40,30,80,.14);
  --ux-shadow-strong:rgba(40,30,80,.3);
  --ux-grad:linear-gradient(120deg,#7B61FF,#3D8BFF 55%,#1FB89A);
  --ux-ease:cubic-bezier(.2,.8,.2,1);
  --ux-spring:cubic-bezier(.34,1.45,.64,1);
}
@media (prefers-color-scheme:dark){
  :root:not([data-theme="light"]){
    color-scheme:dark;
    --ux-page:#07080D;
    --ux-surface:#13141C;
    --ux-surface-2:#1A1B25;
    --ux-surface-3:#252632;
    --ux-ink:#F4F0E8;
    --ux-ink-2:rgba(244,240,232,.68);
    --ux-ink-3:rgba(244,240,232,.42);
    --ux-line:rgba(255,255,255,.08);
    --ux-line-2:rgba(255,255,255,.16);
    --ux-accent:#B7A4FF;
    --ux-accent-2:#7DB4FF;
    --ux-accent-soft:rgba(183,164,255,.15);
    --ux-accent-ink:#0B0C12;
    --ux-mint:#7EE8C0;
    --ux-warn:#FFB26B;
    --ux-danger:#FF7D8C;
    --ux-glass:rgba(255,255,255,.07);
    --ux-glass-line:rgba(255,255,255,.18);
    --ux-shadow:rgba(0,0,0,.45);
    --ux-shadow-strong:rgba(0,0,0,.72);
    --ux-grad:linear-gradient(120deg,#B7A4FF,#7DB4FF 55%,#A5F2D3);
  }
}
:root[data-theme="dark"]{
  color-scheme:dark;
  --ux-page:#07080D;
  --ux-surface:#13141C;
  --ux-surface-2:#1A1B25;
  --ux-surface-3:#252632;
  --ux-ink:#F4F0E8;
  --ux-ink-2:rgba(244,240,232,.68);
  --ux-ink-3:rgba(244,240,232,.42);
  --ux-line:rgba(255,255,255,.08);
  --ux-line-2:rgba(255,255,255,.16);
  --ux-accent:#B7A4FF;
  --ux-accent-2:#7DB4FF;
  --ux-accent-soft:rgba(183,164,255,.15);
  --ux-accent-ink:#0B0C12;
  --ux-mint:#7EE8C0;
  --ux-warn:#FFB26B;
  --ux-danger:#FF7D8C;
  --ux-glass:rgba(255,255,255,.07);
  --ux-glass-line:rgba(255,255,255,.18);
  --ux-shadow:rgba(0,0,0,.45);
  --ux-shadow-strong:rgba(0,0,0,.72);
  --ux-grad:linear-gradient(120deg,#B7A4FF,#7DB4FF 55%,#A5F2D3);
}

.ux,.ux *,.ux *::before,.ux *::after{box-sizing:border-box}
.ux{
  font-family:"Pretendard Variable",Pretendard,-apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Segoe UI",Roboto,"Noto Sans KR",sans-serif;
  color:var(--ux-ink);-webkit-font-smoothing:antialiased;letter-spacing:-.01em;
  -webkit-tap-highlight-color:transparent;
  word-break:keep-all;overflow-wrap:break-word;
}

:where(.ux) :is(button,input,textarea,select){font:inherit;color:inherit}
:where(.ux) button{cursor:pointer}
.ux :focus-visible{outline:2px solid var(--ux-accent);outline-offset:3px}
.ux [hidden]{display:none!important}

@media (prefers-reduced-motion:reduce){
  .ux,.ux *,.ux *::before,.ux *::after{
    animation-duration:.001ms!important;animation-iteration-count:1!important;
    transition-duration:.001ms!important;scroll-behavior:auto!important;
  }
}
</style>

<style>
.u449{position:relative;width:340px;height:300px;display:grid;place-items:center}
.u449-nav{display:flex;align-items:center;gap:6px;padding:6px;border-radius:16px;background:var(--ux-surface);box-shadow:inset 0 0 0 1px var(--ux-line),0 10px 26px -18px var(--ux-shadow-strong)}
.u449-ar{width:32px;height:36px;display:grid;place-items:center;border:0;border-radius:10px;background:none;color:var(--ux-ink-2);transition:background .2s,color .2s,opacity .25s,transform .35s var(--ux-spring)}
.u449-ar:hover:not(:disabled){background:var(--ux-surface-2);color:var(--ux-ink)}
.u449-ar:active:not(:disabled){transform:scale(.9)}
.u449-ar:disabled{opacity:.3;cursor:default}
.u449-ar svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.u449 button:focus-visible{outline:2px solid var(--ux-accent);outline-offset:1px}
.u449-sl{position:relative;display:grid;grid-template-columns:repeat(7,32px);gap:2px}
.u449-pill{position:absolute;left:0;top:0;width:32px;height:36px;border-radius:10px;background:var(--ux-ink);transform:translateX(var(--x,0px));transition:transform .55s var(--ux-spring)}
.u449-pill.is-sq{animation:u449-sq .55s var(--ux-ease)}
@keyframes u449-sq{35%{scale:1.22 .9}}
.u449-n{position:relative;width:32px;height:36px;padding:0;border:0;border-radius:10px;background:none;font-size:13.5px;font-weight:600;font-variant-numeric:tabular-nums;color:var(--ux-ink-2);overflow:hidden;transition:color .3s,background .2s}
.u449-n:hover:not(.is-dots):not([aria-current]){background:var(--ux-surface-2);color:var(--ux-ink)}
.u449-n[aria-current]{color:var(--ux-surface)}
.u449-n.is-dots{cursor:default;color:var(--ux-ink-3)}
.u449-n span{position:absolute;inset:0;display:grid;place-items:center}
.u449-n span.is-in{animation:u449-in .4s var(--ux-spring)}
.u449-n span.is-out{animation:u449-out .3s var(--ux-ease) forwards}
.u449-n.is-back span.is-in{animation-name:u449-in-b}
.u449-n.is-back span.is-out{animation-name:u449-out-b}
@keyframes u449-in{from{transform:translateY(22px);opacity:0}}
@keyframes u449-out{to{transform:translateY(-22px);opacity:0}}
@keyframes u449-in-b{from{transform:translateY(-22px);opacity:0}}
@keyframes u449-out-b{to{transform:translateY(22px);opacity:0}}
.u449-live{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
</style>
<div class="ux u449">
  <nav class="u449-nav" aria-label="Pages">
    <button type="button" class="u449-ar u449-pv" aria-label="Previous page"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10 3.5 5.5 8l4.5 4.5"/></svg></button>
    <div class="u449-sl"><span class="u449-pill" aria-hidden="true"></span></div>
    <button type="button" class="u449-ar u449-nx" aria-label="Next page"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3.5 10.5 8 6 12.5"/></svg></button>
  </nav>
  <p class="u449-live" role="status"></p>
</div>

<script>
(function () {
  var root = document.currentScript.previousElementSibling;
  var T = { page: function (n) { return 'Page ' + n; } };
  var TOTAL = 20, cur = 1;
  var sl = root.querySelector('.u449-sl'), pill = root.querySelector('.u449-pill'), pv = root.querySelector('.u449-pv'), nx = root.querySelector('.u449-nx'), live = root.querySelector('.u449-live');
  var slots = [];
  for (var k = 0; k < 7; k++) { var b = document.createElement('button'); b.type = 'button'; b.className = 'u449-n'; b.innerHTML = '<span></span>'; sl.appendChild(b); slots.push(b); }
  function win(c) {
    if (c <= 4) return [1, 2, 3, 4, 5, '', TOTAL];
    if (c >= TOTAL - 3) return [1, '', TOTAL - 4, TOTAL - 3, TOTAL - 2, TOTAL - 1, TOTAL];
    return [1, '', c - 1, c, c + 1, '', TOTAL];
  }
  function render(back) {
    win(cur).forEach(function (v, k) {
      var b = slots[k], old = b.getAttribute('data-v');
      b.classList.toggle('is-dots', v === '');
      if (v === '') { b.setAttribute('aria-hidden', 'true'); b.tabIndex = -1; b.removeAttribute('aria-label'); }
      else { b.removeAttribute('aria-hidden'); b.tabIndex = 0; b.setAttribute('aria-label', T.page(v)); }
      if (v === cur) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current');
      if (old === String(v)) return;
      b.setAttribute('data-v', v);
      var txt = v === '' ? '…' : String(v);
      if (old === null) { b.firstChild.textContent = txt; return; }
      b.querySelectorAll('.is-out').forEach(function (s) { s.remove(); });
      var o = b.querySelector('span'), s = document.createElement('span');
      s.textContent = txt; s.className = 'is-in';
      b.classList.toggle('is-back', !!back);
      o.className = 'is-out'; b.appendChild(s);
      setTimeout(function () { if (o.isConnected) o.remove(); }, 320);
    });
    var at = win(cur).indexOf(cur);
    pill.style.setProperty('--x', (at * 34) + 'px');
    pv.disabled = cur === 1; nx.disabled = cur === TOTAL;
  }
  function go(n) {
    n = Math.max(1, Math.min(TOTAL, n));
    if (n === cur) return;
    var back = n < cur; cur = n;
    pill.classList.remove('is-sq'); void pill.offsetWidth; pill.classList.add('is-sq');
    render(back);
    live.textContent = T.page(cur);
  }
  slots.forEach(function (b) { b.addEventListener('click', function () { var v = b.getAttribute('data-v'); if (v) go(+v); }); });
  pv.addEventListener('click', function () { go(cur - 1); });
  nx.addEventListener('click', function () { go(cur + 1); });
  render(false);
})();
</script>
```

[Note] If the lucian-uxui skill is installed, Claude Code can bring in the same element by number: "/lucian-uxui add element #449".

</details>

---

### 9. #478 — QR Code Share (Thẻ chia sẻ QR vẽ bằng SVG thật)
- **File gốc:** `QR code share.txt`
- **Trạng thái áp dụng trong dự án:** Đang dùng cho modal chia sẻ link Cổng Đăng Ký & Tra cứu.

<details>
<summary>Xem hướng dẫn tích hợp & mã nguồn đầy đủ (QR code share.txt)</summary>

#### Hướng dẫn tích hợp chuẩn (Prompt Instructions)
```text
[Element] QR code share (478, Cards & Content)
[What it does] A share card that hands over a link as a QR code. The code isn’t a picture: the address is really encoded and drawn as SVG, so a phone camera opens it. When it scrolls into view the corner brackets close in and a beam of light sweeps down across it. Press Copy link and the button turns mint, reading Copied as a check draws in.
[How to use it] Press Copy link. You can also scan the code with a phone camera

Please add the UI element below to my project.

[Check first]
1. Find out the project’s framework (React, Next, Vue, Svelte, plain HTML, etc.), styling approach (CSS modules, Tailwind, global CSS) and existing theming approach (data-theme, a dark class, CSS variables).
2. Locate the file and any existing element at the insertion point first, and report where that element is used.

[How to apply]
3. Add it as a new component at the insertion point. If there is a replacement target, replace that element with the one below.
4. Keep existing data, props, event handlers, form values and accessibility attributes (labels, aria, keyboard support) as they are.
5. Port the structure, shapes and motion values (durations, curves, delays) of the code below as they are. Convert it into components and state for the framework, but do not guess a new design.
6. Map the --ux-* color tokens below to the project’s existing theme variables. Keep both the light and dark values and check both themes.
7. Keep styles inside this element’s class (.uNNN) and do not change global CSS or global scripts. Make sure the class names do not clash with existing ones.
8. Replace the sample copy and sample data with the project’s real data. Do not bring over gallery-only screens or demo code. Keep the one-line license comment at the top of the new component file.
9. Check that the feature and its final states still work with prefers-reduced-motion turned on.

[Report when done]
10. List the files you changed, behavior that differs from the old element, what you checked (both themes, mobile width, keyboard) and anything you could not check.

[Insertion point] Write the page or component name here
[Replacement target] Write the file path or component name of the existing element, or "none"
```

#### Mã nguồn gốc (HTML / CSS / JS)
```html
<!-- Lucian UX/UI Prompt #478 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#478 -->
<style>
:root{
  color-scheme:light;
  --ux-page:#F4F2EE;
  --ux-surface:#FFFFFF;
  --ux-surface-2:#F5F3EF;
  --ux-surface-3:#EAE7E1;
  --ux-ink:#16151B;
  --ux-ink-2:#57535F;
  --ux-ink-3:#8E8A97;
  --ux-line:rgba(22,21,27,.09);
  --ux-line-2:rgba(22,21,27,.17);
  --ux-accent:#6A57F2;
  --ux-accent-2:#2F8FE0;
  --ux-accent-soft:rgba(106,87,242,.12);
  --ux-accent-ink:#FFFFFF;
  --ux-mint:#119C72;
  --ux-warn:#D6731E;
  --ux-danger:#D93A55;
  --ux-glass:rgba(255,255,255,.58);
  --ux-glass-line:rgba(255,255,255,.85);
  --ux-shadow:rgba(40,30,80,.14);
  --ux-shadow-strong:rgba(40,30,80,.3);
  --ux-grad:linear-gradient(120deg,#7B61FF,#3D8BFF 55%,#1FB89A);
  --ux-ease:cubic-bezier(.2,.8,.2,1);
  --ux-spring:cubic-bezier(.34,1.45,.64,1);
}
@media (prefers-color-scheme:dark){
  :root:not([data-theme="light"]){
    color-scheme:dark;
    --ux-page:#07080D;
    --ux-surface:#13141C;
    --ux-surface-2:#1A1B25;
    --ux-surface-3:#252632;
    --ux-ink:#F4F0E8;
    --ux-ink-2:rgba(244,240,232,.68);
    --ux-ink-3:rgba(244,240,232,.42);
    --ux-line:rgba(255,255,255,.08);
    --ux-line-2:rgba(255,255,255,.16);
    --ux-accent:#B7A4FF;
    --ux-accent-2:#7DB4FF;
    --ux-accent-soft:rgba(183,164,255,.15);
    --ux-accent-ink:#0B0C12;
    --ux-mint:#7EE8C0;
    --ux-warn:#FFB26B;
    --ux-danger:#FF7D8C;
    --ux-glass:rgba(255,255,255,.07);
    --ux-glass-line:rgba(255,255,255,.18);
    --ux-shadow:rgba(0,0,0,.45);
    --ux-shadow-strong:rgba(0,0,0,.72);
    --ux-grad:linear-gradient(120deg,#B7A4FF,#7DB4FF 55%,#A5F2D3);
  }
}
:root[data-theme="dark"]{
  color-scheme:dark;
  --ux-page:#07080D;
  --ux-surface:#13141C;
  --ux-surface-2:#1A1B25;
  --ux-surface-3:#252632;
  --ux-ink:#F4F0E8;
  --ux-ink-2:rgba(244,240,232,.68);
  --ux-ink-3:rgba(244,240,232,.42);
  --ux-line:rgba(255,255,255,.08);
  --ux-line-2:rgba(255,255,255,.16);
  --ux-accent:#B7A4FF;
  --ux-accent-2:#7DB4FF;
  --ux-accent-soft:rgba(183,164,255,.15);
  --ux-accent-ink:#0B0C12;
  --ux-mint:#7EE8C0;
  --ux-warn:#FFB26B;
  --ux-danger:#FF7D8C;
  --ux-glass:rgba(255,255,255,.07);
  --ux-glass-line:rgba(255,255,255,.18);
  --ux-shadow:rgba(0,0,0,.45);
  --ux-shadow-strong:rgba(0,0,0,.72);
  --ux-grad:linear-gradient(120deg,#B7A4FF,#7DB4FF 55%,#A5F2D3);
}

.ux,.ux *,.ux *::before,.ux *::after{box-sizing:border-box}
.ux{
  font-family:"Pretendard Variable",Pretendard,-apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Segoe UI",Roboto,"Noto Sans KR",sans-serif;
  color:var(--ux-ink);-webkit-font-smoothing:antialiased;letter-spacing:-.01em;
  -webkit-tap-highlight-color:transparent;
  word-break:keep-all;overflow-wrap:break-word;
}

:where(.ux) :is(button,input,textarea,select){font:inherit;color:inherit}
:where(.ux) button{cursor:pointer}
.ux :focus-visible{outline:2px solid var(--ux-accent);outline-offset:3px}
.ux [hidden]{display:none!important}

@media (prefers-reduced-motion:reduce){
  .ux,.ux *,.ux *::before,.ux *::after{
    animation-duration:.001ms!important;animation-iteration-count:1!important;
    transition-duration:.001ms!important;scroll-behavior:auto!important;
  }
}
</style>

<style>
.u478{position:relative;width:340px;height:300px;display:grid;place-items:center}
.u478-c{position:relative;width:228px;padding:16px;border-radius:22px;background:var(--ux-surface);background:light-dark(var(--ux-surface),var(--ux-surface-2));box-shadow:0 0 0 1px var(--ux-line),0 1px 2px var(--ux-shadow),0 22px 44px -26px var(--ux-shadow-strong)}

.u478-q{position:relative;width:140px;height:140px;margin:6px auto 0;border-radius:16px;background:#FFFFFF;box-shadow:0 0 0 1px rgba(22,21,27,.08),0 8px 18px -12px rgba(22,21,27,.35)}
.u478-q svg{position:absolute;inset:0;width:100%;height:100%;border-radius:16px}
.u478-q .m{fill:#16151B}
.u478-q .f{fill:none;stroke:#16151B}
.u478-q .e{fill:#6A57F2}
.u478-br{position:absolute;inset:-7px;pointer-events:none;opacity:0;transform:scale(1.14);transition:opacity .3s var(--ux-ease),transform .6s cubic-bezier(.34,1.6,.5,1)}
.u478-br i{position:absolute;width:18px;height:18px;border:2.5px solid var(--ux-accent);border-radius:7px}
.u478-br i:nth-child(1){left:0;top:0;border-right:0;border-bottom:0;border-radius:9px 0 0 0}
.u478-br i:nth-child(2){right:0;top:0;border-left:0;border-bottom:0;border-radius:0 9px 0 0}
.u478-br i:nth-child(3){left:0;bottom:0;border-right:0;border-top:0;border-radius:0 0 0 9px}
.u478-br i:nth-child(4){right:0;bottom:0;border-left:0;border-top:0;border-radius:0 0 9px 0}
.u478.is-in .u478-br{opacity:1;transform:none}
.u478-sc{position:absolute;inset:0;border-radius:16px;overflow:hidden;pointer-events:none}
.u478-sc i{position:absolute;left:-10%;right:-10%;top:0;height:46px;margin-top:-46px;background:linear-gradient(180deg,transparent,rgba(106,87,242,.16) 70%,rgba(106,87,242,.5) 96%,transparent);opacity:0}
.u478-sc i::after{content:"";position:absolute;left:8%;right:8%;bottom:1px;height:2px;border-radius:2px;background:#6A57F2;box-shadow:0 0 10px 2px rgba(106,87,242,.6)}
.u478.is-in .u478-sc i{animation:u478-scan 4.2s cubic-bezier(.45,.05,.35,1) .45s infinite}
@keyframes u478-scan{0%{opacity:0;transform:translateY(0)}6%{opacity:1}38%{opacity:1;transform:translateY(186px)}44%,100%{opacity:0;transform:translateY(186px)}}
.u478-u{margin:14px 0 10px;font-size:12px;font-weight:600;color:var(--ux-ink-2);text-align:center;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;letter-spacing:0}
.u478-cp{position:relative;display:grid;width:100%;height:40px;padding:0;border:0;border-radius:12px;background:var(--ux-ink);color:var(--ux-surface);font-size:13.5px;font-weight:700;overflow:hidden;transition:transform .45s cubic-bezier(.34,1.7,.5,1),background-color .35s var(--ux-ease)}
.u478-cp:hover{transform:translateY(-1px)}
.u478-cp:active{transform:scale(.96);transition-duration:.1s}
.u478 .u478-cp:focus-visible{outline:2px solid var(--ux-accent);outline-offset:3px}
.u478-cp>span{grid-area:1/1;display:flex;align-items:center;justify-content:center;gap:7px;transition:opacity .2s,transform .45s cubic-bezier(.34,1.6,.5,1),filter .2s}
.u478-cp>span+span{opacity:0;transform:translateY(12px);filter:blur(3px)}
.u478-cp svg{width:15px;height:15px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
.u478-cp .ck path{stroke-dasharray:20;stroke-dashoffset:20;transition:stroke-dashoffset .35s var(--ux-ease) .18s}
.u478-cp.is-ok{background:var(--ux-mint);animation:u478-ok .5s cubic-bezier(.34,1.7,.5,1)}
@keyframes u478-ok{35%{transform:scale(1.05)}}
.u478-cp.is-ok>span:first-child{opacity:0;transform:translateY(-12px);filter:blur(3px)}
.u478-cp.is-ok>span+span{opacity:1;transform:none;filter:none}
.u478-cp.is-ok .ck path{stroke-dashoffset:0}
.u478-live{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
</style>
<div class="ux u478" data-url="https://lucianlabs.dev/uxui-prompt">
  <section class="u478-c">
    <div class="u478-q"><span class="u478-br" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span class="u478-sc" aria-hidden="true"><i></i></span></div>
    <p class="u478-u"></p>
    <button type="button" class="u478-cp"><span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 14a4.2 4.2 0 0 0 6 0l3-3a4.2 4.2 0 0 0-6-6l-1 1"/><path d="M14 10a4.2 4.2 0 0 0-6 0l-3 3a4.2 4.2 0 0 0 6 6l1-1"/></svg>Copy link</span><span aria-hidden="true"><svg class="ck" viewBox="0 0 24 24"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>Copied</span></button>
  </section>
  <p class="u478-live" role="status"></p>
</div>

<script>
(function () {
  var root = document.currentScript.previousElementSibling;
  var url = root.dataset.url, box = root.querySelector('.u478-q'), cp = root.querySelector('.u478-cp'), live = root.querySelector('.u478-live');
  root.querySelector('.u478-u').textContent = url.replace(/^https?:\/\//, '');

  var EC = [null, [10, 1, 16], [16, 1, 28], [26, 1, 44], [18, 2, 32], [24, 2, 43], [16, 4, 27]];
  var AL = [null, [], [6, 18], [6, 22], [6, 26], [6, 30], [6, 34]];
  function mul(x, y) { var z = 0; for (var i = 7; i >= 0; i--) { z = (z << 1) ^ ((z >>> 7) * 0x11D); z ^= ((y >>> i) & 1) * x; } return z; }
  function rsDiv(n) {
    var r = []; for (var i = 0; i < n - 1; i++) r.push(0); r.push(1);
    var g = 1;
    for (i = 0; i < n; i++) { for (var j = 0; j < r.length; j++) { r[j] = mul(r[j], g); if (j + 1 < r.length) r[j] ^= r[j + 1]; } g = mul(g, 2); }
    return r;
  }
  function rsRem(data, div) {
    var r = div.map(function () { return 0; });
    data.forEach(function (b) { var f = b ^ r.shift(); r.push(0); div.forEach(function (c, i) { r[i] ^= mul(c, f); }); });
    return r;
  }
  function qr(text) {
    var bytes = [].slice.call(new TextEncoder().encode(text)), v = 1;
    while (v < 6 && 12 + bytes.length * 8 > EC[v][1] * EC[v][2] * 8) v++;
    var ecn = EC[v][0], nb = EC[v][1], dpb = EC[v][2], cap = nb * dpb * 8;
    var bits = [];
    function put(val, len) { for (var i = len - 1; i >= 0; i--) bits.push((val >>> i) & 1); }
    put(4, 4); put(bytes.length, 8); bytes.forEach(function (b) { put(b, 8); });
    put(0, Math.min(4, cap - bits.length));
    while (bits.length % 8) bits.push(0);
    for (var pad = 0xEC; bits.length < cap; pad ^= 0xEC ^ 0x11) put(pad, 8);
    var data = []; for (var i = 0; i < bits.length; i += 8) { var b = 0; for (var k = 0; k < 8; k++) b = b << 1 | bits[i + k]; data.push(b); }
    var div = rsDiv(ecn), blocks = [], ecs = [];
    for (i = 0; i < nb; i++) { var blk = data.slice(i * dpb, (i + 1) * dpb); blocks.push(blk); ecs.push(rsRem(blk, div)); }
    var all = [];
    for (i = 0; i < dpb; i++) blocks.forEach(function (bk) { all.push(bk[i]); });
    for (i = 0; i < ecn; i++) ecs.forEach(function (e) { all.push(e[i]); });
    var n = 17 + 4 * v, M = [], F = [];
    for (i = 0; i < n; i++) { M.push(new Array(n).fill(false)); F.push(new Array(n).fill(false)); }
    function set(x, y, d) { M[y][x] = d; F[y][x] = true; }
    for (i = 0; i < n; i++) { set(6, i, i % 2 === 0); set(i, 6, i % 2 === 0); }
    [[3, 3], [n - 4, 3], [3, n - 4]].forEach(function (c) {
      for (var dy = -4; dy <= 4; dy++) for (var dx = -4; dx <= 4; dx++) {
        var x = c[0] + dx, y = c[1] + dy, d = Math.max(Math.abs(dx), Math.abs(dy));
        if (x >= 0 && x < n && y >= 0 && y < n) set(x, y, d !== 2 && d !== 4);
      }
    });
    var al = AL[v], last = al.length - 1;
    al.forEach(function (ax, ii) { al.forEach(function (ay, jj) {
      if ((ii === 0 && jj === 0) || (ii === 0 && jj === last) || (ii === last && jj === 0)) return;
      for (var dy = -2; dy <= 2; dy++) for (var dx = -2; dx <= 2; dx++) set(ax + dx, ay + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1);
    }); });
    function format(mask) {
      var d = (0 << 3) | mask, r = d;
      for (var i = 0; i < 10; i++) r = (r << 1) ^ ((r >>> 9) * 0x537);
      var fb = ((d << 10) | r) ^ 0x5412, bit = function (i) { return ((fb >>> i) & 1) === 1; };
      for (i = 0; i <= 5; i++) set(8, i, bit(i));
      set(8, 7, bit(6)); set(8, 8, bit(7)); set(7, 8, bit(8));
      for (i = 9; i < 15; i++) set(14 - i, 8, bit(i));
      for (i = 0; i < 8; i++) set(n - 1 - i, 8, bit(i));
      for (i = 8; i < 15; i++) set(8, n - 15 + i, bit(i));
      set(8, n - 8, true);
    }
    format(0);
    var bi = 0, total = all.length * 8;
    for (var right = n - 1; right >= 1; right -= 2) {
      if (right === 6) right = 5;
      for (var vert = 0; vert < n; vert++) for (var j = 0; j < 2; j++) {
        var x = right - j, up = ((right + 1) & 2) === 0, y = up ? n - 1 - vert : vert;
        if (!F[y][x] && bi < total) { M[y][x] = ((all[bi >>> 3] >>> (7 - (bi & 7))) & 1) === 1; bi++; }
      }
    }
    var MASKS = [
      function (x, y) { return (x + y) % 2 === 0; }, function (x, y) { return y % 2 === 0; },
      function (x) { return x % 3 === 0; }, function (x, y) { return (x + y) % 3 === 0; },
      function (x, y) { return (Math.floor(x / 3) + Math.floor(y / 2)) % 2 === 0; }, function (x, y) { return x * y % 2 + x * y % 3 === 0; },
      function (x, y) { return (x * y % 2 + x * y % 3) % 2 === 0; }, function (x, y) { return ((x + y) % 2 + x * y % 3) % 2 === 0; }
    ];
    function apply(m) { for (var y = 0; y < n; y++) for (var x = 0; x < n; x++) if (!F[y][x] && MASKS[m](x, y)) M[y][x] = !M[y][x]; }
    function penalty() {
      var p = 0, dark = 0, y, x, lines = [];
      for (y = 0; y < n; y++) { var row = '', col = ''; for (x = 0; x < n; x++) { row += M[y][x] ? 1 : 0; col += M[x][y] ? 1 : 0; if (M[y][x]) dark++; } lines.push(row, col); }
      lines.forEach(function (s) {
        (s.match(/0{5,}|1{5,}/g) || []).forEach(function (r) { p += r.length - 2; });
        p += 40 * ((s.match(/(?=10111010000|00001011101)/g) || []).length);
      });
      for (y = 0; y < n - 1; y++) for (x = 0; x < n - 1; x++) { var c = M[y][x]; if (c === M[y][x + 1] && c === M[y + 1][x] && c === M[y + 1][x + 1]) p += 3; }
      return p + 10 * Math.floor(Math.abs(dark * 20 / (n * n) - 10));
    }
    var best = 0, bestP = Infinity;
    for (var m = 0; m < 8; m++) { apply(m); format(m); var sc = penalty(); if (sc < bestP) { bestP = sc; best = m; } apply(m); }
    apply(best); format(best);
    return { n: n, M: M, F: F };
  }

  var Q = qr(url), n = Q.n, pad = 3, W = n + pad * 2, d = '';
  function inFinder(x, y) { return (x < 7 && y < 7) || (x >= n - 7 && y < 7) || (x < 7 && y >= n - 7); }
  for (var y = 0; y < n; y++) for (var x = 0; x < n; x++) if (Q.M[y][x] && !inFinder(x, y)) d += 'M' + (x + pad + 0.06) + ' ' + (y + pad + 0.06) + 'h.88v.88h-.88z';
  var eyes = '';
  [[0, 0], [n - 7, 0], [0, n - 7]].forEach(function (c) {
    var X = c[0] + pad, Y = c[1] + pad;
    eyes += '<rect class="f" x="' + (X + 0.5) + '" y="' + (Y + 0.5) + '" width="6" height="6" rx="1.7" stroke-width="1"/>' +
      '<rect class="e" x="' + (X + 2) + '" y="' + (Y + 2) + '" width="3" height="3" rx=".9"/>';
  });
  var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 ' + W + ' ' + W);
  svg.setAttribute('role', 'img');
  svg.setAttribute('aria-label', 'QR code: ' + url);
  svg.setAttribute('shape-rendering', 'geometricPrecision');
  svg.innerHTML = '<path class="m" d="' + d + '"/>' + eyes;
  box.insertBefore(svg, box.firstChild);

  var t1 = 0;
  cp.addEventListener('click', function () {
    try { if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(url).catch(function () {}); } catch (e) {  }
    cp.classList.remove('is-ok'); void cp.offsetWidth; cp.classList.add('is-ok');
    live.textContent = 'Link copied';
    clearTimeout(t1);
    t1 = setTimeout(function () { if (root.isConnected) { cp.classList.remove('is-ok'); live.textContent = ''; } }, 2200);
  });
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) { if (es.some(function (e) { return e.isIntersecting; })) { io.disconnect(); root.classList.add('is-in'); } }, { threshold: .4 });
    io.observe(root);
  } else root.classList.add('is-in');
})();
</script>
```

[Note] If the lucian-uxui skill is installed, Claude Code can bring in the same element by number: "/lucian-uxui add element #478".

</details>

---

### 10. #045 — Full-Screen Menu from the Button (Menu toàn màn hình bung tròn)
- **File gốc:** `Full-screen menu from the button.txt`
- **Trạng thái áp dụng trong dự án:** Đang dùng cho menu điều hướng trên giao diện điện thoại (Mobile).

<details>
<summary>Xem hướng dẫn tích hợp & mã nguồn đầy đủ (Full-screen menu from the button.txt)</summary>

#### Hướng dẫn tích hợp chuẩn (Prompt Instructions)
```text
[Element] Full-screen menu from the button (045, Menus & Tabs)
[What it does] While the hamburger’s three lines fold into an ×, the menu screen spreads out as a circle from the button and covers the screen. The page behind steps back slightly, and the big menu words rise line by line.
[How to use it] Open and close the menu with the button in the top right. Esc closes it too, and while it is open Tab stays inside the menu

Please add the UI element below to my project.

[Check first]
1. Find out the project’s framework (React, Next, Vue, Svelte, plain HTML, etc.), styling approach (CSS modules, Tailwind, global CSS) and existing theming approach (data-theme, a dark class, CSS variables).
2. Locate the file and any existing element at the insertion point first, and report where that element is used.

[How to apply]
3. Add it as a new component at the insertion point. If there is a replacement target, replace that element with the one below.
4. Keep existing data, props, event handlers, form values and accessibility attributes (labels, aria, keyboard support) as they are.
5. Port the structure, shapes and motion values (durations, curves, delays) of the code below as they are. Convert it into components and state for the framework, but do not guess a new design.
6. Map the --ux-* color tokens below to the project’s existing theme variables. Keep both the light and dark values and check both themes.
7. Keep styles inside this element’s class (.uNNN) and do not change global CSS or global scripts. Make sure the class names do not clash with existing ones.
8. Replace the sample copy and sample data with the project’s real data. Do not bring over gallery-only screens or demo code. Keep the one-line license comment at the top of the new component file.
9. Check that the feature and its final states still work with prefers-reduced-motion turned on.

[Report when done]
10. List the files you changed, behavior that differs from the old element, what you checked (both themes, mobile width, keyboard) and anything you could not check.

[Insertion point] Write the page or component name here
[Replacement target] Write the file path or component name of the existing element, or "none"
```

#### Mã nguồn gốc (HTML / CSS / JS)
```html
<!-- Lucian UX/UI Prompt #045 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#045 -->
<style>
:root{
  color-scheme:light;
  --ux-page:#F4F2EE;
  --ux-surface:#FFFFFF;
  --ux-surface-2:#F5F3EF;
  --ux-surface-3:#EAE7E1;
  --ux-ink:#16151B;
  --ux-ink-2:#57535F;
  --ux-ink-3:#8E8A97;
  --ux-line:rgba(22,21,27,.09);
  --ux-line-2:rgba(22,21,27,.17);
  --ux-accent:#6A57F2;
  --ux-accent-2:#2F8FE0;
  --ux-accent-soft:rgba(106,87,242,.12);
  --ux-accent-ink:#FFFFFF;
  --ux-mint:#119C72;
  --ux-warn:#D6731E;
  --ux-danger:#D93A55;
  --ux-glass:rgba(255,255,255,.58);
  --ux-glass-line:rgba(255,255,255,.85);
  --ux-shadow:rgba(40,30,80,.14);
  --ux-shadow-strong:rgba(40,30,80,.3);
  --ux-grad:linear-gradient(120deg,#7B61FF,#3D8BFF 55%,#1FB89A);
  --ux-ease:cubic-bezier(.2,.8,.2,1);
  --ux-spring:cubic-bezier(.34,1.45,.64,1);
}
@media (prefers-color-scheme:dark){
  :root:not([data-theme="light"]){
    color-scheme:dark;
    --ux-page:#07080D;
    --ux-surface:#13141C;
    --ux-surface-2:#1A1B25;
    --ux-surface-3:#252632;
    --ux-ink:#F4F0E8;
    --ux-ink-2:rgba(244,240,232,.68);
    --ux-ink-3:rgba(244,240,232,.42);
    --ux-line:rgba(255,255,255,.08);
    --ux-line-2:rgba(255,255,255,.16);
    --ux-accent:#B7A4FF;
    --ux-accent-2:#7DB4FF;
    --ux-accent-soft:rgba(183,164,255,.15);
    --ux-accent-ink:#0B0C12;
    --ux-mint:#7EE8C0;
    --ux-warn:#FFB26B;
    --ux-danger:#FF7D8C;
    --ux-glass:rgba(255,255,255,.07);
    --ux-glass-line:rgba(255,255,255,.18);
    --ux-shadow:rgba(0,0,0,.45);
    --ux-shadow-strong:rgba(0,0,0,.72);
    --ux-grad:linear-gradient(120deg,#B7A4FF,#7DB4FF 55%,#A5F2D3);
  }
}
:root[data-theme="dark"]{
  color-scheme:dark;
  --ux-page:#07080D;
  --ux-surface:#13141C;
  --ux-surface-2:#1A1B25;
  --ux-surface-3:#252632;
  --ux-ink:#F4F0E8;
  --ux-ink-2:rgba(244,240,232,.68);
  --ux-ink-3:rgba(244,240,232,.42);
  --ux-line:rgba(255,255,255,.08);
  --ux-line-2:rgba(255,255,255,.16);
  --ux-accent:#B7A4FF;
  --ux-accent-2:#7DB4FF;
  --ux-accent-soft:rgba(183,164,255,.15);
  --ux-accent-ink:#0B0C12;
  --ux-mint:#7EE8C0;
  --ux-warn:#FFB26B;
  --ux-danger:#FF7D8C;
  --ux-glass:rgba(255,255,255,.07);
  --ux-glass-line:rgba(255,255,255,.18);
  --ux-shadow:rgba(0,0,0,.45);
  --ux-shadow-strong:rgba(0,0,0,.72);
  --ux-grad:linear-gradient(120deg,#B7A4FF,#7DB4FF 55%,#A5F2D3);
}

.ux,.ux *,.ux *::before,.ux *::after{box-sizing:border-box}
.ux{
  font-family:"Pretendard Variable",Pretendard,-apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Segoe UI",Roboto,"Noto Sans KR",sans-serif;
  color:var(--ux-ink);-webkit-font-smoothing:antialiased;letter-spacing:-.01em;
  -webkit-tap-highlight-color:transparent;
  word-break:keep-all;overflow-wrap:break-word;
}

:where(.ux) :is(button,input,textarea,select){font:inherit;color:inherit}
:where(.ux) button{cursor:pointer}
.ux :focus-visible{outline:2px solid var(--ux-accent);outline-offset:3px}
.ux [hidden]{display:none!important}

@media (prefers-reduced-motion:reduce){
  .ux,.ux *,.ux *::before,.ux *::after{
    animation-duration:.001ms!important;animation-iteration-count:1!important;
    transition-duration:.001ms!important;scroll-behavior:auto!important;
  }
}
</style>

<style>
.u045{position:relative;width:340px;height:520px;border-radius:34px;overflow:hidden;isolation:isolate;background:var(--ux-surface);box-shadow:0 0 0 1px var(--ux-line),0 30px 60px -36px var(--ux-shadow-strong)}
.u045-page{position:absolute;inset:0;padding:78px 20px 20px;transform-origin:50% 0;transition:transform .7s var(--ux-ease),filter .7s var(--ux-ease)}
.u045.is-open .u045-page{transform:scale(.92) translateY(14px);filter:blur(3px)}
.u045-hero{position:relative;height:200px;border-radius:24px;overflow:hidden;background:linear-gradient(150deg,#FFB547,#FF6B8B 45%,#7B61FF)}
.u045-hero::before{content:"";position:absolute;width:190px;height:190px;right:-40px;top:-50px;border-radius:50%;background:radial-gradient(circle,rgba(255,255,255,.6),transparent 65%)}
.u045-hero::after{content:"";position:absolute;left:-30px;right:-30px;bottom:-60px;height:130px;border-radius:50%;background:rgba(20,10,40,.28);filter:blur(10px)}
.u045-hero b{position:absolute;left:18px;bottom:16px;z-index:1;font-size:12px;font-weight:800;letter-spacing:.08em;color:#fff}
.u045-page h3{margin:18px 0 6px;font-size:25px;line-height:1.18;font-weight:800;letter-spacing:-.045em}
.u045-page p{margin:0;font-size:13.5px;line-height:1.55;color:var(--ux-ink-3)}
.u045-row{display:flex;gap:8px;margin-top:16px}
.u045-row i{flex:1;height:64px;border-radius:16px;background:var(--ux-surface-2)}
.u045-top{position:absolute;left:0;right:0;top:0;height:68px;display:flex;align-items:center;justify-content:space-between;padding:0 14px 0 22px;z-index:3;color:var(--ux-ink);transition:color .4s}
.u045.is-open .u045-top{color:#F4F0E8}
.u045-logo{display:flex;align-items:center;gap:8px;font-size:16px;font-weight:800;letter-spacing:-.03em}
.u045-logo i{width:20px;height:20px;border-radius:7px;background:var(--ux-grad)}
.u045-ham{position:relative;width:46px;height:46px;border:0;padding:0;border-radius:50%;background:var(--ux-surface-2);color:inherit;transition:transform .4s var(--ux-spring),background-color .4s}
.u045.is-open .u045-ham{background:rgba(255,255,255,.12)}
.u045-ham:hover{transform:scale(1.06)}
.u045-ham:active{transform:scale(.9)}
.u045-ham:focus-visible{outline:2px solid var(--ux-accent);outline-offset:3px}
.u045-ham i{position:absolute;left:50%;top:50%;width:18px;height:2px;margin:-1px 0 0 -9px;border-radius:2px;background:currentColor;transition:transform .55s var(--ux-spring),opacity .25s,width .4s var(--ux-ease)}
.u045-ham i:nth-child(1){transform:translateY(-6px)}
.u045-ham i:nth-child(2){width:12px;margin-left:-3px}
.u045-ham i:nth-child(3){transform:translateY(6px)}
.u045.is-open .u045-ham i:nth-child(1){transform:rotate(45deg)}
.u045.is-open .u045-ham i:nth-child(2){opacity:0;transform:translateX(8px)}
.u045.is-open .u045-ham i:nth-child(3){transform:rotate(-45deg)}
.u045-sheet{position:absolute;inset:0;z-index:2;padding:96px 26px 26px;display:flex;flex-direction:column;background:radial-gradient(120% 70% at 100% 0%,#3A2A8C,transparent 60%),radial-gradient(90% 60% at 0% 100%,#0E5E63,transparent 65%),#0E0D16;color:#F4F0E8;clip-path:circle(0 at var(--cx,300px) var(--cy,34px));visibility:hidden;transition:clip-path .7s var(--ux-ease),visibility 0s .7s}
.u045.is-open .u045-sheet{clip-path:circle(640px at var(--cx,300px) var(--cy,34px));visibility:visible;transition:clip-path .8s var(--ux-ease),visibility 0s}
.u045-sheet small{font-size:11.5px;font-weight:700;letter-spacing:.14em;color:rgba(244,240,232,.45)}
.u045-nav{margin:12px 0 0;padding:0;list-style:none}
.u045-ln{display:flex;align-items:baseline;gap:12px;padding:7px 0;font-size:34px;font-weight:800;letter-spacing:-.05em;color:inherit;text-decoration:none;opacity:0;transform:translateY(26px);transition:opacity .25s,transform .3s var(--ux-ease)}
.u045-ln em{font-style:normal;font-size:12px;font-weight:700;letter-spacing:0;color:rgba(244,240,232,.4);font-variant-numeric:tabular-nums}
.u045-ln span{background:linear-gradient(90deg,#B7A4FF,#7DB4FF 55%,#A5F2D3) no-repeat 0 100%/0 3px;padding-bottom:2px;transition:background-size .45s var(--ux-ease)}
.u045-ln:hover span,.u045-ln:focus-visible span{background-size:100% 3px}
.u045-ln:focus-visible{outline:none}
.u045-ln[aria-current="page"] em{color:#A5F2D3}
.u045.is-open .u045-ln{opacity:1;transform:none;transition:opacity .4s var(--ux-ease) calc(.22s + var(--i) * 60ms),transform .7s var(--ux-spring) calc(.22s + var(--i) * 60ms)}
.u045-foot{margin-top:auto;display:flex;align-items:center;gap:8px;opacity:0;transform:translateY(14px);transition:opacity .25s,transform .3s}
.u045.is-open .u045-foot{opacity:1;transform:none;transition:opacity .4s .5s,transform .6s var(--ux-spring) .5s}
.u045-foot a{height:44px;padding:0 16px;border-radius:999px;display:inline-flex;align-items:center;font-size:13.5px;font-weight:700;color:inherit;text-decoration:none;box-shadow:inset 0 0 0 1px rgba(255,255,255,.2);transition:background-color .3s}
.u045-foot a:hover{background:rgba(255,255,255,.08)}
.u045-foot a.go{margin-left:auto;background:#F4F0E8;color:#0E0D16;box-shadow:none}
.u045-foot a:focus-visible{outline:2px solid #B7A4FF;outline-offset:2px}
</style>
<div class="ux u045">
  <div class="u045-page">
    <div class="u045-hero"><b>SPRING ISSUE · 04</b></div>
    <h3>Twelve studios<br>full of light</h3>
    <p>We visited the spaces of people who work quietly</p>
    <div class="u045-row" aria-hidden="true"><i></i><i></i><i></i></div>
  </div>
  <div class="u045-sheet" role="dialog" aria-modal="true" aria-label="Full menu" aria-hidden="true">
    <small>MENU</small>
    <ul class="u045-nav">
      <li><a class="u045-ln" href="#" style="--i:0" aria-current="page"><em>01</em><span>Magazine</span></a></li>
      <li><a class="u045-ln" href="#" style="--i:1"><em>02</em><span>Spaces</span></a></li>
      <li><a class="u045-ln" href="#" style="--i:2"><em>03</em><span>People</span></a></li>
      <li><a class="u045-ln" href="#" style="--i:3"><em>04</em><span>Subscribe</span></a></li>
    </ul>
    <div class="u045-foot"><a href="#">Instagram</a><a class="go" href="#">Sign in</a></div>
  </div>
  <div class="u045-top">
    <span class="u045-logo"><i aria-hidden="true"></i>Atelier</span>
    <button class="u045-ham" type="button" aria-expanded="false" aria-label="Open menu"><i></i><i></i><i></i></button>
  </div>
</div>

<script>
(function () {
  var root = document.currentScript.previousElementSibling;
  var ham = root.querySelector('.u045-ham');
  var sheet = root.querySelector('.u045-sheet');
  var page = root.querySelector('.u045-page');
  var focusables = Array.prototype.slice.call(sheet.querySelectorAll('a'));
  var open = false;
  function origin() {
    sheet.style.setProperty('--cx', (ham.offsetLeft + ham.parentNode.offsetLeft + ham.offsetWidth / 2) + 'px');
    sheet.style.setProperty('--cy', (ham.offsetTop + ham.parentNode.offsetTop + ham.offsetHeight / 2) + 'px');
  }
  function set(v) {
    open = v;
    origin();
    root.classList.toggle('is-open', v);
    ham.setAttribute('aria-expanded', String(v));
    ham.setAttribute('aria-label', v ? 'Close menu' : 'Open menu');
    sheet.setAttribute('aria-hidden', String(!v));
    page.inert = v;
    focusables.forEach(function (a) { a.tabIndex = v ? 0 : -1; });
  }
  ham.addEventListener('click', function () { set(!open); });
  focusables.forEach(function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      if (a.classList.contains('u045-ln')) {
        root.querySelectorAll('.u045-ln').forEach(function (x) { x.removeAttribute('aria-current'); });
        a.setAttribute('aria-current', 'page');
      }
      set(false); ham.focus();
    });
  });
  root.addEventListener('keydown', function (e) {
    if (!open) return;
    if (e.key === 'Escape') { e.preventDefault(); set(false); ham.focus(); return; }
    if (e.key !== 'Tab') return;
    var list = [ham].concat(focusables), i = list.indexOf(document.activeElement);
    if (i < 0) return;
    e.preventDefault();
    list[(i + (e.shiftKey ? -1 : 1) + list.length) % list.length].focus();
  });
  set(false);
})();
</script>
```

[Note] If the lucian-uxui skill is installed, Claude Code can bring in the same element by number: "/lucian-uxui add element #045".

</details>

---

### 11. #403 — Email Sign-in Form (Form đăng nhập nhãn nổi & mắt đóng mở)
- **File gốc:** `Email sign-in form.txt`
- **Trạng thái áp dụng trong dự án:** Mẫu dự phòng (đã chuyển sang dùng mã 4 số #406 theo yêu cầu đơn giản hóa).

<details>
<summary>Xem hướng dẫn tích hợp & mã nguồn đầy đủ (Email sign-in form.txt)</summary>

#### Hướng dẫn tích hợp chuẩn (Prompt Instructions)
```text
[Element] Email sign-in form (403, Sign-in & Sign-up)
[What it does] Just email and password fields and a sign-in button. Labels float up as you focus, and the eye icon closes and opens like a real eye. A wrong password shakes the field as a red underline sweeps across; the right one shrinks the button into a round check.
[How to use it] Try any wrong password, then sign in with lucian2026

Please add the UI element below to my project.

[Check first]
1. Find out the project’s framework (React, Next, Vue, Svelte, plain HTML, etc.), styling approach (CSS modules, Tailwind, global CSS) and existing theming approach (data-theme, a dark class, CSS variables).
2. Locate the file and any existing element at the insertion point first, and report where that element is used.

[How to apply]
3. Add it as a new component at the insertion point. If there is a replacement target, replace that element with the one below.
4. Keep existing data, props, event handlers, form values and accessibility attributes (labels, aria, keyboard support) as they are.
5. Port the structure, shapes and motion values (durations, curves, delays) of the code below as they are. Convert it into components and state for the framework, but do not guess a new design.
6. Map the --ux-* color tokens below to the project’s existing theme variables. Keep both the light and dark values and check both themes.
7. Keep styles inside this element’s class (.uNNN) and do not change global CSS or global scripts. Make sure the class names do not clash with existing ones.
8. Replace the sample copy and sample data with the project’s real data. Do not bring over gallery-only screens or demo code. Keep the one-line license comment at the top of the new component file.
9. Check that the feature and its final states still work with prefers-reduced-motion turned on.

[Report when done]
10. List the files you changed, behavior that differs from the old element, what you checked (both themes, mobile width, keyboard) and anything you could not check.

[Insertion point] Write the page or component name here
[Replacement target] Write the file path or component name of the existing element, or "none"
```

#### Mã nguồn gốc (HTML / CSS / JS)
```html
<!-- Lucian UX/UI Prompt #403 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#403 -->
<style>
:root{
  color-scheme:light;
  --ux-page:#F4F2EE;
  --ux-surface:#FFFFFF;
  --ux-surface-2:#F5F3EF;
  --ux-surface-3:#EAE7E1;
  --ux-ink:#16151B;
  --ux-ink-2:#57535F;
  --ux-ink-3:#8E8A97;
  --ux-line:rgba(22,21,27,.09);
  --ux-line-2:rgba(22,21,27,.17);
  --ux-accent:#6A57F2;
  --ux-accent-2:#2F8FE0;
  --ux-accent-soft:rgba(106,87,242,.12);
  --ux-accent-ink:#FFFFFF;
  --ux-mint:#119C72;
  --ux-warn:#D6731E;
  --ux-danger:#D93A55;
  --ux-glass:rgba(255,255,255,.58);
  --ux-glass-line:rgba(255,255,255,.85);
  --ux-shadow:rgba(40,30,80,.14);
  --ux-shadow-strong:rgba(40,30,80,.3);
  --ux-grad:linear-gradient(120deg,#7B61FF,#3D8BFF 55%,#1FB89A);
  --ux-ease:cubic-bezier(.2,.8,.2,1);
  --ux-spring:cubic-bezier(.34,1.45,.64,1);
}
@media (prefers-color-scheme:dark){
  :root:not([data-theme="light"]){
    color-scheme:dark;
    --ux-page:#07080D;
    --ux-surface:#13141C;
    --ux-surface-2:#1A1B25;
    --ux-surface-3:#252632;
    --ux-ink:#F4F0E8;
    --ux-ink-2:rgba(244,240,232,.68);
    --ux-ink-3:rgba(244,240,232,.42);
    --ux-line:rgba(255,255,255,.08);
    --ux-line-2:rgba(255,255,255,.16);
    --ux-accent:#B7A4FF;
    --ux-accent-2:#7DB4FF;
    --ux-accent-soft:rgba(183,164,255,.15);
    --ux-accent-ink:#0B0C12;
    --ux-mint:#7EE8C0;
    --ux-warn:#FFB26B;
    --ux-danger:#FF7D8C;
    --ux-glass:rgba(255,255,255,.07);
    --ux-glass-line:rgba(255,255,255,.18);
    --ux-shadow:rgba(0,0,0,.45);
    --ux-shadow-strong:rgba(0,0,0,.72);
    --ux-grad:linear-gradient(120deg,#B7A4FF,#7DB4FF 55%,#A5F2D3);
  }
}
:root[data-theme="dark"]{
  color-scheme:dark;
  --ux-page:#07080D;
  --ux-surface:#13141C;
  --ux-surface-2:#1A1B25;
  --ux-surface-3:#252632;
  --ux-ink:#F4F0E8;
  --ux-ink-2:rgba(244,240,232,.68);
  --ux-ink-3:rgba(244,240,232,.42);
  --ux-line:rgba(255,255,255,.08);
  --ux-line-2:rgba(255,255,255,.16);
  --ux-accent:#B7A4FF;
  --ux-accent-2:#7DB4FF;
  --ux-accent-soft:rgba(183,164,255,.15);
  --ux-accent-ink:#0B0C12;
  --ux-mint:#7EE8C0;
  --ux-warn:#FFB26B;
  --ux-danger:#FF7D8C;
  --ux-glass:rgba(255,255,255,.07);
  --ux-glass-line:rgba(255,255,255,.18);
  --ux-shadow:rgba(0,0,0,.45);
  --ux-shadow-strong:rgba(0,0,0,.72);
  --ux-grad:linear-gradient(120deg,#B7A4FF,#7DB4FF 55%,#A5F2D3);
}

.ux,.ux *,.ux *::before,.ux *::after{box-sizing:border-box}
.ux{
  font-family:"Pretendard Variable",Pretendard,-apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Segoe UI",Roboto,"Noto Sans KR",sans-serif;
  color:var(--ux-ink);-webkit-font-smoothing:antialiased;letter-spacing:-.01em;
  -webkit-tap-highlight-color:transparent;
  word-break:keep-all;overflow-wrap:break-word;
}

:where(.ux) :is(button,input,textarea,select){font:inherit;color:inherit}
:where(.ux) button{cursor:pointer}
.ux :focus-visible{outline:2px solid var(--ux-accent);outline-offset:3px}
.ux [hidden]{display:none!important}

@media (prefers-reduced-motion:reduce){
  .ux,.ux *,.ux *::before,.ux *::after{
    animation-duration:.001ms!important;animation-iteration-count:1!important;
    transition-duration:.001ms!important;scroll-behavior:auto!important;
  }
}
</style>

<style>
.u403{position:relative;width:340px;height:300px;display:grid;place-items:center}
.u403-form{width:280px;margin:0}
.u403-f{position:relative;height:52px;border-radius:12px;background:var(--ux-surface);box-shadow:inset 0 0 0 1px var(--ux-line-2);transition:box-shadow .2s}
.u403-f+.u403-f{margin-top:10px}
.u403-f:hover{box-shadow:inset 0 0 0 1px var(--ux-ink-3)}
.u403-f.is-f{box-shadow:inset 0 0 0 1.5px var(--ux-accent),0 0 0 4px var(--ux-accent-soft)}
.u403-f.is-err{box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--ux-danger) 55%,transparent)}
.u403-f::after{content:"";position:absolute;left:12px;right:12px;bottom:-1px;height:2px;border-radius:2px;background:var(--ux-danger);transform:scaleX(0);transform-origin:left;transition:transform .5s var(--ux-ease)}
.u403-f.is-err::after{transform:scaleX(1)}
.u403-f.is-shake{animation:u403-shake .45s cubic-bezier(.36,.07,.19,.97)}
@keyframes u403-shake{15%{transform:translateX(-7px)}35%{transform:translateX(6px)}55%{transform:translateX(-4px)}75%{transform:translateX(2px)}}
.u403-f label{position:absolute;left:15px;top:17px;font-size:14px;color:var(--ux-ink-3);transform-origin:left top;transition:transform .4s var(--ux-spring),color .2s;pointer-events:none}
.u403-f.is-up label{transform:translateY(-10px) scale(.76);color:var(--ux-ink-2)}
.u403-f.is-f label{color:var(--ux-accent)}
.u403-f.is-err label{color:var(--ux-danger)}
.u403-in{position:absolute;inset:0;width:100%;padding:21px 15px 6px;border:0;border-radius:12px;background:none;outline:none;font-size:14px;color:var(--ux-ink)}
.u403 .u403-in:focus-visible{outline:none}
.u403-in[type="password"]{letter-spacing:.14em}
.u403-pw .u403-in{padding-right:48px}
.u403-eye{position:absolute;right:8px;top:9px;width:34px;height:34px;display:grid;place-items:center;border:0;border-radius:9px;background:none;color:var(--ux-ink-3);transition:color .2s,background .2s}
.u403-eye:hover{color:var(--ux-ink);background:var(--ux-surface-2)}
.u403 .u403-eye:focus-visible{outline:2px solid var(--ux-accent);outline-offset:-2px}
.u403-eye svg{width:20px;height:20px;overflow:visible;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
.u403-eye .lid{transform-origin:10px 10px;transform:scaleY(.1);transition:transform .45s var(--ux-spring)}
.u403-eye .lash{opacity:1;transition:opacity .2s,transform .4s var(--ux-spring);transform-origin:10px 10px}
.u403-eye[aria-pressed="true"] .lid{transform:none}
.u403-eye[aria-pressed="true"] .lash{opacity:0;transform:translateY(-3px)}
.u403-msg{height:24px;margin:0;padding:6px 4px 0;font-size:12px;font-weight:500;color:var(--ux-danger);opacity:0;transform:translateY(-4px);transition:opacity .2s,transform .35s var(--ux-spring)}
.u403-msg.is-on{opacity:1;transform:none}
.u403-go{position:relative;display:grid;place-items:center;width:280px;height:48px;margin:6px auto 0;padding:0;border:0;border-radius:14px;background:var(--ux-ink);color:var(--ux-surface);font-size:14.5px;font-weight:600;overflow:hidden;transition:width .55s var(--ux-spring),border-radius .45s var(--ux-ease),background .35s,color .35s,transform .4s var(--ux-spring)}
.u403-go:hover{transform:translateY(-1px)}
.u403-go:active{transform:scale(.97,.94);transition-duration:.55s,.45s,.35s,.35s,.1s}
.u403 .u403-go:focus-visible{outline:2px solid var(--ux-accent);outline-offset:3px}
.u403-go>*{grid-area:1/1;transition:opacity .2s,transform .4s var(--ux-spring)}
.u403-go i{width:18px;height:18px;border-radius:50%;border:2px solid currentColor;border-right-color:transparent;opacity:0;transform:scale(.5);animation:u403-spin .7s linear infinite}
.u403-go svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round;opacity:0;transform:scale(.5)}
.u403-go svg path{stroke-dasharray:20;stroke-dashoffset:20;transition:stroke-dashoffset .4s var(--ux-ease) .1s}
@keyframes u403-spin{to{rotate:360deg}}
.u403-go.is-busy,.u403-go.is-ok{width:48px;border-radius:24px;cursor:default}
.u403-go.is-busy span,.u403-go.is-ok span{opacity:0;transform:scale(.8)}
.u403-go.is-busy i{opacity:1;transform:none}
.u403-go.is-ok{background:var(--ux-mint);color:#FFFFFF;color:light-dark(#FFFFFF,#0B0C12)}
.u403-go.is-ok svg{opacity:1;transform:none}
.u403-go.is-ok svg path{stroke-dashoffset:0}
.u403-live{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
</style>
<div class="ux u403">
  <form class="u403-form" novalidate>
    <div class="u403-f"><input class="u403-in" type="email" autocomplete="username" spellcheck="false"><label>Email</label></div>
    <div class="u403-f u403-pw"><input class="u403-in" type="password" autocomplete="current-password"><label>Password</label>
      <button type="button" class="u403-eye" aria-label="Show password" aria-pressed="false"><svg viewBox="0 0 20 20" aria-hidden="true"><g class="lid"><path d="M2 10s3-5.2 8-5.2S18 10 18 10s-3 5.2-8 5.2S2 10 2 10z"/><circle cx="10" cy="10" r="2.4"/></g><g class="lash"><path d="M3 10.4c2 2.4 4.4 3.4 7 3.4s5-1 7-3.4M6 13l-1 1.6M10 14v1.8M14 13l1 1.6"/></g></svg></button>
    </div>
    <p class="u403-msg" aria-live="polite">That password isn’t right</p>
    <button type="submit" class="u403-go"><span>Sign in</span><i aria-hidden="true"></i><svg viewBox="0 0 22 22" aria-hidden="true"><path d="M5.5 11.5l4 4L17 7.5"/></svg></button>
  </form>
  <p class="u403-live" role="status"></p>
</div>

<script>
(function () {
  var root = document.currentScript.previousElementSibling;
  var rm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var T = { busy: 'Checking', ok: 'Signed in', pw: 'That password isn’t right', em: 'Check your email address' };
  var PASS = 'lucian2026';
  var form = root.querySelector('.u403-form'), fs = [].slice.call(root.querySelectorAll('.u403-f')), ins = root.querySelectorAll('.u403-in');
  var em = ins[0], pw = ins[1], eye = root.querySelector('.u403-eye'), go = root.querySelector('.u403-go'), msg = root.querySelector('.u403-msg'), live = root.querySelector('.u403-live');
  var uid = 'u403' + Math.random().toString(36).slice(2, 7), gen = 0;
  fs.forEach(function (f, k) { ins[k].id = uid + k; f.querySelector('label').htmlFor = ins[k].id; });
  msg.id = uid + 'm';
  function later(fn, ms) { var g = gen; setTimeout(function () { if (root.isConnected && g === gen) fn(); }, ms); }
  function sync() { fs.forEach(function (f, k) { f.classList.toggle('is-up', f.classList.contains('is-f') || !!ins[k].value); }); }
  root.addEventListener('pointerdown', function (e) { fs.forEach(function (f) { f.classList.toggle('is-f', f.contains(e.target)); }); sync(); });
  [em, pw].forEach(function (i, k) {
    i.addEventListener('focus', function () { fs[k].classList.add('is-f'); sync(); });
    i.addEventListener('blur', function () { fs[k].classList.remove('is-f'); sync(); });
    i.addEventListener('input', function () {
      if (fs[k].classList.contains('is-err')) { fs[k].classList.remove('is-err'); msg.classList.remove('is-on'); i.removeAttribute('aria-invalid'); }
      sync();
    });
  });
  eye.addEventListener('click', function () {
    var show = eye.getAttribute('aria-pressed') !== 'true';
    eye.setAttribute('aria-pressed', String(show)); pw.type = show ? 'text' : 'password';
  });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (go.classList.contains('is-busy') || go.classList.contains('is-ok')) return;
    fs.forEach(function (f) { f.classList.remove('is-f'); }); sync();
    gen += 1; go.classList.add('is-busy'); go.setAttribute('aria-busy', 'true'); live.textContent = T.busy;
    later(function () {
      go.classList.remove('is-busy'); go.removeAttribute('aria-busy');
      if (pw.value === PASS && /\S+@\S+\.\S+/.test(em.value)) {
        go.classList.add('is-ok'); live.textContent = T.ok;
        later(function () { go.classList.remove('is-ok'); pw.value = ''; pw.type = 'password'; eye.setAttribute('aria-pressed', 'false'); sync(); }, rm ? 1200 : 2400);
        return;
      }
      var f = /\S+@\S+\.\S+/.test(em.value) ? fs[1] : fs[0], inp = f === fs[1] ? pw : em;
      f.classList.remove('is-shake'); void f.offsetWidth; f.classList.add('is-err', 'is-shake');
      inp.setAttribute('aria-invalid', 'true'); inp.setAttribute('aria-describedby', msg.id);
      msg.textContent = f === fs[1] ? T.pw : T.em; msg.classList.add('is-on');
      inp.focus({ preventScroll: true });
    }, rm ? 200 : 650);
  });
})();
</script>
```

[Note] If the lucian-uxui skill is installed, Claude Code can bring in the same element by number: "/lucian-uxui add element #403".

</details>

---

### 12. #471 — Command K Button (Nút phím tắt Ctrl+K / ⌘K)
- **File gốc:** `Command K button.txt`
- **Trạng thái áp dụng trong dự án:** Mẫu dự phòng (đã gỡ khỏi giao diện chính để giữ trang gọn gàng).

<details>
<summary>Xem hướng dẫn tích hợp & mã nguồn đầy đủ (Command K button.txt)</summary>

#### Hướng dẫn tích hợp chuẩn (Prompt Instructions)
```text
[Element] Command K button (471, Buttons)
[What it does] A “Search docs” button with ⌘ and K keycaps on its right. Press ⌘K or click it and the two keycaps sink one after the other and spring back, a ripple spreads from the keys and the button squishes and bounces. Hold ⌘ alone and the K keycap breathes, asking to be pressed. Off a Mac it shows Ctrl instead of ⌘.
[How to use it] Press ⌘K (Ctrl+K off a Mac) or click the button

Please add the UI element below to my project.

[Check first]
1. Find out the project’s framework (React, Next, Vue, Svelte, plain HTML, etc.), styling approach (CSS modules, Tailwind, global CSS) and existing theming approach (data-theme, a dark class, CSS variables).
2. Locate the file and any existing element at the insertion point first, and report where that element is used.

[How to apply]
3. Add it as a new component at the insertion point. If there is a replacement target, replace that element with the one below.
4. Keep existing data, props, event handlers, form values and accessibility attributes (labels, aria, keyboard support) as they are.
5. Port the structure, shapes and motion values (durations, curves, delays) of the code below as they are. Convert it into components and state for the framework, but do not guess a new design.
6. Map the --ux-* color tokens below to the project’s existing theme variables. Keep both the light and dark values and check both themes.
7. Keep styles inside this element’s class (.uNNN) and do not change global CSS or global scripts. Make sure the class names do not clash with existing ones.
8. Replace the sample copy and sample data with the project’s real data. Do not bring over gallery-only screens or demo code. Keep the one-line license comment at the top of the new component file.
9. Check that the feature and its final states still work with prefers-reduced-motion turned on.

[Report when done]
10. List the files you changed, behavior that differs from the old element, what you checked (both themes, mobile width, keyboard) and anything you could not check.

[Insertion point] Write the page or component name here
[Replacement target] Write the file path or component name of the existing element, or "none"
```

#### Mã nguồn gốc (HTML / CSS / JS)
```html
<!-- Lucian UX/UI Prompt #471 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#471 -->
<style>
:root{
  color-scheme:light;
  --ux-page:#F4F2EE;
  --ux-surface:#FFFFFF;
  --ux-surface-2:#F5F3EF;
  --ux-surface-3:#EAE7E1;
  --ux-ink:#16151B;
  --ux-ink-2:#57535F;
  --ux-ink-3:#8E8A97;
  --ux-line:rgba(22,21,27,.09);
  --ux-line-2:rgba(22,21,27,.17);
  --ux-accent:#6A57F2;
  --ux-accent-2:#2F8FE0;
  --ux-accent-soft:rgba(106,87,242,.12);
  --ux-accent-ink:#FFFFFF;
  --ux-mint:#119C72;
  --ux-warn:#D6731E;
  --ux-danger:#D93A55;
  --ux-glass:rgba(255,255,255,.58);
  --ux-glass-line:rgba(255,255,255,.85);
  --ux-shadow:rgba(40,30,80,.14);
  --ux-shadow-strong:rgba(40,30,80,.3);
  --ux-grad:linear-gradient(120deg,#7B61FF,#3D8BFF 55%,#1FB89A);
  --ux-ease:cubic-bezier(.2,.8,.2,1);
  --ux-spring:cubic-bezier(.34,1.45,.64,1);
}
@media (prefers-color-scheme:dark){
  :root:not([data-theme="light"]){
    color-scheme:dark;
    --ux-page:#07080D;
    --ux-surface:#13141C;
    --ux-surface-2:#1A1B25;
    --ux-surface-3:#252632;
    --ux-ink:#F4F0E8;
    --ux-ink-2:rgba(244,240,232,.68);
    --ux-ink-3:rgba(244,240,232,.42);
    --ux-line:rgba(255,255,255,.08);
    --ux-line-2:rgba(255,255,255,.16);
    --ux-accent:#B7A4FF;
    --ux-accent-2:#7DB4FF;
    --ux-accent-soft:rgba(183,164,255,.15);
    --ux-accent-ink:#0B0C12;
    --ux-mint:#7EE8C0;
    --ux-warn:#FFB26B;
    --ux-danger:#FF7D8C;
    --ux-glass:rgba(255,255,255,.07);
    --ux-glass-line:rgba(255,255,255,.18);
    --ux-shadow:rgba(0,0,0,.45);
    --ux-shadow-strong:rgba(0,0,0,.72);
    --ux-grad:linear-gradient(120deg,#B7A4FF,#7DB4FF 55%,#A5F2D3);
  }
}
:root[data-theme="dark"]{
  color-scheme:dark;
  --ux-page:#07080D;
  --ux-surface:#13141C;
  --ux-surface-2:#1A1B25;
  --ux-surface-3:#252632;
  --ux-ink:#F4F0E8;
  --ux-ink-2:rgba(244,240,232,.68);
  --ux-ink-3:rgba(244,240,232,.42);
  --ux-line:rgba(255,255,255,.08);
  --ux-line-2:rgba(255,255,255,.16);
  --ux-accent:#B7A4FF;
  --ux-accent-2:#7DB4FF;
  --ux-accent-soft:rgba(183,164,255,.15);
  --ux-accent-ink:#0B0C12;
  --ux-mint:#7EE8C0;
  --ux-warn:#FFB26B;
  --ux-danger:#FF7D8C;
  --ux-glass:rgba(255,255,255,.07);
  --ux-glass-line:rgba(255,255,255,.18);
  --ux-shadow:rgba(0,0,0,.45);
  --ux-shadow-strong:rgba(0,0,0,.72);
  --ux-grad:linear-gradient(120deg,#B7A4FF,#7DB4FF 55%,#A5F2D3);
}

.ux,.ux *,.ux *::before,.ux *::after{box-sizing:border-box}
.ux{
  font-family:"Pretendard Variable",Pretendard,-apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Segoe UI",Roboto,"Noto Sans KR",sans-serif;
  color:var(--ux-ink);-webkit-font-smoothing:antialiased;letter-spacing:-.01em;
  -webkit-tap-highlight-color:transparent;
  word-break:keep-all;overflow-wrap:break-word;
}

:where(.ux) :is(button,input,textarea,select){font:inherit;color:inherit}
:where(.ux) button{cursor:pointer}
.ux :focus-visible{outline:2px solid var(--ux-accent);outline-offset:3px}
.ux [hidden]{display:none!important}

@media (prefers-reduced-motion:reduce){
  .ux,.ux *,.ux *::before,.ux *::after{
    animation-duration:.001ms!important;animation-iteration-count:1!important;
    transition-duration:.001ms!important;scroll-behavior:auto!important;
  }
}
</style>

<style>
.u471{position:relative;width:340px;height:300px;display:grid;place-items:center}
.u471-b{--u471-k:1;position:relative;display:flex;align-items:center;gap:10px;width:244px;height:48px;padding:0 9px 0 15px;border:0;border-radius:14px;overflow:hidden;isolation:isolate;background:var(--ux-surface);background:light-dark(var(--ux-surface),var(--ux-surface-2));color:var(--ux-ink-2);text-align:left;box-shadow:0 0 0 1px var(--ux-line-2),0 1px 2px var(--ux-shadow),0 14px 30px -20px var(--ux-shadow-strong);transform:scale(var(--u471-k));transition:transform .5s cubic-bezier(.34,1.7,.5,1),box-shadow .35s var(--ux-ease),color .2s}
.u471-b:hover{color:var(--ux-ink);box-shadow:0 0 0 1px color-mix(in srgb,var(--ux-ink) 24%,transparent),0 1px 2px var(--ux-shadow),0 16px 32px -20px var(--ux-shadow-strong)}
.u471-b.is-down{--u471-k:.975;transition:transform .14s var(--ux-ease),box-shadow .35s var(--ux-ease),color .2s}
.u471-b.is-hit{box-shadow:0 0 0 1px var(--ux-accent),0 0 0 5px var(--ux-accent-soft),0 16px 32px -20px var(--ux-shadow-strong);transition:transform .5s cubic-bezier(.34,1.7,.5,1),box-shadow .12s var(--ux-ease),color .2s}
.u471-b.is-pop{animation:u471-pop .55s cubic-bezier(.34,1.6,.5,1)}
@keyframes u471-pop{0%{transform:scale(.975)}45%{transform:scale(1.025)}100%{transform:scale(1)}}
.u471 .u471-b:focus-visible{outline:2px solid var(--ux-accent);outline-offset:4px}
.u471-ic{flex:none;width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;opacity:.75;transition:transform .5s cubic-bezier(.34,1.8,.5,1)}
.u471-b.is-hit .u471-ic{transform:rotate(-14deg) scale(1.12)}
.u471-l{flex:1;min-width:0;font-size:14.5px;font-weight:550;letter-spacing:-.015em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.u471-ks{position:relative;z-index:1;flex:none;display:flex;gap:4px}

.u471-k{position:relative;display:block;font-family:inherit;min-width:28px;height:29px}
.u471-k::before{content:"";position:absolute;left:0;right:0;top:3px;bottom:0;border-radius:8px;background:#D6D2CA;background:light-dark(#D6D2CA,#08090E);box-shadow:0 2px 3px -1px var(--ux-shadow),0 0 0 1px var(--ux-line);transition:box-shadow .2s var(--ux-ease)}
.u471-k.is-wide{min-width:38px}
.u471-t{position:absolute;left:0;right:0;top:0;height:26px;display:grid;place-items:center;padding:0 7px;border-radius:8px;background:linear-gradient(180deg,var(--ux-surface),var(--ux-surface-2));background:linear-gradient(180deg,light-dark(#FFFFFF,#2C2D3A),light-dark(#F3F1EC,#22232E));box-shadow:inset 0 0 0 1px var(--ux-line-2),inset 0 1px 0 rgba(255,255,255,.7);box-shadow:inset 0 0 0 1px var(--ux-line-2),inset 0 1px 0 light-dark(rgba(255,255,255,.9),rgba(255,255,255,.12));color:var(--ux-ink-2);font-size:13px;font-weight:650;line-height:1;font-family:inherit;transform:translateY(0);transition:transform .42s cubic-bezier(.3,1.9,.5,1),color .25s,background-color .25s,box-shadow .25s}
.u471-k.is-wide .u471-t{font-size:11.5px;letter-spacing:0}
.u471-k.is-down::before{box-shadow:0 1px 1px -1px var(--ux-shadow),0 0 0 1px var(--ux-line);transition:box-shadow .08s}
.u471-k.is-down .u471-t{transform:translateY(3px);color:var(--ux-accent);box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--ux-accent) 55%,transparent),inset 0 1px 0 rgba(255,255,255,.2);transition:transform .07s var(--ux-ease),color .1s,box-shadow .1s}
.u471-k.is-ask .u471-t{animation:u471-ask 1.1s ease-in-out infinite}
@keyframes u471-ask{50%{transform:translateY(1px);box-shadow:inset 0 0 0 1px var(--ux-accent),0 0 0 3px var(--ux-accent-soft)}}
.u471-rp{position:absolute;z-index:0;width:20px;height:20px;margin:-10px 0 0 -10px;border-radius:50%;background:var(--ux-accent);opacity:0;pointer-events:none;animation:u471-rp .75s cubic-bezier(.2,.7,.3,1) forwards}
@keyframes u471-rp{0%{opacity:.26;transform:scale(.4)}100%{opacity:0;transform:scale(26)}}
</style>
<div class="ux u471">
  <button type="button" class="u471-b"><svg class="u471-ic" viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 4.5 4.5"/></svg><span class="u471-l">Search docs</span><span class="u471-ks" aria-hidden="true"><kbd class="u471-k"><span class="u471-t">⌘</span></kbd><kbd class="u471-k"><span class="u471-t">K</span></kbd></span></button>
</div>

<script>
(function () {
  var root = document.currentScript.previousElementSibling;
  var b = root.querySelector('.u471-b'), caps = root.querySelectorAll('.u471-k');
  var mod = caps[0], key = caps[1];
  var rm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var plat = (navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || navigator.userAgent || '';
  var mac = /mac|iphone|ipad|ipod/i.test(plat);
  if (!mac) { mod.classList.add('is-wide'); mod.firstChild.textContent = 'Ctrl'; }
  b.setAttribute('aria-keyshortcuts', mac ? 'Meta+K' : 'Control+K');
  var hovered = false, modHeld = false, timers = [];
  function later(fn, ms) { var t = setTimeout(function () { if (root.isConnected) fn(); }, ms); timers.push(t); return t; }
  function down(cap) { cap.classList.add('is-down'); cap._at = performance.now(); }
  function up(cap) {
    var left = 150 - (performance.now() - (cap._at || 0));
    clearTimeout(cap._t);
    if (left > 0) cap._t = later(function () { cap.classList.remove('is-down'); }, left);
    else cap.classList.remove('is-down');
  }
  function answer() {
    var br = b.getBoundingClientRect(), kr = root.querySelector('.u471-ks').getBoundingClientRect();
    var sc = br.width / b.offsetWidth || 1;
    var rp = document.createElement('span');
    rp.className = 'u471-rp';
    rp.style.left = ((kr.left + kr.width / 2 - br.left) / sc) + 'px';
    rp.style.top = ((kr.top + kr.height / 2 - br.top) / sc) + 'px';
    b.appendChild(rp);
    later(function () { rp.remove(); }, 800);
    b.classList.remove('is-pop'); void b.offsetWidth;
    b.classList.add('is-hit', 'is-pop');
    clearTimeout(b._t);
    b._t = later(function () { b.classList.remove('is-hit'); }, 420);
    later(function () { b.classList.remove('is-pop'); }, 600);
  }
  function chord() {
    key.classList.remove('is-ask');
    var wasHeld = mod.classList.contains('is-down');
    if (!wasHeld) down(mod);
    later(function () { down(key); answer(); later(function () { up(key); if (!modHeld) up(mod); }, rm ? 120 : 170); }, wasHeld || rm ? 0 : 70);
  }
  function isMod(e) { return e.key === 'Meta' || e.key === 'Control' || e.key === 'OS'; }
  function onKey(e) {
    if (e.type === 'keydown') {
      if (isMod(e)) { if (!e.repeat) { modHeld = true; down(mod); key.classList.add('is-ask'); } return; }
      if ((e.metaKey || e.ctrlKey) && (e.key === 'k' || e.key === 'K') && !e.altKey && !e.shiftKey) {
        e.preventDefault();
        if (!e.repeat) chord();
      }
    } else if (isMod(e)) {
      modHeld = false;
      key.classList.remove('is-ask');
      up(mod);
    }
  }
  root.addEventListener('keydown', onKey);
  root.addEventListener('keyup', onKey);
  function onDoc(e) {
    if (!root.isConnected) { window.removeEventListener('keydown', onDoc, true); window.removeEventListener('keyup', onDoc, true); window.removeEventListener('blur', reset); return; }
    if (root.contains(e.target)) return;
    var a = document.activeElement;
    if (a && !root.contains(a) && (a.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName))) return;
    if (!hovered && !(e.type === 'keyup' && modHeld)) return;
    if (e.type === 'keydown' && (e.metaKey || e.ctrlKey) && (e.key === 'k' || e.key === 'K') && !e.altKey && !e.shiftKey) e.stopPropagation();
    onKey(e);
  }
  function reset() { modHeld = false; hovered = false; key.classList.remove('is-ask'); mod.classList.remove('is-down'); key.classList.remove('is-down'); b.classList.remove('is-down'); }
  window.addEventListener('keydown', onDoc, true);
  window.addEventListener('keyup', onDoc, true);
  window.addEventListener('blur', reset);
  root.addEventListener('pointerenter', function () { hovered = true; });
  root.addEventListener('pointerleave', function () {
    hovered = false;
    if (modHeld) { modHeld = false; key.classList.remove('is-ask'); up(mod); }
  });
  var pressed = false;
  b.addEventListener('pointerdown', function (e) {
    if (e.button !== 0) return;
    pressed = true;
    b.classList.add('is-down');
    down(mod);
    later(function () { if (pressed) down(key); }, rm ? 0 : 50);
  });
  function release() {
    if (!pressed) return;
    pressed = false;
    b.classList.remove('is-down');
    up(key); later(function () { if (!modHeld) up(mod); }, rm ? 0 : 40);
  }
  ['pointerup', 'pointerleave', 'pointercancel'].forEach(function (t) { b.addEventListener(t, release); });
  b.addEventListener('click', function (e) {
    if (e.detail === 0) chord(); else answer();
  });
})();
</script>
```

[Note] If the lucian-uxui skill is installed, Claude Code can bring in the same element by number: "/lucian-uxui add element #471".

</details>

---

### 13. #447 — Day–Night Dark Mode Toggle (Công tắc trời ngày/đêm)
- **File gốc:** `Day–night dark mode toggle.txt`
- **Trạng thái áp dụng trong dự án:** Mẫu dự phòng (đã gỡ khỏi giao diện chính để giữ tone sáng Athletic Pine đồng nhất).

<details>
<summary>Xem hướng dẫn tích hợp & mã nguồn đầy đủ (Day–night dark mode toggle.txt)</summary>

#### Hướng dẫn tích hợp chuẩn (Prompt Instructions)
```text
[Element] Day–night dark mode toggle (447, Toggles & Pickers)
[What it does] A single dark mode switch with a sky painted inside. Press it and the sun rolls across into a cratered moon, the blue daytime sky deepens to navy, the clouds sink away and stars drop in to twinkle. Its colors live inside the switch and never depend on the page theme.
[How to use it] Press the switch to swap day and night

Please add the UI element below to my project.

[Check first]
1. Find out the project’s framework (React, Next, Vue, Svelte, plain HTML, etc.), styling approach (CSS modules, Tailwind, global CSS) and existing theming approach (data-theme, a dark class, CSS variables).
2. Locate the file and any existing element at the insertion point first, and report where that element is used.

[How to apply]
3. Add it as a new component at the insertion point. If there is a replacement target, replace that element with the one below.
4. Keep existing data, props, event handlers, form values and accessibility attributes (labels, aria, keyboard support) as they are.
5. Port the structure, shapes and motion values (durations, curves, delays) of the code below as they are. Convert it into components and state for the framework, but do not guess a new design.
6. Map the --ux-* color tokens below to the project’s existing theme variables. Keep both the light and dark values and check both themes.
7. Keep styles inside this element’s class (.uNNN) and do not change global CSS or global scripts. Make sure the class names do not clash with existing ones.
8. Replace the sample copy and sample data with the project’s real data. Do not bring over gallery-only screens or demo code. Keep the one-line license comment at the top of the new component file.
9. Check that the feature and its final states still work with prefers-reduced-motion turned on.

[Report when done]
10. List the files you changed, behavior that differs from the old element, what you checked (both themes, mobile width, keyboard) and anything you could not check.

[Insertion point] Write the page or component name here
[Replacement target] Write the file path or component name of the existing element, or "none"
```

#### Mã nguồn gốc (HTML / CSS / JS)
```html
<!-- Lucian UX/UI Prompt #447 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#447 -->
<style>
:root{
  color-scheme:light;
  --ux-page:#F4F2EE;
  --ux-surface:#FFFFFF;
  --ux-surface-2:#F5F3EF;
  --ux-surface-3:#EAE7E1;
  --ux-ink:#16151B;
  --ux-ink-2:#57535F;
  --ux-ink-3:#8E8A97;
  --ux-line:rgba(22,21,27,.09);
  --ux-line-2:rgba(22,21,27,.17);
  --ux-accent:#6A57F2;
  --ux-accent-2:#2F8FE0;
  --ux-accent-soft:rgba(106,87,242,.12);
  --ux-accent-ink:#FFFFFF;
  --ux-mint:#119C72;
  --ux-warn:#D6731E;
  --ux-danger:#D93A55;
  --ux-glass:rgba(255,255,255,.58);
  --ux-glass-line:rgba(255,255,255,.85);
  --ux-shadow:rgba(40,30,80,.14);
  --ux-shadow-strong:rgba(40,30,80,.3);
  --ux-grad:linear-gradient(120deg,#7B61FF,#3D8BFF 55%,#1FB89A);
  --ux-ease:cubic-bezier(.2,.8,.2,1);
  --ux-spring:cubic-bezier(.34,1.45,.64,1);
}
@media (prefers-color-scheme:dark){
  :root:not([data-theme="light"]){
    color-scheme:dark;
    --ux-page:#07080D;
    --ux-surface:#13141C;
    --ux-surface-2:#1A1B25;
    --ux-surface-3:#252632;
    --ux-ink:#F4F0E8;
    --ux-ink-2:rgba(244,240,232,.68);
    --ux-ink-3:rgba(244,240,232,.42);
    --ux-line:rgba(255,255,255,.08);
    --ux-line-2:rgba(255,255,255,.16);
    --ux-accent:#B7A4FF;
    --ux-accent-2:#7DB4FF;
    --ux-accent-soft:rgba(183,164,255,.15);
    --ux-accent-ink:#0B0C12;
    --ux-mint:#7EE8C0;
    --ux-warn:#FFB26B;
    --ux-danger:#FF7D8C;
    --ux-glass:rgba(255,255,255,.07);
    --ux-glass-line:rgba(255,255,255,.18);
    --ux-shadow:rgba(0,0,0,.45);
    --ux-shadow-strong:rgba(0,0,0,.72);
    --ux-grad:linear-gradient(120deg,#B7A4FF,#7DB4FF 55%,#A5F2D3);
  }
}
:root[data-theme="dark"]{
  color-scheme:dark;
  --ux-page:#07080D;
  --ux-surface:#13141C;
  --ux-surface-2:#1A1B25;
  --ux-surface-3:#252632;
  --ux-ink:#F4F0E8;
  --ux-ink-2:rgba(244,240,232,.68);
  --ux-ink-3:rgba(244,240,232,.42);
  --ux-line:rgba(255,255,255,.08);
  --ux-line-2:rgba(255,255,255,.16);
  --ux-accent:#B7A4FF;
  --ux-accent-2:#7DB4FF;
  --ux-accent-soft:rgba(183,164,255,.15);
  --ux-accent-ink:#0B0C12;
  --ux-mint:#7EE8C0;
  --ux-warn:#FFB26B;
  --ux-danger:#FF7D8C;
  --ux-glass:rgba(255,255,255,.07);
  --ux-glass-line:rgba(255,255,255,.18);
  --ux-shadow:rgba(0,0,0,.45);
  --ux-shadow-strong:rgba(0,0,0,.72);
  --ux-grad:linear-gradient(120deg,#B7A4FF,#7DB4FF 55%,#A5F2D3);
}

.ux,.ux *,.ux *::before,.ux *::after{box-sizing:border-box}
.ux{
  font-family:"Pretendard Variable",Pretendard,-apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Segoe UI",Roboto,"Noto Sans KR",sans-serif;
  color:var(--ux-ink);-webkit-font-smoothing:antialiased;letter-spacing:-.01em;
  -webkit-tap-highlight-color:transparent;
  word-break:keep-all;overflow-wrap:break-word;
}

:where(.ux) :is(button,input,textarea,select){font:inherit;color:inherit}
:where(.ux) button{cursor:pointer}
.ux :focus-visible{outline:2px solid var(--ux-accent);outline-offset:3px}
.ux [hidden]{display:none!important}

@media (prefers-reduced-motion:reduce){
  .ux,.ux *,.ux *::before,.ux *::after{
    animation-duration:.001ms!important;animation-iteration-count:1!important;
    transition-duration:.001ms!important;scroll-behavior:auto!important;
  }
}
</style>

<style>
.u447{position:relative;width:340px;height:300px;display:grid;place-items:center}
.u447-b{position:relative;width:176px;height:74px;padding:0;border:0;border-radius:37px;overflow:hidden;isolation:isolate;background:#4FA8F7;box-shadow:inset 0 3px 7px rgba(0,0,0,.28),inset 0 -1px 2px rgba(255,255,255,.25),0 0 0 1px rgba(0,0,0,.06),0 10px 24px -14px rgba(20,40,90,.55);transition:transform .45s var(--ux-spring)}
.u447-b:active{transform:scale(.97)}
.u447 .u447-b:focus-visible{outline:2px solid var(--ux-accent);outline-offset:4px}
.u447-b>*{position:absolute;pointer-events:none}
.u447-sky{inset:0;background:linear-gradient(180deg,#3E97EC,#86C8FF);transition:opacity .6s}
.u447-ngt{inset:0;opacity:0;background:linear-gradient(180deg,#151840,#2C3170);transition:opacity .6s}
.u447-halo{left:6px;top:6px;width:62px;height:62px;transition:transform .75s var(--ux-spring)}
.u447-halo i{position:absolute;left:50%;top:50%;border-radius:50%;background:rgba(255,255,255,.12);transform:translate(-50%,-50%)}
.u447-halo i:nth-child(1){width:96px;height:96px}
.u447-halo i:nth-child(2){width:132px;height:132px;background:rgba(255,255,255,.09)}
.u447-halo i:nth-child(3){width:170px;height:170px;background:rgba(255,255,255,.06)}
.u447-cl{right:-14px;bottom:-16px;width:136px;height:68px;transition:transform .6s var(--ux-ease) .05s}
.u447-cl g{animation:u447-drift 7s ease-in-out infinite alternate}
.u447-cl g+g{animation-duration:5.5s}
@keyframes u447-drift{to{transform:translateX(-5px)}}
.u447-sr{left:16px;top:8px;width:90px;height:58px;opacity:0;transform:translateY(-36px);transition:transform .6s var(--ux-ease),opacity .4s}
.u447-sr path,.u447-sr circle{fill:#FFFFFF;transform-box:fill-box;transform-origin:center;animation:u447-tw 2.4s ease-in-out infinite}
.u447-sr :nth-child(2n){animation-delay:-.8s}
.u447-sr :nth-child(3n){animation-delay:-1.6s}
@keyframes u447-tw{50%{opacity:.45;transform:scale(.7)}}
.u447-th{left:6px;top:6px;width:62px;height:62px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#FFE27A,#FFC21F 60%,#F2A900);box-shadow:0 4px 8px rgba(0,0,0,.28),inset -3px -4px 6px rgba(190,110,0,.35),inset 3px 3px 5px rgba(255,255,255,.45);transition:transform .75s var(--ux-spring)}
.u447-th::before{content:"";position:absolute;inset:0;border-radius:50%;background:radial-gradient(circle at 35% 30%,#F4F3FA,#D6D3E6 65%,#B9B5CF);box-shadow:inset -3px -4px 6px rgba(70,64,110,.35),inset 3px 3px 5px rgba(255,255,255,.6);opacity:0;transition:opacity .45s .1s}
.u447-th svg{position:absolute;inset:0;width:62px;height:62px}
.u447-th circle{fill:#A9A4C4;opacity:0;transform-box:fill-box;transform-origin:center;transform:scale(0);transition:opacity .3s,transform .5s var(--ux-spring)}
.u447-th circle:nth-child(2){transition-delay:.06s}
.u447-th circle:nth-child(3){transition-delay:.12s}
.u447-b[aria-checked="true"] .u447-ngt{opacity:1}
.u447-b[aria-checked="true"] .u447-halo{transform:translateX(102px)}
.u447-b[aria-checked="true"] .u447-th{transform:translateX(102px) rotate(200deg)}
.u447-b[aria-checked="true"] .u447-th::before{opacity:1}
.u447-b[aria-checked="true"] .u447-th circle{opacity:1;transform:none;transition-delay:.25s}
.u447-b[aria-checked="true"] .u447-cl{transform:translateY(56px);transition-delay:0s}
.u447-b[aria-checked="true"] .u447-sr{opacity:1;transform:none;transition-delay:.15s}
</style>
<div class="ux u447">
  <button type="button" class="u447-b" role="switch" aria-checked="false" aria-label="Dark mode">
    <span class="u447-sky"></span>
    <span class="u447-ngt"></span>
    <svg class="u447-sr" viewBox="0 0 90 58" aria-hidden="true"><path d="M14 9Q14 14 19 14Q14 14 14 19Q14 14 9 14Q14 14 14 9Z"/><path d="M42 6Q42 10 46 10Q42 10 42 14Q42 10 38 10Q42 10 42 6Z"/><path d="M28 31Q28 35 32 35Q28 35 28 39Q28 35 24 35Q28 35 28 31Z"/><path d="M60 23Q60 26 63 26Q60 26 60 29Q60 26 57 26Q60 26 60 23Z"/><circle cx="7" cy="31" r="1.3"/><circle cx="50" cy="42" r="1.1"/><circle cx="68" cy="10" r="1.3"/><circle cx="36" cy="51" r="1"/><circle cx="76" cy="38" r="1"/></svg>
    <span class="u447-halo"><i></i><i></i><i></i></span>
    <svg class="u447-cl" viewBox="0 0 136 68" aria-hidden="true"><g fill="#CFE7FF"><circle cx="34" cy="46" r="18"/><circle cx="58" cy="36" r="20"/><circle cx="86" cy="40" r="18"/><circle cx="110" cy="28" r="21"/><circle cx="132" cy="40" r="18"/></g><g fill="#FFFFFF"><circle cx="22" cy="60" r="16"/><circle cx="46" cy="52" r="18"/><circle cx="74" cy="56" r="18"/><circle cx="98" cy="46" r="19"/><circle cx="124" cy="54" r="19"/></g></svg>
    <span class="u447-th"><svg viewBox="0 0 62 62" aria-hidden="true"><circle cx="22" cy="24" r="6.5"/><circle cx="40" cy="38" r="8"/><circle cx="39" cy="18" r="3.6"/></svg></span>
  </button>
</div>

<script>
(function () {
  var root = document.currentScript.previousElementSibling;
  var b = root.querySelector('.u447-b');
  b.addEventListener('click', function () {
    b.setAttribute('aria-checked', String(b.getAttribute('aria-checked') !== 'true'));
  });
})();
</script>
```

[Note] If the lucian-uxui skill is installed, Claude Code can bring in the same element by number: "/lucian-uxui add element #447".

</details>

---

## PHẦN 3: MASTER PROMPT TÁI SỬ DỤNG NHANH CHO CÁC DỰ ÁN MỚI

Bạn có thể sao chép đoạn prompt sau khi khởi tạo một dự án hoặc tính năng mới có tham chiếu file này:

```text
Hãy xây dựng / nâng cấp hệ thống dựa trên bộ quy chuẩn và thành phần trong file @BO_SKILL_VA_PROMPT_THIET_KE.md:
1. Tuân thủ hệ màu Athletic Pine (#06301a, #8be33a, #ea580c, nền #f8faf8), font 'Be Vietnam Pro' cho web và Times New Roman chuẩn Nghị định 30/2020/NĐ-CP khi xuất PDF/in văn bản hành chính.
2. Không sử dụng alert(), confirm(), prompt() mặc định của trình duyệt. Mọi thao tác xác nhận/nhập liệu dùng Modal tích hợp nút Lucian #438; thao tác xóa dùng Undo 5s Lucian #470; thông báo dùng Toast trong trang.
3. Khung nhập mã bảo mật dùng Lucian #406 (tự rung và xóa sạch khi sai, gộp tâm vẽ tích xanh khi đúng).
4. Khung tải danh sách từ file dùng dropzone Lucian #432 kết hợp SheetJS bóc tách tự động thông tin đơn vị và danh sách VĐV đa bảng.
5. Kiểm tra kỹ cấu trúc thẻ HTML, cú pháp JavaScript (node --check) và chạy kiểm thử giao diện trên trình duyệt trước khi báo hoàn thành.
```
