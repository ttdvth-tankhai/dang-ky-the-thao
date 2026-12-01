/* ----------------------------------------------------
         3. CĂN CHỈNH TIÊU ĐỀ LỚN NỔI BẬT (EXPANSIVE TITLE TYPOGRAPHY)
         ---------------------------------------------------- */
      function adjustTournamentTitleFontSize() {
        var el = document.getElementById('heroTenGiai');
        if (!el) return;

        // Khoảng cách dòng thoáng đãng, sang trọng, không bị dính chữ tiếng Việt có dấu
        el.style.lineHeight = '1.35';
        el.style.wordBreak = 'break-word';
        el.style.overflowWrap = 'break-word';

        var text = (el.textContent || '').trim();
        var lines = text.split('\n');
        // Tìm độ dài của dòng dài nhất để tính cỡ chữ cân đối
        var maxLineLen = lines.reduce(function(max, l) { return Math.max(max, l.trim().length); }, 0);

        // Định dạng cỡ chữ cực kỳ lớn trên desktop và co giãn mượt mà trên điện thoại
        if (maxLineLen <= 18) {
          el.style.fontSize = 'clamp(1.65rem, 5.8vw, 4.25rem)';
        } else if (maxLineLen <= 32) {
          el.style.fontSize = 'clamp(1.4rem, 4.8vw, 3.5rem)';
        } else if (maxLineLen <= 50) {
          el.style.fontSize = 'clamp(1.2rem, 3.8vw, 2.75rem)';
        } else {
          el.style.fontSize = 'clamp(1.05rem, 3.0vw, 2.25rem)';
        }
      }

      function previewAutoFitTitle(text) {
        var el = document.getElementById('heroTenGiai');
        if (el) {
          el.textContent = text || 'GIẢI THỂ THAO PHONG TRÀO NĂM 2026';
          adjustTournamentTitleFontSize();
        }
      }

      window.addEventListener('resize', function() {
        adjustTournamentTitleFontSize();
      });

      /* ----------------------------------------------------
         4. KHỞI TẠO VÀ CẬP NHẬT GIAO DIỆN
         ---------------------------------------------------- */
      var heroCurrentIndex = 0;
      var heroSliderInterval = null;

      function initHeroSlider() {
        var container = document.getElementById('heroSliderContainer');
        var dotsContainer = document.getElementById('heroCarouselDots');
        if (!container) return;

        var banners = (appConfig && appConfig.banners && appConfig.banners.length > 0)
          ? appConfig.banners
          : DEFAULT_CONFIG.banners;

        container.innerHTML = '';
        if (dotsContainer) dotsContainer.innerHTML = '';

        banners.forEach(function(b, idx) {
          if (b && b.img) { var preImg = new Image(); preImg.src = b.img; }
          var slide = document.createElement('div');
          slide.id = 'heroSlide_' + idx;
          slide.className = 'hero-slide' + (idx === heroCurrentIndex ? ' active' : '');
          slide.style.backgroundImage = 'url("' + b.img + '")';
          container.appendChild(slide);

          if (dotsContainer) {
            var dot = document.createElement('button');
            dot.type = 'button';
            dot.id = 'heroDot_' + idx;
            dot.title = 'Banner ' + (idx + 1);
            dot.onclick = function() { goToHeroSlide(idx); };
            dot.className = 'transition-all rounded-full h-2 cursor-pointer ' + (idx === heroCurrentIndex ? 'w-6 bg-[#8be33a]' : 'w-2 bg-white/40 hover:bg-white/70');
            dotsContainer.appendChild(dot);
          }
        });

        if (heroSliderInterval) clearInterval(heroSliderInterval);
        heroSliderInterval = setInterval(nextHeroSlide, 5000);
      }

      function goToHeroSlide(idx) {
        var banners = (appConfig && appConfig.banners) ? appConfig.banners : [];
        if (banners.length === 0) return;

        var prevIdx = heroCurrentIndex;
        heroCurrentIndex = (idx + banners.length) % banners.length;

        var prevSlide = document.getElementById('heroSlide_' + prevIdx);
        var nextSlide = document.getElementById('heroSlide_' + heroCurrentIndex);
        var prevDot = document.getElementById('heroDot_' + prevIdx);
        var nextDot = document.getElementById('heroDot_' + heroCurrentIndex);

        if (prevSlide) prevSlide.classList.remove('active');
        if (nextSlide) nextSlide.classList.add('active');

        if (prevDot) {
          prevDot.className = 'transition-all rounded-full h-2 cursor-pointer w-2 bg-white/40 hover:bg-white/70';
        }
        if (nextDot) {
          nextDot.className = 'transition-all rounded-full h-2 cursor-pointer w-6 bg-[#8be33a]';
        }
      }

      function nextHeroSlide() {
        var banners = (appConfig && appConfig.banners) ? appConfig.banners : [];
        if (banners.length <= 1) return;
        goToHeroSlide(heroCurrentIndex + 1);
      }

      function prevHeroSlide() {
        var banners = (appConfig && appConfig.banners) ? appConfig.banners : [];
        if (banners.length <= 1) return;
        goToHeroSlide(heroCurrentIndex - 1);
      }

      function applyConfigToUI() {
        var singleLineTitle = (appConfig.tenGiai || '').replace(/\r?\n/g, ' - ');
        document.getElementById('topbarTournamentName').textContent = singleLineTitle;
        if (document.getElementById('heroChuDe')) document.getElementById('heroChuDe').textContent = appConfig.chuDe || '';
        document.getElementById('heroTenGiai').textContent = appConfig.tenGiai;
        document.getElementById('heroNgayKhaiMac').textContent = appConfig.ngayKhaiMac;
        document.getElementById('heroDiaDiem').textContent = appConfig.diaDiem;
        document.getElementById('heroHotline').textContent = appConfig.hotline;

        // Auto Fit cỡ chữ 1 hàng
        setTimeout(adjustTournamentTitleFontSize, 50);

        var heroDieuLeWrap = document.getElementById('heroDieuLeWrap');
        if (heroDieuLeWrap) {
          var dl = appConfig && appConfig.dieuLe;
          if (dl && (dl.dataUrl || dl.url)) heroDieuLeWrap.classList.remove('hidden');
          else heroDieuLeWrap.classList.add('hidden');
        }

        initHeroSlider();
        updateTopStats();
        initCountdown();
        renderSportsGrid('ALL');
        renderOngoingShowcase();
        populateLookupSportSelect();
        updateZaloFloatingWidget();
      }

      function updateTopStats() {
        var regs = loadRegistrations();
        var totalDoan = regs.length;
        var totalVdv = 0;
        regs.forEach(function(r) {
          totalVdv += (r.athletes ? r.athletes.length : 0);
        });

        var openSportsCount = appConfig.sports.filter(function(s) { return s.status === 'OPEN' || s.status === 'IN_PROGRESS'; }).length;

        document.getElementById('statTongDoan').textContent = totalDoan + ' đoàn';
        document.getElementById('statTongVdv').textContent = totalVdv + ' người';
        document.getElementById('statTongMon').textContent = openSportsCount + ' môn';
      }

      function initCountdown() {
        if (countdownInterval) clearInterval(countdownInterval);

        function update() {
          var target = new Date(appConfig.hanChot).getTime();
          var now = new Date().getTime();
          var diff = target - now;

          if (diff <= 0) {
            document.getElementById('cntDays').textContent = '00';
            document.getElementById('cntHours').textContent = '00';
            document.getElementById('cntMinutes').textContent = '00';
            document.getElementById('cntSeconds').textContent = '00';
            return;
          }

          var days = Math.floor(diff / (1000 * 60 * 60 * 24));
          var hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
          var minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
          var seconds = Math.floor((diff % (1000 * 60)) / 1000);

          var dStr = (days < 10 ? '0' : '') + days;
          var hStr = (hours < 10 ? '0' : '') + hours;
          var mStr = (minutes < 10 ? '0' : '') + minutes;
          var sStr = (seconds < 10 ? '0' : '') + seconds;
          var elD = document.getElementById('cntDays');
          var elH = document.getElementById('cntHours');
          var elM = document.getElementById('cntMinutes');
          var elS = document.getElementById('cntSeconds');
          if (elD && elD.textContent !== dStr) elD.textContent = dStr;
          if (elH && elH.textContent !== hStr) elH.textContent = hStr;
          if (elM && elM.textContent !== mStr) elM.textContent = mStr;
          if (elS && elS.textContent !== sStr) elS.textContent = sStr;
        }

        update();
        countdownInterval = setInterval(update, 1000);
      }

      /* ----------------------------------------------------
         5. ĐIỀU HƯỚNG BƯỚC (WIZARD STEPS)
         ---------------------------------------------------- */
      function returnToHome() {
        goToStep(1);
        window.scrollTo({ top: 380, behavior: 'smooth' });
      }

      function goToStep(step) {
        currentStep = step;

        document.getElementById('step1Section').classList.add('hidden');
        document.getElementById('step2Section').classList.add('hidden');
        document.getElementById('step3Section').classList.add('hidden');

        var b1 = document.getElementById('btnStepNav1');
        var b2 = document.getElementById('btnStepNav2');
        var b3 = document.getElementById('btnStepNav3');

        var defaultClass = 'flex-1 flex items-center justify-center sm:justify-start gap-1.5 sm:gap-2 py-2 px-2 sm:px-3 rounded-[8px] transition-all font-medium text-xs sm:text-sm text-[#6b7f72] hover:text-[#0e1f14] min-w-0';
        var activeClass = 'flex-1 flex items-center justify-center sm:justify-start gap-1.5 sm:gap-2 py-2 px-2 sm:px-3 rounded-[8px] transition-all font-semibold text-xs sm:text-sm bg-[#06301a] text-white shadow-subtle border border-[#8be33a]/30 min-w-0';

        b1.className = defaultClass;
        b2.className = defaultClass;
        b3.className = defaultClass;

        if (step === 1) {
          document.getElementById('step1Section').classList.remove('hidden');
          b1.className = activeClass;
          setTimeout(adjustTournamentTitleFontSize, 50);
        } else if (step === 2) {
          document.getElementById('step2Section').classList.remove('hidden');
          b2.className = activeClass;
          window.scrollTo({ top: 400, behavior: 'smooth' });
        } else if (step === 3) {
          document.getElementById('step3Section').classList.remove('hidden');
          b3.className = activeClass;
          window.scrollTo({ top: 400, behavior: 'smooth' });
        }
      }

      /* ----------------------------------------------------
         6. BƯỚC 1: RENDER CÁC THẺ MÔN (ATHLETIC CARD TOKENS)
         ---------------------------------------------------- */
      var currentCategory = 'ALL';
      var currentSportStatusFilter = 'ALL';

      function filterSportStatus(status) {
        currentSportStatusFilter = status;
        var btns = ['ALL', 'OPEN', 'IN_PROGRESS', 'LOCKED'];
        btns.forEach(function(b) {
          var el = document.getElementById('filterStatus' + b);
          if (!el) return;
          if (b === status) {
            el.className = 'flex-shrink-0 whitespace-nowrap px-3 py-1.5 rounded-[8px] bg-[#06301a] text-[#8be33a] font-bold shadow-subtle border border-[#8be33a]/30 transition-all';
          } else {
            var textColor = b === 'OPEN' ? 'text-emerald-800' : (b === 'IN_PROGRESS' ? 'text-rose-800' : 'text-zinc-600');
            el.className = 'flex-shrink-0 whitespace-nowrap px-3 py-1.5 rounded-[8px] ' + textColor + ' hover:bg-zinc-100 font-medium transition-all';
          }
        });
        renderSportsGrid(currentCategory);
      }

      function filterCategory(cat) {
        currentCategory = cat;
        var btnIds = ['ALL', 'BONG', 'VO_THUAT', 'VOT', 'DIEN_KINH', 'DAN_GIAN'];
        btnIds.forEach(function(b) {
          var el = document.getElementById('filterBtn' + b);
          if (!el) return;
          if (b === cat) {
            el.className = 'flex-shrink-0 whitespace-nowrap px-3 py-1.5 rounded-[8px] bg-[#06301a] text-[#8be33a] shadow-subtle border border-[#8be33a]/30 transition-all font-semibold';
          } else {
            el.className = 'flex-shrink-0 whitespace-nowrap px-3 py-1.5 rounded-[8px] text-[#6b7f72] hover:text-[#0e1f14] transition-all font-medium';
          }
        });
        renderSportsGrid(cat);
      }

      function renderSportsGrid(selectedCat) {
        var grid = document.getElementById('sportsGrid');
        grid.innerHTML = '';

        var list = appConfig.sports || [];
        var countCatAllEl = document.getElementById('countCatAll');
        if (countCatAllEl) countCatAllEl.textContent = list.length;

        var isDeadlinePassed = new Date(appConfig.hanChot).getTime() <= new Date().getTime();

        if (selectedCat !== 'ALL') {
          list = list.filter(function(s) { return s.cat === selectedCat; });
        }

        if (typeof currentSportStatusFilter !== 'undefined' && currentSportStatusFilter !== 'ALL') {
          list = list.filter(function(s) {
            var effectiveStatus = (s.status === 'OPEN' && isDeadlinePassed) ? 'IN_PROGRESS' : s.status;
            return effectiveStatus === currentSportStatusFilter;
          });
        }

        if (list.length === 0) {
          grid.innerHTML = '<div class="col-span-full py-12 text-center bg-[#f4f7f5] rounded-[12px] border border-dashed border-[#d6e0d8] text-zinc-500 text-xs">Không có môn thi đấu nào phù hợp với bộ lọc hiện tại.</div>';
          return;
        }

        var regs = loadRegistrations();

        list.forEach(function(s) {
          var countRegs = regs.filter(function(r) { return r.sportId === s.id; }).length;
          var quota = s.quota || 16;
          var percent = Math.min(100, Math.round((countRegs / quota) * 100));

          var isAvailable = (s.status === 'OPEN') && !isDeadlinePassed && (countRegs < quota);

          // Tự động nhận diện ảnh & icon chuẩn theo môn nếu không có customPhoto
          var autoAssets = detectSportAssets(s.name);
          var photoUrl = s.customPhoto || autoAssets.photo;
          var iconCode = s.iconCode || autoAssets.iconCode;
          var vectorSvg = SPORT_VECTOR_ICONS[iconCode] || SPORT_VECTOR_ICONS.SOCCER;

          var card = document.createElement('div');
          var isInProgress = (s.status === 'IN_PROGRESS') || (s.status === 'OPEN' && isDeadlinePassed);

          if (isInProgress) {
            // ATHLETIC CARD THEO DESIGN SYSTEM CỔNG THỂ THAO ĐỒNG NAI: ĐANG THI ĐẤU
            card.className = 'ui-card flex flex-col justify-between overflow-hidden cursor-pointer group border-rose-200 hover:border-rose-400 transition-all';
            card.onclick = function() { openScheduleModal(s.id); };

            card.innerHTML = `
              <div>
                <!-- Top Status Bar: Badge Đỏ Nhấp Nháy "Đang thi đấu" -->
                <div class="px-4 py-2.5 bg-rose-50/80 border-b border-rose-100 flex items-center justify-between gap-2">
                  <div class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-rose-100 text-rose-800 border border-rose-200 whitespace-nowrap">
                    <span class="relative flex h-2 w-2">
                      <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-500 opacity-75"></span>
                      <span class="relative inline-flex rounded-full h-2 w-2 bg-rose-600"></span>
                    </span>
                    <span>Đang thi đấu</span>
                  </div>

                  <span class="text-[11px] font-semibold text-rose-800">
                    ${getCategoryLabel(s.cat)}
                  </span>
                </div>

                <!-- Dynamic Real Sports Photo Banner (SÁNG RÕ 100%, KHÔNG BỊ TỐI CHE KHUẤT) -->
                <div class="relative aspect-video w-full overflow-hidden bg-zinc-900">
                  <img
                    src="${photoUrl}"
                    onerror="this.onerror=null;this.src='assets/images/sport_athletics_running_1796096428898.jpg';"
                    alt="${s.name}"
                    class="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300 filter brightness-100 contrast-100"
                    loading="lazy"
                  />
                  <!-- Dải bóng mờ nhẹ ở đáy để làm nổi bật nhãn tên, 85% diện tích ảnh hoàn toàn trong sáng -->
                  <div class="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black/80 via-black/30 to-transparent pointer-events-none"></div>
                  
                  <div class="absolute bottom-2.5 left-3 right-3 flex items-center gap-2">
                    <div class="flex items-center gap-2 bg-black/65 backdrop-blur-md px-2.5 py-1 rounded-full border border-rose-400/40 shadow-sm max-w-[85%]">
                      <div class="w-5 h-5 rounded-full bg-rose-500/20 flex items-center justify-center text-rose-400 flex-shrink-0">
                        ${vectorSvg}
                      </div>
                      <span class="text-xs font-bold text-white drop-shadow-sm truncate">${s.name}</span>
                    </div>
                  </div>
                </div>

                <!-- Card Body -->
                <div class="p-4 space-y-3.5 bg-white">
                  <div>
                    <div class="flex items-center justify-between">
                      <h3 class="font-bold text-[16px] text-[#0e1f14] group-hover:text-rose-700 transition-colors">
                        ${s.name}
                      </h3>
                      <span class="text-[10px] font-bold text-rose-700 bg-rose-50 px-2 py-0.5 rounded border border-rose-200">Đã chốt sổ</span>
                    </div>
                    <p class="text-xs text-[#6b7f72] line-clamp-2 mt-0.5 leading-relaxed">
                      ${s.desc || 'Giải đấu đang diễn ra các vòng tranh tài sôi nổi theo lịch bốc thăm.'}
                    </p>
                  </div>

                  <div class="p-2.5 rounded-[10px] bg-rose-50/50 border border-rose-200 flex items-center justify-between text-xs">
                    <div>
                      <span class="text-rose-700 text-[11px] block">Giai đoạn:</span>
                      <strong class="text-zinc-900 font-semibold">Vòng Bảng & Bán Kết</strong>
                    </div>
                    <div class="text-right">
                      <span class="text-rose-700 text-[11px] block">Số đội tranh tài:</span>
                      <strong class="text-rose-700 font-semibold font-mono">${quota} Đội bóng</strong>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Nút bấm xem lịch thi đấu + nộp danh sách đội -->
              <div class="p-4 pt-0 bg-white flex items-center gap-2">
                <button
                  type="button"
                  onclick="event.stopPropagation(); openScheduleModal('${s.id}')"
                  class="flex-1 h-9 rounded-[10px] bg-rose-600 hover:bg-rose-700 text-white font-semibold text-xs flex items-center justify-center gap-1.5 shadow-subtle transition-all cursor-pointer active:scale-[0.98]"
                >
                  <svg class="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
                  </svg>
                  <span>📅 Xem Lịch & Sơ Đồ</span>
                </button>
                <button
                  type="button"
                  onclick="event.stopPropagation(); selectSportAndProceed('${s.id}')"
                  class="h-9 px-3 rounded-[10px] bg-[#06301a]/10 hover:bg-[#06301a] text-[#06301a] hover:text-[#8be33a] font-semibold text-xs flex items-center justify-center cursor-pointer transition-all border border-[#06301a]/20"
                  title="Nộp danh sách cầu thủ / đội bổ sung"
                >
                  <span>+ Nộp DS</span>
                </button>
              </div>
            `;
          } else if (isAvailable) {
            // ATHLETIC CARD THEO DESIGN SYSTEM CỔNG THỂ THAO ĐỒNG NAI
            card.className = 'ui-card flex flex-col justify-between overflow-hidden cursor-pointer group';
            card.onclick = function() { selectSportAndProceed(s.id); };

            card.innerHTML = `
              <div>
                <!-- Top Status Bar: Badge xanh nhấp nháy nằm cùng 1 hàng, chữ nhỏ gọn ở góc bên trái -->
                <div class="px-4 py-2.5 bg-white border-b border-[#e8efe9] flex items-center justify-between gap-2">
                  <div class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#06301a]/10 text-[#0a5229] border border-[#8be33a]/40 whitespace-nowrap">
                    <span class="relative flex h-2 w-2">
                      <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#8be33a] opacity-75"></span>
                      <span class="relative inline-flex rounded-full h-2 w-2 bg-[#8be33a]"></span>
                    </span>
                    <span>Đang mở đăng ký</span>
                  </div>

                  <span class="text-[11px] font-medium text-[#6b7f72]">
                    ${getCategoryLabel(s.cat)}
                  </span>
                </div>

                <!-- Dynamic Real Sports Photo Banner (SÁNG RÕ 100%, KHÔNG BỊ TỐI CHE KHUẤT) -->
                <div class="relative aspect-video w-full overflow-hidden bg-zinc-900">
                  <img
                    src="${photoUrl}"
                    onerror="this.onerror=null;this.src='assets/images/sport_athletics_running_1796096428898.jpg';"
                    alt="${s.name}"
                    class="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300 filter brightness-100 contrast-100"
                    loading="lazy"
                  />
                  <!-- Dải bóng mờ nhẹ ở đáy để làm nổi bật nhãn tên, 85% diện tích ảnh hoàn toàn trong sáng -->
                  <div class="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black/80 via-black/30 to-transparent pointer-events-none"></div>
                  
                  <!-- Tag ghi chính xác tên môn và icon thể thao thực tế -->
                  <div class="absolute bottom-2.5 left-3 right-3 flex items-center gap-2">
                    <div class="flex items-center gap-2 bg-black/65 backdrop-blur-md px-2.5 py-1 rounded-full border border-[#8be33a]/40 shadow-sm max-w-[85%]">
                      <div class="w-5 h-5 rounded-full bg-[#8be33a]/20 flex items-center justify-center text-[#8be33a] flex-shrink-0">
                        ${vectorSvg}
                      </div>
                      <span class="text-xs font-bold text-white drop-shadow-sm truncate">${s.name}</span>
                    </div>
                  </div>
                </div>

                <!-- Card Body: Từng dòng có sự tách biệt rõ ràng -->
                <div class="p-4 space-y-3.5 bg-white">
                  <!-- Dòng 1: Tiêu đề môn thi đấu -->
                  <div>
                    <h3 class="font-bold text-[16px] text-[#0e1f14] group-hover:text-orange-600 transition-colors">
                      ${s.name}
                    </h3>
                    <p class="text-xs text-[#6b7f72] line-clamp-2 mt-0.5 leading-relaxed">
                      ${s.desc || 'Thi đấu theo điều lệ chính thức ban hành của Ban Tổ Chức.'}
                    </p>
                  </div>

                  <!-- Dòng 2: Hộp thông số quy định (tách biệt rõ ràng) -->
                  <div class="p-2.5 rounded-[10px] bg-[#f4f7f5] border border-[#d6e0d8] flex items-center justify-between text-xs">
                    <div>
                      <span class="text-[#6b7f72] text-[11px] block">Số VĐV / đoàn:</span>
                      <strong class="text-[#0e1f14] font-semibold font-mono">${s.minVdv} – ${s.maxVdv} người</strong>
                    </div>
                    <div class="text-right">
                      <span class="text-[#6b7f72] text-[11px] block">Đã nộp / Chỉ tiêu:</span>
                      <strong class="text-orange-600 font-semibold font-mono">${countRegs} / ${quota} Đội</strong>
                    </div>
                  </div>

                  <!-- Dòng 3: Thanh tiến độ chỉ tiêu (Progress Bar thanh mảnh) -->
                  <div class="space-y-1">
                    <div class="flex items-center justify-between text-[11px] text-[#6b7f72] font-medium">
                      <span>Tiến độ nhận hồ sơ</span>
                      <span class="font-mono text-[#0e1f14] font-semibold">${percent}%</span>
                    </div>
                    <div class="w-full h-1.5 rounded-full bg-[#e3ebe5] overflow-hidden">
                      <div class="h-full bg-[#06301a] rounded-full transition-all duration-300" style="width: ${percent}%;"></div>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Dòng 4: Nút bấm shadcn/ui phong cách Cổng Thể Thao -->
              <div class="p-4 pt-0 bg-white flex items-center gap-2">
                ${s.id === 'VO_CO_TRUYEN' ? `<button type="button" onclick="event.stopPropagation(); openVoCoTruyenRulesModal();" class="h-9 px-3 rounded-[10px] bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 font-semibold text-xs flex items-center gap-1 flex-shrink-0 cursor-pointer transition-all" title="Xem Điều lệ chính thức 21 nội dung"><span>📜 Điều lệ</span></button>` : ''}
                <button
                  type="button"
                  class="flex-1 h-9 rounded-[10px] bg-[#06301a] group-hover:bg-[#0a4224] text-white group-hover:text-[#8be33a] font-semibold text-xs flex items-center justify-center gap-1.5 shadow-subtle transition-all cursor-pointer active:scale-[0.98]"
                >
                  <span>Đăng ký môn này</span>
                  <svg class="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 text-[#8be33a]" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                  </svg>
                </button>
              </div>
            `;
          } else {
            // MÔN ĐÃ KHÓA / HẾT HẠN / ĐỦ CHỈ TIÊU
            var lockReason = (countRegs >= quota) ? 'ĐÃ ĐỦ CHỈ TIÊU' : (isDeadlinePassed ? 'HẾT HẠN ĐĂNG KÝ' : 'ĐANG KHÓA');

            card.className = 'ui-card ui-card-disabled flex flex-col justify-between overflow-hidden shadow-none';
            card.innerHTML = `
              <div>
                <!-- Top Status Bar: Môn khóa -->
                <div class="px-4 py-2.5 bg-[#f4f7f5] border-b border-[#d6e0d8] flex items-center justify-between gap-2">
                  <div class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-[#e3ebe5] text-[#6b7f72] border border-[#d6e0d8] whitespace-nowrap">
                    <svg class="w-3 h-3 text-[#6b7f72]" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
                    </svg>
                    <span>${lockReason}</span>
                  </div>

                  <span class="text-[11px] font-medium text-[#6b7f72]">
                    ${getCategoryLabel(s.cat)}
                  </span>
                </div>

                <!-- Photo Banner (RÕ RÀNG, SẮC NÉT, KHÔNG BỊ TỐI ĐEN) -->
                <div class="relative aspect-video w-full overflow-hidden bg-zinc-800">
                  <img
                    src="${photoUrl}"
                    onerror="this.onerror=null;this.src='assets/images/sport_athletics_running_1796096428898.jpg';"
                    alt="${s.name}"
                    class="w-full h-full object-cover object-center filter brightness-95 saturate-75"
                    loading="lazy"
                  />
                  <!-- Huy hiệu Khóa ở trung tâm bán trong suốt -->
                  <div class="absolute inset-0 bg-black/25 flex items-center justify-center">
                    <span class="px-3 py-1 rounded-full bg-black/75 backdrop-blur-md border border-white/20 text-white font-semibold text-[11px] flex items-center gap-1.5 shadow-md">
                      <svg class="w-3.5 h-3.5 text-zinc-300" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z"/></svg>
                      <span>${lockReason}</span>
                    </span>
                  </div>
                  <div class="absolute bottom-2.5 left-3 right-3 flex items-center gap-2">
                    <div class="flex items-center gap-2 bg-black/65 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/20 shadow-sm max-w-[85%]">
                      <div class="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center text-zinc-300 flex-shrink-0">
                        ${vectorSvg}
                      </div>
                      <span class="text-xs font-semibold text-white drop-shadow-sm truncate">${s.name}</span>
                    </div>
                  </div>
                </div>

                <!-- Body -->
                <div class="p-4 space-y-3.5 bg-[#f4f7f5]">
                  <div>
                    <h3 class="font-bold text-[16px] text-zinc-500">
                      ${s.name}
                    </h3>
                    <p class="text-xs text-[#6b7f72] line-clamp-2 mt-0.5">
                      ${s.desc || 'Bộ môn hiện tại tạm dừng tiếp nhận hồ sơ đăng ký.'}
                    </p>
                  </div>

                  <div class="p-2.5 rounded-[10px] bg-[#e3ebe5]/60 border border-[#d6e0d8] flex items-center justify-between text-xs text-[#6b7f72]">
                    <div>
                      <span class="text-[11px] block">Số VĐV / đoàn:</span>
                      <span class="font-mono font-medium">${s.minVdv} – ${s.maxVdv} người</span>
                    </div>
                    <div class="text-right">
                      <span class="text-[11px] block">Chỉ tiêu:</span>
                      <span class="font-mono font-medium">${countRegs} / ${quota} Đội</span>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Button Disabled -->
              <div class="p-4 pt-0 bg-[#f4f7f5]">
                <div class="w-full h-9 rounded-[10px] bg-[#e3ebe5] text-[#6b7f72] font-medium text-xs flex items-center justify-center border border-[#d6e0d8]">
                  Tạm khóa nhận hồ sơ
                </div>
              </div>
            `;
          }

          grid.appendChild(card);
        });
      }

      function getCategoryLabel(cat) {
        switch(cat) {
          case 'BONG': return 'Bóng Đá Sân 5';
          case 'VO_THUAT': return 'Võ Thuật';
          case 'VOT': return 'Môn Dùng Vợt';
          case 'DIEN_KINH': return 'Điền Kinh';
          case 'DAN_GIAN': return 'Dân Gian';
          default: return 'Thể Thao';
        }
      }

      /* ----------------------------------------------------
         7. BƯỚC 2: CHỌN MÔN VÀ CẤU HÌNH BẢNG VẬN ĐỘNG VIÊN
         ---------------------------------------------------- */
      function selectSportAndProceed(sportId) {
        var s = appConfig.sports.find(function(item) { return item.id === sportId; });
        if (!s) return;

        selectedSport = s;

        var autoAssets = detectSportAssets(s.name);
        var iconCode = s.iconCode || autoAssets.iconCode;
        var vSvg = SPORT_VECTOR_ICONS[iconCode] || SPORT_VECTOR_ICONS.SOCCER;

        document.getElementById('selectedSportIconContainer').innerHTML = vSvg;
        document.getElementById('selectedSportName').textContent = s.name;
        document.getElementById('selectedSportRule').innerHTML = `Quy định môn: Tối thiểu <strong>${s.minVdv}</strong> VĐV, tối đa <strong>${s.maxVdv}</strong> VĐV / đoàn.`;

        setupTableForSport(s);
        goToStep(2);
      }

            /* ----------------------------------------------------
         DANH MỤC NỘI DUNG & HẠNG CÂN CÁC MÔN VÕ THUẬT
         ---------------------------------------------------- */
      var VO_CO_TRUYEN_GROUPS = {
        '1. Đối kháng': {
          'Nam': [
            'Đối kháng Nam: Trên 42kg đến 45kg',
            'Đối kháng Nam: Trên 45kg đến 48kg',
            'Đối kháng Nam: Trên 48kg đến 51kg'
          ],
          'Nữ': [
            'Đối kháng Nữ: Trên 45kg đến 48kg',
            'Đối kháng Nữ: Trên 48kg đến 51kg',
            'Đối kháng Nữ: Trên 51kg đến 54kg'
          ]
        },
        '2. Quyền quy định': {
          'Nam': [
            'Hùng Kê Quyền (Nam)',
            'Thái Sơn Côn (Nam)',
            'Thanh Long Độc Kiếm (Nam)'
          ],
          'Nữ': [
            'Hùng Kê Quyền (Nữ)',
            'Thái Sơn Côn (Nữ)',
            'Thanh Long Độc Kiếm (Nữ)'
          ]
        },
        '3. Quyền tự chọn': {
          'Nam': [
            'Quyền tay không Nam (Tự chọn)',
            'Binh khí ngắn Nam (Tự chọn)',
            'Binh khí dài Nam (Tự chọn)'
          ],
          'Nữ': [
            'Quyền tay không Nữ (Tự chọn)',
            'Binh khí ngắn Nữ (Tự chọn)',
            'Binh khí dài Nữ (Tự chọn)'
          ]
        },
        '4. Đối luyện & Đồng đội': {
          'Nam': [
            'Đối luyện: Tay không - Tay không (2-4 VĐV)',
            'Đối luyện: Tay không - Binh khí (2-4 VĐV)',
            'Đồng đội: Bài quyền đồng đội 27 động tác (5 VĐV/đội)'
          ],
          'Nữ': [
            'Đối luyện: Tay không - Tay không (2-4 VĐV)',
            'Đối luyện: Tay không - Binh khí (2-4 VĐV)',
            'Đồng đội: Bài quyền đồng đội 27 động tác (5 VĐV/đội)'
          ]
        }
      };

      var MARTIAL_ARTS_EVENTS = {
        'TAEKWONDO': {
          'Nam': [
            'Đối kháng Nam dưới 54kg',
            'Đối kháng Nam 54-58kg',
            'Đối kháng Nam 58-63kg',
            'Đối kháng Nam 63-68kg',
            'Đối kháng Nam 68-74kg',
            'Đối kháng Nam 74-80kg',
            'Đối kháng Nam trên 80kg',
            'Quyền tiêu chuẩn Poomsae cá nhân Nam',
            'Quyền Poomsae đôi Nam Nữ',
            'Quyền Poomsae đồng đội Nam (3 người)'
          ],
          'Nữ': [
            'Đối kháng Nữ dưới 46kg',
            'Đối kháng Nữ 46-49kg',
            'Đối kháng Nữ 49-53kg',
            'Đối kháng Nữ 53-57kg',
            'Đối kháng Nữ 57-62kg',
            'Đối kháng Nữ 62-67kg',
            'Đối kháng Nữ trên 67kg',
            'Quyền tiêu chuẩn Poomsae cá nhân Nữ',
            'Quyền Poomsae đôi Nam Nữ',
            'Quyền Poomsae đồng đội Nữ (3 người)'
          ]
        },
        'VOVINAM': {
          'Nam': [
            'Đối kháng Nam 48-51kg',
            'Đối kháng Nam 51-54kg',
            'Đối kháng Nam 54-57kg',
            'Đối kháng Nam 57-60kg',
            'Đối kháng Nam 60-64kg',
            'Đối kháng Nam trên 64kg',
            'Thập Thế Bát Thức Quyền',
            'Long Hổ Quyền',
            'Tứ Tượng Côn Pháp',
            'Song Luyện Mã Tấu',
            'Đòn chân tấn công (Nam)'
          ],
          'Nữ': [
            'Đối kháng Nữ 45-48kg',
            'Đối kháng Nữ 48-51kg',
            'Đối kháng Nữ 51-54kg',
            'Đối kháng Nữ trên 54kg',
            'Long Hổ Quyền (Nữ)',
            'Tinh Hoa Lưỡng Nghi Kiếm Pháp',
            'Tự vệ nữ (1 nữ đánh 1 nam)',
            'Đa luyện vũ khí nữ (1 nữ chống 3 nam)'
          ]
        },
        'KARATE': {
          'Nam': [
            'Kumite Nam -55kg',
            'Kumite Nam -60kg',
            'Kumite Nam -67kg',
            'Kumite Nam -75kg',
            'Kumite Nam +75kg',
            'Kumite đồng đội Nam',
            'Kata cá nhân Nam',
            'Kata đồng đội Nam'
          ],
          'Nữ': [
            'Kumite Nữ -50kg',
            'Kumite Nữ -55kg',
            'Kumite Nữ -61kg',
            'Kumite Nữ +61kg',
            'Kumite đồng đội Nữ',
            'Kata cá nhân Nữ',
            'Kata đồng đội Nữ'
          ]
        }
      };

      function openVoCoTruyenRulesModal() {
        var m = document.getElementById('voCoTruyenRulesModal');
        if (m) m.classList.remove('hidden');
      }
      function closeVoCoTruyenRulesModal() {
        var m = document.getElementById('voCoTruyenRulesModal');
        if (m) m.classList.add('hidden');
      }

      function openTournamentRulesModal() {
        var dl = (appConfig && appConfig.dieuLe) ? appConfig.dieuLe : null;
        if (!dl || (!dl.dataUrl && !dl.url)) {
          if (typeof showToast === 'function') showToast('Giải đấu này chưa đính kèm file Điều lệ riêng.', 'info');
          return;
        }
        var m = document.getElementById('tournamentRulesModal');
        var titleEl = document.getElementById('tournRulesModalTitle');
        var bodyEl = document.getElementById('tournRulesModalBody');
        var metaEl = document.getElementById('tournRulesFileMeta');
        var dlBtn = document.getElementById('tournRulesDownloadBtn');
        if (!m || !bodyEl) return;

        if (titleEl) titleEl.textContent = dl.title || ('Điều Lệ - ' + (appConfig.tenGiai || 'Giải Đấu').replace(/\r?\n/g, ' '));
        var src = dl.dataUrl || dl.url;
        var fName = dl.fileName || 'dieu-le-giai';
        var isPdf = (dl.fileType && dl.fileType.indexOf('pdf') !== -1) || /\.pdf($|\?)/i.test(fName) || /\.pdf($|\?)/i.test(src) || src.indexOf('data:application/pdf') === 0;
        var isImg = (dl.fileType && dl.fileType.indexOf('image/') === 0) || /\.(png|jpe?g|webp|gif)($|\?)/i.test(fName) || src.indexOf('data:image/') === 0;

        bodyEl.innerHTML = '';
        if (isImg) {
          var img = document.createElement('img');
          img.src = src;
          img.alt = titleEl ? titleEl.textContent : 'Điều lệ giải';
          img.className = 'max-w-full max-h-[65vh] rounded-[10px] border border-zinc-200 shadow-sm object-contain bg-white';
          bodyEl.appendChild(img);
        } else if (isPdf && dl.dataUrl) {
          var frame = document.createElement('iframe');
          frame.src = dl.dataUrl;
          frame.title = 'Xem trước Điều lệ PDF';
          frame.className = 'w-full h-[64vh] rounded-[10px] border border-zinc-200 bg-white';
          bodyEl.appendChild(frame);
        } else {
          var card = document.createElement('div');
          card.className = 'p-6 rounded-[14px] bg-white border border-zinc-200 shadow-sm text-center max-w-md space-y-3';
          card.innerHTML = '<div class="w-12 h-12 rounded-2xl bg-emerald-50 text-[#06301a] border border-emerald-200 flex items-center justify-center text-2xl mx-auto">📜</div>' +
            '<div class="font-bold text-sm text-[#0e1f14]"></div>' +
            '<p class="text-xs text-zinc-500 leading-relaxed">Nhấn nút bên dưới để mở xem trực tiếp hoặc tải tài liệu Điều lệ về thiết bị.</p>';
          card.querySelector('div.font-bold').textContent = fName || dl.url;
          if (dl.url && !dl.dataUrl) {
            var openLink = document.createElement('a');
            openLink.href = dl.url;
            openLink.target = '_blank';
            openLink.rel = 'noopener noreferrer';
            openLink.className = 'inline-flex items-center gap-1.5 px-4 py-2 rounded-[8px] bg-[#06301a] text-[#8be33a] font-bold text-xs no-underline';
            openLink.textContent = '🔗 Mở Link Điều Lệ Trong Tab Mới';
            card.appendChild(openLink);
          }
          bodyEl.appendChild(card);
        }

        if (metaEl) {
          metaEl.textContent = (dl.fileName ? ('Tệp: ' + dl.fileName) : 'Liên kết trực tuyến') + (dl.updatedAt ? (' • Cập nhật: ' + dl.updatedAt) : '');
        }
        if (dlBtn) {
          dlBtn.href = src;
          if (dl.dataUrl) dlBtn.setAttribute('download', fName);
          else { dlBtn.removeAttribute('download'); dlBtn.target = '_blank'; dlBtn.rel = 'noopener noreferrer'; }
          dlBtn.classList.remove('hidden');
          dlBtn.classList.add('inline-flex');
        }
        m.classList.remove('hidden');
      }

      function closeTournamentRulesModal() {
        var m = document.getElementById('tournamentRulesModal');
        if (m) m.classList.add('hidden');
      }

      function setupTableForSport(sport) {
        var thead = document.getElementById('athleteTableHead');
        var tbody = document.getElementById('athleteTableBody');
        var notice = document.getElementById('schemaNotice');
        var rulesBtn = document.getElementById('btnStep2ViewRules');
        tbody.innerHTML = '';

        if (rulesBtn) {
          var hasCustomDieuLe = !!(appConfig && appConfig.dieuLe && (appConfig.dieuLe.dataUrl || appConfig.dieuLe.url));
          if (sport.id === 'VO_CO_TRUYEN' || sport.schema === 'VO_CO_TRUYEN') {
            rulesBtn.classList.remove('hidden');
            rulesBtn.onclick = function() { openVoCoTruyenRulesModal(); };
          } else if (hasCustomDieuLe) {
            rulesBtn.classList.remove('hidden');
            rulesBtn.onclick = function() { openTournamentRulesModal(); };
          } else {
            rulesBtn.classList.add('hidden');
          }
        }

        if (sport.schema === 'VO_CO_TRUYEN' || sport.id === 'VO_CO_TRUYEN') {
          notice.innerHTML = 'Chuẩn Điều lệ Tân Khai 2026: <strong>Đối kháng (SN 2009–2012)</strong> • <strong>Quyền/Đối luyện/Đồng đội (SN 2009–2020)</strong> • Tối đa <strong>2 nội dung/VĐV</strong>.';
          thead.innerHTML = `
            <tr>
              <th class="p-2.5 w-10 text-center">STT</th>
              <th class="p-2.5 min-w-[165px]">Họ và Tên VĐV (*)</th>
              <th class="p-2.5 w-24 text-center">Năm Sinh (*)</th>
              <th class="p-2.5 w-24 text-center">Giới Tính (*)</th>
              <th class="p-2.5 w-32">CCCD / Giấy KS</th>
              <th class="p-2.5 min-w-[165px]">Nhóm Nội Dung (1–4) (*)</th>
              <th class="p-2.5 min-w-[230px]">Hạng Cân / Bài Quyền (*)</th>
              <th class="p-2.5 min-w-[155px]">Tên Bài Tự Chọn / Ghi Chú</th>
              <th class="p-2.5 w-12 text-center">Xóa</th>
            </tr>
          `;
        } else if (sport.schema === 'MARTIAL_ARTS' || sport.cat === 'VO_THUAT') {
          notice.textContent = 'Mẫu môn Võ Thuật: Đăng ký Đối kháng theo từng hạng cân hoặc biểu diễn Quyền / Binh khí.';
          thead.innerHTML = `
            <tr>
              <th class="p-2.5 w-10 text-center">STT</th>
              <th class="p-2.5 min-w-[170px]">Họ và Tên VĐV (*)</th>
              <th class="p-2.5 w-24 text-center">Năm Sinh (*)</th>
              <th class="p-2.5 w-24 text-center">Giới Tính (*)</th>
              <th class="p-2.5 w-36">Số CCCD / Mã Định Danh</th>
              <th class="p-2.5 min-w-[140px]">Thể Loại (*)</th>
              <th class="p-2.5 min-w-[220px]">Nội Dung / Hạng Cân Đăng Ký (*)</th>
              <th class="p-2.5 min-w-[130px]">Ghi Chú / Đồng Đội</th>
              <th class="p-2.5 w-12 text-center">Xóa</th>
            </tr>
          `;
        } else if (sport.schema === 'FOOTBALL') {
          notice.textContent = 'Mẫu danh sách Bóng Đá Mini Sân 5: Điền số áo, vị trí sở trường và vai trò chính thức / dự bị.';
          thead.innerHTML = `
            <tr>
              <th class="p-2.5 w-10 text-center">STT</th>
              <th class="p-2.5 min-w-[180px]">Họ và Tên Cầu Thủ (*)</th>
              <th class="p-2.5 w-24 text-center">Năm Sinh (*)</th>
              <th class="p-2.5 w-24 text-center">Giới Tính</th>
              <th class="p-2.5 w-36">Số CCCD / Mã Định Danh</th>
              <th class="p-2.5 w-20 text-center">Số Áo</th>
              <th class="p-2.5 w-32">Vị Trí Sân</th>
              <th class="p-2.5 w-28">Đội Hình</th>
              <th class="p-2.5 w-12 text-center">Xóa</th>
            </tr>
          `;
        } else {
          notice.textContent = 'Mẫu danh sách VĐV tiêu chuẩn: Điền đầy đủ năm sinh và số CCCD để cấp thẻ thi đấu.';
          thead.innerHTML = `
            <tr>
              <th class="p-2.5 w-10 text-center">STT</th>
              <th class="p-2.5 min-w-[200px]">Họ và Tên VĐV (*)</th>
              <th class="p-2.5 w-24 text-center">Năm Sinh (*)</th>
              <th class="p-2.5 w-24 text-center">Giới Tính</th>
              <th class="p-2.5 w-36">Số CCCD / Mã Định Danh</th>
              <th class="p-2.5 min-w-[150px]">Vai Trò / Ghi Chú</th>
              <th class="p-2.5 w-12 text-center">Xóa</th>
            </tr>
          `;
        }

        var initRows = Math.min(sport.minVdv || 1, 5);
        for (var i = 0; i < initRows; i++) {
          addAthleteRow();
        }

        document.getElementById('vdvLimitNotice').textContent = `(Tối thiểu: ${sport.minVdv}, Tối đa: ${sport.maxVdv} VĐV)`;
        updateVdvCount();
      }

      function inferVctGroupFromPrefill(prefill) {
        var et = (prefill.eventType || '').toLowerCase();
        var ev = (prefill.event || '').toLowerCase();
        if (et.includes('2.') || et.includes('quy định') || ev.includes('hùng kê') || ev.includes('thái sơn') || ev.includes('thanh long')) return '2. Quyền quy định';
        if (et.includes('3.') || et.includes('tự chọn')) return '3. Quyền tự chọn';
        if (et.includes('4.') || et.includes('đối luyện') || et.includes('đồng đội') || ev.includes('đối luyện') || ev.includes('đồng đội') || ev.includes('27 động tác')) return '4. Đối luyện & Đồng đội';
        if (et.includes('1.') || et.includes('đối kháng') || ev.includes('42kg') || ev.includes('45kg') || ev.includes('48kg') || ev.includes('51kg') || ev.includes('54kg') || ev.includes('kg')) return '1. Đối kháng';
        return '1. Đối kháng';
      }

      function matchVctEventOption(group, gender, rawEvent) {
        var list = (VO_CO_TRUYEN_GROUPS[group] && VO_CO_TRUYEN_GROUPS[group][gender]) || [];
        if (!rawEvent) return list[0] || '';
        var low = rawEvent.toLowerCase();
        for (var i = 0; i < list.length; i++) {
          if (list[i].toLowerCase() === low) return list[i];
        }
        // Fuzzy match by keywords
        if (group === '1. Đối kháng') {
          if (low.includes('42') && low.includes('45')) return 'Đối kháng Nam: Trên 42kg đến 45kg';
          if (low.includes('45') && low.includes('48')) return gender === 'Nữ' ? 'Đối kháng Nữ: Trên 45kg đến 48kg' : 'Đối kháng Nam: Trên 45kg đến 48kg';
          if (low.includes('48') && low.includes('51')) return gender === 'Nữ' ? 'Đối kháng Nữ: Trên 48kg đến 51kg' : 'Đối kháng Nam: Trên 48kg đến 51kg';
          if (low.includes('51') && low.includes('54')) return 'Đối kháng Nữ: Trên 51kg đến 54kg';
        } else if (group === '2. Quyền quy định') {
          if (low.includes('hùng kê')) return gender === 'Nữ' ? 'Hùng Kê Quyền (Nữ)' : 'Hùng Kê Quyền (Nam)';
          if (low.includes('thái sơn')) return gender === 'Nữ' ? 'Thái Sơn Côn (Nữ)' : 'Thái Sơn Côn (Nam)';
          if (low.includes('thanh long') || low.includes('độc kiếm')) return gender === 'Nữ' ? 'Thanh Long Độc Kiếm (Nữ)' : 'Thanh Long Độc Kiếm (Nam)';
        } else if (group === '3. Quyền tự chọn') {
          if (low.includes('tay không')) return gender === 'Nữ' ? 'Quyền tay không Nữ (Tự chọn)' : 'Quyền tay không Nam (Tự chọn)';
          if (low.includes('binh khí ngắn') || low.includes('kiếm') || low.includes('đao')) return gender === 'Nữ' ? 'Binh khí ngắn Nữ (Tự chọn)' : 'Binh khí ngắn Nam (Tự chọn)';
          if (low.includes('binh khí dài') || low.includes('côn') || low.includes('thương')) return gender === 'Nữ' ? 'Binh khí dài Nữ (Tự chọn)' : 'Binh khí dài Nam (Tự chọn)';
        } else if (group === '4. Đối luyện & Đồng đội') {
          if (low.includes('27') || low.includes('đồng đội')) return 'Đồng đội: Bài quyền đồng đội 27 động tác (5 VĐV/đội)';
          if (low.includes('binh khí')) return 'Đối luyện: Tay không - Binh khí (2-4 VĐV)';
          if (low.includes('tay không')) return 'Đối luyện: Tay không - Tay không (2-4 VĐV)';
        }
        return rawEvent;
      }

      function updateVctRowOptions(el) {
        var tr = el.closest('tr');
        if (!tr) return;
        var grpSel = tr.querySelector('select[name="vdv_event_type"]');
        var genSel = tr.querySelector('select[name="vdv_gender"]');
        var evSel = tr.querySelector('select[name="vdv_event"]');
        var partnerInp = tr.querySelector('input[name="vdv_partner"]');
        if (!grpSel || !genSel || !evSel) return;

        var group = grpSel.value;
        var gender = genSel.value;
        var opts = (VO_CO_TRUYEN_GROUPS[group] && VO_CO_TRUYEN_GROUPS[group][gender]) || [];
        var prevVal = evSel.value;

        evSel.innerHTML = opts.map(function(o) {
          return `<option value="${o}">${o}</option>`;
        }).join('');

        var matched = matchVctEventOption(group, gender, prevVal);
        if (opts.indexOf(matched) !== -1) evSel.value = matched;

        if (partnerInp) {
          if (group === '3. Quyền tự chọn') {
            partnerInp.placeholder = 'Bắt buộc ghi rõ tên bài quyền...';
            partnerInp.classList.add('border-amber-400', 'bg-amber-50/40');
          } else if (group === '4. Đối luyện & Đồng đội') {
            partnerInp.placeholder = 'VD: Đấu cùng VĐV B / Đội 1';
            partnerInp.classList.remove('border-amber-400', 'bg-amber-50/40');
          } else {
            partnerInp.placeholder = 'Ghi chú thêm (nếu có)';
            partnerInp.classList.remove('border-amber-400', 'bg-amber-50/40');
          }
        }
      }

      function updateMartialArtsRowOptions(genderSelect) {
        var tr = genderSelect.closest('tr');
        if (!tr || !selectedSport) return;
        if (selectedSport.schema === 'VO_CO_TRUYEN' || selectedSport.id === 'VO_CO_TRUYEN') {
          updateVctRowOptions(genderSelect);
          return;
        }
        var datalist = tr.querySelector('datalist');
        if (!datalist) return;
        var sportKey = selectedSport.id;
        var gender = genderSelect.value;
        var list = (MARTIAL_ARTS_EVENTS[sportKey] && MARTIAL_ARTS_EVENTS[sportKey][gender])
          ? MARTIAL_ARTS_EVENTS[sportKey][gender]
          : [];
        datalist.innerHTML = list.map(function(ev) { return `<option value="${ev}"></option>`; }).join('');
      }

      function addAthleteRow(prefill) {
        var tbody = document.getElementById('athleteTableBody');
        var rowCount = tbody.children.length;
        var stt = rowCount + 1;

        if (selectedSport && rowCount >= selectedSport.maxVdv) {
          showToast(`Môn này chỉ cho phép tối đa ${selectedSport.maxVdv} VĐV / đoàn!`, 'error');
          return;
        }

        prefill = prefill || {};
        var tr = document.createElement('tr');
        tr.className = 'hover:bg-zinc-50 transition-colors';

        var schema = selectedSport ? selectedSport.schema : 'FOOTBALL';

        if (schema === 'VO_CO_TRUYEN' || (selectedSport && selectedSport.id === 'VO_CO_TRUYEN')) {
          var gender = prefill.gender === 'Nữ' ? 'Nữ' : 'Nam';
          var group = inferVctGroupFromPrefill(prefill);
          var list = (VO_CO_TRUYEN_GROUPS[group] && VO_CO_TRUYEN_GROUPS[group][gender]) || [];
          var matchedEv = matchVctEventOption(group, gender, prefill.event || '');
          var isCustomNoteReq = (group === '3. Quyền tự chọn');

          // Nếu là quyền tự chọn và prefill.event chứa tên bài riêng không trùng option chuẩn, đưa vào note
          var customFormNote = prefill.partner || prefill.note || '';
          if (isCustomNoteReq && prefill.event && list.indexOf(matchedEv) === -1 && !customFormNote) {
            customFormNote = prefill.event;
            matchedEv = list[0] || '';
          }

          var evOptionsHtml = list.map(function(o) {
            return `<option value="${o}" ${o === matchedEv ? 'selected' : ''}>${o}</option>`;
          }).join('');

          tr.innerHTML = `
            <td class="p-2 text-center font-bold text-zinc-400 row-stt">${stt}</td>
            <td class="p-2"><input type="text" name="vdv_name" required value="${prefill.name || ''}" placeholder="Nguyễn Văn A" class="w-full px-2.5 py-1.5 rounded-[6px] border border-zinc-300 focus:ring-1 focus:ring-zinc-900 font-semibold" /></td>
            <td class="p-2"><input type="number" name="vdv_yob" required min="2005" max="2021" value="${prefill.yob || '2010'}" class="w-full px-2 py-1.5 rounded-[6px] border border-zinc-300 text-center font-mono" /></td>
            <td class="p-2"><select name="vdv_gender" class="w-full px-2 py-1.5 rounded-[6px] border border-zinc-300 font-medium" onchange="updateVctRowOptions(this)"><option value="Nam" ${gender==='Nữ'?'':'selected'}>Nam</option><option value="Nữ" ${gender==='Nữ'?'selected':''}>Nữ</option></select></td>
            <td class="p-2"><input type="text" name="vdv_cccd" value="${prefill.cccd || ''}" placeholder="075..." class="w-full px-2 py-1.5 rounded-[6px] border border-zinc-300 font-mono" /></td>
            <td class="p-2">
              <select name="vdv_event_type" class="w-full px-2 py-1.5 rounded-[6px] border border-zinc-300 font-semibold text-[#06301a]" onchange="updateVctRowOptions(this)">
                <option value="1. Đối kháng" ${group==='1. Đối kháng'?'selected':''}>1. Đối kháng</option>
                <option value="2. Quyền quy định" ${group==='2. Quyền quy định'?'selected':''}>2. Quyền quy định</option>
                <option value="3. Quyền tự chọn" ${group==='3. Quyền tự chọn'?'selected':''}>3. Quyền tự chọn</option>
                <option value="4. Đối luyện & Đồng đội" ${group==='4. Đối luyện & Đồng đội'?'selected':''}>4. Đối luyện & Đồng đội</option>
              </select>
            </td>
            <td class="p-2">
              <select name="vdv_event" class="w-full px-2 py-1.5 rounded-[6px] border border-emerald-300 bg-emerald-50/30 font-semibold text-emerald-950">
                ${evOptionsHtml}
              </select>
            </td>
            <td class="p-2"><input type="text" name="vdv_partner" value="${customFormNote}" placeholder="${isCustomNoteReq ? 'Bắt buộc ghi rõ tên bài quyền...' : 'Ghi chú / Thành viên cùng bài'}" class="w-full px-2 py-1.5 rounded-[6px] border ${isCustomNoteReq ? 'border-amber-400 bg-amber-50/40' : 'border-zinc-300'} text-xs" /></td>
            <td class="p-2 text-center"><button type="button" onclick="removeAthleteRow(this)" class="w-7 h-7 rounded-[6px] text-zinc-400 hover:text-red-600 hover:bg-red-50 flex items-center justify-center transition-all cursor-pointer">✕</button></td>
          `;
        } else if (schema === 'MARTIAL_ARTS' || (selectedSport && selectedSport.cat === 'VO_THUAT')) {
          var sportKey = selectedSport ? selectedSport.id : 'TAEKWONDO';
          var gender = prefill.gender || 'Nam';
          var eventList = (MARTIAL_ARTS_EVENTS[sportKey] && MARTIAL_ARTS_EVENTS[sportKey][gender])
            ? MARTIAL_ARTS_EVENTS[sportKey][gender]
            : (MARTIAL_ARTS_EVENTS['TAEKWONDO'] ? MARTIAL_ARTS_EVENTS['TAEKWONDO']['Nam'] : []);

          var optionsHtml = eventList.map(function(ev) {
            return `<option value="${ev}"></option>`;
          }).join('');

          var isQuyen = prefill.eventType === 'Quyền / Binh khí' || (prefill.event && (prefill.event.toLowerCase().includes('quyền') || prefill.event.toLowerCase().includes('kata') || prefill.event.toLowerCase().includes('poomsae') || prefill.event.toLowerCase().includes('binh khí')));

          tr.innerHTML = `
            <td class="p-2.5 text-center font-bold text-zinc-400 row-stt">${stt}</td>
            <td class="p-2.5"><input type="text" name="vdv_name" required value="${prefill.name || ''}" placeholder="Nguyễn Văn A" class="w-full px-2.5 py-1.5 rounded-[6px] border border-zinc-300 focus:ring-1 focus:ring-zinc-900 font-semibold" /></td>
            <td class="p-2.5"><input type="number" name="vdv_yob" required min="1950" max="2022" value="${prefill.yob || '2005'}" class="w-full px-2.5 py-1.5 rounded-[6px] border border-zinc-300 text-center font-mono" /></td>
            <td class="p-2.5"><select name="vdv_gender" class="w-full px-2.5 py-1.5 rounded-[6px] border border-zinc-300 font-medium" onchange="updateMartialArtsRowOptions(this)"><option value="Nam" ${prefill.gender==='Nữ'?'':'selected'}>Nam</option><option value="Nữ" ${prefill.gender==='Nữ'?'selected':''}>Nữ</option></select></td>
            <td class="p-2.5"><input type="text" name="vdv_cccd" value="${prefill.cccd || ''}" placeholder="079..." class="w-full px-2.5 py-1.5 rounded-[6px] border border-zinc-300 font-mono" /></td>
            <td class="p-2.5">
              <select name="vdv_event_type" class="w-full px-2.5 py-1.5 rounded-[6px] border border-zinc-300 font-semibold text-emerald-800">
                <option value="Đối kháng" ${isQuyen ? '' : 'selected'}>Đối kháng</option>
                <option value="Quyền / Binh khí" ${isQuyen ? 'selected' : ''}>Quyền / Binh khí</option>
              </select>
            </td>
            <td class="p-2.5">
              <div class="relative">
                <input type="text" name="vdv_event" list="eventList_${stt}" value="${prefill.event || ''}" placeholder="Chọn hoặc nhập hạng cân / bài quyền..." class="w-full px-2.5 py-1.5 rounded-[6px] border border-zinc-300 font-semibold text-emerald-900 bg-emerald-50/20" />
                <datalist id="eventList_${stt}">
                  ${optionsHtml}
                </datalist>
              </div>
            </td>
            <td class="p-2.5"><input type="text" name="vdv_partner" value="${prefill.partner || prefill.note || ''}" placeholder="Ghi chú / Đơn vị phụ" class="w-full px-2.5 py-1.5 rounded-[6px] border border-zinc-300 text-xs" /></td>
            <td class="p-2.5 text-center"><button type="button" onclick="removeAthleteRow(this)" class="w-7 h-7 rounded-[6px] text-zinc-400 hover:text-red-600 hover:bg-red-50 flex items-center justify-center transition-all cursor-pointer">✕</button></td>
          `;
        } else if (schema === 'FOOTBALL') {
          var posVal = prefill.position || '';
          var roleVal = prefill.role || (stt <= 7 ? 'Chính thức' : 'Dự bị');
          tr.innerHTML = `
            <td class="p-2.5 text-center font-bold text-zinc-400 row-stt">${stt}</td>
            <td class="p-2.5"><input type="text" name="vdv_name" required value="${prefill.name || ''}" placeholder="Nguyễn Văn A" class="w-full px-2.5 py-1.5 rounded-[6px] border border-zinc-300 focus:ring-1 focus:ring-zinc-900 font-semibold" /></td>
            <td class="p-2.5"><input type="number" name="vdv_yob" required min="1950" max="2020" value="${prefill.yob || '1998'}" class="w-full px-2.5 py-1.5 rounded-[6px] border border-zinc-300 text-center font-mono" /></td>
            <td class="p-2.5"><select name="vdv_gender" class="w-full px-2.5 py-1.5 rounded-[6px] border border-zinc-300 font-medium"><option value="Nam" ${prefill.gender==='Nữ'?'':'selected'}>Nam</option><option value="Nữ" ${prefill.gender==='Nữ'?'selected':''}>Nữ</option></select></td>
            <td class="p-2.5"><input type="text" name="vdv_cccd" value="${prefill.cccd || ''}" placeholder="079..." class="w-full px-2.5 py-1.5 rounded-[6px] border border-zinc-300 font-mono" /></td>
            <td class="p-2.5"><input type="number" name="vdv_number" min="1" max="99" value="${prefill.number || stt}" class="w-full px-2.5 py-1.5 rounded-[6px] border border-zinc-300 text-center font-mono font-bold" /></td>
            <td class="p-2.5"><select name="vdv_position" class="w-full px-2.5 py-1.5 rounded-[6px] border border-zinc-300"><option value="Thủ Môn" ${(posVal==='Thủ Môn' || (!posVal && stt===1))?'selected':''}>Thủ Môn</option><option value="Hậu Vệ" ${(posVal==='Hậu Vệ' || (!posVal && stt>1&&stt<=3))?'selected':''}>Hậu Vệ</option><option value="Tiền Vệ" ${(posVal==='Tiền Vệ' || (!posVal && stt>3&&stt<=5))?'selected':''}>Tiền Vệ</option><option value="Tiền Đạo" ${(posVal==='Tiền Đạo' || (!posVal && stt>5))?'selected':''}>Tiền Đạo</option></select></td>
            <td class="p-2.5"><select name="vdv_role" class="w-full px-2.5 py-1.5 rounded-[6px] border border-zinc-300 font-bold ${roleVal==='Chính thức'?'text-emerald-700':'text-amber-700'}"><option value="Chính thức" ${roleVal==='Chính thức'?'selected':''}>Chính thức</option><option value="Dự bị" ${roleVal==='Dự bị'?'selected':''}>Dự bị</option></select></td>
            <td class="p-2.5 text-center"><button type="button" onclick="removeAthleteRow(this)" class="w-7 h-7 rounded-[6px] text-zinc-400 hover:text-red-600 hover:bg-red-50 flex items-center justify-center transition-all cursor-pointer">✕</button></td>
          `;
        } else {
          tr.innerHTML = `
            <td class="p-2.5 text-center font-bold text-zinc-400 row-stt">${stt}</td>
            <td class="p-2.5"><input type="text" name="vdv_name" required value="${prefill.name || ''}" placeholder="Họ và tên" class="w-full px-2.5 py-1.5 rounded-[6px] border border-zinc-300 focus:ring-1 focus:ring-zinc-900 font-semibold" /></td>
            <td class="p-2.5"><input type="number" name="vdv_yob" required min="1950" max="2020" value="${prefill.yob || '1995'}" class="w-full px-2.5 py-1.5 rounded-[6px] border border-zinc-300 text-center font-mono" /></td>
            <td class="p-2.5"><select name="vdv_gender" class="w-full px-2.5 py-1.5 rounded-[6px] border border-zinc-300 font-medium"><option value="Nam" ${prefill.gender==='Nữ'?'':'selected'}>Nam</option><option value="Nữ" ${prefill.gender==='Nữ'?'selected':''}>Nữ</option></select></td>
            <td class="p-2.5"><input type="text" name="vdv_cccd" value="${prefill.cccd || ''}" placeholder="079..." class="w-full px-2.5 py-1.5 rounded-[6px] border border-zinc-300 font-mono" /></td>
            <td class="p-2.5"><input type="text" name="vdv_partner" value="${prefill.note || 'Chính thức'}" placeholder="Vai trò / ghi chú" class="w-full px-2.5 py-1.5 rounded-[6px] border border-zinc-300" /></td>
            <td class="p-2.5 text-center"><button type="button" onclick="removeAthleteRow(this)" class="w-7 h-7 rounded-[6px] text-zinc-400 hover:text-red-600 hover:bg-red-50 flex items-center justify-center transition-all cursor-pointer">✕</button></td>
          `;
        }

        tbody.appendChild(tr);
        updateVdvCount();
      }

      function removeAthleteRow(btn) {
        var tbody = document.getElementById('athleteTableBody');
        if (tbody.children.length <= 1) {
          showToast('Cần ít nhất 1 vận động viên trong danh sách!', 'error');
          return;
        }
        var tr = btn.closest('tr');
        var nextSibling = tr.nextSibling;
        tr.remove();
        var rows = tbody.querySelectorAll('tr');
        rows.forEach(function(r, idx) {
          var sttEl = r.querySelector('.row-stt');
          if (sttEl) sttEl.textContent = idx + 1;
        });
        updateVdvCount();
        if (typeof triggerUndoToast === 'function') {
          var vName = tr.querySelector('input[name="vdv_name"]')?.value || 'VĐV';
          triggerUndoToast('Đã xóa dòng ' + vName, function() {
            tbody.insertBefore(tr, nextSibling);
            tbody.querySelectorAll('tr').forEach(function(r, idx) {
              var sttEl = r.querySelector('.row-stt');
              if (sttEl) sttEl.textContent = idx + 1;
            });
            updateVdvCount();
          });
        }
      }

      function updateVdvCount() {
        var tbody = document.getElementById('athleteTableBody');
        var count = tbody ? tbody.children.length : 0;
        var badge = document.getElementById('vdvCurrentCountBadge');
        var alertBox = document.getElementById('vdvStatusAlert');

        if (badge) badge.textContent = count + ' VĐV';

        if (selectedSport && alertBox) {
          if (count < selectedSport.minVdv) {
            alertBox.className = 'font-semibold text-amber-600';
            alertBox.textContent = `⚠️ Chưa đủ số lượng VĐV tối thiểu (${count}/${selectedSport.minVdv} người)`;
          } else if (count > selectedSport.maxVdv) {
            alertBox.className = 'font-semibold text-red-600';
            alertBox.textContent = `⛔ Vượt quá số lượng VĐV tối đa cho phép (${count}/${selectedSport.maxVdv} người)`;
          } else {
            alertBox.className = 'font-semibold text-emerald-600';
            alertBox.textContent = `✓ Số lượng VĐV hợp lệ (${count}/${selectedSport.maxVdv} người)`;
          }
        }
      }

      /* ----------------------------------------------------
         BỘ NẠP FILE VÀ BÓC TÁCH DANH SÁCH ĐA BẢNG (LUCIAN #432)
         ---------------------------------------------------- */
      function showUploadStatus(type, message) {
        var el = document.getElementById('fileUploadStatus');
        if (!el) return;
        el.classList.remove('hidden', 'bg-blue-50', 'border-blue-200', 'text-blue-800', 'bg-emerald-50', 'border-emerald-200', 'text-emerald-800', 'bg-rose-50', 'border-rose-200', 'text-rose-800');
        if (type === 'success') {
          el.className = 'p-3 rounded-[8px] text-xs font-medium border bg-emerald-50 border-emerald-200 text-emerald-800 flex items-center justify-between';
          el.innerHTML = `<div>${message}</div><button type="button" onclick="this.parentElement.classList.add('hidden')" class="text-emerald-600 hover:text-emerald-900 font-bold ml-2 cursor-pointer">✕</button>`;
        } else if (type === 'error') {
          el.className = 'p-3 rounded-[8px] text-xs font-medium border bg-rose-50 border-rose-200 text-rose-800 flex items-center justify-between';
          el.innerHTML = `<div>⚠️ ${message}</div><button type="button" onclick="this.parentElement.classList.add('hidden')" class="text-rose-600 hover:text-rose-900 font-bold ml-2 cursor-pointer">✕</button>`;
        } else {
          el.className = 'p-3 rounded-[8px] text-xs font-medium border bg-blue-50 border-blue-200 text-blue-800 flex items-center justify-between';
          el.innerHTML = `<div>${message}</div>`;
        }
      }

      function animateDropzoneUpload(file, onFinished) {
        var root = document.getElementById('step2UploadUx');
        if (!root) { onFinished(); return; }
        var ring = root.querySelector('.u432-ring .pg');
        var nm = root.querySelector('.u432-nm');
        var tag = root.querySelector('.u432-doc .tg');
        var tagT = root.querySelector('.u432-doc text');
        var ext = (/\.([a-z0-9]+)$/i.exec(file.name) || [, 'file'])[1].toLowerCase();
        var colMap = { xlsx: '#1F9D62', xls: '#1F9D62', csv: '#0284c7', txt: '#6B7280', pdf: '#E5484D' };
        if (tag) tag.style.setProperty('--c', colMap[ext] || '#06301a');
        if (tagT) tagT.textContent = ext.slice(0, 4).toUpperCase();
        root.classList.remove('is-done', 'is-out', 'is-err', 'is-drag');
        root.classList.add('is-up');
        if (ring) ring.style.strokeDashoffset = 289;
        var kb = file.size < 1048576 ? Math.max(1, Math.round(file.size / 1024)) + 'KB' : (file.size / 1048576).toFixed(1) + 'MB';
        if (nm) nm.innerHTML = `${file.name} <small>· 0%</small>`;

        var t0 = performance.now() + 200;
        var dur = 650;
        function step(now) {
          var k = Math.max(0, Math.min(1, (now - t0) / dur));
          var e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
          if (ring) ring.style.strokeDashoffset = (289 * (1 - e)).toFixed(1);
          var sm = nm && nm.querySelector('small');
          if (sm) sm.textContent = '· ' + Math.round(e * 100) + '%';
          if (k < 1) {
            requestAnimationFrame(step);
          } else {
            root.classList.add('is-done');
            if (sm) sm.textContent = '· ' + kb;
            onFinished();
            setTimeout(function() {
              root.classList.add('is-out');
              setTimeout(function() {
                root.classList.remove('is-up', 'is-done', 'is-out', 'is-err');
              }, 350);
            }, 1300);
          }
        }
        requestAnimationFrame(step);
      }

      function handleRegistrationFileUpload(fileOrInput) {
        var file = (fileOrInput && fileOrInput.files) ? fileOrInput.files[0] : fileOrInput;
        if (!file || !file.name) return;

        showUploadStatus('loading', `Đang bóc tách file <strong>${file.name}</strong>...`);

        animateDropzoneUpload(file, function() {
          var isExcel = /\.(xlsx|xls)$/i.test(file.name);
          var reader = new FileReader();

          if (isExcel) {
            reader.onload = function(e) {
              try {
                if (typeof XLSX === 'undefined') {
                  showUploadStatus('error', 'Thư viện đọc Excel chưa sẵn sàng. Vui lòng thử lại sau vài giây!');
                  return;
                }
                var data = new Uint8Array(e.target.result);
                var workbook = XLSX.read(data, { type: 'array' });
                var firstSheet = workbook.SheetNames[0];
                var rows = XLSX.utils.sheet_to_json(workbook.Sheets[firstSheet], { header: 1, defval: '' });
                applyParsedRosterToForm(rows, file.name);
              } catch (err) {
                console.error('Lỗi đọc Excel:', err);
                showUploadStatus('error', 'Không thể bóc tách file Excel: ' + (err.message || 'Lỗi định dạng'));
              }
            };
            reader.readAsArrayBuffer(file);
          } else {
            reader.onload = function(e) {
              try {
                var text = e.target.result;
                if (typeof XLSX !== 'undefined') {
                  var workbook = XLSX.read(text, { type: 'string' });
                  var firstSheet = workbook.SheetNames[0];
                  var rows = XLSX.utils.sheet_to_json(workbook.Sheets[firstSheet], { header: 1, defval: '' });
                  applyParsedRosterToForm(rows, file.name);
                } else {
                  var lines = text.split(/\r?\n/);
                  var rows = lines.map(function(l) { return l.split(/[\t,;]/); });
                  applyParsedRosterToForm(rows, file.name);
                }
              } catch (err) {
                console.error('Lỗi đọc Text/CSV:', err);
                showUploadStatus('error', 'Không thể đọc nội dung file văn bản!');
              }
            };
            reader.readAsText(file, 'utf-8');
          }
        });

        if (fileOrInput && fileOrInput.value !== undefined) fileOrInput.value = '';
      }

      // Wire Step 2 Lucian #432 drag & drop interactions
      (function initStep2Dropzone() {
        var root = document.getElementById('step2UploadUx');
        var dz = document.getElementById('step2Dropzone');
        var fileInp = document.getElementById('fileRegistrationUpload');
        if (!root || !dz || !fileInp) return;

        dz.addEventListener('click', function(e) {
          if (e.target !== fileInp) fileInp.click();
        });
        dz.addEventListener('keydown', function(e) {
          if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fileInp.click(); }
        });
        fileInp.addEventListener('change', function() {
          if (fileInp.files && fileInp.files[0]) handleRegistrationFileUpload(fileInp);
        });
        var depth = 0;
        dz.addEventListener('dragenter', function(e) { e.preventDefault(); depth++; root.classList.add('is-drag'); });
        dz.addEventListener('dragover', function(e) { e.preventDefault(); if (e.dataTransfer) e.dataTransfer.dropEffect = 'copy'; });
        dz.addEventListener('dragleave', function() { depth = Math.max(0, depth - 1); if (!depth) root.classList.remove('is-drag'); });
        dz.addEventListener('drop', function(e) {
          e.preventDefault();
          depth = 0;
          root.classList.remove('is-drag');
          if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0]) {
            handleRegistrationFileUpload(e.dataTransfer.files[0]);
          }
        });
      })();

      function parseAthleteRosterFromRows(rows, fileName) {
        var result = {
          donVi: '',
          truongDoan: '',
          sdt: '',
          hlv: '',
          athletes: []
        };

        if (!rows || rows.length === 0) return result;

        var currentSection = '';
        var colMap = { stt: -1, name: -1, yob: -1, gender: -1, cccd: -1, event: -1, eventType: -1, partner: -1, number: -1, position: -1, role: -1 };
        var hasSeenAnyHeader = false;

        for (var r = 0; r < rows.length; r++) {
          var row = rows[r];
          if (!Array.isArray(row)) continue;
          var nonEmptyCells = row.map(function(c) { return String(c || '').trim(); }).filter(Boolean);
          if (nonEmptyCells.length === 0) continue;
          var rowText = nonEmptyCells.join(' ');
          var lowRowText = rowText.toLowerCase();

          // 1. Metadata đầu file: Đơn vị, Trưởng đoàn, SĐT, Huấn luyện viên
          if (!result.donVi) {
            for (var c = 0; c < row.length; c++) {
              var cellTxt = String(row[c] || '').trim();
              var mDonVi = cellTxt.match(/(?:đoàn\s*[\/\-]?\s*đơn vị|đơn vị|khu phố|câu lạc bộ|clb|đội bóng|đội võ|trường)\s*[:\-]\s*([^\n\r,\;\.]{2,60})/i);
              if (mDonVi && !mDonVi[1].includes('...')) {
                result.donVi = mDonVi[1].replace(/\s*cộng hòa xã hội.*/i, '').trim();
                break;
              }
            }
          }
          if (!result.truongDoan) {
            var mTruongDoan = rowText.match(/trưởng đoàn\s*[:\-]\s*([^\n\r,\;0-9\.]{2,50})/i);
            if (mTruongDoan && !mTruongDoan[1].includes('...')) {
              result.truongDoan = mTruongDoan[1].replace(/\s*(?:điện thoại|sđt|đt|tel|zalo)\s*[:\-]?\s*$/i, '').trim();
            }
          }
          if (!result.hlv) {
            var mHlv = rowText.match(/(?:huấn luyện viên|hlv)\s*[:\-]\s*([^\n\r,\;\.]{2,60})/i);
            if (mHlv && !mHlv[1].includes('...')) {
              result.hlv = mHlv[1].trim();
            }
          }
          if (!result.sdt) {
            var mSdt = rowText.match(/(?:0|\+84)[35789]\d{8}\b/);
            if (mSdt) result.sdt = mSdt[0].replace('+84', '0');
          }

          // 2. Phát hiện chuyển mục trong mẫu 4 bảng Võ Cổ Truyền
          if (/^\s*(?:1\.|mục 1|nội dung)\s*(?:nội dung\s*)?đối kháng/i.test(lowRowText) && nonEmptyCells.length <= 2) {
            currentSection = '1. Đối kháng';
            continue;
          }
          if (/^\s*(?:2\.|mục 2|nội dung)\s*(?:nội dung\s*)?quyền quy định/i.test(lowRowText) && nonEmptyCells.length <= 2) {
            currentSection = '2. Quyền quy định';
            continue;
          }
          if (/^\s*(?:3\.|mục 3|nội dung)\s*(?:nội dung\s*)?quyền tự chọn/i.test(lowRowText) && nonEmptyCells.length <= 2) {
            currentSection = '3. Quyền tự chọn';
            continue;
          }
          if (/^\s*(?:4\.|mục 4|nội dung)\s*(?:nội dung\s*)?(?:đối luyện|đồng đội)/i.test(lowRowText) && nonEmptyCells.length <= 2) {
            currentSection = '4. Đối luyện & Đồng đội';
            continue;
          }

          // 3. Kiểm tra dòng Header (hỗ trợ nhiều bảng trong cùng 1 file)
          var matches = 0;
          row.forEach(function(cell) {
            var cStr = String(cell || '').trim().toLowerCase();
            if (!cStr) return;
            if (cStr.includes('họ và tên') || cStr.includes('họ tên') || cStr.includes('tên vđv') || cStr === 'vđv' || cStr.includes('cầu thủ')) matches += 2;
            if (cStr.includes('năm sinh') || cStr.includes('ngày sinh') || cStr === 'ns') matches++;
            if (cStr.includes('giới tính') || cStr.includes('nam/nữ')) matches++;
            if (cStr.includes('cccd') || cStr.includes('cmnd') || cStr.includes('định danh')) matches++;
            if (cStr.includes('hạng cân') || cStr.includes('bài quyền') || cStr.includes('nội dung') || cStr.includes('thể loại') || cStr.includes('vị trí') || cStr.includes('số áo')) matches++;
          });

          if (matches >= 2) {
            hasSeenAnyHeader = true;
            colMap = { stt: -1, name: -1, yob: -1, gender: -1, cccd: -1, event: -1, eventType: -1, partner: -1, number: -1, position: -1, role: -1 };
            row.forEach(function(cell, cIdx) {
              var cStr = String(cell || '').trim().toLowerCase();
              if (cStr === 'stt' || cStr === 'thứ tự') colMap.stt = cIdx;
              else if (/họ\s*(?:và\s*)?tên|tên\s*vđv|cầu\s*thủ/i.test(cStr)) colMap.name = cIdx;
              else if (cStr.includes('năm sinh') || cStr.includes('ngày sinh') || cStr === 'ns') colMap.yob = cIdx;
              else if (cStr.includes('giới tính') || cStr.includes('nam/nữ')) colMap.gender = cIdx;
              else if (cStr.includes('cccd') || cStr.includes('cmnd') || cStr.includes('định danh')) colMap.cccd = cIdx;
              else if (cStr.includes('nhóm') || cStr.includes('thể loại') || cStr.includes('hình thức')) colMap.eventType = cIdx;
              else if (cStr.includes('hạng cân') || cStr.includes('bài quyền') || cStr.includes('nội dung') || cStr.includes('cự ly')) colMap.event = cIdx;
              else if (cStr.includes('số áo') || cStr === 'áo') colMap.number = cIdx;
              else if (cStr.includes('vị trí')) colMap.position = cIdx;
              else if (cStr.includes('đội hình') || cStr.includes('vai trò')) colMap.role = cIdx;
              else if (cStr.includes('tên bài tự chọn') || cStr.includes('ghi chú') || cStr.includes('đồng đội')) colMap.partner = cIdx;
            });
            continue;
          }

          // Bỏ qua các dòng tiêu đề / chân trang / placeholder
          if (lowRowText.includes('cộng hòa xã hội') || lowRowText.includes('độc lập - tự do') || lowRowText.includes('tân khai, ngày') || lowRowText.includes('xác nhận của') || lowRowText.includes('ký tên, đóng dấu') || lowRowText.includes('nơi nhận') || lowRowText.includes('tổng cộng') || lowRowText.includes('danh sách đăng ký') || lowRowText.includes('giải võ thuật cổ truyền') || rowText.startsWith('...')) {
            continue;
          }

          // Chỉ đọc dòng VĐV nếu đã qua header (hoặc file không có header nhưng có ít nhất 2 cột rõ ràng)
          var nameVal = colMap.name >= 0 ? String(row[colMap.name] || '').trim() : '';
          if (!nameVal && !hasSeenAnyHeader) {
            for (var k = 0; k < row.length; k++) {
              var cellStr = String(row[k] || '').trim();
              if (cellStr.split(/\s+/).length >= 2 && !/^\d+$/.test(cellStr) && !cellStr.includes(':')) {
                nameVal = cellStr;
                colMap.name = k;
                break;
              }
            }
          }

          if (!nameVal || nameVal === '…' || nameVal === '...' || /^\d+$/.test(nameVal)) continue;
          if (nameVal.toLowerCase().includes('đơn vị') || nameVal.toLowerCase().includes('trưởng đoàn') || nameVal.toLowerCase().includes('huấn luyện viên')) continue;

          // Năm sinh
          var yobVal = '2010';
          if (colMap.yob >= 0 && row[colMap.yob]) {
            var mYear = String(row[colMap.yob]).match(/\b(19\d{2}|20\d{2})\b/);
            if (mYear) yobVal = mYear[0];
          } else {
            for (var k = 0; k < row.length; k++) {
              var mYear = String(row[k] || '').match(/\b(19\d{2}|20\d{2})\b/);
              if (mYear && k !== colMap.cccd) { yobVal = mYear[0]; break; }
            }
          }

          // Giới tính
          var genderVal = 'Nam';
          if (colMap.gender >= 0 && row[colMap.gender]) {
            var gStr = String(row[colMap.gender]).trim().toLowerCase();
            if (gStr.includes('nữ') || gStr === 'f' || gStr === 'female') genderVal = 'Nữ';
          } else if (/\bnữ\b/i.test(rowText)) {
            genderVal = 'Nữ';
          }

          // CCCD
          var cccdVal = '';
          if (colMap.cccd >= 0 && row[colMap.cccd]) {
            var rawCccd = String(row[colMap.cccd]).replace(/\D/g, '');
            if (rawCccd.length >= 8) cccdVal = rawCccd;
          } else {
            for (var k = 0; k < row.length; k++) {
              var digits = String(row[k] || '').replace(/\D/g, '');
              if (digits.length === 9 || digits.length === 12) { cccdVal = digits; break; }
            }
          }

          var eventVal = colMap.event >= 0 ? String(row[colMap.event] || '').trim() : '';
          var eventTypeVal = currentSection || (colMap.eventType >= 0 ? String(row[colMap.eventType] || '').trim() : '');
          var partnerVal = colMap.partner >= 0 ? String(row[colMap.partner] || '').trim() : '';
          var numberVal = colMap.number >= 0 ? String(row[colMap.number] || '').trim() : '';
          var posVal = colMap.position >= 0 ? String(row[colMap.position] || '').trim() : '';
          var roleVal = colMap.role >= 0 ? String(row[colMap.role] || '').trim() : '';

          if (!eventVal) {
            for (var k = 0; k < row.length; k++) {
              if (k === colMap.name || k === colMap.yob || k === colMap.cccd) continue;
              var cStr = String(row[k] || '').trim();
              var cLow = cStr.toLowerCase();
              if (cLow.includes('kg') || cLow.includes('quyền') || cLow.includes('đối luyện') || cLow.includes('đồng đội') || cLow.includes('binh khí') || cLow.includes('côn') || cLow.includes('kiếm')) {
                eventVal = cStr;
                break;
              }
            }
          }

          result.athletes.push({
            name: nameVal,
            yob: yobVal,
            gender: genderVal,
            cccd: cccdVal,
            event: eventVal,
            eventType: eventTypeVal,
            number: numberVal,
            position: posVal,
            role: roleVal,
            partner: partnerVal
          });
        }

        return result;
      }

      function applyParsedRosterToForm(rows, fileName) {
        var parsed = parseAthleteRosterFromRows(rows, fileName);
        if (!parsed.athletes || parsed.athletes.length === 0) {
          showUploadStatus('error', 'Không tìm thấy danh sách vận động viên hợp lệ trong file! Hãy tải file mẫu Excel chuẩn để đối chiếu cột.');
          return;
        }

        if (parsed.donVi && document.getElementById('inpDonVi')) document.getElementById('inpDonVi').value = parsed.donVi;
        if (parsed.truongDoan && document.getElementById('inpHotenTruongDoan')) document.getElementById('inpHotenTruongDoan').value = parsed.truongDoan;
        if (parsed.sdt && document.getElementById('inpSdt')) document.getElementById('inpSdt').value = parsed.sdt;
        if (parsed.hlv && document.getElementById('inpHlv')) document.getElementById('inpHlv').value = parsed.hlv;

        var tbody = document.getElementById('athleteTableBody');
        tbody.innerHTML = '';

        parsed.athletes.forEach(function(a) {
          addAthleteRow(a);
        });

        updateVdvCount();

        var msg = `✅ Đã bóc tách thành công <strong>${parsed.athletes.length}</strong> lượt VĐV từ file <strong>${fileName}</strong>!`;
        if (parsed.donVi) msg += ` Đơn vị: <strong>${parsed.donVi}</strong>.`;
        if (parsed.truongDoan) msg += ` Trưởng đoàn: <strong>${parsed.truongDoan}</strong>.`;
        showUploadStatus('success', msg);
      }

      function downloadSampleRegistrationExcel() {
        if (typeof XLSX === 'undefined') {
          showToast('Đang nạp công cụ tạo file Excel, vui lòng thử lại sau 2 giây!', 'error');
          return;
        }

        var isFootball = selectedSport && selectedSport.schema === 'FOOTBALL';
        var isVct = selectedSport && (selectedSport.schema === 'VO_CO_TRUYEN' || selectedSport.id === 'VO_CO_TRUYEN');
        var rows = [];

        if (isVct) {
          rows.push(['ĐƠN VỊ: Khu phố Tân Minh / Trường THCS Tân Khai', '', '', '', 'CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM']);
          rows.push(['', '', '', '', 'Độc lập - Tự do - Hạnh phúc']);
          rows.push(['DANH SÁCH ĐĂNG KÝ VẬN ĐỘNG VIÊN THAM DỰ']);
          rows.push(['Giải Võ thuật cổ truyền thanh thiếu niên phường Tân Khai năm 2026']);
          rows.push(['Trưởng đoàn: Nguyễn Văn Tuấn', '', 'Điện thoại: 0984724131']);
          rows.push(['Huấn luyện viên: Võ sư Trần Văn Hùng', '', 'Điện thoại: 0912345678']);
          rows.push([]);
          rows.push(['1. Nội dung Đối kháng:']);
          rows.push(['STT', 'Họ và tên VĐV', 'Năm sinh', 'Giới tính', 'Số CCCD / GKS', 'Hạng cân đăng ký']);
          rows.push(['1', 'Nguyễn Minh Hoàng', '2010', 'Nam', '070210001234', 'Đối kháng Nam: Trên 42kg đến 45kg']);
          rows.push(['2', 'Lê Thị Ngọc Hân', '2011', 'Nữ', '070311005678', 'Đối kháng Nữ: Trên 45kg đến 48kg']);
          rows.push([]);
          rows.push(['2. Nội dung Quyền quy định:']);
          rows.push(['STT', 'Họ và tên VĐV', 'Năm sinh', 'Giới tính', 'Số CCCD / GKS', 'Tên bài quyền quy định']);
          rows.push(['1', 'Trần Quốc Bảo', '2013', 'Nam', '070213009876', 'Hùng Kê Quyền (Nam)']);
          rows.push(['2', 'Phạm Thị Kim Anh', '2014', 'Nữ', '070314002345', 'Thanh Long Độc Kiếm (Nữ)']);
          rows.push([]);
          rows.push(['3. Nội dung Quyền tự chọn:']);
          rows.push(['STT', 'Họ và tên VĐV', 'Năm sinh', 'Giới tính', 'Số CCCD / GKS', 'Nội dung', 'Tên bài quyền tự chọn']);
          rows.push(['1', 'Võ Hoàng Phúc', '2012', 'Nam', '070212004567', 'Quyền tay không Nam (Tự chọn)', 'Lão Mai Quyền']);
          rows.push([]);
          rows.push(['4. Nội dung Đối luyện và Đồng đội:']);
          rows.push(['STT', 'Họ và tên VĐV', 'Năm sinh', 'Giới tính', 'Số CCCD / GKS', 'Nội dung đăng ký', 'Ghi chú / Thành viên cùng bài']);
          rows.push(['1', 'Nguyễn Tấn Phát', '2012', 'Nam', '070212007788', 'Đối luyện: Tay không - Tay không (2-4 VĐV)', 'Đấu cặp với Võ Hoàng Phúc']);
        } else if (isFootball) {
          rows.push(['DANH SÁCH ĐĂNG KÝ THI ĐẤU BÓNG ĐÁ MINI SÂN 5 - PHƯỜNG TÂN KHAI 2026']);
          rows.push(['Đoàn / Đơn vị: Đội Bóng Đá Khu Phố Tân Minh']);
          rows.push(['Trưởng đoàn: Nguyễn Văn Tuấn', '', 'SĐT: 0984724131']);
          rows.push([]);
          rows.push(['STT', 'Họ và tên Cầu thủ', 'Năm sinh', 'Giới tính', 'Số CCCD', 'Số áo', 'Vị trí', 'Đội hình']);
          rows.push(['1', 'Nguyễn Văn An', '1998', 'Nam', '070098001111', '1', 'Thủ Môn', 'Chính thức']);
          rows.push(['2', 'Trần Văn Bình', '1999', 'Nam', '070099002222', '4', 'Hậu Vệ', 'Chính thức']);
          rows.push(['3', 'Lê Hoàng Cường', '1997', 'Nam', '070097003333', '7', 'Tiền Vệ', 'Chính thức']);
          rows.push(['4', 'Phạm Đức Dũng', '2000', 'Nam', '070100004444', '10', 'Tiền Đạo', 'Chính thức']);
          rows.push(['5', 'Võ Minh Hải', '2001', 'Nam', '070101005555', '3', 'Hậu Vệ', 'Chính thức']);
          rows.push(['6', 'Đặng Quốc Khánh', '2002', 'Nam', '070102006666', '9', 'Tiền Đạo', 'Dự bị']);
        } else {
          rows.push(['DANH SÁCH ĐĂNG KÝ THI ĐẤU VÕ THUẬT 2026']);
          rows.push(['Đoàn / Đơn vị: CLB Võ Thuật Tân Khai']);
          rows.push(['Trưởng đoàn: Nguyễn Văn Tuấn', '', 'SĐT: 0984724131']);
          rows.push([]);
          rows.push(['STT', 'Họ và tên VĐV', 'Năm sinh', 'Giới tính', 'Số CCCD', 'Thể loại', 'Nội dung / Hạng cân thi đấu', 'Ghi chú']);
          rows.push(['1', 'Nguyễn Văn Hoàng', '2008', 'Nam', '070208001234', 'Đối kháng', 'Đối kháng Nam 54-58kg', '']);
          rows.push(['2', 'Lê Thị Mai', '2010', 'Nữ', '070310005678', 'Quyền / Binh khí', 'Quyền tiêu chuẩn cá nhân Nữ', '']);
        }

        var ws = XLSX.utils.aoa_to_sheet(rows);
        var wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, 'Danh_Sach_Dang_Ky');
        var fileName = isVct ? 'Mau_Dang_Ky_Vo_Co_Truyen_Tan_Khai_2026.xlsx' : 'Mau_Dang_Ky_Thi_Dau_2026.xlsx';
        XLSX.writeFile(wb, fileName);
      }

      /* Dán nhanh từ Excel */
      function openQuickPasteModal() {
        document.getElementById('pasteRawText').value = '';
        document.getElementById('quickPasteModal').classList.remove('hidden');
      }
      function closeQuickPasteModal() {
        document.getElementById('quickPasteModal').classList.add('hidden');
      }
      function processQuickPaste() {
        var raw = document.getElementById('pasteRawText').value.trim();
        if (!raw) {
          alert('Vui lòng dán dữ liệu vào ô!');
          return;
        }
        var lines = raw.split('\n');
        var rows = lines.map(function(l) { return l.split(/[\t,;]/); });
        applyParsedRosterToForm(rows, 'Dữ liệu dán');
        closeQuickPasteModal();
      }

      /* ----------------------------------------------------
         8. BƯỚC 3: KIỂM TRA & XÁC NHẬN NỘP HỒ SƠ
         ---------------------------------------------------- */
      function proceedToStep3() {
        if (!selectedSport) {
          showToast('Chưa chọn môn thi đấu!', 'error');
          goToStep(1);
          return;
        }

        var donVi = document.getElementById('inpDonVi').value.trim();
        var truongDoan = document.getElementById('inpHotenTruongDoan').value.trim();
        var sdt = document.getElementById('inpSdt').value.trim();
        var hlvEl = document.getElementById('inpHlv');
        var hlv = hlvEl ? hlvEl.value.trim() : '';

        if (!donVi || !truongDoan || !sdt) {
          showToast('Vui lòng điền đầy đủ Đơn vị, Trưởng đoàn và Số điện thoại!', 'error');
          return;
        }

        var tbody = document.getElementById('athleteTableBody');
        var rows = tbody.querySelectorAll('tr');
        if (rows.length < selectedSport.minVdv) {
          showToast(`Môn ${selectedSport.name} yêu cầu tối thiểu ${selectedSport.minVdv} VĐV! Hiện tại mới có ${rows.length} VĐV.`, 'error');
          return;
        }

        var athletes = [];
        var missingName = false;
        var isVct = (selectedSport.id === 'VO_CO_TRUYEN' || selectedSport.schema === 'VO_CO_TRUYEN');
        var vctViolations = [];
        var athleteEventCount = {};
        var unitSlotUsed = {};

        rows.forEach(function(r, idx) {
          var nameInp = r.querySelector('input[name="vdv_name"]');
          var yobInp = r.querySelector('input[name="vdv_yob"]');
          var genderInp = r.querySelector('select[name="vdv_gender"]');
          var cccdInp = r.querySelector('input[name="vdv_cccd"]');

          var name = nameInp ? nameInp.value.trim() : '';
          var yob = yobInp ? yobInp.value.trim() : '';
          var gender = genderInp ? genderInp.value : 'Nam';
          var cccd = cccdInp ? cccdInp.value.trim() : '';

          if (!name) missingName = true;

          var posInp = r.querySelector('select[name="vdv_position"]');
          var numInp = r.querySelector('input[name="vdv_number"]');
          var roleInp = r.querySelector('select[name="vdv_role"]');
          var eventInp = r.querySelector('select[name="vdv_event"], input[name="vdv_event"]');
          var partnerInp = r.querySelector('input[name="vdv_partner"]');
          var eventTypeInp = r.querySelector('select[name="vdv_event_type"]');

          var eventGroup = eventTypeInp ? eventTypeInp.value : '';
          var eventName = eventInp ? eventInp.value.trim() : '';
          var partnerVal = partnerInp ? partnerInp.value.trim() : '';

          var roleOrEvent = '';
          if (posInp) {
            roleOrEvent = `${posInp.value} (${roleInp ? roleInp.value : ''}) - Số áo: ${numInp ? numInp.value : ''}`;
          } else if (eventGroup && eventInp) {
            roleOrEvent = `${eventGroup}: ${eventName || 'Chưa chọn'}${partnerVal ? ' — ' + partnerVal : ''}`;
          } else if (eventInp) {
            roleOrEvent = eventName + (partnerVal ? ` (${partnerVal})` : '');
          } else if (partnerInp) {
            roleOrEvent = partnerVal;
          }

          if (isVct && name) {
            var yNum = parseInt(yob, 10);
            if (eventGroup === '1. Đối kháng') {
              if (isNaN(yNum) || yNum < 2009 || yNum > 2012) {
                vctViolations.push(`Dòng ${idx+1} (${name}): Đối kháng chỉ dành cho VĐV 14–17 tuổi (sinh năm 2009–2012).`);
              }
            } else {
              if (isNaN(yNum) || yNum < 2009 || yNum > 2020) {
                vctViolations.push(`Dòng ${idx+1} (${name}): Quyền/Đối luyện/Đồng đội dành cho VĐV 06–17 tuổi (sinh năm 2009–2020).`);
              }
            }
            if (eventGroup === '3. Quyền tự chọn' && !partnerVal) {
              vctViolations.push(`Dòng ${idx+1} (${name}): Quyền tự chọn phải ghi rõ tên bài quyền tự chọn ở cột ghi chú.`);
            }
            var aKey = name.toLowerCase() + '|' + yob;
            athleteEventCount[aKey] = (athleteEventCount[aKey] || 0) + 1;
            if (athleteEventCount[aKey] === 3) {
              vctViolations.push(`VĐV ${name} (${yob}) đăng ký quá 2 nội dung (quy định tối đa 02 nội dung/VĐV).`);
            }
            if (eventGroup === '1. Đối kháng' || eventGroup === '2. Quyền quy định' || eventGroup === '3. Quyền tự chọn') {
              var slotKey = eventGroup + '|' + eventName;
              unitSlotUsed[slotKey] = (unitSlotUsed[slotKey] || 0) + 1;
              if (unitSlotUsed[slotKey] === 2) {
                vctViolations.push(`Nội dung "${eventName}": Mỗi đơn vị chỉ được đăng ký tối đa 01 VĐV.`);
              }
            }
          }

          athletes.push({
            name: name,
            yob: yob,
            gender: gender,
            cccd: cccd,
            eventGroup: eventGroup,
            eventName: eventName,
            customNote: partnerVal,
            roleOrEvent: roleOrEvent
          });
        });

        if (missingName) {
          showToast('Vui lòng điền họ và tên cho tất cả các Vận động viên!', 'error');
          return;
        }

        if (isVct && vctViolations.length > 0) {
          openUxConfirmDialog({
            icon: '⚠️',
            title: 'Lưu ý quy định Điều lệ Võ Cổ Truyền',
            desc: vctViolations.slice(0, 4).join('\n') + '\n\nBạn vẫn muốn tiếp tục gửi hay quay lại chỉnh sửa?',
            confirmLabel: 'Vẫn tiếp tục kiểm tra',
            onConfirm: function() {
              finalizeProceedStep3(donVi, truongDoan, sdt, hlv, athletes);
            }
          });
          return;
        }

        finalizeProceedStep3(donVi, truongDoan, sdt, hlv, athletes);
      }

      function finalizeProceedStep3(donVi, truongDoan, sdt, hlv, athletes) {
        currentAthletes = athletes;

        document.getElementById('revSportName').textContent = selectedSport.name;
        document.getElementById('revDonVi').textContent = donVi;
        document.getElementById('revTruongDoanSdt').textContent = `${truongDoan} (${sdt})${hlv ? ' • HLV: ' + hlv : ''}`;
        document.getElementById('revSoVdv').textContent = athletes.length + ' lượt VĐV';

        var revTable = document.getElementById('revTableBody');
        revTable.innerHTML = '';
        athletes.forEach(function(a, idx) {
          var tr = document.createElement('tr');
          tr.className = 'hover:bg-zinc-50';
          tr.innerHTML = `
            <td class="p-2 text-center font-bold text-zinc-400">${idx + 1}</td>
            <td class="p-2 font-semibold text-zinc-900">${a.name}</td>
            <td class="p-2 text-center font-mono">${a.yob}</td>
            <td class="p-2 text-center">${a.gender}</td>
            <td class="p-2 font-mono text-zinc-600">${a.cccd || '---'}</td>
            <td class="p-2 text-zinc-700">${a.roleOrEvent || 'Chính thức'}</td>
          `;
          revTable.appendChild(tr);
        });

        document.getElementById('step3ReviewBox').classList.remove('hidden');
        document.getElementById('step3ReceiptBox').classList.add('hidden');

        goToStep(3);
      }

      function renderReceiptOfficialRoster(container, record) {
        if (!container) return;
        var athletes = record.athletes || [];
        var isVct = (record.sportId === 'VO_CO_TRUYEN') || athletes.some(function(a) { return a.eventGroup && /^[1-4]\./.test(a.eventGroup); });

        if (!isVct) {
          var rowsHtml = athletes.map(function(a, i) {
            return `<tr><td class="border border-zinc-300 p-1.5 text-center">${i+1}</td><td class="border border-zinc-300 p-1.5 font-semibold">${a.name}</td><td class="border border-zinc-300 p-1.5 text-center">${a.yob}</td><td class="border border-zinc-300 p-1.5 text-center">${a.gender}</td><td class="border border-zinc-300 p-1.5">${a.roleOrEvent || ''}</td></tr>`;
          }).join('');
          container.innerHTML = `
            <div class="font-bold text-xs text-[#06301a] uppercase">Danh sách Vận động viên (${athletes.length} người):</div>
            <table class="w-full border-collapse text-[11px]">
              <thead><tr class="bg-zinc-100"><th class="border border-zinc-300 p-1.5 w-8">STT</th><th class="border border-zinc-300 p-1.5 text-left">Họ và tên</th><th class="border border-zinc-300 p-1.5 w-14">NS</th><th class="border border-zinc-300 p-1.5 w-12">Giới</th><th class="border border-zinc-300 p-1.5 text-left">Nội dung / Vị trí</th></tr></thead>
              <tbody>${rowsHtml}</tbody>
            </table>`;
          return;
        }

        // Mẫu chính thức 4 phần của Giải Võ thuật cổ truyền phường Tân Khai 2026
        var sections = [
          { key: '1. Đối kháng', title: '1. Nội dung Đối kháng:', colTitle: 'Hạng cân đăng ký' },
          { key: '2. Quyền quy định', title: '2. Nội dung Quyền quy định:', colTitle: 'Tên bài quyền quy định' },
          { key: '3. Quyền tự chọn', title: '3. Nội dung Quyền tự chọn:', colTitle: 'Tên bài quyền tự chọn' },
          { key: '4. Đối luyện & Đồng đội', title: '4. Nội dung Đối luyện và Đồng đội:', colTitle: 'Nội dung đăng ký' }
        ];

        var htmlParts = `
          <div class="p-3 rounded-[8px] bg-zinc-50 border border-zinc-200 space-y-3">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between text-[11px] border-b border-zinc-200 pb-2 gap-1">
              <div><strong>ĐƠN VỊ:</strong> ${record.donVi}</div>
              <div><strong>HLV:</strong> ${record.hlv || '---'}</div>
            </div>
            <div class="text-center font-bold text-xs text-[#06301a] uppercase">DANH SÁCH ĐĂNG KÝ VẬN ĐỘNG VIÊN THAM DỰ<br/><span class="font-normal normal-case text-zinc-600">Giải Võ thuật cổ truyền thanh thiếu niên phường Tân Khai năm 2026</span></div>
        `;

        sections.forEach(function(sec) {
          var matched = athletes.filter(function(a) {
            return (a.eventGroup || '').indexOf(sec.key.substring(0, 2)) === 0;
          });
          var bodyRows = matched.length > 0
            ? matched.map(function(a, i) {
                var detail = a.eventName || a.roleOrEvent || '';
                if (sec.key === '3. Quyền tự chọn' && a.customNote) detail = detail + ' — ' + a.customNote;
                else if (a.customNote) detail = detail + ' (' + a.customNote + ')';
                return `<tr><td class="border border-zinc-300 p-1 text-center">${i+1}</td><td class="border border-zinc-300 p-1 font-semibold">${a.name}</td><td class="border border-zinc-300 p-1 text-center">${a.yob}</td><td class="border border-zinc-300 p-1 text-center">${a.gender}</td><td class="border border-zinc-300 p-1">${detail}</td></tr>`;
              }).join('')
            : `<tr><td class="border border-zinc-300 p-1 text-center text-zinc-400" colspan="5">Không đăng ký nội dung này</td></tr>`;

          htmlParts += `
            <div>
              <div class="font-bold text-[11px] text-zinc-900 mb-1">${sec.title}</div>
              <table class="w-full border-collapse text-[11px] bg-white">
                <thead><tr class="bg-zinc-100"><th class="border border-zinc-300 p-1 w-8">STT</th><th class="border border-zinc-300 p-1 text-left">Họ và tên VĐV</th><th class="border border-zinc-300 p-1 w-14">Năm sinh</th><th class="border border-zinc-300 p-1 w-14">Giới tính</th><th class="border border-zinc-300 p-1 text-left">${sec.colTitle}</th></tr></thead>
                <tbody>${bodyRows}</tbody>
              </table>
            </div>`;
        });

        htmlParts += `
            <div class="grid grid-cols-2 gap-4 pt-3 text-center text-[11px]">
              <div class="text-zinc-500">Nơi nhận:<br/>- Lưu: Đơn vị đăng ký, BTC giải.</div>
              <div><strong>XÁC NHẬN CỦA ĐƠN VỊ CHỦ QUẢN</strong><br/><span class="italic text-zinc-500">(Ký tên, đóng dấu)</span><div class="h-12"></div></div>
            </div>
          </div>`;
        container.innerHTML = htmlParts;
      }

      function submitFinalRegistration() {
        var btn = document.getElementById('btnFinalSubmit');
        btn.disabled = true;
        btn.innerHTML = `
          <svg class="animate-spin w-4 h-4 text-white mr-1.5" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path>
          </svg>
          <span>Đang đồng bộ về Ban Tổ Chức...</span>
        `;

        var donVi = document.getElementById('inpDonVi').value.trim();
        var truongDoan = document.getElementById('inpHotenTruongDoan').value.trim();
        var sdt = document.getElementById('inpSdt').value.trim();
        var hlvEl = document.getElementById('inpHlv');
        var hlv = hlvEl ? hlvEl.value.trim() : '';
        var mauAo = document.getElementById('inpMauAo').value.trim();

        var regs = loadRegistrations();
        var codePrefix = 'DK-' + (selectedSport.id.substring(0, 3)) + '-';
        var nextNum = 1;
        regs.forEach(function(r) {
          if (r.code && r.code.startsWith(codePrefix)) {
            var parts = r.code.split('-');
            var n = parseInt(parts[2], 10);
            if (!isNaN(n) && n >= nextNum) nextNum = n + 1;
          }
        });
        var formattedNum = (nextNum < 10 ? '00' : (nextNum < 100 ? '0' : '')) + nextNum;
        var regCode = codePrefix + formattedNum;

        var now = new Date();
        var nowStr = `${now.getHours() < 10 ? '0' : ''}${now.getHours()}:${now.getMinutes() < 10 ? '0' : ''}${now.getMinutes()}:${now.getSeconds() < 10 ? '0' : ''}${now.getSeconds()} ${now.getDate() < 10 ? '0' : ''}${now.getDate()}/${now.getMonth() + 1 < 10 ? '0' : ''}${now.getMonth() + 1}/${now.getFullYear()}`;

        var newRecord = {
          code: regCode,
          sportId: selectedSport.id,
          sportName: selectedSport.name,
          donVi: donVi,
          truongDoan: truongDoan,
          sdt: sdt,
          hlv: hlv,
          mauAo: mauAo,
          time: nowStr,
          status: 'PENDING',
          athletes: currentAthletes
        };

        regs.unshift(newRecord);
        saveRegistrations(regs);

        if (appConfig.scriptUrl && appConfig.scriptUrl.startsWith('http')) {
          try {
            fetch(appConfig.scriptUrl, {
              method: 'POST',
              mode: 'no-cors',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                tournamentId: appConfig.slug || appConfig.id || 'giai-the-thao',
                tournamentName: appConfig.tenGiai,
                record: newRecord
              })
            });
          } catch(e) {
            console.log('Sync to Google Drive failed:', e);
          }
        }

        document.getElementById('receiptTournamentTitle').textContent = appConfig.tenGiai;
        document.getElementById('receiptCode').textContent = regCode;
        var qrUrl = (window.TournamentRules && window.TournamentRules.generateLocalQrSvgDataUri) ? window.TournamentRules.generateLocalQrSvgDataUri(regCode) : 'logo_portal.png';
        var qrImg = document.getElementById('receiptQrImage');
        if (qrImg) qrImg.src = qrUrl;
        document.getElementById('receiptKhaiMac').textContent = appConfig.ngayKhaiMac;
        document.getElementById('receiptDiaDiem').textContent = appConfig.diaDiem;

        document.getElementById('receiptDonVi').textContent = donVi;
        document.getElementById('receiptSportName').textContent = selectedSport.name;
        document.getElementById('receiptTruongDoan').textContent = truongDoan + (hlv ? ' (HLV: ' + hlv + ')' : '');
        document.getElementById('receiptSdt').textContent = sdt;
        document.getElementById('receiptCount').textContent = currentAthletes.length + ' lượt VĐV';
        document.getElementById('receiptTime').textContent = nowStr;

        renderReceiptOfficialRoster(document.getElementById('receiptOfficialRosterContainer'), newRecord);

        updateTopStats();
        renderSportsGrid(currentCategory);
        if (typeof window.renderBarChart === 'function') window.renderBarChart();
        if (typeof window.renderDonutChart === 'function') window.renderDonutChart();

        document.getElementById('step3ReviewBox').classList.add('hidden');
        document.getElementById('step3ReceiptBox').classList.remove('hidden');

        btn.disabled = false;
        btn.innerHTML = `<span>XÁC NHẬN NỘP HỒ SƠ ĐĂNG KÝ NGAY</span>`;
        showToast('Nộp hồ sơ thành công! Mã tiếp nhận: ' + regCode, 'success');

        window.scrollTo({ top: 350, behavior: 'smooth' });
      }

      function copyReceiptCode() {
        var code = document.getElementById('receiptCode').textContent.trim();
        navigator.clipboard.writeText(code).then(function() {
          var btnText = document.getElementById('copyBtnText');
          btnText.textContent = '✓ Đã chép';
          setTimeout(function() { btnText.textContent = 'Sao chép mã'; }, 2000);
        });
      }

      /* ----------------------------------------------------
         9. TRA CỨU HỒ SƠ ĐÃ NỘP
         ---------------------------------------------------- */
      function openLookupModal() {
        populateLookupSportSelect();
        renderLookupTable();
        document.getElementById('lookupModal').classList.remove('hidden');
      }
      function closeLookupModal() {
        document.getElementById('lookupModal').classList.add('hidden');
      }

      function populateLookupSportSelect() {
        var select = document.getElementById('lookupSportFilter');
        if (!select) return;
        select.innerHTML = '<option value="ALL">Tất cả môn thi đấu</option>';
        appConfig.sports.forEach(function(s) {
          var opt = document.createElement('option');
          opt.value = s.id;
          opt.textContent = s.name;
          select.appendChild(opt);
        });
      }

      function renderLookupTable() {
        var tbody = document.getElementById('lookupTableBody');
        tbody.innerHTML = '';

        var search = (document.getElementById('lookupSearchInp').value || '').toLowerCase().trim();
        var sportFilter = document.getElementById('lookupSportFilter').value;

        var regs = loadRegistrations();

        var filtered = regs.filter(function(r) {
          if (sportFilter !== 'ALL' && r.sportId !== sportFilter) return false;
          if (search) {
            var matchCode = r.code && r.code.toLowerCase().includes(search);
            var matchDonVi = r.donVi && r.donVi.toLowerCase().includes(search);
            var matchTruongDoan = r.truongDoan && r.truongDoan.toLowerCase().includes(search);
            return matchCode || matchDonVi || matchTruongDoan;
          }
          return true;
        });

        if (filtered.length === 0) {
          tbody.innerHTML = `<tr><td colspan="7" class="p-4 text-center text-zinc-400">Không tìm thấy hồ sơ đăng ký nào phù hợp.</td></tr>`;
          return;
        }

        filtered.forEach(function(r) {
          var st = r.status || 'PENDING';
          var badgeHtml = '';
          if (st === 'APPROVED') {
            badgeHtml = `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">✓ Đã duyệt</span>`;
          } else if (st === 'REJECTED') {
            badgeHtml = `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-rose-50 text-rose-700 border border-rose-200" title="${r.rejectReason || ''}">✕ Từ chối</span>`;
          } else {
            badgeHtml = `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-amber-50 text-amber-700 border border-amber-200">⏳ Chờ duyệt</span>`;
          }

          var tr = document.createElement('tr');
          tr.className = 'hover:bg-zinc-50';
          tr.innerHTML = `
            <td class="p-2.5 font-mono font-semibold text-orange-600">${r.code}</td>
            <td class="p-2.5 font-semibold text-zinc-800">${r.sportName}</td>
            <td class="p-2.5">${r.donVi}</td>
            <td class="p-2.5">${r.truongDoan} (${r.sdt})</td>
            <td class="p-2.5 text-center font-mono font-semibold">${r.athletes ? r.athletes.length : 0}</td>
            <td class="p-2.5 text-center">${badgeHtml}</td>
            <td class="p-2.5 text-center">
              <button onclick="viewReceiptFromLookup('${r.code}')" class="h-6 px-2 rounded-[6px] bg-zinc-100 hover:bg-zinc-200 text-zinc-700 font-medium transition-colors cursor-pointer text-[11px]">
                Xem phiếu
              </button>
            </td>
          `;
          tbody.appendChild(tr);
        });
      }

      function viewReceiptFromLookup(code) {
        var regs = loadRegistrations();
        var r = regs.find(function(item) { return item.code === code; });
        if (!r) return;

        closeLookupModal();

        document.getElementById('receiptTournamentTitle').textContent = appConfig.tenGiai;
        document.getElementById('receiptCode').textContent = r.code;
        var qrUrl = (window.TournamentRules && window.TournamentRules.generateLocalQrSvgDataUri) ? window.TournamentRules.generateLocalQrSvgDataUri(r.code) : 'logo_portal.png';
        var qrImg = document.getElementById('receiptQrImage');
        if (qrImg) qrImg.src = qrUrl;
        document.getElementById('receiptKhaiMac').textContent = appConfig.ngayKhaiMac;
        document.getElementById('receiptDiaDiem').textContent = appConfig.diaDiem;

        document.getElementById('receiptDonVi').textContent = r.donVi;
        document.getElementById('receiptSportName').textContent = r.sportName;
        document.getElementById('receiptTruongDoan').textContent = r.truongDoan;
        document.getElementById('receiptSdt').textContent = r.sdt;
        document.getElementById('receiptCount').textContent = (r.athletes ? r.athletes.length : 0) + ' VĐV';
        document.getElementById('receiptTime').textContent = r.time;

        // Dynamic Receipt Status Badge
        var badge = document.getElementById('receiptStatusBadge');
        var text = document.getElementById('receiptStatusText');
        var st = r.status || 'PENDING';
        if (badge) {
          if (st === 'APPROVED') {
            badge.className = 'inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#8be33a]/20 border border-[#8be33a]/40 text-[#8be33a] text-xs font-semibold';
            badge.innerHTML = '<span class="w-2 h-2 rounded-full bg-[#8be33a] animate-pulse"></span><span>✓ HỒ SƠ ĐÃ ĐƯỢC DUYỆT (HỢP LỆ)</span>';
          } else if (st === 'REJECTED') {
            badge.className = 'inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-rose-500/20 border border-rose-400/40 text-rose-300 text-xs font-semibold';
            badge.innerHTML = '<span class="w-2 h-2 rounded-full bg-rose-400"></span><span>✕ TỪ CHỐI DUYỆT: ' + (r.rejectReason || 'Cần bổ sung thông tin') + '</span>';
          } else {
            badge.className = 'inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-300 text-xs font-semibold';
            badge.innerHTML = '<span class="w-2 h-2 rounded-full bg-amber-400 animate-pulse"></span><span>⏳ CHỜ BAN TỔ CHỨC DUYỆT HỒ SƠ</span>';
          }
        }

        document.getElementById('step3ReviewBox').classList.add('hidden');
        document.getElementById('step3ReceiptBox').classList.remove('hidden');

        goToStep(3);
      }
