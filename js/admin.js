/* ----------------------------------------------------
         10. KHU VỰC QUẢN TRỊ BAN TỔ CHỨC (BTC SETUP)
         ---------------------------------------------------- */
      function openAdminModal() {
        var pinInput = document.getElementById('adminPinInput');
        if (pinInput) {
          pinInput.value = '';
          pinInput.type = 'password';
        }
        var eyeOpen = document.getElementById('eyeIconOpen');
        var eyeClosed = document.getElementById('eyeIconClosed');
        if (eyeOpen) eyeOpen.classList.add('hidden');
        if (eyeClosed) eyeClosed.classList.remove('hidden');

        var errBox = document.getElementById('adminLoginError');
        if (errBox) errBox.classList.add('hidden');

        document.getElementById('adminLoginModal').classList.remove('hidden');
        setTimeout(function() {
          if (pinInput) pinInput.focus();
        }, 100);
      }

      function closeAdminLoginModal() {
        document.getElementById('adminLoginModal').classList.add('hidden');
      }

      function togglePinVisibility() {
        var pinInput = document.getElementById('adminPinInput');
        var eyeOpen = document.getElementById('eyeIconOpen');
        var eyeClosed = document.getElementById('eyeIconClosed');
        if (!pinInput) return;
        if (pinInput.type === 'password') {
          pinInput.type = 'text';
          if (eyeOpen) eyeOpen.classList.remove('hidden');
          if (eyeClosed) eyeClosed.classList.add('hidden');
        } else {
          pinInput.type = 'password';
          if (eyeOpen) eyeOpen.classList.add('hidden');
          if (eyeClosed) eyeClosed.classList.remove('hidden');
        }
      }

      function submitAdminLogin() {
        var pinInput = document.getElementById('adminPinInput');
        var pin = pinInput ? pinInput.value.trim() : '';
        if (pin !== '123456' && pin !== 'admin') {
          var errBox = document.getElementById('adminLoginError');
          if (errBox) errBox.classList.remove('hidden');
          if (pinInput) {
            pinInput.focus();
            pinInput.select();
          }
          return;
        }

        closeAdminLoginModal();
        showAdminDashboard();
      }

      function formatHanChotForInput(val) {
        if (window.TournamentRules && typeof window.TournamentRules.formatDateTimeDDMMYYYY === 'function') {
          return window.TournamentRules.formatDateTimeDDMMYYYY(val);
        }
        return val || '';
      }

      function formatNowVietnam() {
        if (window.TournamentRules && typeof window.TournamentRules.formatDateTimeDDMMYYYY === 'function') {
          return window.TournamentRules.formatDateTimeDDMMYYYY(new Date());
        }
        return new Date().toLocaleString('vi-VN');
      }

      function renderDieuLeConfigUI() {
        var dl = (appConfig && appConfig.dieuLe) ? appConfig.dieuLe : {};
        var titleInp = document.getElementById('cfgDieuLeTitle');
        var urlInp = document.getElementById('cfgDieuLeUrl');
        var statusEl = document.getElementById('cfgDieuLeStatus');
        var prevBtn = document.getElementById('cfgDieuLePreviewBtn');
        var clearBtn = document.getElementById('cfgDieuLeClearBtn');
        if (titleInp) titleInp.value = dl.title || '';
        if (urlInp) urlInp.value = dl.url || '';
        var hasFile = !!(dl.dataUrl || dl.url);
        if (statusEl) {
          if (dl.dataUrl) {
            statusEl.innerHTML = '<span class="text-emerald-800 font-semibold">✅ Đã tải lên tệp: ' + (dl.fileName || 'dieu-le') + '</span>' + (dl.updatedAt ? ' <span class="text-zinc-500">(' + dl.updatedAt + ')</span>' : '');
          } else if (dl.url) {
            statusEl.innerHTML = '<span class="text-emerald-800 font-semibold">🔗 Đang gắn link Điều lệ trực tuyến</span>';
          } else {
            statusEl.textContent = 'Chưa đính kèm file điều lệ.';
          }
        }
        if (prevBtn) prevBtn.classList.toggle('hidden', !hasFile);
        if (clearBtn) clearBtn.classList.toggle('hidden', !hasFile);
      }

      function handleTournamentDieuLeUpload(event) {
        var file = event && event.target && event.target.files ? event.target.files[0] : null;
        if (!file) return;
        if (file.size > 2.5 * 1024 * 1024) {
          showToast('Tệp Điều lệ vượt quá 2.5 MB. Hãy nén nhẹ hơn hoặc dán link Google Drive ở ô bên cạnh!', 'error');
          event.target.value = '';
          return;
        }
        var reader = new FileReader();
        reader.onload = function(e) {
          if (!appConfig.dieuLe) appConfig.dieuLe = {};
          var titleInp = document.getElementById('cfgDieuLeTitle');
          var defaultTitle = (titleInp && titleInp.value.trim()) ? titleInp.value.trim() : ('Điều Lệ - ' + (appConfig.tenGiai || 'Giải Đấu').replace(/\r?\n/g, ' '));
          appConfig.dieuLe.title = defaultTitle;
          appConfig.dieuLe.fileName = file.name;
          appConfig.dieuLe.fileType = file.type || '';
          appConfig.dieuLe.dataUrl = e.target.result;
          appConfig.dieuLe.updatedAt = formatNowVietnam();
          saveAppConfig(appConfig);
          renderDieuLeConfigUI();
          applyConfigToUI();
          if (typeof syncAllTargets === 'function') syncAllTargets(false);
          showToast('Đã tải lên Điều lệ "' + file.name + '"!', 'success');
        };
        reader.readAsDataURL(file);
        event.target.value = '';
      }

      function clearTournamentDieuLe() {
        var backupDieuLe = appConfig.dieuLe ? JSON.parse(JSON.stringify(appConfig.dieuLe)) : null;
        delete appConfig.dieuLe;
        saveAppConfig(appConfig);
        renderDieuLeConfigUI();
        applyConfigToUI();
        if (typeof syncAllTargets === 'function') syncAllTargets(false);
        if (typeof triggerUndoToast === 'function') {
          triggerUndoToast('Đã gỡ file Điều lệ giải đấu', function() {
            if (backupDieuLe) appConfig.dieuLe = backupDieuLe;
            saveAppConfig(appConfig);
            renderDieuLeConfigUI();
            applyConfigToUI();
            if (typeof syncAllTargets === 'function') syncAllTargets(false);
            showToast('Đã khôi phục Điều lệ giải!', 'success');
          });
        }
      }

      function showAdminDashboard() {
        document.getElementById('cfgTenGiai').value = appConfig.tenGiai;
        document.getElementById('cfgChuDe').value = appConfig.chuDe || '';
        document.getElementById('cfgKhaiMac').value = appConfig.ngayKhaiMac;
        document.getElementById('cfgDiaDiem').value = appConfig.diaDiem;
        document.getElementById('cfgHanChot').value = formatHanChotForInput(appConfig.hanChot);
        document.getElementById('cfgHotline').value = appConfig.hotline;
        document.getElementById('cfgScriptUrl').value = appConfig.scriptUrl || '';
        renderDieuLeConfigUI();

        switchAdminTab('TAB_INFO');
        renderAdminBanners();
        renderAdminSportsTable();
        renderAdminDataTable();

        document.getElementById('adminModal').classList.remove('hidden');
      }

      function closeAdminModal() {
        document.getElementById('adminModal').classList.add('hidden');
      }

      function switchAdminTab(tab) {
        var tabs = ['TAB_INFO', 'TAB_SPORTS', 'TAB_DATA', 'TAB_SCHEDULE', 'TAB_DRIVE'];
        tabs.forEach(function(t) {
          var btn = document.getElementById('tabBtn_' + t);
          var content = document.getElementById('adminTab_' + t);
          if (btn && content) {
            if (t === tab) {
              btn.className = 'px-3.5 py-2.5 rounded-t-[8px] bg-white border-t-2 border-t-[#06301a] border-x border-b-0 border-zinc-200 text-[#06301a] font-bold whitespace-nowrap flex-shrink-0 cursor-pointer shadow-sm';
              content.classList.remove('hidden');
            } else {
              btn.className = 'px-3.5 py-2.5 rounded-t-[8px] text-zinc-600 hover:text-zinc-900 hover:bg-zinc-200/60 font-medium whitespace-nowrap flex-shrink-0 cursor-pointer transition-colors border-b border-transparent';
              content.classList.add('hidden');
            }
          }
        });

        if (tab === 'TAB_INFO') {
          renderAdminBanners();
        } else if (tab === 'TAB_SPORTS') {
          renderAdminSportsTable();
        } else if (tab === 'TAB_DATA') {
          renderAdminDataTable();
        } else if (tab === 'TAB_SCHEDULE') {
          populateAdminVenueSelect();
        } else if (tab === 'TAB_DRIVE') {
          loadSyncTabSettings();
        }
      }

      function populateAdminVenueSelect(selectedVenue) {
        var clSelect = document.getElementById('adminScheduleClusterSelect');
        if (!clSelect) return;
        if (!appConfig.scheduleData) appConfig.scheduleData = {};

        var venues = Object.keys(appConfig.scheduleData);
        if (venues.length === 0) {
          if (DEFAULT_CONFIG.scheduleData && DEFAULT_CONFIG.scheduleData['Sân 1']) {
            appConfig.scheduleData['Sân 1'] = JSON.parse(JSON.stringify(DEFAULT_CONFIG.scheduleData['Sân 1']));
          } else {
            appConfig.scheduleData['Sân 1'] = { clusterName: 'Sân 1', groups: {} };
          }
          venues = ['Sân 1'];
        }

        clSelect.innerHTML = '';
        venues.forEach(function(v) {
          var opt = document.createElement('option');
          opt.value = v;
          opt.textContent = v;
          clSelect.appendChild(opt);
        });

        if (selectedVenue && appConfig.scheduleData[selectedVenue]) {
          clSelect.value = selectedVenue;
        } else {
          clSelect.value = venues[0];
        }

        loadAdminScheduleEditor(clSelect.value);
      }

      function promptAddNewVenue() {
        openUxPromptDialog({
          icon: '🏟️',
          title: 'Thêm Sân / Khu Vực Thi Đấu Mới',
          desc: 'Tạo thêm sân đấu hoặc thảm đấu (VD: Thảm A, Sân 4, Nhà thi đấu...)',
          label: 'Tên Sân / Địa Điểm Mới:',
          placeholder: 'VD: Thảm đấu số 1 / Sân 4...',
          submitLabel: 'Thêm Sân Ngay',
          onSubmit: function(name) {
            name = (name || '').trim();
            if (!name) return false;
            if (appConfig.scheduleData && appConfig.scheduleData[name]) {
              showToast('Tên Sân / Địa điểm này đã có trong danh sách!', 'error');
              populateAdminVenueSelect(name);
              return;
            }
            if (!appConfig.scheduleData) appConfig.scheduleData = {};
            var template = (DEFAULT_CONFIG.scheduleData && DEFAULT_CONFIG.scheduleData['Sân 1'])
              ? DEFAULT_CONFIG.scheduleData['Sân 1']
              : { groups: {} };
            appConfig.scheduleData[name] = JSON.parse(JSON.stringify(template));
            appConfig.scheduleData[name].clusterName = name;
            saveAppConfig(appConfig);
            populateAdminVenueSelect(name);
            showToast('Đã thêm "' + name + '" thành công!', 'success');
          }
        });
      }

      function promptRenameCurrentVenue() {
        var clSelect = document.getElementById('adminScheduleClusterSelect');
        if (!clSelect || !clSelect.value) return;
        var oldName = clSelect.value;
        openUxPromptDialog({
          icon: '✏️',
          title: 'Đổi Tên Sân / Địa Điểm',
          desc: 'Đang sửa tên cho: ' + oldName,
          label: 'Tên mới:',
          defaultValue: oldName,
          submitLabel: 'Lưu Tên Mới',
          onSubmit: function(newName) {
            newName = (newName || '').trim();
            if (!newName || newName === oldName) return;
            if (appConfig.scheduleData[newName]) {
              showToast('Tên Sân / Địa điểm "' + newName + '" đã tồn tại!', 'error');
              return false;
            }
            var data = appConfig.scheduleData[oldName];
            data.clusterName = newName;
            delete appConfig.scheduleData[oldName];
            appConfig.scheduleData[newName] = data;
            saveAppConfig(appConfig);
            populateAdminVenueSelect(newName);
            showToast('Đã đổi tên thành "' + newName + '" thành công!', 'success');
          }
        });
      }

      function deleteCurrentVenue() {
        var clSelect = document.getElementById('adminScheduleClusterSelect');
        if (!clSelect || !clSelect.value) return;
        var currentVenue = clSelect.value;

        var venues = Object.keys(appConfig.scheduleData || {});
        if (venues.length <= 1) {
          alert('Hệ thống cần lưu lại ít nhất 1 Sân / Địa điểm!');
          return;
        }

        var backupData = JSON.parse(JSON.stringify(appConfig.scheduleData[currentVenue]));
        delete appConfig.scheduleData[currentVenue];
        saveAppConfig(appConfig);
        populateAdminVenueSelect();
        triggerUndoToast('Đã xóa "' + currentVenue + '"', function() {
          appConfig.scheduleData[currentVenue] = backupData;
          saveAppConfig(appConfig);
          populateAdminVenueSelect(currentVenue);
          showToast('Đã hoàn tác khôi phục "' + currentVenue + '"', 'success');
        });
      }

      // CÔNG CỤ NÉN & XỬ LÝ ẢNH CLIENT-SIDE (GIÚP ẢNH TẢI LÊN SIÊU NÉT, NHẸ, LƯU TRỮ TỐT)
      function compressImageFile(file, maxWidth, maxHeight, quality, callback) {
        if (!file || !file.type.match(/image.*/)) {
          alert('Vui lòng chọn một file ảnh hợp lệ (JPG, PNG, WebP)!');
          return;
        }
        var reader = new FileReader();
        reader.onload = function(e) {
          var img = new Image();
          img.onload = function() {
            var canvas = document.createElement('canvas');
            var width = img.width;
            var height = img.height;

            if (width > maxWidth || height > maxHeight) {
              if (width / height > maxWidth / maxHeight) {
                height = Math.round((height * maxWidth) / width);
                width = maxWidth;
              } else {
                width = Math.round((width * maxHeight) / height);
                height = maxHeight;
              }
            }

            canvas.width = width;
            canvas.height = height;
            var ctx = canvas.getContext('2d');
            ctx.drawImage(img, 0, 0, width, height);
            var dataUrl = canvas.toDataURL('image/jpeg', quality || 0.85);
            callback(dataUrl);
          };
          img.onerror = function() {
            alert('Lỗi: Không thể phân giải file ảnh này!');
          };
          img.src = e.target.result;
        };
        reader.readAsDataURL(file);
      }

      function uploadBannerFile(input, idx) {
        if (!input.files || !input.files[0]) return;
        var file = input.files[0];
        compressImageFile(file, 1600, 900, 0.85, function(dataUrl) {
          if (!appConfig.banners) appConfig.banners = [];
          if (appConfig.banners[idx]) {
            appConfig.banners[idx].img = dataUrl;
          }
          renderAdminBanners();
          initHeroSlider();
        });
      }

      function updateBannerRowImgUrl(input, idx) {
        var val = input.value.trim();
        if (val && !val.startsWith('[Ảnh tải từ máy tính')) {
          if (!appConfig.banners) appConfig.banners = [];
          if (appConfig.banners[idx]) {
            appConfig.banners[idx].img = val;
            renderAdminBanners();
            initHeroSlider();
          }
        }
      }

      function saveGeneralConfig() {
        var rawHanChot = document.getElementById('cfgHanChot').value.trim();
        var parsedIso = (window.TournamentRules && typeof window.TournamentRules.parseVietnamDateTimeToIso === 'function')
          ? window.TournamentRules.parseVietnamDateTimeToIso(rawHanChot)
          : rawHanChot;
        if (!parsedIso) {
          showToast('Hạn chót đăng ký chưa đúng định dạng dd/mm/yyyy HH:mm (VD: 30/12/2026 23:59)!', 'error');
          document.getElementById('cfgHanChot').focus();
          return;
        }

        appConfig.tenGiai = document.getElementById('cfgTenGiai').value.trim();
        appConfig.chuDe = document.getElementById('cfgChuDe').value.trim();
        appConfig.ngayKhaiMac = document.getElementById('cfgKhaiMac').value.replace(/\r\n/g, '\n').trim();
        appConfig.diaDiem = document.getElementById('cfgDiaDiem').value.trim();
        appConfig.hanChot = parsedIso;
        document.getElementById('cfgHanChot').value = formatHanChotForInput(parsedIso);
        appConfig.hotline = document.getElementById('cfgHotline').value.trim();

        var dlTitle = document.getElementById('cfgDieuLeTitle') ? document.getElementById('cfgDieuLeTitle').value.trim() : '';
        var dlUrl = document.getElementById('cfgDieuLeUrl') ? document.getElementById('cfgDieuLeUrl').value.trim() : '';
        if (dlUrl || (appConfig.dieuLe && appConfig.dieuLe.dataUrl)) {
          if (!appConfig.dieuLe) appConfig.dieuLe = {};
          appConfig.dieuLe.title = dlTitle || appConfig.dieuLe.title || ('Điều Lệ - ' + appConfig.tenGiai.replace(/\r?\n/g, ' '));
          appConfig.dieuLe.url = dlUrl;
          if (!appConfig.dieuLe.updatedAt) appConfig.dieuLe.updatedAt = formatNowVietnam();
        } else if (!dlUrl && appConfig.dieuLe && !appConfig.dieuLe.dataUrl) {
          delete appConfig.dieuLe;
        }
        renderDieuLeConfigUI();

        // Thu thập banner titles từ inputs, bảo toàn dữ liệu ảnh gốc
        var titleInputs = document.querySelectorAll('#adminBannersList input[data-field="title"]');
        titleInputs.forEach(function(inp) {
          var idx = parseInt(inp.getAttribute('data-banner-idx'), 10);
          if (appConfig.banners && appConfig.banners[idx]) {
            appConfig.banners[idx].title = inp.value.trim();
          }
        });
        var urlInputs = document.querySelectorAll('#adminBannersList input[data-field="img"]');
        urlInputs.forEach(function(inp) {
          var idx = parseInt(inp.getAttribute('data-banner-idx'), 10);
          var val = inp.value.trim();
          if (val && !val.startsWith('[Ảnh tải từ máy tính') && appConfig.banners && appConfig.banners[idx]) {
            appConfig.banners[idx].img = val;
          }
        });

        saveAppConfig(appConfig);
        applyConfigToUI();
        initHeroSlider();
        if (typeof syncAllTargets === 'function') syncAllTargets(true);
        alert('Đã lưu thông số giải đấu và đang đồng bộ lên hệ thống!');
      }

      function renderAdminBanners() {
        var list = document.getElementById('adminBannersList');
        if (!list) return;
        list.innerHTML = '';

        var banners = appConfig.banners || [];
        banners.forEach(function(b, idx) {
          var row = document.createElement('div');
          row.className = 'p-3 rounded-[10px] bg-zinc-50 border border-zinc-200 flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between text-xs hover:border-[#06301a]/40 transition-all';
          var isDataUrl = (b.img || '').startsWith('data:image');
          var displayUrl = isDataUrl ? '[Ảnh tải từ máy tính của bạn]' : b.img;

          row.innerHTML = `
            <div class="relative w-24 h-16 rounded-[8px] overflow-hidden bg-zinc-800 flex-shrink-0 border-2 border-zinc-300 shadow-sm">
              <img src="${b.img}" alt="Preview" class="w-full h-full object-cover" onerror="this.onerror=null;this.src='assets/images/sport_hero_stadium_1796096422450.jpg';" />
            </div>
            <div class="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-2.5 w-full">
              <div>
                <div class="flex items-center justify-between mb-1">
                  <label class="text-[11px] font-semibold text-zinc-700">Hình ảnh Banner #${idx + 1}:</label>
                  <label class="px-2 py-0.5 rounded-[5px] bg-[#06301a] hover:bg-[#0a4224] text-[#8be33a] font-bold text-[10px] cursor-pointer inline-flex items-center gap-1 shadow-sm transition-all">
                    <span>📁 Tải ảnh từ máy tính</span>
                    <input type="file" accept="image/*" class="hidden" onchange="uploadBannerFile(this, ${idx})" />
                  </label>
                </div>
                <input
                  type="text"
                  data-banner-idx="${idx}"
                  data-field="img"
                  value="${displayUrl}"
                  placeholder="Dán link URL ảnh hoặc bấm Tải ảnh từ máy tính"
                  onchange="updateBannerRowImgUrl(this, ${idx})"
                  class="w-full px-2 py-1.5 rounded-[6px] border border-zinc-300 font-mono text-[11px] bg-white"
                />
              </div>
              <div>
                <label class="block text-[11px] font-semibold text-zinc-700 mb-1">Tiêu đề chú thích ảnh:</label>
                <input
                  type="text"
                  data-banner-idx="${idx}"
                  data-field="title"
                  value="${b.title || ''}"
                  placeholder="VD: GIẢI THỂ THAO PHONG TRÀO NĂM 2026"
                  class="w-full px-2 py-1.5 rounded-[6px] border border-zinc-300 text-[11px] bg-white"
                />
              </div>
            </div>
            <button
              type="button"
              onclick="deleteBannerRow(${idx})"
              class="px-2.5 py-1.5 rounded-[6px] bg-red-50 hover:bg-red-100 text-red-600 font-medium cursor-pointer self-end sm:self-center flex-shrink-0"
            >
              Xóa
            </button>
          `;
          list.appendChild(row);
        });
      }

      function addNewBannerRow() {
        if (!appConfig.banners) appConfig.banners = [];
        appConfig.banners.push({
          id: 'b_' + Date.now(),
          title: 'GIẢI THỂ THAO ĐỒNG NAI NĂM 2026',
          subtitle: 'TRANH TÀI SÔI NỔI',
          img: 'assets/images/sport_volleyball_court_1796096429503.jpg'
        });
        renderAdminBanners();
        initHeroSlider();
      }

      function deleteBannerRow(idx) {
        if (appConfig.banners && appConfig.banners.length <= 1) {
          alert('Cần giữ lại ít nhất 1 hình banner!');
          return;
        }
        appConfig.banners.splice(idx, 1);
        renderAdminBanners();
        initHeroSlider();
      }

      // ---------------------------------------------------------
      // QUẢN LÝ ĐA GIẢI ĐẤU (MULTI-TOURNAMENT) & ĐỒNG BỘ GITHUB / GOOGLE DRIVE
      // ---------------------------------------------------------
      function slugify(text) {
        if (!text) return 'giai-the-thao';
        var str = text.toLowerCase();
        str = str.replace(/à|á|ạ|ả|ã|â|ầ|ấ|ậ|ẩ|ẫ|ă|ằ|ắ|ặ|ẳ|ẵ/g, 'a');
        str = str.replace(/è|é|ẹ|ẻ|ẽ|ê|ề|ế|ệ|ể|ễ/g, 'e');
        str = str.replace(/ì|í|ị|ỉ|ĩ/g, 'i');
        str = str.replace(/ò|ó|ỏ|õ|ô|ồ|ố|ộ|ổ|ỗ|ơ|ờ|ớ|ợ|ở|ỡ/g, 'o');
        str = str.replace(/ù|ú|ụ|ủ|ũ|ư|ừ|ứ|ự|ử|ữ/g, 'u');
        str = str.replace(/ỳ|ý|ỵ|ỷ|ỹ/g, 'y');
        str = str.replace(/đ/g, 'd');
        str = str.replace(/[^a-z0-9\s-]/g, '');
        str = str.replace(/\s+/g, '-').replace(/-+/g, '-');
        return str.replace(/^-+|-+$/g, '') || 'giai-the-thao';
      }

      function loadSyncTabSettings() {
        var currentTitleEl = document.getElementById('syncCurrentTournTitle');
        if (currentTitleEl) currentTitleEl.textContent = appConfig.tenGiai;

        var slugInp = document.getElementById('cfgTournamentSlug');
        if (slugInp) {
          slugInp.value = appConfig.slug || appConfig.id || slugify(appConfig.tenGiai);
        }

        var repoInp = document.getElementById('cfgGithubRepo');
        if (repoInp) {
          repoInp.value = appConfig.githubRepo || localStorage.getItem('sport_portal_gh_repo') || '';
        }

        var branchInp = document.getElementById('cfgGithubBranch');
        if (branchInp) {
          branchInp.value = appConfig.githubBranch || 'main';
        }

        var tokenInp = document.getElementById('cfgGithubToken');
        if (tokenInp) {
          tokenInp.value = appConfig.githubToken || localStorage.getItem('sport_portal_gh_token') || '';
        }

        var scriptUrlInp = document.getElementById('cfgScriptUrl');
        if (scriptUrlInp) {
          scriptUrlInp.value = appConfig.scriptUrl || '';
        }

        renderDriveSyncStatusBadge();
        loadAdminTournamentList();
      }

      function autoGenerateSlugFromTitle() {
        var name = (appConfig && appConfig.tenGiai) ? appConfig.tenGiai : (document.getElementById('cfgTenGiai') ? document.getElementById('cfgTenGiai').value : '');
        var slug = slugify(name);
        var slugInp = document.getElementById('cfgTournamentSlug');
        if (slugInp) slugInp.value = slug;
      }

      function toggleGithubTokenVisibility() {
        var inp = document.getElementById('cfgGithubToken');
        var openI = document.getElementById('eyeGhOpen');
        var closedI = document.getElementById('eyeGhClosed');
        if (!inp) return;
        if (inp.type === 'password') {
          inp.type = 'text';
          if (openI) openI.classList.remove('hidden');
          if (closedI) closedI.classList.add('hidden');
        } else {
          inp.type = 'password';
          if (openI) openI.classList.add('hidden');
          if (closedI) closedI.classList.remove('hidden');
        }
      }

      async function testGitHubConnection() {
        var repo = document.getElementById('cfgGithubRepo').value.trim();
        var token = document.getElementById('cfgGithubToken').value.trim();
        var badge = document.getElementById('githubConnStatusBadge');

        if (!repo) {
          alert('Vui lòng nhập GitHub Repository (ví dụ: username/ten-kho)!');
          document.getElementById('cfgGithubRepo').focus();
          return;
        }
        if (!token) {
          alert('Vui lòng nhập GitHub Personal Access Token (PAT)!');
          document.getElementById('cfgGithubToken').focus();
          return;
        }

        var btn = document.getElementById('btnTestGithub');
        var orig = btn.innerHTML;
        btn.disabled = true;
        btn.innerHTML = '<span>⏳ Đang kiểm tra...</span>';

        try {
          var res = await fetch('https://api.github.com/repos/' + repo, {
            headers: {
              'Accept': 'application/vnd.github+json',
              'Authorization': 'Bearer ' + token,
              'X-GitHub-Api-Version': '2022-11-28'
            }
          });

          if (res.ok) {
            var data = await res.json();
            if (badge) {
              badge.className = 'px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-100 text-emerald-800 border border-emerald-300';
              badge.textContent = '🟢 Kết nối tốt: ' + data.full_name;
              badge.classList.remove('hidden');
            }
            alert('✅ Kết nối GitHub thành công!\nKho: ' + data.full_name + '\nQuyền hạn: Đã xác thực hợp lệ');
          } else {
            var err = await res.json().catch(function() { return {}; });
            if (badge) {
              badge.className = 'px-2 py-0.5 rounded-full text-[10px] font-semibold bg-rose-100 text-rose-800 border border-rose-300';
              badge.textContent = '🔴 Lỗi: ' + (res.status === 401 ? 'Sai Token' : 'Không tìm thấy Repo');
              badge.classList.remove('hidden');
            }
            alert('❌ Không thể kết nối GitHub (Mã lỗi ' + res.status + '):\n' + (err.message || 'Vui lòng kiểm tra lại Repo hoặc Token.'));
          }
        } catch(e) {
          alert('❌ Lỗi mạng khi gọi GitHub API: ' + e.message);
        } finally {
          btn.disabled = false;
          btn.innerHTML = orig;
        }
      }

      async function publishCurrentTournamentToGitHub() {
        var repo = document.getElementById('cfgGithubRepo').value.trim();
        var branch = document.getElementById('cfgGithubBranch').value.trim() || 'main';
        var token = document.getElementById('cfgGithubToken').value.trim();
        var slug = document.getElementById('cfgTournamentSlug').value.trim();

        if (!slug) {
          slug = slugify(appConfig.tenGiai);
          document.getElementById('cfgTournamentSlug').value = slug;
        }

        if (!repo) {
          alert('Vui lòng nhập GitHub Repository (ví dụ: username/ten-kho)!');
          document.getElementById('cfgGithubRepo').focus();
          return;
        }
        if (!token) {
          alert('Vui lòng nhập GitHub Personal Access Token (PAT) để cấp quyền ghi file lên GitHub!');
          document.getElementById('cfgGithubToken').focus();
          return;
        }

        var btn = document.getElementById('btnPublishGithub');
        var origText = btn.innerHTML;
        btn.disabled = true;
        btn.innerHTML = '<span>⏳ Đang kết nối GitHub API & ghi file...</span>';

        try {
          // Lưu cấu hình giải vào appConfig
          appConfig.slug = slug;
          appConfig.id = slug;
          appConfig.githubRepo = repo;
          appConfig.githubBranch = branch;
          appConfig.githubToken = token;
          saveAppConfig(appConfig);

          localStorage.setItem('sport_portal_gh_repo', repo);
          localStorage.setItem('sport_portal_gh_token', token);

          var filePath = 'tournaments/' + slug + '.json';
          var safeConfig = (typeof sanitizeConfigForCloud === 'function') ? sanitizeConfigForCloud(appConfig) : JSON.parse(JSON.stringify(appConfig));
          if (safeConfig) delete safeConfig.githubToken;
          var fileContentStr = JSON.stringify(safeConfig, null, 2);
          var b64Content = window.btoa(unescape(encodeURIComponent(fileContentStr)));

          // 1. Kiểm tra xem file tournaments/{slug}.json đã có trên repo chưa (để lấy SHA nếu update)
          var existingSha = null;
          var getUrl = 'https://api.github.com/repos/' + repo + '/contents/' + filePath + '?ref=' + encodeURIComponent(branch);
          var checkRes = await fetch(getUrl, {
            headers: {
              'Accept': 'application/vnd.github+json',
              'Authorization': 'Bearer ' + token,
              'X-GitHub-Api-Version': '2022-11-28'
            }
          });

          if (checkRes.status === 200) {
            var checkData = await checkRes.json();
            existingSha = checkData.sha;
          }

          // 2. Gọi PUT để tạo hoặc cập nhật file giải
          var putUrl = 'https://api.github.com/repos/' + repo + '/contents/' + filePath;
          var putBody = {
            message: 'Auto: Lưu giải đấu "' + appConfig.tenGiai + '" [' + slug + ']',
            content: b64Content,
            branch: branch
          };
          if (existingSha) putBody.sha = existingSha;

          var putRes = await fetch(putUrl, {
            method: 'PUT',
            headers: {
              'Accept': 'application/vnd.github+json',
              'Authorization': 'Bearer ' + token,
              'Content-Type': 'application/json',
              'X-GitHub-Api-Version': '2022-11-28'
            },
            body: JSON.stringify(putBody)
          });

          if (!putRes.ok) {
            var errData = await putRes.json().catch(function() { return {}; });
            throw new Error(errData.message || ('Lỗi GitHub API: ' + putRes.status));
          }

          // 3. Tự động cập nhật danh sách giải: tournaments/tournaments-list.json
          try {
            var listPath = 'tournaments/tournaments-list.json';
            var listGetUrl = 'https://api.github.com/repos/' + repo + '/contents/' + listPath + '?ref=' + encodeURIComponent(branch);
            var listRes = await fetch(listGetUrl, {
              headers: {
                'Accept': 'application/vnd.github+json',
                'Authorization': 'Bearer ' + token,
                'X-GitHub-Api-Version': '2022-11-28'
              }
            });

            var listSha = null;
            var currentList = [];
            if (listRes.status === 200) {
              var listJson = await listRes.json();
              listSha = listJson.sha;
              var decoded = decodeURIComponent(escape(window.atob(listJson.content.replace(/\s/g, ''))));
              currentList = JSON.parse(decoded);
            }

            var itemInfo = {
              id: slug,
              slug: slug,
              name: appConfig.tenGiai,
              ngayKhaiMac: appConfig.ngayKhaiMac,
              diaDiem: appConfig.diaDiem,
              updatedAt: new Date().toISOString()
            };
            var existingIdx = currentList.findIndex(function(it) { return it.slug === slug || it.id === slug; });
            if (existingIdx >= 0) {
              currentList.splice(existingIdx, 1);
            }
            currentList.unshift(itemInfo);

            var listB64 = window.btoa(unescape(encodeURIComponent(JSON.stringify(currentList, null, 2))));
            await fetch('https://api.github.com/repos/' + repo + '/contents/' + listPath, {
              method: 'PUT',
              headers: {
                'Accept': 'application/vnd.github+json',
                'Authorization': 'Bearer ' + token,
                'Content-Type': 'application/json',
                'X-GitHub-Api-Version': '2022-11-28'
              },
              body: JSON.stringify({
                message: 'Auto: Cập nhật danh sách giải đấu [tournaments-list.json]',
                content: listB64,
                sha: listSha || undefined,
                branch: branch
              })
            });
          } catch(listErr) {
            console.warn('Lỗi cập nhật tournaments-list.json trên GitHub:', listErr);
          }

          // 4. Tính toán đường link truy cập GitHub Pages
          var parts = repo.split('/');
          var owner = parts[0] ? parts[0].trim() : '';
          var repoName = parts[1] ? parts[1].trim() : '';
          var pagesBase = '';
          if (repoName.toLowerCase() === (owner + '.github.io').toLowerCase()) {
            pagesBase = 'https://' + owner + '.github.io';
          } else {
            pagesBase = 'https://' + owner + '.github.io/' + repoName;
          }
          var directUrl = pagesBase + '/?giai=' + encodeURIComponent(slug);

          var resBox = document.getElementById('githubPublishResultBox');
          var linkInp = document.getElementById('githubDirectLinkInput');
          var anchor = document.getElementById('githubDirectLinkAnchor');
          if (resBox && linkInp) {
            linkInp.value = directUrl;
            if (anchor) anchor.href = directUrl;
            resBox.classList.remove('hidden');
          }

          if (typeof pushFullTournamentToGoogleDrive === 'function') {
            pushFullTournamentToGoogleDrive(true);
          }

          alert('🎉 XUẤT BẢN THÀNH CÔNG!\nĐã tự động tạo và lưu file "tournaments/' + slug + '.json" lên GitHub & Google Drive!\n\nLink trực tiếp: ' + directUrl);

        } catch(err) {
          alert('❌ Không thể lưu lên GitHub:\n' + err.message);
        } finally {
          btn.disabled = false;
          btn.innerHTML = origText;
        }
      }

      function copyGithubDirectLink() {
        var inp = document.getElementById('githubDirectLinkInput');
        if (!inp || !inp.value) return;
        navigator.clipboard.writeText(inp.value).then(function() {
          alert('Đã sao chép link giải đấu vào bộ nhớ tạm:\n' + inp.value);
        }).catch(function() {
          inp.select();
          document.execCommand('copy');
          alert('Đã sao chép link giải đấu!');
        });
      }

      function downloadTournamentJson() {
        var slug = document.getElementById('cfgTournamentSlug') ? document.getElementById('cfgTournamentSlug').value.trim() : (appConfig.slug || 'giai-the-thao');
        if (!slug) slug = slugify(appConfig.tenGiai);

        var blob = new Blob([JSON.stringify(appConfig, null, 2)], { type: 'application/json;charset=utf-8;' });
        var link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.setAttribute('download', slug + '.json');
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }

      function createNewTournamentPrompt() {
        openUxPromptDialog({
          icon: '🏆',
          title: 'Tạo Giải Đấu Mới',
          desc: 'Khởi tạo giải đấu mới ngay trong trình duyệt. Sau khi tạo, bạn có thể tùy chỉnh môn và xuất bản lên GitHub.',
          label: 'Tên Giải Đấu Mới (*):',
          defaultValue: 'GIẢI THỂ THAO PHƯỜNG TÂN KHAI NĂM 2026',
          extraLabel: 'Hạn chót đăng ký (dd/mm/yyyy HH:mm):',
          extraDefaultValue: '30/12/2026 23:59',
          submitLabel: 'Tạo Giải Đấu Mới',
          onSubmit: function(name, deadline) {
            name = (name || '').trim();
            if (!name) return false;
            var parsedDeadline = (window.TournamentRules && typeof window.TournamentRules.parseVietnamDateTimeToIso === 'function')
              ? window.TournamentRules.parseVietnamDateTimeToIso(deadline)
              : deadline;
            if (deadline && !parsedDeadline) {
              showToast('Hạn chót chưa đúng định dạng dd/mm/yyyy HH:mm (VD: 30/12/2026 23:59)!', 'error');
              return false;
            }
            var slug = slugify(name);
            var prevConfig = JSON.parse(JSON.stringify(appConfig));
            var newConfig = JSON.parse(JSON.stringify(DEFAULT_CONFIG));
            newConfig.id = slug;
            newConfig.slug = slug;
            newConfig.tenGiai = name;
            if (parsedDeadline) newConfig.hanChot = parsedDeadline;
            newConfig.chuDe = 'CỔNG TIẾP NHẬN HỒ SƠ ĐĂNG KÝ VẬN ĐỘNG VIÊN TRỰC TUYẾN';
            newConfig.scriptUrl = prevConfig.scriptUrl || '';
            newConfig.githubRepo = prevConfig.githubRepo || localStorage.getItem('sport_portal_gh_repo') || '';
            newConfig.githubBranch = prevConfig.githubBranch || 'main';
            newConfig.githubToken = prevConfig.githubToken || localStorage.getItem('sport_portal_gh_token') || '';

            appConfig = newConfig;
            saveAppConfig(appConfig);

            document.getElementById('cfgTenGiai').value = appConfig.tenGiai;
            document.getElementById('cfgChuDe').value = appConfig.chuDe;
            document.getElementById('cfgHanChot').value = formatHanChotForInput(appConfig.hanChot);
            document.getElementById('cfgTournamentSlug').value = slug;
            document.getElementById('syncCurrentTournTitle').textContent = name;
            renderDieuLeConfigUI();

            applyConfigToUI();
            switchAdminTab('TAB_INFO');
            showToast('Đã khởi tạo giải mới: "' + name + '"! Hãy kiểm tra thông số và Upload Điều Lệ nếu cần.', 'success');
          }
        });
      }

      function deleteCurrentLocalTournament() {
        var deletedConfig = JSON.parse(JSON.stringify(appConfig));
        var deletedName = deletedConfig.tenGiai || 'Giải đấu';
        appConfig = JSON.parse(JSON.stringify(DEFAULT_CONFIG));
        saveAppConfig(appConfig);
        applyConfigToUI();
        loadSyncTabSettings();
        triggerUndoToast('Đã xóa cấu hình "' + deletedName.slice(0, 28) + '..."', function() {
          appConfig = deletedConfig;
          saveAppConfig(appConfig);
          applyConfigToUI();
          loadSyncTabSettings();
          showToast('Đã khôi phục giải "' + deletedName + '"', 'success');
        });
      }

      function importTournamentJsonFile(event) {
        var file = event.target.files && event.target.files[0];
        if (!file) return;

        var reader = new FileReader();
        reader.onload = function(e) {
          try {
            var data = JSON.parse(e.target.result);
            if (!data.tenGiai || !data.sports) {
              throw new Error('File JSON không đúng cấu trúc giải đấu!');
            }
            appConfig = data;
            if (!appConfig.slug) appConfig.slug = file.name.replace('.json', '');
            saveAppConfig(appConfig);
            applyConfigToUI();
            loadSyncTabSettings();
            alert('Đã nạp thành công dữ liệu giải: "' + appConfig.tenGiai + '"!');
          } catch(err) {
            alert('❌ Lỗi đọc file JSON: ' + err.message);
          }
        };
        reader.readAsText(file, 'utf-8');
      }

      function renderDriveSyncStatusBadge() {
        var badge = document.getElementById('driveSyncStatusBadge');
        if (!badge) return;
        var st = window.driveSyncState || { status: 'idle' };
        if (st.status === 'connected_v2') {
          badge.className = 'inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 whitespace-nowrap';
          badge.textContent = '✓ Đồng bộ 2 chiều đang bật';
        } else if (st.status === 'legacy_v1') {
          badge.className = 'inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-50 text-amber-800 border border-amber-300 whitespace-nowrap';
          badge.textContent = '⚠ Apps Script bản cũ (cần cập nhật v2)';
        } else if (st.status === 'checking') {
          badge.className = 'inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-sky-50 text-sky-700 border border-sky-200 whitespace-nowrap';
          badge.textContent = '⏳ Đang kết nối Drive...';
        } else if (st.status === 'error') {
          badge.className = 'inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-rose-50 text-rose-700 border border-rose-200 whitespace-nowrap';
          badge.textContent = '✕ Chưa kết nối được';
        } else {
          badge.className = 'inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-zinc-100 text-zinc-600 border border-zinc-200 whitespace-nowrap';
          badge.textContent = 'Sẵn sàng đồng bộ';
        }
      }

      function pushFullTournamentToGoogleDrive(silent) {
        var urlInp = document.getElementById('cfgScriptUrl');
        if (urlInp && urlInp.value.trim()) {
          appConfig.scriptUrl = urlInp.value.trim();
          saveAppConfig(appConfig);
        }
        if (!appConfig.scriptUrl) {
          if (!silent) showToast('Vui lòng nhập Google Apps Script Web App URL trước!', 'error');
          return Promise.resolve({ skipped: true });
        }
        if (!silent) showToast('⏳ Đang đẩy toàn bộ cấu hình, lịch đấu & VĐV lên Google Drive...', 'info');
        var regs = loadRegistrations();
        return pushToGoogleDrive('SYNC_ALL', {
          config: appConfig,
          registrations: regs
        }).then(function(res) {
          if (!silent) {
            if (res && res.mode === 'two_way_v2') {
              showToast('✅ Đã đồng bộ toàn bộ giải đấu lên Google Drive & Google Sheets!', 'success');
            } else {
              showToast('Đã gửi dữ liệu lên Apps Script! (Nếu chưa thấy lưu cấu hình giải, hãy cập nhật mã google_apps_script.js bản v2)', 'info');
            }
          }
          return res;
        }).catch(function(err) {
          if (!silent) showToast('❌ Lỗi đồng bộ lên Drive: ' + (err ? err.message : 'Network error'), 'error');
        });
      }

      var _ghAutoSyncTimer = null;
      var _ghAutoSyncPromise = Promise.resolve();

      function scheduleAutoGitHubSync(notifyOnDone) {
        var repo = (appConfig && appConfig.githubRepo) || localStorage.getItem('sport_portal_gh_repo') || '';
        var token = (appConfig && appConfig.githubToken) || localStorage.getItem('sport_portal_gh_token') || '';
        var branch = (appConfig && appConfig.githubBranch) || 'main';
        if (!repo || !token || repo.indexOf('/') === -1) return;

        if (_ghAutoSyncTimer) clearTimeout(_ghAutoSyncTimer);
        _ghAutoSyncTimer = setTimeout(function() {
          _ghAutoSyncPromise = _ghAutoSyncPromise.then(async function() {
            try {
              var slug = slugify((appConfig && (appConfig.slug || appConfig.id || appConfig.tenGiai)) || 'giai-phong-trao-2026');
              var safeConfig = (typeof sanitizeConfigForCloud === 'function') ? sanitizeConfigForCloud(appConfig) : JSON.parse(JSON.stringify(appConfig));
              if (safeConfig) delete safeConfig.githubToken;

              var filePath = 'tournaments/' + slug + '.json';
              var b64Content = window.btoa(unescape(encodeURIComponent(JSON.stringify(safeConfig, null, 2))));
              var headers = {
                'Accept': 'application/vnd.github+json',
                'Authorization': 'Bearer ' + token,
                'Content-Type': 'application/json',
                'X-GitHub-Api-Version': '2022-11-28'
              };

              var existingSha = null;
              var checkRes = await fetch('https://api.github.com/repos/' + repo + '/contents/' + filePath + '?ref=' + encodeURIComponent(branch), { headers: headers });
              if (checkRes.status === 200) {
                var checkData = await checkRes.json();
                existingSha = checkData.sha;
              }
              var putBody = {
                message: 'Auto-sync: ' + ((appConfig.tenGiai || slug).replace(/\r?\n/g, ' ')),
                content: b64Content,
                branch: branch
              };
              if (existingSha) putBody.sha = existingSha;

              var putRes = await fetch('https://api.github.com/repos/' + repo + '/contents/' + filePath, {
                method: 'PUT',
                headers: headers,
                body: JSON.stringify(putBody)
              });
              if (!putRes.ok) return;

              var listPath = 'tournaments/tournaments-list.json';
              var listRes = await fetch('https://api.github.com/repos/' + repo + '/contents/' + listPath + '?ref=' + encodeURIComponent(branch), { headers: headers });
              var listSha = null;
              var currentList = [];
              if (listRes.status === 200) {
                var listJson = await listRes.json();
                listSha = listJson.sha;
                var decoded = decodeURIComponent(escape(window.atob(listJson.content.replace(/\s/g, ''))));
                currentList = JSON.parse(decoded);
              }
              var itemInfo = {
                id: slug,
                slug: slug,
                name: appConfig.tenGiai,
                ngayKhaiMac: appConfig.ngayKhaiMac,
                diaDiem: appConfig.diaDiem,
                updatedAt: new Date().toISOString()
              };
              var idx = currentList.findIndex(function(it) { return it.slug === slug || it.id === slug; });
              if (idx >= 0) currentList.splice(idx, 1);
              currentList.unshift(itemInfo);

              var listB64 = window.btoa(unescape(encodeURIComponent(JSON.stringify(currentList, null, 2))));
              await fetch('https://api.github.com/repos/' + repo + '/contents/' + listPath, {
                method: 'PUT',
                headers: headers,
                body: JSON.stringify({
                  message: 'Auto-sync danh sách giải [tournaments-list.json]',
                  content: listB64,
                  sha: listSha || undefined,
                  branch: branch
                })
              });
              if (notifyOnDone) {
                showToast('☁️ Đã đồng bộ ngay lên Google Drive & GitHub!', 'success');
              }
            } catch (ghErr) {
              console.warn('Auto GitHub sync skipped:', ghErr);
            }
          });
        }, 650);
      }

      function syncAllTargets(notifyToast) {
        var regs = typeof loadRegistrations === 'function' ? loadRegistrations() : [];
        if (typeof pushToGoogleDrive === 'function') {
          pushToGoogleDrive('SYNC_ALL', { config: appConfig, registrations: regs }).then(function(res) {
            if (notifyToast && res && res.mode === 'two_way_v2') {
              showToast('☁️ Đã đồng bộ ngay lên Google Drive (mọi thiết bị tải lại sẽ thấy giống nhau)!', 'success');
            }
          });
        }
        scheduleAutoGitHubSync(false);
      }

      function pullTournamentFromGoogleDrive(silent) {
        var urlInp = document.getElementById('cfgScriptUrl');
        if (urlInp && urlInp.value.trim()) {
          appConfig.scriptUrl = urlInp.value.trim();
          saveAppConfig(appConfig);
        }
        if (!appConfig.scriptUrl) {
          if (!silent) showToast('Chưa có Google Apps Script URL!', 'error');
          return Promise.resolve({ skipped: true });
        }
        if (!silent) showToast('⏳ Đang tải cấu hình & danh sách mới nhất từ Google Drive...', 'info');
        return syncFromGoogleDrive({ force: true }).then(function(res) {
          if (!silent) {
            if (res && res.status === 'connected_v2') {
              if (res.changed) {
                showToast('✅ Đã đồng bộ dữ liệu giải mới nhất từ Google Drive về máy này!', 'success');
              } else {
                showToast('ℹ️ Kết nối 2 chiều OK nhưng Google Drive chưa có bản lưu nào cho giải này. Hãy bấm "Đẩy Toàn Bộ Giải Lên Google Drive"!', 'info');
              }
            } else if (res && res.status === 'legacy_v1') {
              showToast('⚠️ Apps Script hiện đang chạy bản cũ 1 chiều. Hãy dán code mới từ google_apps_script.js rồi Deploy bản mới!', 'error');
            } else {
              showToast('❌ Không thể tải dữ liệu từ Google Drive!', 'error');
            }
          }
          return res;
        });
      }

      function testGoogleSheetConnection() {
        var url = document.getElementById('cfgScriptUrl') ? document.getElementById('cfgScriptUrl').value.trim() : (appConfig.scriptUrl || '');
        if (!url) {
          alert('Vui lòng nhập địa chỉ Google Apps Script Web App URL trước!');
          document.getElementById('cfgScriptUrl').focus();
          return;
        }
        appConfig.scriptUrl = url;
        saveAppConfig(appConfig);

        var testPayload = {
          id: 'TEST-' + Math.floor(100 + Math.random() * 900),
          donVi: 'ĐƠN VỊ KIỂM TRA HỆ THỐNG',
          sportName: 'Kiểm Tra Đồng Bộ',
          truongDoan: 'Ban Tổ Chức',
          sdt: appConfig.hotline || '0984.724.131',
          mauAo: 'Dữ liệu kiểm tra đồng bộ tự động từ BTC Portal',
          time: formatNowVietnam(),
          athletes: [
            { name: 'VĐV Thử Nghiệm 1', yob: '2000', gender: 'Nam', event: 'Đội trưởng', jersey: '10' }
          ]
        };

        pushToGoogleDrive('SUBMIT_REGISTRATION', { record: testPayload })
          .then(function() {
            alert('✅ ĐÃ GỬI LỆNH ĐỒNG BỘ ĐẾN GOOGLE SHEET!\nVui lòng mở trang tính Google Sheet trên Google Drive của bạn để kiểm tra dòng dữ liệu thử nghiệm.');
          })
          .catch(function(err) {
            alert('❌ Lỗi khi gửi đến Google Script: ' + err.message);
          });
      }

      function loadAdminTournamentList() {
        var dd = document.getElementById('adminTournamentsDropdown');
        if (!dd) return;

        fetch('tournaments/tournaments-list.json')
          .then(function(res) {
            if (res.ok) return res.json();
            return [];
          })
          .then(function(list) {
            dd.innerHTML = '<option value="">-- Danh sách giải đấu (' + list.length + ') --</option>';
            list.forEach(function(item) {
              var opt = document.createElement('option');
              opt.value = item.slug || item.id;
              opt.textContent = (item.slug === (appConfig.slug || appConfig.id) ? '✓ ' : '') + item.name;
              dd.appendChild(opt);
            });
            if (appConfig.slug || appConfig.id) {
              dd.value = appConfig.slug || appConfig.id;
            }
          })
          .catch(function() {
            // Offline fallback
          });
      }

      function switchTournamentFromDropdown(slug) {
        if (!slug) return;
        if (slug === (appConfig.slug || appConfig.id)) return;
        openUxConfirmDialog({
          icon: '🔄',
          title: 'Chuyển Sang Giải Đấu Khác',
          desc: 'Bạn muốn chuyển trang sang cấu hình và xem giải "' + slug + '"?',
          confirmLabel: 'Chuyển giải ngay',
          onConfirm: function() {
            var targetUrl = window.location.origin + window.location.pathname + '?giai=' + encodeURIComponent(slug);
            window.location.href = targetUrl;
          }
        });
      }

      function saveDriveConfig() {
        appConfig.scriptUrl = document.getElementById('cfgScriptUrl').value.trim();
        saveAppConfig(appConfig);
        if (typeof syncFromGoogleDrive === 'function') {
          syncFromGoogleDrive({ force: false }).then(function(res) {
            if (res && res.status === 'connected_v2') {
              showToast('✅ Đã lưu URL & kết nối thành công đồng bộ 2 chiều Google Drive!', 'success');
            } else if (res && res.status === 'legacy_v1') {
              showToast('Đã lưu URL! Apps Script hiện ở bản cũ 1 chiều — hãy cập nhật mã google_apps_script.js bản v2 để bật đồng bộ 2 chiều.', 'info');
            } else {
              showToast('Đã lưu URL Google Drive!', 'success');
            }
          });
        } else {
          alert('Đã lưu cấu hình kết nối Google Drive thành công!');
        }
      }

      function renderAdminSportsTable() {
        var tbody = document.getElementById('adminSportsTableBody');
        tbody.innerHTML = '';

        appConfig.sports.forEach(function(s, idx) {
          var tr = document.createElement('tr');
          tr.className = 'hover:bg-zinc-50';

          var autoAssets = detectSportAssets(s.name);
          var iconCode = s.iconCode || autoAssets.iconCode;

          var statusBadge = '';
          if (s.status === 'OPEN') {
            statusBadge = `<button onclick="toggleSportStatus('${s.id}')" class="px-2 py-0.5 rounded-full text-[11px] font-medium transition-colors cursor-pointer bg-emerald-50 text-emerald-700 border border-emerald-200">🟢 Đang mở</button>`;
          } else if (s.status === 'IN_PROGRESS') {
            statusBadge = `<button onclick="toggleSportStatus('${s.id}')" class="px-2 py-0.5 rounded-full text-[11px] font-medium transition-colors cursor-pointer bg-rose-50 text-rose-700 border border-rose-200">🔴 Đang thi đấu</button>`;
          } else {
            statusBadge = `<button onclick="toggleSportStatus('${s.id}')" class="px-2 py-0.5 rounded-full text-[11px] font-medium transition-colors cursor-pointer bg-zinc-200 text-zinc-600">🔒 Đang khóa</button>`;
          }

          tr.innerHTML = `
            <td class="p-2.5 text-center font-bold text-zinc-400">${idx + 1}</td>
            <td class="p-2.5 font-semibold text-zinc-900 flex items-center gap-2.5">
              <div class="w-11 h-8 rounded-[6px] overflow-hidden bg-zinc-800 border border-zinc-300 flex-shrink-0 shadow-2xs">
                <img src="${s.customPhoto || autoAssets.photo}" alt="${s.name}" class="w-full h-full object-cover" onerror="this.onerror=null;this.src='assets/images/sport_athletics_running_1796096428898.jpg';" />
              </div>
              <div class="min-w-0">
                <span class="block truncate">${s.name}</span>
                <span class="text-[10px] text-zinc-400 font-normal">${s.customPhoto ? '🖼️ Ảnh tải lên' : '✨ Ảnh tự động'}</span>
              </div>
            </td>
            <td class="p-2.5 text-zinc-600">${s.cat}</td>
            <td class="p-2.5 font-mono text-[11px] text-zinc-500">${s.schema}</td>
            <td class="p-2.5 font-mono font-semibold">${s.minVdv} – ${s.maxVdv}</td>
            <td class="p-2.5 font-mono font-semibold text-orange-600">${s.quota || 16} đội</td>
            <td class="p-2.5">${statusBadge}</td>
            <td class="p-2.5 text-center space-x-1">
              <button onclick="openSportEditModal('${s.id}')" class="px-2 py-1 rounded-[6px] bg-zinc-100 hover:bg-zinc-200 text-zinc-700 font-medium cursor-pointer">Sửa</button>
              <button onclick="deleteSport('${s.id}')" class="px-2 py-1 rounded-[6px] bg-red-50 hover:bg-red-100 text-red-600 font-medium cursor-pointer">Xóa</button>
            </td>
          `;
          tbody.appendChild(tr);
        });
        if (typeof window.renderBarChart === 'function') window.renderBarChart();
        if (typeof window.renderDonutChart === 'function') window.renderDonutChart();
      }

      function toggleSportStatus(sportId) {
        var s = appConfig.sports.find(function(item) { return item.id === sportId; });
        if (s) {
          // Cycle: OPEN -> IN_PROGRESS -> LOCKED -> OPEN
          if (s.status === 'OPEN') s.status = 'IN_PROGRESS';
          else if (s.status === 'IN_PROGRESS') s.status = 'LOCKED';
          else s.status = 'OPEN';

          saveAppConfig(appConfig);
          renderAdminSportsTable();
          renderSportsGrid(currentCategory);
          updateTopStats();
          renderOngoingShowcase();
          if (typeof renderBarChart === 'function') renderBarChart();
          if (typeof renderDonutChart === 'function') renderDonutChart();
          if (typeof syncAllTargets === 'function') syncAllTargets(false);
        }
      }

      function deleteSport(sportId) {
        var idx = appConfig.sports.findIndex(function(s) { return s.id === sportId; });
        if (idx === -1) return;
        var backupSport = appConfig.sports[idx];
        appConfig.sports = appConfig.sports.filter(function(s) { return s.id !== sportId; });
        saveAppConfig(appConfig);
        renderAdminSportsTable();
        renderSportsGrid(currentCategory);
        updateTopStats();
        renderOngoingShowcase();
        if (typeof renderBarChart === 'function') renderBarChart();
        if (typeof renderDonutChart === 'function') renderDonutChart();
        if (typeof syncAllTargets === 'function') syncAllTargets(false);
        triggerUndoToast('Đã xóa môn "' + backupSport.name + '"', function() {
          appConfig.sports.splice(idx, 0, backupSport);
          saveAppConfig(appConfig);
          renderAdminSportsTable();
          renderSportsGrid(currentCategory);
          updateTopStats();
          renderOngoingShowcase();
          if (typeof renderBarChart === 'function') renderBarChart();
          if (typeof renderDonutChart === 'function') renderDonutChart();
          if (typeof syncAllTargets === 'function') syncAllTargets(false);
          showToast('Đã khôi phục môn "' + backupSport.name + '"', 'success');
        });
      }

      function handleSportNameInput(val) {
        var assets = detectSportAssets(val);
        var iconCodeSelect = document.getElementById('editSportIconCode');
        var catSelect = document.getElementById('editSportCat');
        if (iconCodeSelect) iconCodeSelect.value = assets.iconCode;
        if (catSelect) catSelect.value = assets.cat;

        var imgEl = document.getElementById('editSportImgPreview');
        var customPhoto = document.getElementById('editSportCustomPhoto').value.trim();
        if (imgEl) imgEl.src = customPhoto || assets.photo;

        var iconPreviewEl = document.getElementById('editSportIconPreview');
        if (iconPreviewEl) iconPreviewEl.innerHTML = SPORT_VECTOR_ICONS[assets.iconCode] || SPORT_VECTOR_ICONS.SOCCER;
        var photoNameEl = document.getElementById('editSportPhotoName');
        if (photoNameEl) photoNameEl.textContent = customPhoto ? 'Ảnh tùy chỉnh đã chọn' : 'Tự động khớp: ' + (val || 'Chưa đặt tên');
      }

      function uploadSportPhotoFile(input) {
        if (!input.files || !input.files[0]) return;
        var file = input.files[0];
        compressImageFile(file, 900, 600, 0.85, function(dataUrl) {
          document.getElementById('editSportCustomPhoto').value = dataUrl;
          var imgEl = document.getElementById('editSportImgPreview');
          if (imgEl) imgEl.src = dataUrl;
          var photoNameEl = document.getElementById('editSportPhotoName');
          if (photoNameEl) photoNameEl.textContent = '🖼️ Ảnh tải từ máy tính (' + file.name + ')';
        });
      }

      function handleSportCustomPhotoInput(val) {
        var imgEl = document.getElementById('editSportImgPreview');
        var photoNameEl = document.getElementById('editSportPhotoName');
        if (val && val.trim()) {
          if (imgEl) imgEl.src = val.trim();
          if (photoNameEl) photoNameEl.textContent = '🔗 Ảnh tùy chỉnh (URL)';
        } else {
          var name = document.getElementById('editSportName').value;
          var assets = detectSportAssets(name);
          if (imgEl) imgEl.src = assets.photo;
          if (photoNameEl) photoNameEl.textContent = '✨ Ảnh tự động theo tên môn';
        }
      }

      function resetSportToDefaultPhoto() {
        document.getElementById('editSportCustomPhoto').value = '';
        var name = document.getElementById('editSportName').value;
        var assets = detectSportAssets(name);
        var imgEl = document.getElementById('editSportImgPreview');
        if (imgEl) imgEl.src = assets.photo;
        var photoNameEl = document.getElementById('editSportPhotoName');
        if (photoNameEl) photoNameEl.textContent = '✨ Đã khôi phục ảnh tự động theo môn';
      }

      function openSportEditModal(sportId) {
        document.getElementById('presetSportSelect').value = '';
        if (sportId) {
          var s = appConfig.sports.find(function(item) { return item.id === sportId; });
          if (!s) return;
          document.getElementById('sportEditModalTitle').textContent = 'Chỉnh Sửa Môn: ' + s.name;
          document.getElementById('editSportId').value = s.id;
          document.getElementById('editSportName').value = s.name;
          document.getElementById('editSportCustomPhoto').value = s.customPhoto || '';
          document.getElementById('editSportIconCode').value = s.iconCode || 'SOCCER';
          document.getElementById('editSportCat').value = s.cat || 'BONG';
          document.getElementById('editSportSchema').value = s.schema || 'FOOTBALL';
          document.getElementById('editSportStatus').value = s.status || 'OPEN';
          document.getElementById('editSportMinVdv').value = s.minVdv || 1;
          document.getElementById('editSportMaxVdv').value = s.maxVdv || 14;
          document.getElementById('editSportQuota').value = s.quota || 16;
          document.getElementById('editSportDesc').value = s.desc || '';

          var autoAssets = detectSportAssets(s.name);
          var imgEl = document.getElementById('editSportImgPreview');
          if (imgEl) imgEl.src = s.customPhoto || autoAssets.photo;
          var iconPreviewEl = document.getElementById('editSportIconPreview');
          if (iconPreviewEl) iconPreviewEl.innerHTML = SPORT_VECTOR_ICONS[s.iconCode || autoAssets.iconCode] || SPORT_VECTOR_ICONS.SOCCER;
          var photoNameEl = document.getElementById('editSportPhotoName');
          if (photoNameEl) photoNameEl.textContent = s.customPhoto ? '🖼️ Ảnh tùy chỉnh đã lưu' : '✨ Ảnh tự động theo tên môn';
        } else {
          document.getElementById('sportEditModalTitle').textContent = 'Thêm Môn Thi Đấu Mới';
          document.getElementById('editSportId').value = '';
          document.getElementById('editSportName').value = '';
          document.getElementById('editSportCustomPhoto').value = '';
          document.getElementById('editSportIconCode').value = 'SOCCER';
          document.getElementById('editSportCat').value = 'BONG';
          document.getElementById('editSportSchema').value = 'FOOTBALL';
          document.getElementById('editSportStatus').value = 'OPEN';
          document.getElementById('editSportMinVdv').value = 7;
          document.getElementById('editSportMaxVdv').value = 14;
          document.getElementById('editSportQuota').value = 16;
          document.getElementById('editSportDesc').value = '';

          handleSportNameInput('');
        }
        document.getElementById('sportEditModal').classList.remove('hidden');
      }

      function closeSportEditModal() {
        document.getElementById('sportEditModal').classList.add('hidden');
      }

      function applySportPreset(presetKey) {
        if (!presetKey || !SPORT_PRESETS[presetKey]) return;
        var p = SPORT_PRESETS[presetKey];
        document.getElementById('editSportName').value = p.name;
        document.getElementById('editSportIconCode').value = p.iconCode;
        document.getElementById('editSportCat').value = p.cat;
        document.getElementById('editSportSchema').value = p.schema;
        document.getElementById('editSportMinVdv').value = p.minVdv;
        document.getElementById('editSportMaxVdv').value = p.maxVdv;
        document.getElementById('editSportQuota').value = p.quota;
        document.getElementById('editSportDesc').value = p.desc;

        handleSportNameInput(p.name);
      }

      function saveSportConfigItem() {
        var id = document.getElementById('editSportId').value;
        var name = document.getElementById('editSportName').value.trim();
        if (!name) {
          alert('Vui lòng nhập tên môn!');
          return;
        }

        var customPhoto = document.getElementById('editSportCustomPhoto').value.trim();
        var iconCode = document.getElementById('editSportIconCode').value;
        var cat = document.getElementById('editSportCat').value;
        var schema = document.getElementById('editSportSchema').value;
        var status = document.getElementById('editSportStatus').value;
        var minVdv = parseInt(document.getElementById('editSportMinVdv').value, 10) || 1;
        var maxVdv = parseInt(document.getElementById('editSportMaxVdv').value, 10) || 14;
        var quota = parseInt(document.getElementById('editSportQuota').value, 10) || 16;
        var desc = document.getElementById('editSportDesc').value.trim();

        if (id) {
          var s = appConfig.sports.find(function(item) { return item.id === id; });
          if (s) {
            s.name = name;
            s.customPhoto = customPhoto;
            s.iconCode = iconCode;
            s.cat = cat;
            s.schema = schema;
            s.status = status;
            s.minVdv = minVdv;
            s.maxVdv = maxVdv;
            s.quota = quota;
            s.desc = desc;
          }
        } else {
          var newId = 'SPORT_' + Date.now();
          appConfig.sports.push({
            id: newId,
            name: name,
            customPhoto: customPhoto,
            iconCode: iconCode,
            cat: cat,
            schema: schema,
            status: status,
            minVdv: minVdv,
            maxVdv: maxVdv,
            quota: quota,
            desc: desc
          });
        }

        saveAppConfig(appConfig);
        closeSportEditModal();
        renderAdminSportsTable();
        renderSportsGrid(currentCategory);
        updateTopStats();
        renderOngoingShowcase();
        if (typeof renderBarChart === 'function') renderBarChart();
        if (typeof renderDonutChart === 'function') renderDonutChart();
        if (typeof syncAllTargets === 'function') syncAllTargets(false);
      }

      // ---------------------------------------------------------
      // DUYỆT HỒ SƠ ĐĂNG KÝ (WORKFLOW TƯƠNG TỰ THETHAO.THANHDOANDONGNAI.COM)
      // ---------------------------------------------------------
      var currentAdminRegFilter = 'ALL';

      function filterAdminRegStatus(status) {
        currentAdminRegFilter = status;
        var filterBtns = ['ALL', 'PENDING', 'APPROVED', 'REJECTED'];
        filterBtns.forEach(function(b) {
          var btn = document.getElementById('filterRegBtn_' + b);
          if (btn) {
            if (b === status) {
              btn.className = 'px-2.5 py-1 rounded-[6px] bg-white font-semibold text-zinc-900 shadow-subtle';
            } else {
              btn.className = 'px-2.5 py-1 rounded-[6px] text-zinc-600 hover:text-zinc-900 font-medium';
            }
          }
        });
        renderAdminDataTable();
      }

      function renderAdminDataTable() {
        var tbody = document.getElementById('adminDataTableBody');
        if (!tbody) return;
        tbody.innerHTML = '';
        var regs = loadRegistrations();

        // Update statistics
        var countPending = 0;
        var countApproved = 0;
        var countRejected = 0;

        regs.forEach(function(r) {
          var st = r.status || 'PENDING';
          if (st === 'PENDING') countPending++;
          else if (st === 'APPROVED') countApproved++;
          else if (st === 'REJECTED') countRejected++;
        });

        if (document.getElementById('statRegTotal')) document.getElementById('statRegTotal').textContent = regs.length;
        if (document.getElementById('statRegPending')) document.getElementById('statRegPending').textContent = countPending;
        if (document.getElementById('statRegApproved')) document.getElementById('statRegApproved').textContent = countApproved;
        if (document.getElementById('statRegRejected')) document.getElementById('statRegRejected').textContent = countRejected;
        if (document.getElementById('adminPendingCountBadge')) document.getElementById('adminPendingCountBadge').textContent = countPending;

        var filtered = regs;
        if (currentAdminRegFilter !== 'ALL') {
          filtered = regs.filter(function(r) {
            var st = r.status || 'PENDING';
            return st === currentAdminRegFilter;
          });
        }

        if (filtered.length === 0) {
          tbody.innerHTML = `<tr><td colspan="8" class="p-4 text-center text-zinc-400">Không có hồ sơ nào trong mục này.</td></tr>`;
          return;
        }

        filtered.forEach(function(r) {
          var st = r.status || 'PENDING';
          var statusBadge = '';
          if (st === 'PENDING') {
            statusBadge = `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-amber-50 text-amber-700 border border-amber-200">⏳ Chờ duyệt</span>`;
          } else if (st === 'APPROVED') {
            statusBadge = `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">✓ Đã duyệt</span>`;
          } else {
            statusBadge = `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-rose-50 text-rose-700 border border-rose-200" title="${r.rejectReason || ''}">✕ Từ chối</span>`;
          }

          var tr = document.createElement('tr');
          tr.className = 'hover:bg-zinc-50';
          tr.innerHTML = `
            <td class="p-2.5 font-mono font-semibold text-orange-600">${r.code}</td>
            <td class="p-2.5 font-semibold text-zinc-800">${r.sportName}</td>
            <td class="p-2.5">${r.donVi}</td>
            <td class="p-2.5">${r.truongDoan}</td>
            <td class="p-2.5 font-mono">${r.sdt}</td>
            <td class="p-2.5 text-center font-mono font-semibold">${r.athletes ? r.athletes.length : 0}</td>
            <td class="p-2.5">${statusBadge}</td>
            <td class="p-2.5 text-center space-x-1 whitespace-nowrap">
              ${st === 'PENDING' ? `
                <button onclick="approveRegistration('${r.code}')" class="px-2 py-1 rounded-[6px] bg-emerald-600 hover:bg-emerald-700 text-white font-semibold cursor-pointer text-[11px]">Duyệt</button>
                <button onclick="rejectRegistrationPrompt('${r.code}')" class="px-2 py-1 rounded-[6px] bg-amber-100 hover:bg-amber-200 text-amber-800 font-semibold cursor-pointer text-[11px]">Từ chối</button>
              ` : (st === 'APPROVED' ? `
                <button onclick="unapproveRegistration('${r.code}')" class="px-2 py-1 rounded-[6px] bg-zinc-200 hover:bg-zinc-300 text-zinc-700 font-medium cursor-pointer text-[11px]">Hủy duyệt</button>
              ` : `
                <button onclick="approveRegistration('${r.code}')" class="px-2 py-1 rounded-[6px] bg-emerald-600 hover:bg-emerald-700 text-white font-semibold cursor-pointer text-[11px]">Duyệt lại</button>
              `)}
              <button onclick="viewReceiptFromLookup('${r.code}'); closeAdminModal();" class="px-2 py-1 rounded-[6px] bg-zinc-100 hover:bg-zinc-200 text-zinc-700 font-medium cursor-pointer text-[11px]">Xem</button>
              <button onclick="deleteRegistration('${r.code}')" class="px-2 py-1 rounded-[6px] bg-red-50 hover:bg-red-100 text-red-600 font-medium cursor-pointer text-[11px]">Xóa</button>
            </td>
          `;
          tbody.appendChild(tr);
        });
        if (typeof window.applyAdminPagination === 'function') window.applyAdminPagination();
        if (typeof window.renderBarChart === 'function') window.renderBarChart();
        if (typeof window.renderDonutChart === 'function') window.renderDonutChart();
      }

      function approveRegistration(code) {
        var regs = loadRegistrations();
        var r = regs.find(function(item) { return item.code === code; });
        if (r) {
          r.status = 'APPROVED';
          saveRegistrations(regs);
          renderAdminDataTable();
          updateTopStats();
          if (typeof renderBarChart === 'function') renderBarChart();
          if (typeof renderDonutChart === 'function') renderDonutChart();
          if (typeof pushToGoogleDrive === 'function') pushToGoogleDrive('UPDATE_STATUS', { code: code, status: 'APPROVED', record: r });
          showToast('Đã duyệt hồ sơ ' + code + '!', 'success');
        }
      }

      function unapproveRegistration(code) {
        var regs = loadRegistrations();
        var r = regs.find(function(item) { return item.code === code; });
        if (r) {
          r.status = 'PENDING';
          saveRegistrations(regs);
          renderAdminDataTable();
          updateTopStats();
          if (typeof pushToGoogleDrive === 'function') pushToGoogleDrive('UPDATE_STATUS', { code: code, status: 'PENDING', record: r });
        }
      }

      function rejectRegistrationPrompt(code) {
        openUxPromptDialog({
          icon: '📝',
          title: 'Từ Chối / Yêu Cầu Bổ Sung Hồ Sơ',
          desc: 'Mã hồ sơ: ' + code,
          label: 'Lý do từ chối hoặc yêu cầu chỉnh sửa:',
          defaultValue: 'Hồ sơ chưa đủ độ tuổi quy định hoặc thiếu bản sao CCCD/GKS',
          submitLabel: 'Xác Nhận Từ Chối',
          onSubmit: function(reason) {
            var regs = loadRegistrations();
            var r = regs.find(function(item) { return item.code === code; });
            if (r) {
              r.status = 'REJECTED';
              r.rejectReason = (reason || '').trim();
              saveRegistrations(regs);
              renderAdminDataTable();
              updateTopStats();
              if (typeof renderBarChart === 'function') renderBarChart();
              if (typeof renderDonutChart === 'function') renderDonutChart();
              if (typeof pushToGoogleDrive === 'function') pushToGoogleDrive('UPDATE_STATUS', { code: code, status: 'REJECTED', rejectReason: r.rejectReason, record: r });
              showToast('Đã ghi nhận từ chối hồ sơ ' + code, 'info');
            }
          }
        });
      }

      function deleteRegistration(code) {
        var regs = loadRegistrations();
        var idx = regs.findIndex(function(r) { return r.code === code; });
        if (idx === -1) return;
        var backupReg = regs[idx];
        regs = regs.filter(function(r) { return r.code !== code; });
        saveRegistrations(regs);
        renderAdminDataTable();
        updateTopStats();
        renderSportsGrid(currentCategory);
        if (typeof renderBarChart === 'function') renderBarChart();
        if (typeof renderDonutChart === 'function') renderDonutChart();
        if (typeof pushToGoogleDrive === 'function') pushToGoogleDrive('UPDATE_STATUS', { code: code, deleted: true });
        triggerUndoToast('Đã xóa hồ sơ ' + code + ' (' + backupReg.donVi + ')', function() {
          var cur = loadRegistrations();
          cur.splice(idx, 0, backupReg);
          saveRegistrations(cur);
          renderAdminDataTable();
          updateTopStats();
          renderSportsGrid(currentCategory);
          if (typeof renderBarChart === 'function') renderBarChart();
          if (typeof renderDonutChart === 'function') renderDonutChart();
          if (typeof pushToGoogleDrive === 'function') pushToGoogleDrive('SUBMIT_REGISTRATION', { record: backupReg });
          showToast('Đã hoàn tác hồ sơ ' + code, 'success');
        });
      }

      function exportRegistrationsToCSV() {
        var regs = loadRegistrations();
        if (regs.length === 0) {
          alert('Chưa có dữ liệu để xuất file Excel!');
          return;
        }

        var csvContent = '\uFEFF';
        csvContent += 'Mã Hồ Sơ,Môn Thi Đấu,Đơn Vị,Trưởng Đoàn,Số ĐT,Màu Áo,Thời Gian Nộp,Trạng Thái,STT VĐV,Họ Tên VĐV,Năm Sinh,Giới Tính,CCCD,Nội Dung/Vị Trí\n';

        regs.forEach(function(r) {
          if (r.athletes && r.athletes.length > 0) {
            r.athletes.forEach(function(a, idx) {
              var line = [
                `"${r.code}"`,
                `"${r.sportName}"`,
                `"${r.donVi}"`,
                `"${r.truongDoan}"`,
                `"${r.sdt}"`,
                `"${r.mauAo || ''}"`,
                `"${r.time}"`,
                `"${r.status || 'PENDING'}"`,
                idx + 1,
                `"${a.name}"`,
                `"${a.yob}"`,
                `"${a.gender}"`,
                `"${a.cccd || ''}"`,
                `"${a.roleOrEvent || a.role || ''}"`
              ].join(',');
              csvContent += line + '\n';
            });
          }
        });

        var blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        var link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.setAttribute('download', `Danh_Sach_Dang_Ky_The_Thao_${Date.now()}.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }

      // ---------------------------------------------------------
      // SƠ ĐỒ & LỊCH THI ĐẤU (BRACKET GIỐNG 100% THETHAO.THANHDOANDONGNAI.COM)
      // ---------------------------------------------------------
      var activeScheduleCluster = 'Sân 1';

      function renderScheduleVenueTabs() {
        var container = document.getElementById('schedClusterButtonsContainer');
        if (!container) return;
        container.innerHTML = '';

        if (!appConfig.scheduleData) appConfig.scheduleData = {};
        var venues = Object.keys(appConfig.scheduleData);
        if (venues.length === 0) {
          venues = ['Sân 1'];
        }

        if (!venues.includes(activeScheduleCluster)) {
          activeScheduleCluster = venues[0];
        }

        venues.forEach(function(v) {
          var btn = document.createElement('button');
          btn.type = 'button';
          btn.onclick = function() { switchScheduleCluster(v); };
          if (v === activeScheduleCluster) {
            btn.className = 'px-3 py-1 rounded-[6px] bg-[#06301a] text-[#8be33a] font-bold shadow-subtle border border-[#8be33a]/30 cursor-pointer whitespace-nowrap text-xs';
          } else {
            btn.className = 'px-3 py-1 rounded-[6px] text-zinc-300 hover:text-white font-medium cursor-pointer whitespace-nowrap text-xs';
          }
          btn.textContent = v;
          container.appendChild(btn);
        });
      }

      function openScheduleModal(sportIdOrCluster) {
        if (!appConfig.scheduleData) appConfig.scheduleData = {};
        var venues = Object.keys(appConfig.scheduleData);
        if (venues.length === 0) {
          if (DEFAULT_CONFIG.scheduleData && DEFAULT_CONFIG.scheduleData['Sân 1']) {
            appConfig.scheduleData['Sân 1'] = JSON.parse(JSON.stringify(DEFAULT_CONFIG.scheduleData['Sân 1']));
          } else {
            appConfig.scheduleData['Sân 1'] = { clusterName: 'Sân 1', groups: {} };
          }
          venues = ['Sân 1'];
        }

        if (sportIdOrCluster && appConfig.scheduleData[sportIdOrCluster]) {
          activeScheduleCluster = sportIdOrCluster;
        } else if (!venues.includes(activeScheduleCluster)) {
          activeScheduleCluster = venues[0];
        }

        renderScheduleVenueTabs();
        switchScheduleCluster(activeScheduleCluster);
        document.getElementById('scheduleModal').classList.remove('hidden');
      }

      function closeScheduleModal() {
        document.getElementById('scheduleModal').classList.add('hidden');
      }

      function switchScheduleCluster(clusterKey) {
        activeScheduleCluster = clusterKey;
        var container = document.getElementById('schedClusterButtonsContainer');
        if (container) {
          var btns = container.querySelectorAll('button');
          btns.forEach(function(btn) {
            if (btn.textContent.trim() === clusterKey) {
              btn.className = 'px-3 py-1 rounded-[6px] bg-[#06301a] text-[#8be33a] font-bold shadow-subtle border border-[#8be33a]/30 cursor-pointer whitespace-nowrap text-xs';
            } else {
              btn.className = 'px-3 py-1 rounded-[6px] text-zinc-300 hover:text-white font-medium cursor-pointer whitespace-nowrap text-xs';
            }
          });
        }

        var titleEl = document.getElementById('scheduleModalMainTitle');
        if (titleEl) titleEl.textContent = 'Sơ đồ thi đấu - ' + clusterKey;

        renderScheduleDiagram(clusterKey);
      }

      // =========================================================
      // NÂNG CẤP HỆ THỐNG LỊCH THI ĐẤU & PHÂN BẢNG TOURNAMENT VN
      // (1 SÂN 1 BẢNG, TÍNH GIỜ TỰ ĐỘNG, ĐÁ ĐỒNG THỜI, LÊN LỊCH TRƯỚC,
      //  TỰ ĐIỀU CHỈNH TRẬN ĐẤU, ĐỔI THỨ TỰ, XUẤT FILE PDF CHUẨN BAN HÀNH)
      // =========================================================

      function renderTournamentBranchSvg(clusterKey, data, isPdfMode) {
        var d = data || {};
        var bk1 = d.semiFinal1 || { time: '08:00', venue: clusterKey, teams: 'Nhất Bảng A — Nhì Bảng B', score: '' };
        var bk2 = d.semiFinal2 || { time: '09:15', venue: clusterKey, teams: 'Nhất Bảng B — Nhì Bảng A', score: '' };
        var third = d.thirdPlace || { time: '14:00', venue: clusterKey, teams: 'Thua Bán kết 1 — Thua Bán kết 2', score: '' };
        var fin = d.finals || { time: '15:30', venue: clusterKey, qualified: 'Thắng Bán kết 1 • Thắng Bán kết 2', score: '' };

        var bk1Time = bk1.time ? (bk1.time.includes('•') ? bk1.time.split('•')[1].trim() : bk1.time) : '08:00';
        var bk2Time = bk2.time ? (bk2.time.includes('•') ? bk2.time.split('•')[1].trim() : bk2.time) : '09:15';
        var thirdTime = third.time ? (third.time.includes('•') ? third.time.split('•')[1].trim() : third.time) : '14:00';
        var finTime = fin.time ? (fin.time.includes('•') ? fin.time.split('•')[1].trim() : fin.time) : '15:30';

        if (isPdfMode) {
          var bk1ScorePdf = bk1.score ? `<div style="margin-top:4px;padding:2px 6px;background:#dcfce7;color:#06301a;border:1px solid #16a34a;font-weight:700;text-align:center;font-size:11.5pt;">Tỷ số: ${bk1.score}</div>` : '';
          var bk2ScorePdf = bk2.score ? `<div style="margin-top:4px;padding:2px 6px;background:#dcfce7;color:#06301a;border:1px solid #16a34a;font-weight:700;text-align:center;font-size:11.5pt;">Tỷ số: ${bk2.score}</div>` : '';
          var thirdScorePdf = third.score ? `<div style="margin-top:4px;padding:2px 6px;background:#fde68a;color:#78350f;border:1px solid #d97706;font-weight:700;text-align:center;font-size:11.5pt;">Tỷ số: ${third.score}</div>` : '';
          var finScorePdf = fin.score ? `<div style="margin-top:4px;padding:2px 6px;background:#fbbf24;color:#06301a;border:1px solid #f59e0b;font-weight:700;text-align:center;font-size:12pt;">Tỷ số: ${fin.score}</div>` : '';

          return `
            <div class="nd30-bracket-wrap">
              <div class="nd30-bracket-table">
                <!-- CỘT 1: CẶP ĐẤU VÒNG BẢNG -->
                <div class="nd30-bracket-col" style="width:27%;">
                  <div class="nd30-bk-box">
                    <div style="font-weight:700;font-size:11pt;color:#06301a;border-bottom:1px solid #cbd5e1;padding-bottom:2px;margin-bottom:4px;text-transform:uppercase;">Cặp đấu 1 (BK 1)</div>
                    <div style="padding:2px 0;font-weight:700;">1. Nhất Bảng A <span style="float:right;color:#047857;">(1A)</span></div>
                    <div style="padding:2px 0;font-weight:700;border-top:1px dashed #cbd5e1;">2. Nhì Bảng B <span style="float:right;color:#475569;">(2B)</span></div>
                  </div>
                  <div class="nd30-bk-box" style="margin-bottom:0;">
                    <div style="font-weight:700;font-size:11pt;color:#06301a;border-bottom:1px solid #cbd5e1;padding-bottom:2px;margin-bottom:4px;text-transform:uppercase;">Cặp đấu 2 (BK 2)</div>
                    <div style="padding:2px 0;font-weight:700;">1. Nhất Bảng B <span style="float:right;color:#047857;">(1B)</span></div>
                    <div style="padding:2px 0;font-weight:700;border-top:1px dashed #cbd5e1;">2. Nhì Bảng A <span style="float:right;color:#475569;">(2A)</span></div>
                  </div>
                </div>

                <!-- NHÁNH NỐI 1 -->
                <div class="nd30-bracket-col" style="width:26px;text-align:center;">
                  <svg width="26" height="190" viewBox="0 0 26 190" fill="none" xmlns="http://www.w3.org/2000/svg" style="display:block;margin:0 auto;">
                    <path d="M 0 36 H 13 V 52 H 26" stroke="#06301a" stroke-width="2" fill="none"/>
                    <path d="M 0 68 H 13 V 52" stroke="#06301a" stroke-width="2" fill="none"/>
                    <path d="M 0 124 H 13 V 140 H 26" stroke="#06301a" stroke-width="2" fill="none"/>
                    <path d="M 0 156 H 13 V 140" stroke="#06301a" stroke-width="2" fill="none"/>
                  </svg>
                </div>

                <!-- CỘT 2: BÁN KẾT -->
                <div class="nd30-bracket-col" style="width:31%;">
                  <div class="nd30-bk-box-semi">
                    <div style="font-weight:700;color:#06301a;border-bottom:1px solid #cbd5e1;padding-bottom:3px;margin-bottom:4px;">
                      <span>BÁN KẾT 1</span>
                      <span style="float:right;font-weight:700;">${bk1Time}</span>
                    </div>
                    <div style="font-weight:700;color:#000000;">${bk1.teams || 'Nhất Bảng A — Nhì Bảng B'}</div>
                    <div style="font-size:11pt;color:#334155;margin-top:2px;">Địa điểm: ${bk1.venue || clusterKey}</div>
                    ${bk1ScorePdf}
                  </div>

                  <div class="nd30-bk-box-semi" style="margin-bottom:0;">
                    <div style="font-weight:700;color:#06301a;border-bottom:1px solid #cbd5e1;padding-bottom:3px;margin-bottom:4px;">
                      <span>BÁN KẾT 2</span>
                      <span style="float:right;font-weight:700;">${bk2Time}</span>
                    </div>
                    <div style="font-weight:700;color:#000000;">${bk2.teams || 'Nhất Bảng B — Nhì Bảng A'}</div>
                    <div style="font-size:11pt;color:#334155;margin-top:2px;">Địa điểm: ${bk2.venue || clusterKey}</div>
                    ${bk2ScorePdf}
                  </div>
                </div>

                <!-- NHÁNH NỐI 2 -->
                <div class="nd30-bracket-col" style="width:28px;text-align:center;">
                  <svg width="28" height="200" viewBox="0 0 28 200" fill="none" xmlns="http://www.w3.org/2000/svg" style="display:block;margin:0 auto;">
                    <path d="M 0 46 H 14 V 72 H 28" stroke="#06301a" stroke-width="2.2" fill="none"/>
                    <path d="M 0 138 H 14 V 72" stroke="#06301a" stroke-width="2.2" fill="none"/>
                    <path d="M 14 72 V 164 H 28" stroke="#b45309" stroke-width="2" stroke-dasharray="4 3" fill="none"/>
                  </svg>
                </div>

                <!-- CỘT 3: CHUNG KẾT & TRANH HẠNG BA -->
                <div class="nd30-bracket-col" style="width:33%;">
                  <div class="nd30-bk-box-final">
                    <div style="font-weight:700;color:#fde047;border-bottom:1px solid rgba(139,227,58,0.4);padding-bottom:3px;margin-bottom:4px;">
                      <span>CHUNG KẾT (CÚP VÀNG)</span>
                      <span style="float:right;color:#8be33a;">${finTime}</span>
                    </div>
                    <div style="font-weight:700;text-align:center;color:#ffffff;padding:2px 0;">
                      <div>Thắng Bán Kết 1</div>
                      <div style="color:#8be33a;font-size:11pt;">— TRANH CÚP —</div>
                      <div>Thắng Bán Kết 2</div>
                    </div>
                    <div style="font-size:11pt;color:#e2e8f0;text-align:center;margin-top:2px;">Địa điểm: ${fin.venue || clusterKey}</div>
                    ${finScorePdf}
                  </div>

                  <div class="nd30-bk-box-third">
                    <div style="font-weight:700;color:#9a3412;border-bottom:1px solid #fcd34d;padding-bottom:3px;margin-bottom:4px;">
                      <span>TRANH HẠNG BA</span>
                      <span style="float:right;color:#334155;">${thirdTime}</span>
                    </div>
                    <div style="font-weight:700;text-align:center;color:#000000;">Thua BK 1 — Thua BK 2</div>
                    <div style="font-size:11pt;color:#334155;text-align:center;margin-top:2px;">Địa điểm: ${third.venue || clusterKey}</div>
                    ${thirdScorePdf}
                  </div>
                </div>
              </div>
            </div>
          `;
        }

        var bk1ScoreBadge = bk1.score ? `<div class="mt-1 px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 font-mono font-black text-[10px] text-center border border-emerald-300">⚡ Tỷ số: ${bk1.score}</div>` : '';
        var bk2ScoreBadge = bk2.score ? `<div class="mt-1 px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 font-mono font-black text-[10px] text-center border border-emerald-300">⚡ Tỷ số: ${bk2.score}</div>` : '';
        var thirdScoreBadge = third.score ? `<div class="mt-1 px-1.5 py-0.5 rounded bg-amber-200 text-amber-900 font-mono font-black text-[10px] text-center border border-amber-300">⚡ Tỷ số: ${third.score}</div>` : '';
        var finScoreBadge = fin.score ? `<div class="mt-1 px-2 py-0.5 rounded bg-amber-400 text-[#06301a] font-mono font-black text-xs text-center border border-amber-500 shadow-xs">⚡ Tỷ số: ${fin.score}</div>` : '';

        return `
          <div class="tournament-bracket-tree overflow-x-auto p-4 bg-gradient-to-br from-zinc-50 to-white rounded-[10px] border border-zinc-200">
            <div class="flex items-center gap-2 sm:gap-4 min-w-[580px] justify-between">
              <!-- CỘT 1: HẠT GIỐNG ĐẦU BẢNG VÀO BÁN KẾT -->
              <div class="w-40 space-y-6 flex-shrink-0">
                <div class="space-y-1">
                  <div class="text-[9px] font-black uppercase tracking-wider text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 flex items-center justify-between">
                    <span>CẶP ĐẤU 1</span>
                    <span>BÁN KẾT 1</span>
                  </div>
                  <div class="p-1.5 rounded-[6px] bg-white border border-zinc-300 shadow-2xs flex items-center justify-between text-xs font-bold text-zinc-900">
                    <span class="truncate">Nhất Bảng A</span>
                    <span class="text-[10px] px-1 py-0.5 rounded bg-emerald-100 text-emerald-800 font-mono">1A</span>
                  </div>
                  <div class="p-1.5 rounded-[6px] bg-white border border-zinc-300 shadow-2xs flex items-center justify-between text-xs font-bold text-zinc-900">
                    <span class="truncate">Nhì Bảng B</span>
                    <span class="text-[10px] px-1 py-0.5 rounded bg-zinc-100 text-zinc-700 font-mono">2B</span>
                  </div>
                </div>

                <div class="space-y-1">
                  <div class="text-[9px] font-black uppercase tracking-wider text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 flex items-center justify-between">
                    <span>CẶP ĐẤU 2</span>
                    <span>BÁN KẾT 2</span>
                  </div>
                  <div class="p-1.5 rounded-[6px] bg-white border border-zinc-300 shadow-2xs flex items-center justify-between text-xs font-bold text-zinc-900">
                    <span class="truncate">Nhất Bảng B</span>
                    <span class="text-[10px] px-1 py-0.5 rounded bg-emerald-100 text-emerald-800 font-mono">1B</span>
                  </div>
                  <div class="p-1.5 rounded-[6px] bg-white border border-zinc-300 shadow-2xs flex items-center justify-between text-xs font-bold text-zinc-900">
                    <span class="truncate">Nhì Bảng A</span>
                    <span class="text-[10px] px-1 py-0.5 rounded bg-zinc-100 text-zinc-700 font-mono">2A</span>
                  </div>
                </div>
              </div>

              <!-- ĐƯỜNG NHÁNH NỐI 1 (CẶP ĐẤU ➔ BÁN KẾT) -->
              <div class="w-8 flex flex-col justify-around h-52 flex-shrink-0">
                <svg class="w-8 h-20 text-emerald-700" width="32" height="80" fill="none" stroke="#047857" stroke-width="2" viewBox="0 0 32 80">
                  <path d="M 0 16 H 16 V 40 H 32" stroke-linecap="round" stroke-linejoin="round" />
                  <path d="M 0 64 H 16 V 40" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
                <svg class="w-8 h-20 text-emerald-700" width="32" height="80" fill="none" stroke="#047857" stroke-width="2" viewBox="0 0 32 80">
                  <path d="M 0 16 H 16 V 40 H 32" stroke-linecap="round" stroke-linejoin="round" />
                  <path d="M 0 64 H 16 V 40" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
              </div>

              <!-- CỘT 2: TRẬN BÁN KẾT -->
              <div class="w-44 space-y-6 flex-shrink-0">
                <div class="p-2 rounded-[8px] bg-white border-2 border-emerald-600 shadow-sm space-y-1">
                  <div class="flex items-center justify-between text-[10px] font-bold border-b border-zinc-100 pb-0.5">
                    <span class="text-emerald-800 font-black">⚡ BÁN KẾT 1</span>
                    <span class="font-mono text-zinc-600">${bk1Time}</span>
                  </div>
                  <div class="text-xs font-bold text-zinc-900 truncate">${bk1.teams || 'Nhất A — Nhì B'}</div>
                  <div class="text-[9px] text-zinc-400 truncate">📍 ${bk1.venue || clusterKey}</div>
                  ${bk1ScoreBadge}
                </div>

                <div class="p-2 rounded-[8px] bg-white border-2 border-emerald-600 shadow-sm space-y-1">
                  <div class="flex items-center justify-between text-[10px] font-bold border-b border-zinc-100 pb-0.5">
                    <span class="text-emerald-800 font-black">⚡ BÁN KẾT 2</span>
                    <span class="font-mono text-zinc-600">${bk2Time}</span>
                  </div>
                  <div class="text-xs font-bold text-zinc-900 truncate">${bk2.teams || 'Nhất B — Nhì A'}</div>
                  <div class="text-[9px] text-zinc-400 truncate">📍 ${bk2.venue || clusterKey}</div>
                  ${bk2ScoreBadge}
                </div>
              </div>

              <!-- ĐƯỜNG NHÁNH NỐI 2 (BÁN KẾT ➔ CHUNG KẾT & TRANH HẠNG BA) -->
              <div class="w-10 flex items-center justify-center h-56 flex-shrink-0">
                <svg class="w-10 h-56 text-[#06301a]" width="40" height="224" fill="none" stroke="#06301a" stroke-width="2.5" viewBox="0 0 40 224">
                  <path d="M 0 46 H 20 V 84 H 40" stroke-linecap="round" stroke-linejoin="round" />
                  <path d="M 0 150 H 20 V 84" stroke-linecap="round" stroke-linejoin="round" />
                  <path d="M 20 84 V 196 H 40" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="3 3" stroke="#d97706" />
                </svg>
              </div>

              <!-- CỘT 3: VÒNG CHUNG KẾT & TRANH HẠNG BA -->
              <div class="w-48 space-y-3 flex-shrink-0">
                <!-- Chung kết -->
                <div class="p-2.5 rounded-[10px] bg-[#06301a] text-white border-2 border-amber-400 shadow-md space-y-1">
                  <div class="flex items-center justify-between text-[10px] font-black border-b border-[#8be33a]/30 pb-0.5 text-amber-400">
                    <span class="flex items-center gap-1">👑 CHUNG KẾT</span>
                    <span class="font-mono text-[#8be33a] font-bold text-[10px]">${finTime}</span>
                  </div>
                  <div class="text-xs font-black text-white text-center py-0.5 leading-tight">
                    <span>Thắng Bán Kết 1</span>
                    <div class="text-[#8be33a] font-mono text-[9px] my-0.5">— TRANH CÚP —</div>
                    <span>Thắng Bán Kết 2</span>
                  </div>
                  <div class="text-[9px] text-zinc-300 truncate text-center">📍 ${fin.venue || clusterKey}</div>
                  ${finScoreBadge}
                </div>

                <!-- Tranh Hạng Ba -->
                <div class="p-2 rounded-[8px] bg-amber-50 border border-amber-300 shadow-2xs space-y-0.5">
                  <div class="flex items-center justify-between text-[10px] font-bold text-amber-900 border-b border-amber-200 pb-0.5">
                    <span>🥉 TRANH HẠNG BA</span>
                    <span class="font-mono text-zinc-600">${thirdTime}</span>
                  </div>
                  <div class="text-xs font-bold text-zinc-800 text-center py-0.5 truncate">
                    <span>Thua BK 1</span> <span class="text-amber-700 font-mono text-[9px]">vs</span> <span>Thua BK 2</span>
                  </div>
                  <div class="text-[9px] text-zinc-500 truncate text-center">📍 ${third.venue || clusterKey}</div>
                  ${thirdScoreBadge}
                </div>
              </div>
            </div>
          </div>
        `;
      }

      function generateRoundRobinFixtures(teams, defaultVenue) {
        if (!teams || teams.length < 2) return [];
        var list = teams.slice();
        var isOdd = list.length % 2 !== 0;
        if (isOdd) list.push({ name: 'BYE' });
        var n = list.length;
        var rounds = n - 1;
        var half = n / 2;
        var matches = [];
        var matchIdx = 1;

        for (var r = 0; r < rounds; r++) {
          for (var i = 0; i < half; i++) {
            var t1 = list[i];
            var t2 = list[n - 1 - i];
            if (t1.name !== 'BYE' && t2.name !== 'BYE') {
              matches.push({
                id: 'M' + matchIdx++,
                round: r + 1,
                time: '',
                team1: t1.name,
                team2: t2.name,
                score: '',
                venue: defaultVenue || 'Sân 1',
                status: 'SCHEDULED'
              });
            }
          }
          list = [list[0]].concat([list[list.length - 1]], list.slice(1, list.length - 1));
        }
        return matches;
      }

      function calculateSequentialTimes(startTimeStr, matchDurationMin, breakDurationMin, count) {
        var times = [];
        var parts = (startTimeStr || '07:30').split(':');
        var startH = parseInt(parts[0], 10) || 7;
        var startM = parseInt(parts[1], 10) || 30;
        var currentTotalMin = startH * 60 + startM;
        var step = (parseInt(matchDurationMin, 10) || 40) + (parseInt(breakDurationMin, 10) || 10);

        for (var i = 0; i < count; i++) {
          var cur = currentTotalMin + i * step;
          var h = Math.floor(cur / 60) % 24;
          var m = cur % 60;
          var hStr = (h < 10 ? '0' : '') + h;
          var mStr = (m < 10 ? '0' : '') + m;
          times.push(hStr + ':' + mStr);
        }
        return times;
      }

      function swapMatchTeamsRow(clusterKey, groupKey, idx) {
        saveScheduleConfigFromAdmin(true);
        var data = appConfig.scheduleData[clusterKey];
        if (!data || !data.groups || !data.groups[groupKey] || !data.groups[groupKey].matches) return;
        var m = data.groups[groupKey].matches[idx];
        if (!m) return;
        var temp = m.team1;
        m.team1 = m.team2;
        m.team2 = temp;
        saveAppConfig(appConfig);
        loadAdminScheduleEditor(clusterKey);
        renderOngoingShowcase();
      }

      function moveMatchRow(clusterKey, groupKey, fromIdx, direction) {
        saveScheduleConfigFromAdmin(true);
        var data = appConfig.scheduleData[clusterKey];
        if (!data || !data.groups || !data.groups[groupKey] || !data.groups[groupKey].matches) return;
        var matches = data.groups[groupKey].matches;
        var toIdx = fromIdx + direction;
        if (toIdx < 0 || toIdx >= matches.length) return;
        var item = matches.splice(fromIdx, 1)[0];
        matches.splice(toIdx, 0, item);
        saveAppConfig(appConfig);
        loadAdminScheduleEditor(clusterKey);
        renderOngoingShowcase();
      }

      function openBatchTeamsDrawModal() {
        var modal = document.getElementById('batchTeamsDrawModal');
        if (modal) {
          modal.classList.remove('hidden');
          var txt = document.getElementById('batchTeamsDrawText');
          if (txt) txt.focus();
        }
      }

      function closeBatchTeamsDrawModal() {
        var modal = document.getElementById('batchTeamsDrawModal');
        if (modal) modal.classList.add('hidden');
      }

      function processBatchTeamsDraw() {
        var txtEl = document.getElementById('batchTeamsDrawText');
        var raw = txtEl ? txtEl.value.trim() : '';
        if (!raw) {
          alert('Vui lòng dán danh sách các đội tham gia (mỗi dòng 1 đội)!');
          return;
        }

        var lines = raw.split(/\r?\n/).map(function(l) { return l.trim(); }).filter(function(l) { return l.length > 0; });
        if (lines.length < 2) {
          alert('Cần ít nhất 2 đội để thực hiện bốc thăm chia bảng!');
          return;
        }

        var groupsCount = parseInt(document.getElementById('batchTeamsDrawGroupsCount').value, 10) || 1;
        var startTime = document.getElementById('batchTeamsDrawStartTime') ? document.getElementById('batchTeamsDrawStartTime').value.trim() || '07:30' : '07:30';
        var duration = parseInt(document.getElementById('batchTeamsDrawMatchDuration').value, 10) || 40;
        var breakMin = parseInt(document.getElementById('batchTeamsDrawBreakDuration').value, 10) || 10;

        var clSelect = document.getElementById('adminScheduleClusterSelect');
        var venueKey = clSelect ? clSelect.value : 'Sân 1';

        var shuffled = lines.slice().sort(function() { return 0.5 - Math.random(); });

        if (!appConfig.scheduleData) appConfig.scheduleData = {};
        if (!appConfig.scheduleData[venueKey]) appConfig.scheduleData[venueKey] = { groups: {} };

        var data = appConfig.scheduleData[venueKey];
        data.clusterName = venueKey;
        data.groupsCount = groupsCount;
        data.groups = {};

        var groupLetters = ['A', 'B', 'C', 'D', 'E', 'F'];
        for (var gIdx = 0; gIdx < groupsCount; gIdx++) {
          var gKey = groupLetters[gIdx] || ('G' + (gIdx + 1));
          data.groups[gKey] = {
            title: 'Bảng ' + gKey,
            matchCount: '0 trận',
            teams: [],
            matches: []
          };
        }

        shuffled.forEach(function(teamName, idx) {
          var targetGIndex = idx % groupsCount;
          var gKey = groupLetters[targetGIndex];
          var teamSeq = Math.floor(idx / groupsCount) + 1;
          data.groups[gKey].teams.push({
            stt: String(teamSeq),
            code: gKey + teamSeq,
            name: teamName,
            points: '0đ'
          });
        });

        Object.keys(data.groups).forEach(function(gKey) {
          var grp = data.groups[gKey];
          var fixtures = generateRoundRobinFixtures(grp.teams, venueKey);
          var times = calculateSequentialTimes(startTime, duration, breakMin, fixtures.length);
          fixtures.forEach(function(m, idx) {
            m.time = times[idx] || startTime;
            m.venue = venueKey;
          });
          grp.matches = fixtures;
          grp.matchCount = fixtures.length + ' trận';
        });

        saveAppConfig(appConfig);
        loadAdminScheduleEditor(venueKey);
        renderOngoingShowcase();
        closeBatchTeamsDrawModal();
        alert('🎉 BỐC THĂM & XẾP LỊCH THÀNH CÔNG!\n- Đã chia ' + lines.length + ' đội vào ' + groupsCount + ' bảng trên ' + venueKey + '.\n- Đã tự động tạo các cặp đấu và tính giờ thi đấu từ ' + startTime + '.');
      }

      function populatePlaceholderTeams(groupKey, count) {
        var clSelect = document.getElementById('adminScheduleClusterSelect');
        var venueKey = clSelect ? clSelect.value : 'Sân 1';
        if (!appConfig.scheduleData || !appConfig.scheduleData[venueKey]) return;
        var data = appConfig.scheduleData[venueKey];
        if (!data.groups) data.groups = {};
        if (!data.groups[groupKey]) data.groups[groupKey] = { title: 'Bảng ' + groupKey, teams: [], matches: [] };

        var grp = data.groups[groupKey];
        grp.teams = [];
        var num = parseInt(count, 10) || 3;
        for (var i = 1; i <= num; i++) {
          grp.teams.push({
            stt: String(i),
            code: (function() {
              var tEl = document.getElementById('admin_grp_title_' + groupKey);
              var pfx = groupKey;
              if (tEl && tEl.value) {
                var m = tEl.value.trim().match(/([A-Za-z0-9]+)$/);
                if (m) pfx = m[1].toUpperCase();
              }
              return pfx + i;
            })(),
            name: (function() {
              var tEl = document.getElementById('admin_grp_title_' + groupKey);
              var pfx = groupKey;
              if (tEl && tEl.value) {
                var m = tEl.value.trim().match(/([A-Za-z0-9]+)$/);
                if (m) pfx = m[1].toUpperCase();
              }
              return 'Đội ' + pfx + i;
            })(),
            points: '0đ'
          });
        }

        var startInput = document.getElementById('grp_start_am_' + groupKey);
        var durInput = document.getElementById('grp_dur_' + groupKey);
        var brkInput = document.getElementById('grp_break_' + groupKey);

        var startTime = startInput ? startInput.value.trim() : '07:30';
        var duration = durInput ? parseInt(durInput.value, 10) || 40 : 40;
        var breakMin = brkInput ? parseInt(brkInput.value, 10) || 10 : 10;

        var fixtures = generateRoundRobinFixtures(grp.teams, venueKey);
        var times = calculateSequentialTimes(startTime, duration, breakMin, fixtures.length);
        fixtures.forEach(function(m, idx) {
          m.time = times[idx] || startTime;
          m.venue = venueKey;
        });

        grp.matches = fixtures;
        grp.matchCount = fixtures.length + ' trận';

        saveAppConfig(appConfig);
        loadAdminScheduleEditor(venueKey);
        if (typeof autoCalculateGroupMatchTimes === 'function') {
          autoCalculateGroupMatchTimes(venueKey, groupKey, true);
        }
        renderOngoingShowcase();
      }

      function autoDrawPlaceholderTeams() {
        var clSelect = document.getElementById('adminScheduleClusterSelect');
        var venueKey = clSelect ? clSelect.value : 'Sân 1';

        openUxConfirmDialog({
          icon: '⚽',
          title: 'Tạo Đội Mẫu & Lên Lịch Cho ' + venueKey,
          desc: 'Hệ thống sẽ tạo 1 bảng gồm 3 đội hạt giống và xếp sẵn các trận đấu vòng tròn từ 07:30.',
          confirmLabel: 'Tạo Bảng & Lịch Ngay',
          onConfirm: function() { runSeedDemoScheduleGroups(venueKey); }
        });
      }
      function runSeedDemoScheduleGroups(venueKey) {

        var grpKey = venueKey === 'Sân 2' ? 'B' : (venueKey === 'Sân 3' ? 'C' : 'A');
        if (!appConfig.scheduleData) appConfig.scheduleData = {};
        if (!appConfig.scheduleData[venueKey]) appConfig.scheduleData[venueKey] = { groups: {} };

        var data = appConfig.scheduleData[venueKey];
        data.clusterName = venueKey;
        data.groupsCount = 1;
        data.groups = {};

        data.groups[grpKey] = {
          title: 'Bảng ' + grpKey,
          matchCount: '3 trận',
          teams: [
            { stt: '1', code: grpKey + '1', name: 'Đội ' + grpKey + '1', points: '0đ' },
            { stt: '2', code: grpKey + '2', name: 'Đội ' + grpKey + '2', points: '0đ' },
            { stt: '3', code: grpKey + '3', name: 'Đội ' + grpKey + '3', points: '0đ' }
          ]
        };

        var fixtures = generateRoundRobinFixtures(data.groups[grpKey].teams, venueKey);
        var times = calculateSequentialTimes('07:30', 40, 10, fixtures.length);
        fixtures.forEach(function(m, idx) {
          m.time = times[idx] || '07:30';
          m.venue = venueKey;
        });
        data.groups[grpKey].matches = fixtures;

        saveAppConfig(appConfig);
        loadAdminScheduleEditor(venueKey);
        renderOngoingShowcase();
        alert('✅ ĐÃ TẠO XONG LỊCH THI ĐẤU MẪU CHO ' + venueKey + '!\n- 1 Bảng (' + data.groups[grpKey].title + ') gồm 3 đội.\n- 3 trận đấu bắt đầu lúc 07:30, mỗi trận 40p, nghỉ 10p.\n- Khi các đơn vị nộp danh sách, bạn chỉ cần sửa tên đội hoặc bấm bốc thăm lại.');
      }

      function autoGenerateGroupFixtures(clusterKey, groupKey) {
        if (!appConfig.scheduleData || !appConfig.scheduleData[clusterKey]) return;
        var data = appConfig.scheduleData[clusterKey];
        if (!data.groups || !data.groups[groupKey]) return;

        var grp = data.groups[groupKey];
        var teams = grp.teams || [];
        if (teams.length < 2) {
          alert('Bảng ' + groupKey + ' cần ít nhất 2 đội để tạo lịch thi đấu!');
          return;
        }

        var startInput = document.getElementById('grp_start_' + groupKey);
        var durInput = document.getElementById('grp_dur_' + groupKey);
        var brkInput = document.getElementById('grp_break_' + groupKey);

        var startTime = startInput ? startInput.value.trim() : '07:30';
        var duration = durInput ? parseInt(durInput.value, 10) || 40 : 40;
        var breakMin = brkInput ? parseInt(brkInput.value, 10) || 10 : 10;

        var fixtures = generateRoundRobinFixtures(teams, clusterKey);
        var times = calculateSequentialTimes(startTime, duration, breakMin, fixtures.length);
        fixtures.forEach(function(m, idx) {
          m.time = times[idx] || startTime;
          m.venue = clusterKey;
        });

        grp.matches = fixtures;
        grp.matchCount = fixtures.length + ' trận';

        saveAppConfig(appConfig);
        loadAdminScheduleEditor(clusterKey);
        renderOngoingShowcase();
        alert('⚡ ĐÃ XẾP LỊCH VÒNG TRÒN VÀ TÍNH GIỜ CHO BẢNG ' + groupKey + ' THÀNH CÔNG (' + fixtures.length + ' trận)!');
      }

      function calculateSessionTimes(startAm, matchesAm, startPm, duration, breakMin, totalMatches) {
        var times = [];
        var parseTime = function(tStr) {
          if (!tStr || !tStr.includes(':')) return { h: 7, m: 30 };
          var parts = tStr.split(':');
          return { h: parseInt(parts[0], 10) || 0, m: parseInt(parts[1], 10) || 0 };
        };
        var fmtTime = function(totalM) {
          var h = Math.floor(totalM / 60) % 24;
          var m = totalM % 60;
          return (h < 10 ? '0' + h : h) + ':' + (m < 10 ? '0' + m : m);
        };

        var am = parseTime(startAm || '07:30');
        var curAm = am.h * 60 + am.m;

        var pm = parseTime(startPm || '14:00');
        var curPm = pm.h * 60 + pm.m;

        var mAm = parseInt(matchesAm, 10);
        if (isNaN(mAm) || mAm <= 0) mAm = Math.ceil(totalMatches / 2) || 3;

        for (var i = 0; i < totalMatches; i++) {
          if (i < mAm) {
            times.push(fmtTime(curAm));
            curAm += duration + breakMin;
          } else {
            times.push(fmtTime(curPm));
            curPm += duration + breakMin;
          }
        }
        return times;
      }

      function attachScheduleAutoSaveListener() {
        var container = document.getElementById('adminTab_TAB_SCHEDULE');
        if (!container || container.__autoSaveAttached) return;
        container.__autoSaveAttached = true;

        var scheduleDebounceTimer = null;
        function triggerAutoSave() {
          var statusEl = document.getElementById('schedAutoSaveStatus');
          if (statusEl) {
            statusEl.innerHTML = '<span class="text-amber-600 font-semibold flex items-center gap-1">⏳ Đang nhập liệu... (tự lưu sau 3s)</span>';
          }
          clearTimeout(scheduleDebounceTimer);
          scheduleDebounceTimer = setTimeout(function() {
            saveScheduleConfigFromAdmin(true);
            if (statusEl) {
              var nowStr = new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
              statusEl.innerHTML = '<span class="text-emerald-700 font-bold flex items-center gap-1">✅ Đã tự động lưu (' + nowStr + ')</span>';
            }
          }, 3000);
        }

        container.addEventListener('input', triggerAutoSave);
        container.addEventListener('change', triggerAutoSave);
      }

      function autoCalculateGroupMatchTimes(clusterKey, groupKey, silent) {
        if (!appConfig.scheduleData || !appConfig.scheduleData[clusterKey]) return;
        var data = appConfig.scheduleData[clusterKey];
        if (!data.groups || !data.groups[groupKey]) return;

        var grp = data.groups[groupKey];
        var matches = grp.matches || [];

        // Đếm số trận thực tế trong bảng đang hiển thị
        var rowCount = 0;
        for (var i = 0; i < 60; i++) {
          if (document.getElementById('m_time_' + groupKey + '_' + i)) rowCount++;
          else break;
        }
        var totalMatches = rowCount > 0 ? rowCount : (matches.length || 0);
        if (totalMatches === 0) {
          if (!silent) alert('Bảng ' + groupKey + ' chưa có trận đấu nào để tính giờ!');
          return;
        }

        var startAmInput = document.getElementById('grp_start_am_' + groupKey);
        var matchesAmInput = document.getElementById('grp_matches_am_' + groupKey);
        var startPmInput = document.getElementById('grp_start_pm_' + groupKey);
        var durInput = document.getElementById('grp_dur_' + groupKey);
        var brkInput = document.getElementById('grp_break_' + groupKey);

        var startAm = startAmInput ? startAmInput.value.trim() : '07:30';
        var matchesAm = matchesAmInput ? parseInt(matchesAmInput.value, 10) || 3 : 3;
        var startPm = startPmInput ? startPmInput.value.trim() : '14:00';
        var duration = durInput ? parseInt(durInput.value, 10) || 40 : 40;
        var breakMin = brkInput ? parseInt(brkInput.value, 10) || 10 : 10;

        var times = calculateSessionTimes(startAm, matchesAm, startPm, duration, breakMin, totalMatches);

        // Cập nhật trực tiếp giá trị vào input trên DOM (KHÔNG tải lại bảng để tránh mất dữ liệu đã nhập!)
        for (var idx = 0; idx < totalMatches; idx++) {
          var tEl = document.getElementById('m_time_' + groupKey + '_' + idx);
          if (tEl && times[idx]) {
            tEl.value = times[idx];
          }
        }

        // Lưu cấu hình giờ vào bộ nhớ
        grp.timeConfig = {
          startAm: startAm,
          matchesAm: matchesAm,
          startPm: startPm,
          duration: duration,
          breakMin: breakMin
        };

        // Tự động lưu ngầm toàn bộ dữ liệu đang nhập trên giao diện
        saveScheduleConfigFromAdmin(true);

        var autoStatus = document.getElementById('schedAutoSaveStatus');
        if (autoStatus) {
          autoStatus.innerHTML = '<span class="text-emerald-700 font-bold">⚡ Đã tự động chia giờ: sáng ' + startAm + ' (' + matchesAm + ' trận), chiều ' + startPm + ' cho Bảng ' + groupKey + '!</span>';
        }
        if (!silent) {
          alert('⚡ ĐÃ TỰ ĐỘNG PHÂN BỔ GIỜ THI ĐẤU BẢNG ' + groupKey + ':\n• Buổi sáng: ' + startAm + ' (tối đa ' + matchesAm + ' trận)\n• Buổi chiều: ' + startPm + '\n• Mỗi trận ' + duration + ' phút, nghỉ ' + breakMin + ' phút.');
        }
      }

      function addCustomGroupMatch(clusterKey, groupKey) {
        if (!appConfig.scheduleData || !appConfig.scheduleData[clusterKey]) return;
        var data = appConfig.scheduleData[clusterKey];
        if (!data.groups || !data.groups[groupKey]) return;

        var grp = data.groups[groupKey];
        if (!grp.matches) grp.matches = [];

        var t1 = (grp.teams && grp.teams[0]) ? grp.teams[0].name : 'Đội 1';
        var t2 = (grp.teams && grp.teams[1]) ? grp.teams[1].name : 'Đội 2';

        grp.matches.push({
          id: 'M' + (grp.matches.length + 1),
          time: '07:30',
          team1: t1,
          team2: t2,
          score: '',
          venue: clusterKey,
          status: 'SCHEDULED'
        });
        grp.matchCount = grp.matches.length + ' trận';

        saveAppConfig(appConfig);
        loadAdminScheduleEditor(clusterKey);
      }

      function deleteGroupMatch(clusterKey, groupKey, matchIdx) {
        if (!appConfig.scheduleData || !appConfig.scheduleData[clusterKey]) return;
        var data = appConfig.scheduleData[clusterKey];
        if (!data.groups || !data.groups[groupKey] || !data.groups[groupKey].matches) return;

        data.groups[groupKey].matches.splice(matchIdx, 1);
        data.groups[groupKey].matchCount = data.groups[groupKey].matches.length + ' trận';

        saveAppConfig(appConfig);
        loadAdminScheduleEditor(clusterKey);
        renderOngoingShowcase();
      }

      // ---------------------------------------------------------
      // IN & TẢI FILE PDF LỊCH THI ĐẤU & SƠ ĐỒ NHÁNH ĐẤU CHUẨN BAN HÀNH
      // ---------------------------------------------------------
      function openSchedulePrintModal(clusterKey) {
        var adminSel = document.getElementById('adminScheduleClusterSelect');
        var adminModalEl = document.getElementById('adminModal');
        var isAdminOpen = adminModalEl && !adminModalEl.classList.contains('hidden');
        var cKey = clusterKey || (isAdminOpen && adminSel ? adminSel.value : '') || activeScheduleCluster || 'Sân 1';
        window._currentPdfClusterKey = cKey;

        var modal = document.getElementById('schedulePrintModal');
        var area = document.getElementById('schedulePrintArea');
        if (!modal || !area) return;

        var data = (appConfig.scheduleData && appConfig.scheduleData[cKey]) ? appConfig.scheduleData[cKey] : (DEFAULT_CONFIG.scheduleData && DEFAULT_CONFIG.scheduleData[cKey] ? DEFAULT_CONFIG.scheduleData[cKey] : {});
        var groups = data.groups || {};
        var groupKeys = Object.keys(groups);
        if (groupKeys.length === 0) groupKeys = ['A'];

        // 1. Group Standings Tables (Chữ to rõ ràng chuẩn NĐ30, full width nếu 1 bảng)
        var groupStandingsHtml = groupKeys.map(function(k) {
          var grp = groups[k] || { title: 'Bảng ' + k, teams: [] };
          var rows = (grp.teams || []).map(function(t, idx) {
            return `
              <tr>
                <td style="text-align:center;font-weight:700;">${idx + 1}</td>
                <td style="text-align:center;font-weight:700;">${t.code || (k + (idx + 1))}</td>
                <td style="font-weight:700;">${t.name}</td>
                <td style="text-align:center;font-weight:700;color:#06301a;">${t.points || '0đ'}</td>
              </tr>
            `;
          }).join('');

          return `
            <div class="nd30-group-col">
              <div class="nd30-group-card">
                <div class="nd30-group-head">
                  <span style="text-transform:uppercase;">${grp.title || 'Bảng ' + k} (${cKey})</span>
                  <span class="nd30-group-head-count">${(grp.teams || []).length} đội tham gia</span>
                </div>
                <table class="nd30-table">
                  <thead>
                    <tr>
                      <th style="width:48px;">STT</th>
                      <th style="width:72px;">Mã đội</th>
                      <th style="text-align:left;">Tên đội bóng / Đơn vị</th>
                      <th style="width:84px;">Điểm số</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${rows || '<tr><td colspan="4" style="text-align:center;font-style:italic;color:#64748b;">Chưa có danh sách đội</td></tr>'}
                  </tbody>
                </table>
              </div>
            </div>
          `;
        }).join('');
        var groupGridClass = groupKeys.length > 1 ? 'nd30-groups-grid two-cols' : 'nd30-groups-grid';

        // 2. Matches Table
        var allMatches = [];
        groupKeys.forEach(function(k) {
          var grp = groups[k];
          if (grp && grp.matches) {
            grp.matches.forEach(function(m) {
              allMatches.push({
                stage: grp.title || ('Bảng ' + k),
                time: m.time || '07:30',
                team1: m.team1,
                team2: m.team2,
                score: m.score || '',
                venue: m.venue || cKey
              });
            });
          }
        });

        // Add Knockout matches (Bán Kết 1, Bán Kết 2, Tranh Hạng Ba, Chung Kết)
        if (data.semiFinal1 && data.semiFinal1.teams) {
          allMatches.push({
            stage: 'Bán Kết 1',
            time: data.semiFinal1.time || '08:00',
            team1: data.semiFinal1.teams.split('—')[0] ? data.semiFinal1.teams.split('—')[0].trim() : (data.semiFinal1.teams.split('-')[0] ? data.semiFinal1.teams.split('-')[0].trim() : 'Nhất Bảng A'),
            team2: data.semiFinal1.teams.split('—')[1] ? data.semiFinal1.teams.split('—')[1].trim() : (data.semiFinal1.teams.split('-')[1] ? data.semiFinal1.teams.split('-')[1].trim() : 'Nhì Bảng B'),
            score: data.semiFinal1.score || '',
            venue: data.semiFinal1.venue || cKey
          });
        }
        if (data.semiFinal2 && data.semiFinal2.teams) {
          allMatches.push({
            stage: 'Bán Kết 2',
            time: data.semiFinal2.time || '09:15',
            team1: data.semiFinal2.teams.split('—')[0] ? data.semiFinal2.teams.split('—')[0].trim() : (data.semiFinal2.teams.split('-')[0] ? data.semiFinal2.teams.split('-')[0].trim() : 'Nhất Bảng B'),
            team2: data.semiFinal2.teams.split('—')[1] ? data.semiFinal2.teams.split('—')[1].trim() : (data.semiFinal2.teams.split('-')[1] ? data.semiFinal2.teams.split('-')[1].trim() : 'Nhì Bảng A'),
            score: data.semiFinal2.score || '',
            venue: data.semiFinal2.venue || cKey
          });
        }
        if (data.thirdPlace && data.thirdPlace.teams) {
          allMatches.push({
            stage: 'Tranh Hạng Ba (HCĐ)',
            time: data.thirdPlace.time || '14:00',
            team1: data.thirdPlace.teams.split('—')[0] ? data.thirdPlace.teams.split('—')[0].trim() : (data.thirdPlace.teams.split('-')[0] ? data.thirdPlace.teams.split('-')[0].trim() : 'Thua Bán kết 1'),
            team2: data.thirdPlace.teams.split('—')[1] ? data.thirdPlace.teams.split('—')[1].trim() : (data.thirdPlace.teams.split('-')[1] ? data.thirdPlace.teams.split('-')[1].trim() : 'Thua Bán kết 2'),
            score: data.thirdPlace.score || '',
            venue: data.thirdPlace.venue || cKey
          });
        }

        // 4. Trận Chung Kết (Tranh Cúp Vàng)
        if (data.finals) {
          var finTeams = data.finals.qualified || 'Thắng Bán kết 1 — Thắng Bán kết 2';
          var finT1 = 'Thắng Bán kết 1';
          var finT2 = 'Thắng Bán kết 2';
          if (finTeams.includes('—')) {
            var parts = finTeams.split('—');
            finT1 = parts[0].trim();
            finT2 = parts[1].trim();
          } else if (finTeams.includes(' - ')) {
            var parts = finTeams.split(' - ');
            finT1 = parts[0].trim();
            finT2 = parts[1].trim();
          } else if (finTeams.includes('•')) {
            var parts = finTeams.split('•');
            finT1 = parts[0].trim();
            finT2 = parts[1].trim();
          }

          allMatches.push({
            stage: 'Chung Kết (Cúp Vàng)',
            time: data.finals.time || '15:30',
            team1: finT1,
            team2: finT2,
            score: data.finals.score || '',
            venue: data.finals.venue || cKey,
            isFinal: true
          });
        }

        var matchRowsHtml = allMatches.map(function(m, idx) {
          var isFinal = m.isFinal;
          var isThird = m.stage.includes('Hạng Ba') || m.stage.includes('Hạng 3');
          var isSemi = m.stage.includes('Bán Kết');
          var rowClass = isFinal ? 'nd30-row-final' : (isThird ? 'nd30-row-third' : (isSemi ? 'nd30-row-semi' : ''));
          var badgeTag = isFinal
            ? '<span class="nd30-badge-final">Tranh Cúp</span>'
            : (isThird ? '<span class="nd30-badge-third">Tranh HCĐ</span>'
            : (isSemi ? '<span class="nd30-badge-semi">Bán Kết</span>'
            : '<span style="color:#334155;font-size:11.5pt;">Chính thức</span>'));

          return `
            <tr class="${rowClass}">
              <td style="text-align:center;font-weight:700;">${idx + 1}</td>
              <td style="text-align:center;font-weight:700;color:#06301a;">${m.time}</td>
              <td style="font-weight:700;">${m.stage}</td>
              <td style="text-align:right;font-weight:700;">${m.team1}</td>
              <td style="text-align:center;font-weight:700;">${m.score || 'vs'}</td>
              <td style="text-align:left;font-weight:700;">${m.team2}</td>
              <td style="text-align:center;">${m.venue}</td>
              <td style="text-align:center;">${badgeTag}</td>
            </tr>
          `;
        }).join('');

        // Reset trạng thái chỉnh sửa về mặc định khi mở modal
        isSchedulePrintEditing = false;
        var btn = document.getElementById('btnTogglePrintEdit');
        if (btn) {
          btn.classList.remove('bg-amber-500', 'hover:bg-amber-600', 'text-zinc-950');
          btn.classList.add('bg-white/10', 'hover:bg-white/20', 'text-white');
          var icon = document.getElementById('iconTogglePrintEdit');
          var text = document.getElementById('textTogglePrintEdit');
          if (icon) icon.innerText = '✏️';
          if (text) text.innerText = 'Chỉnh Sửa Nội Dung';
        }
        area.removeAttribute('contenteditable');
        area.classList.remove('print-edit-active');

        area.innerHTML = `
          <!-- Thanh hướng dẫn khi bật chế độ chỉnh sửa (không xuất vào PDF) -->
          <div id="printEditTipBanner" class="p-3 rounded-[8px] bg-amber-50 border border-amber-300 text-amber-950 text-xs flex items-center justify-between no-print hidden mb-3">
            <div class="flex items-center gap-2">
              <span class="text-base">✏️</span>
              <div>
                <strong class="text-amber-900">Chế độ chỉnh sửa trực tiếp đang BẬT:</strong> Bạn có thể nhấp chuột trực tiếp vào bất kỳ dòng chữ nào bên dưới (tiêu đề, số hiệu công văn, ngày tháng, giờ đấu, tên đội, quy định, chữ ký...) để sửa nhanh trước khi tải file PDF.
              </div>
            </div>
            <span class="text-[10px] text-amber-800 font-bold bg-amber-200/70 px-2 py-0.5 rounded border border-amber-300 uppercase">Chỉ hiện trên màn hình • Không xuất PDF</span>
          </div>

          <div class="nd30-doc">
            <!-- QUỐC HIỆU, TIÊU NGỮ & TÊN CƠ QUAN CHUẨN NGHỊ ĐỊNH 30/2020/NĐ-CP -->
            <div class="nd30-header-grid">
              <div class="nd30-header-left">
                <p class="nd30-org-parent">BAN TỔ CHỨC GIẢI THỂ THAO</p>
                <p class="nd30-org-main">CỤM THI ĐẤU: ${cKey}</p>
                <div class="nd30-org-line"></div>
                <p class="nd30-doc-num">Số: ..... /TB-BTC</p>
              </div>
              <div class="nd30-header-right">
                <p class="nd30-quoc-hieu">CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM</p>
                <p class="nd30-tieu-ngu">Độc lập - Tự do - Hạnh phúc</p>
                <div class="nd30-tieu-ngu-line"></div>
                <p class="nd30-date-line">......, ngày ..... tháng ..... năm 2026</p>
              </div>
            </div>

            <!-- TÊN LOẠI VĂN BẢN & TRÍCH YẾU NỘI DUNG CHUẨN NĐ30 -->
            <div class="nd30-title-block">
              <h2 class="nd30-doc-type">THÔNG BÁO</h2>
              <p class="nd30-doc-sub">LỊCH THI ĐẤU VÀ SƠ ĐỒ NHÁNH ĐẤU CHÍNH THỨC</p>
              <p class="nd30-doc-tourn">${appConfig.tenGiai || 'GIẢI THỂ THAO PHONG TRÀO NĂM 2026'}</p>
              <p class="nd30-doc-meta">Thời gian khai mạc: ${appConfig.ngayKhaiMac || '07h30'} • Địa điểm: ${appConfig.diaDiem || 'Sân vận động trung tâm'} • Cụm sân: ${cKey}</p>
            </div>

            <!-- PHẦN I: DANH SÁCH & BẢNG ĐIỂM -->
            <div class="nd30-section">
              <h4 class="nd30-sec-title">I. DANH SÁCH &amp; BẢNG ĐIỂM CÁC BẢNG ĐẤU (${cKey})</h4>
              <div class="${groupGridClass}">
                ${groupStandingsHtml}
              </div>
            </div>

            <!-- PHẦN II: LỊCH THI ĐẤU CHI TIẾT TỪNG TRẬN -->
            <div class="nd30-section">
              <h4 class="nd30-sec-title">II. LỊCH THI ĐẤU CHI TIẾT TỪNG TRẬN (LỊCH TRÌNH CHÍNH THỨC)</h4>
              <table class="nd30-table">
                <thead>
                  <tr>
                    <th style="width:42px;">Trận</th>
                    <th style="width:92px;">Giờ đấu</th>
                    <th style="width:118px;">Vòng / Bảng</th>
                    <th style="text-align:right;">Đội 1</th>
                    <th style="width:52px;">Tỉ số</th>
                    <th style="text-align:left;">Đội 2</th>
                    <th style="width:76px;">Sân đấu</th>
                    <th style="width:82px;">Ghi chú</th>
                  </tr>
                </thead>
                <tbody>
                  ${matchRowsHtml || '<tr><td colspan="8" style="text-align:center;font-style:italic;color:#64748b;">Chưa có trận đấu nào</td></tr>'}
                </tbody>
              </table>
            </div>

            <!-- PHẦN III: SƠ ĐỒ NHÁNH ĐẤU LOẠI TRỰC TIẾP -->
            <div class="nd30-section">
              <h4 class="nd30-sec-title">III. SƠ ĐỒ NHÁNH ĐẤU LOẠI TRỰC TIẾP (BÁN KẾT, TRANH HẠNG BA &amp; CHUNG KẾT)</h4>
              ${renderTournamentBranchSvg(cKey, data, true)}
            </div>

            <!-- PHẦN IV: LƯU Ý & CHỮ KÝ -->
            <div class="nd30-section" style="margin-bottom:0;">
              <div class="nd30-notes">
                <strong style="display:block;font-weight:700;margin-bottom:4px;text-transform:uppercase;">Lưu ý dành cho các đoàn và vận động viên:</strong>
                <p>1. Các đội bóng phải có mặt trước giờ thi đấu 20 phút để nộp thẻ VĐV và làm thủ tục điểm danh cùng Tổ Trọng Tài.</p>
                <p>2. Trang phục thi đấu phải đúng quy định Điều lệ giải. Mọi khiếu nại phải nộp bằng văn bản trong vòng 15 phút sau khi kết thúc trận.</p>
                <p>3. Tinh thần thi đấu: Đoàn kết - Trung thực - Cao thượng - Đúng luật.</p>
              </div>

              <div class="nd30-sign-grid">
                <div class="nd30-sign-col">
                  <p class="nd30-sign-title">TỔ TRỌNG TÀI ĐIỀU HÀNH</p>
                  <p class="nd30-sign-hint">(Ký và ghi rõ họ tên)</p>
                </div>
                <div class="nd30-sign-col">
                  <p class="nd30-sign-title">TM. BAN TỔ CHỨC GIẢI</p>
                  <p class="nd30-sign-sub">TRƯỞNG BAN</p>
                  <p class="nd30-sign-hint">(Ký tên và đóng dấu)</p>
                </div>
              </div>
            </div>
          </div>
        `;

        modal.classList.remove('hidden');
      }

      var isSchedulePrintEditing = false;

      function toggleSchedulePrintEditMode() {
        var area = document.getElementById('schedulePrintArea');
        var btn = document.getElementById('btnTogglePrintEdit');
        var icon = document.getElementById('iconTogglePrintEdit');
        var text = document.getElementById('textTogglePrintEdit');
        var banner = document.getElementById('printEditTipBanner');
        if (!area || !btn) return;

        isSchedulePrintEditing = !isSchedulePrintEditing;

        if (isSchedulePrintEditing) {
          area.setAttribute('contenteditable', 'true');
          area.classList.add('print-edit-active');
          btn.classList.remove('bg-white/10', 'hover:bg-white/20', 'text-white');
          btn.classList.add('bg-amber-500', 'hover:bg-amber-600', 'text-zinc-950');
          if (icon) icon.innerText = '💾';
          if (text) text.innerText = 'Xong Chỉnh Sửa';
          if (banner) banner.classList.remove('hidden');
        } else {
          area.removeAttribute('contenteditable');
          area.classList.remove('print-edit-active');
          btn.classList.remove('bg-amber-500', 'hover:bg-amber-600', 'text-zinc-950');
          btn.classList.add('bg-white/10', 'hover:bg-white/20', 'text-white');
          if (icon) icon.innerText = '✏️';
          if (text) text.innerText = 'Chỉnh Sửa Nội Dung';
          if (banner) banner.classList.add('hidden');
        }
      }

      function closeSchedulePrintModal() {
        var modal = document.getElementById('schedulePrintModal');
        if (modal) modal.classList.add('hidden');
        var area = document.getElementById('schedulePrintArea');
        if (area) {
          area.removeAttribute('contenteditable');
          area.classList.remove('print-edit-active');
        }
        var btn = document.getElementById('btnTogglePrintEdit');
        if (btn) {
          btn.classList.remove('bg-amber-500', 'hover:bg-amber-600', 'text-zinc-950');
          btn.classList.add('bg-white/10', 'hover:bg-white/20', 'text-white');
          var icon = document.getElementById('iconTogglePrintEdit');
          var text = document.getElementById('textTogglePrintEdit');
          if (icon) icon.innerText = '✏️';
          if (text) text.innerText = 'Chỉnh Sửa Nội Dung';
        }
        isSchedulePrintEditing = false;
        document.body.classList.remove('print-schedule');
      }

      function toSafePdfSlug(str) {
        return String(str || '')
          .normalize('NFD')
          .replace(/[\u0300-\u036f]/g, '')
          .replace(/đ/g, 'd')
          .replace(/Đ/g, 'D')
          .replace(/[^a-zA-Z0-9]+/g, '_')
          .replace(/^_+|_+$/g, '');
      }

      function downloadSchedulePdf() {
        var area = document.getElementById('schedulePrintArea');
        var btn = document.getElementById('btnDownloadPdf');
        if (!area) return;

        var originalBtnHtml = btn ? btn.innerHTML : '';
        if (btn) {
          btn.innerHTML = `
            <svg class="animate-spin w-4 h-4 text-[#06301a]" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path>
            </svg>
            <span>Đang xuất PDF...</span>
          `;
          btn.disabled = true;
        }

        // Tạm thời tắt chế độ chỉnh sửa để bản PDF sạch đẹp không có viền edit
        if (isSchedulePrintEditing && typeof toggleSchedulePrintEditMode === 'function') {
          toggleSchedulePrintEditMode();
        }

        if (typeof html2pdf === 'undefined') {
          alert('Thư viện tạo file PDF chưa tải xong (vui lòng kiểm tra kết nối mạng và tải lại trang)!');
          if (btn) {
            btn.innerHTML = originalBtnHtml;
            btn.disabled = false;
          }
          return;
        }

        var cleanTournTitle = toSafePdfSlug(appConfig.tenGiai || 'Giai_The_Thao').substring(0, 45) || 'Giai_The_Thao';
        var cleanCluster = toSafePdfSlug(window._currentPdfClusterKey || activeScheduleCluster || 'San_1') || 'San_1';
        var fileName = 'Lich_Thi_Dau_' + cleanTournTitle + '_' + cleanCluster + '.pdf';

        // Tạo node nguồn PDF độc lập (không gắn trực tiếp vào body để tránh trùng ID với container của html2pdf)
        var oldStage = document.getElementById('pdfExportStage');
        if (oldStage && oldStage.parentNode) oldStage.parentNode.removeChild(oldStage);

        var exportStage = document.createElement('div');
        exportStage.id = 'pdfExportStage';
        exportStage.style.cssText = 'width:100%;background:#ffffff;color:#000000;padding:0;margin:0;';
        exportStage.innerHTML = area.innerHTML;

        // Xóa banner hướng dẫn chỉnh sửa (.no-print) khỏi bản xuất PDF
        exportStage.querySelectorAll('.no-print').forEach(function(el) {
          if (el.parentNode) el.parentNode.removeChild(el);
        });

        var nd30CssEl = document.getElementById('nd30PrintCssBlock');
        var nd30CssText = nd30CssEl ? nd30CssEl.textContent : '';

        var opt = {
          margin:       [14, 14, 14, 20],
          filename:     fileName,
          image:        { type: 'jpeg', quality: 0.92 },
          pagebreak:    { mode: ['css', 'legacy'] },
          html2canvas:  {
            scale: 1.75,
            useCORS: false,
            allowTaint: false,
            imageTimeout: 1500,
            scrollX: 0,
            scrollY: 0,
            backgroundColor: '#ffffff',
            logging: false,
            ignoreElements: function(el) {
              if (!el || !el.tagName) return false;
              var tag = el.tagName.toUpperCase();
              if (tag === 'SCRIPT' || tag === 'NOSCRIPT' || tag === 'VIDEO' || tag === 'IFRAME' || tag === 'IMG') return true;
              if (el.classList && el.classList.contains('no-print')) return true;
              // Chỉ giữ lại lớp overlay chứa container do html2pdf tự dựng trên body, bỏ qua toàn bộ giao diện nền của trang web
              if (el.parentNode === document.body) {
                return !(el.classList && el.classList.contains('html2pdf__overlay'));
              }
              return false;
            },
            onclone: function(clonedDoc) {
              // Gỡ bỏ toàn bộ Tailwind CSS / external stylesheets để html2canvas không bị treo
              clonedDoc.querySelectorAll('script, link[rel="stylesheet"], style').forEach(function(node) {
                if (node.parentNode) node.parentNode.removeChild(node);
              });
              var styleTag = clonedDoc.createElement('style');
              styleTag.textContent = 'html,body{margin:0;padding:0;background:#ffffff;color:#000000;font-family:"Times New Roman",Times,serif;overflow:visible !important;max-width:none !important;} .html2pdf__overlay{position:fixed !important;top:0 !important;left:0 !important;opacity:1 !important;background:#ffffff !important;} .html2pdf__container{background:#ffffff !important;} ' + nd30CssText;
              clonedDoc.head.appendChild(styleTag);

              clonedDoc.documentElement.scrollTop = 0;
              clonedDoc.body.scrollTop = 0;
            }
          },
          jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
        };

        var cleanupExport = function() {
          document.querySelectorAll('.html2pdf__overlay').forEach(function(ov) {
            if (ov && ov.parentNode) ov.parentNode.removeChild(ov);
          });
        };

        var timeoutGuard = new Promise(function(_, reject) {
          setTimeout(function() {
            reject(new Error('Quá thời gian xử lý PDF (45 giây). Vui lòng thử lại.'));
          }, 45000);
        });

        Promise.race([html2pdf().set(opt).from(exportStage).save(), timeoutGuard])
          .then(function() {
            cleanupExport();
            if (btn) {
              btn.innerHTML = '<span>✅ Đã tải file PDF thành công!</span>';
              setTimeout(function() {
                btn.innerHTML = originalBtnHtml;
                btn.disabled = false;
              }, 2200);
            }
          })
          .catch(function(err) {
            cleanupExport();
            console.error('Lỗi khi xuất PDF:', err);
            if (btn) {
              btn.innerHTML = originalBtnHtml;
              btn.disabled = false;
            }
            alert('Không thể tạo file PDF: ' + (err && err.message ? err.message : err));
          });
      }

      function triggerPrintSchedule() {
        downloadSchedulePdf();
      }

      function renderScheduleDiagram(clusterKey) {
        var container = document.getElementById('scheduleBracketContainer');
        if (!container) return;

        var defaultData = (DEFAULT_CONFIG.scheduleData && (DEFAULT_CONFIG.scheduleData['Sân 1'] || Object.values(DEFAULT_CONFIG.scheduleData)[0])) || {};
        var data = (appConfig.scheduleData && appConfig.scheduleData[clusterKey])
          ? appConfig.scheduleData[clusterKey]
          : defaultData;

        var groupKeys = Object.keys(data.groups || {});
        if (groupKeys.length === 0) groupKeys = ['A'];

        var bk1 = data.semiFinal1 || { title: 'Bán kết 1 • Trận 60', time: 'CN 15/11 • 08:00', venue: 'Sân 1', teams: 'Nhất A — Nhì B' };
        var bk2 = data.semiFinal2 || { title: 'Bán kết 2 • Trận 61', time: 'CN 15/11 • 09:15', venue: 'Sân 1', teams: 'Nhất B — Nhì A' };
        var third = data.thirdPlace || { title: 'Tranh Hạng Ba • Trận 62', time: 'CN 15/11 • 14:00', venue: 'Sân 1', teams: 'Thua Bán kết 1 — Thua Bán kết 2' };
        var fin = data.finals || { title: 'Vòng chung kết', venue: 'Khu thể thao trung tâm', qualified: 'Thắng Bán kết 1 • Thắng Bán kết 2' };

        function renderGroupCard(g, gKey) {
          var teamRows = (g.teams || []).map(function(t, idx) {
            return `
              <div class="flex items-center justify-between text-xs py-1 px-1.5 rounded hover:bg-zinc-50 border-b border-zinc-100 last:border-none">
                <div class="flex items-center gap-2 truncate">
                  <span class="font-mono text-zinc-400 font-bold text-[11px] w-3 text-right">${t.stt || idx + 1}</span>
                  <span class="text-zinc-800 font-medium truncate" title="${t.name}">${t.code ? t.code + '. ' : ''}${t.name}</span>
                </div>
                <span class="font-mono font-bold text-zinc-900 text-xs flex-shrink-0 ml-2">${t.points || '0đ'}</span>
              </div>
            `;
          }).join('');

          var matchRows = (g.matches || []).map(function(m, idx) {
            return `
              <div class="flex items-center justify-between gap-1 text-[11px] py-1 px-1.5 bg-zinc-50 rounded border border-zinc-200/70">
                <div class="flex items-center gap-1.5 truncate">
                  <span class="font-mono font-bold text-[#06301a] bg-[#8be33a]/30 px-1.5 py-0.5 rounded text-[10px]">Trận ${idx + 1}: ${m.time || '07:30'}</span>
                  <span class="text-zinc-700 truncate font-medium">${m.team1} vs ${m.team2}</span>
                </div>
                <div class="flex items-center gap-1 flex-shrink-0">
                  <span class="font-mono font-bold ${m.score ? 'text-emerald-700 bg-emerald-100 px-1 rounded' : 'text-zinc-400'}">${m.score || 'vs'}</span>
                  <span class="text-[9px] text-zinc-400 truncate max-w-[50px]">${m.venue || clusterKey}</span>
                </div>
              </div>
            `;
          }).join('');

          return `
            <div id="sched_grp_${gKey}" class="bg-white rounded-[10px] border border-[#d6e0d8] shadow-sm p-3 space-y-2.5 relative">
              <div class="flex items-center justify-between border-b border-zinc-100 pb-1.5">
                <div class="flex items-center gap-1.5">
                  <span class="w-2 h-2 rounded-full bg-[#06301a]"></span>
                  <span class="font-bold text-xs text-zinc-900">${g.title || 'Bảng ' + gKey}</span>
                </div>
                <span class="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-zinc-100 text-zinc-600 border border-zinc-200">
                  ${g.matchCount || ((g.matches ? g.matches.length : 3) + ' trận')}
                </span>
              </div>

              <!-- Danh sách đội và điểm -->
              <div class="space-y-0.5">
                ${teamRows || '<div class="text-zinc-400 text-[11px] py-1 text-center">Chưa có đội</div>'}
              </div>

              <!-- Danh sách trận đấu và giờ thi đấu -->
              ${(g.matches && g.matches.length > 0) ? `
                <div class="pt-1.5 border-t border-dashed border-zinc-200 space-y-1">
                  <div class="text-[10px] font-bold text-zinc-500 uppercase tracking-wider flex items-center gap-1">
                    <span>⏱️ Lịch đấu & Tỉ số:</span>
                  </div>
                  <div class="space-y-1">
                    ${matchRows}
                  </div>
                </div>
              ` : ''}
            </div>
          `;
        }

        var groupCardsHtml = groupKeys.map(function(k) {
          var g = data.groups[k] || { title: 'Bảng ' + k, teams: [] };
          return renderGroupCard(g, k);
        }).join('');

        container.innerHTML = `
          <div id="schedDiagramWrapper" class="relative min-w-[960px] pb-6">
            <div class="grid grid-cols-4 gap-8 relative z-10 items-stretch">
              <!-- CỘT 1: VÒNG BẢNG -->
              <div class="space-y-4">
                <div class="flex items-center gap-2.5 pb-2 border-b border-zinc-200">
                  <div class="w-8 h-8 rounded-full bg-[#06301a] text-[#8be33a] flex items-center justify-center font-bold text-xs shadow-sm">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z"/></svg>
                  </div>
                  <div>
                    <h4 class="font-extrabold text-xs text-zinc-900 uppercase tracking-tight">Vòng Bảng (${clusterKey})</h4>
                    <span class="text-[11px] text-zinc-500 font-medium">${groupKeys.length} Bảng thi đấu</span>
                  </div>
                </div>

                <div class="space-y-4">
                  ${groupCardsHtml}
                </div>
              </div>

              <!-- CỘT 2: BÁN KẾT -->
              <div class="flex flex-col justify-between">
                <div class="flex items-center gap-2.5 pb-2 border-b border-zinc-200">
                  <div class="w-8 h-8 rounded-full bg-[#06301a] text-[#8be33a] flex items-center justify-center font-bold text-xs shadow-sm">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M16.5 18.75h-9m9 0a3 3 0 013 3h-15a3 3 0 013-3m9 0v-3.375c0-.621-.503-1.125-1.125-1.125h-.871M7.5 18.75v-3.375c0-.621.504-1.125 1.125-1.125h.872m5.004 0V9.75m-5.004 0V9.75m0 0a3 3 0 013-3h.008a3 3 0 013 3m-6.008 0h6.008"/></svg>
                  </div>
                  <div>
                    <h4 class="font-extrabold text-xs text-zinc-900 uppercase tracking-tight">Bán Kết</h4>
                    <span class="text-[11px] text-zinc-500 font-medium">${bk1.time ? bk1.time.split('•')[0] : 'Vòng loại trực tiếp'}</span>
                  </div>
                </div>

                <!-- BK 1 Card -->
                <div id="sched_card_bk1" class="bg-white rounded-[10px] border border-[#d6e0d8] shadow-sm p-3.5 space-y-2.5 my-auto">
                  <div class="flex items-center gap-2">
                    <span class="w-5 h-5 rounded-[6px] bg-[#06301a] text-[#8be33a] flex items-center justify-center text-xs">⚡</span>
                    <strong class="font-bold text-xs text-zinc-900">${bk1.title || 'Bán kết 1'}</strong>
                  </div>
                  <div class="text-[11px] text-zinc-500 space-y-0.5">
                    <div class="flex items-center gap-1.5">
                      <span>📅</span>
                      <span class="font-medium text-zinc-700">${bk1.time || 'CN 15/11 • 08:00'}</span>
                    </div>
                    <div class="flex items-center gap-1.5">
                      <span>📍</span>
                      <span class="truncate">${bk1.venue || clusterKey}</span>
                    </div>
                  </div>
                  <div class="p-2 rounded-[8px] bg-[#06301a]/10 border border-[#8be33a]/30 text-center text-xs font-bold text-[#06301a]">
                    ${bk1.teams || 'Nhất Bảng A — Nhì Bảng B'}
                  </div>
                </div>

                <!-- BK 2 Card -->
                <div id="sched_card_bk2" class="bg-white rounded-[10px] border border-[#d6e0d8] shadow-sm p-3.5 space-y-2.5 my-auto">
                  <div class="flex items-center gap-2">
                    <span class="w-5 h-5 rounded-[6px] bg-[#06301a] text-[#8be33a] flex items-center justify-center text-xs">⚡</span>
                    <strong class="font-bold text-xs text-zinc-900">${bk2.title || 'Bán kết 2'}</strong>
                  </div>
                  <div class="text-[11px] text-zinc-500 space-y-0.5">
                    <div class="flex items-center gap-1.5">
                      <span>📅</span>
                      <span class="font-medium text-zinc-700">${bk2.time || 'CN 15/11 • 09:15'}</span>
                    </div>
                    <div class="flex items-center gap-1.5">
                      <span>📍</span>
                      <span class="truncate">${bk2.venue || clusterKey}</span>
                    </div>
                  </div>
                  <div class="p-2 rounded-[8px] bg-[#06301a]/10 border border-[#8be33a]/30 text-center text-xs font-bold text-[#06301a]">
                    ${bk2.teams || 'Nhất Bảng B — Nhì Bảng A'}
                  </div>
                </div>
              </div>

              <!-- CỘT 3: TRANH SUẤT THỨ BA -->
              <div class="flex flex-col justify-between">
                <div class="flex items-center gap-2.5 pb-2 border-b border-zinc-200">
                  <div class="w-8 h-8 rounded-full bg-amber-500 text-white flex items-center justify-center font-bold text-xs shadow-sm">
                    🥉
                  </div>
                  <div>
                    <h4 class="font-extrabold text-xs text-zinc-900 uppercase tracking-tight">Tranh Hạng Ba</h4>
                    <span class="text-[11px] text-zinc-500 font-medium">Trận tranh Huy chương Đồng / Hạng 3</span>
                  </div>
                </div>

                <div id="sched_card_third" class="bg-white rounded-[10px] border border-amber-300 shadow-sm p-3.5 space-y-2.5 my-auto">
                  <div class="flex items-center gap-2">
                    <span class="w-5 h-5 rounded-[6px] bg-amber-100 text-amber-800 flex items-center justify-center text-xs font-bold">3</span>
                    <strong class="font-bold text-xs text-zinc-900">${third.title || 'Tranh Hạng Ba • Trận 62'}</strong>
                  </div>
                  <div class="text-[11px] text-zinc-500 space-y-0.5">
                    <div class="flex items-center gap-1.5">
                      <span>📅</span>
                      <span class="font-medium text-zinc-700">${third.time || 'CN 15/11 • 14:00'}</span>
                    </div>
                    <div class="flex items-center gap-1.5">
                      <span>📍</span>
                      <span class="truncate">${third.venue || clusterKey}</span>
                    </div>
                  </div>
                  <div class="p-2 rounded-[8px] bg-amber-50 border border-amber-300 text-center text-xs font-bold text-amber-900">
                    ${third.teams || 'Thua Bán kết 1 — Thua Bán kết 2'}
                  </div>
                </div>

                <div class="h-10"></div>
              </div>

              <!-- CỘT 4: VÒNG CHUNG KẾT -->
              <div class="flex flex-col justify-between">
                <div class="flex items-center gap-2.5 pb-2 border-b border-zinc-200">
                  <div class="w-8 h-8 rounded-full bg-amber-400 text-zinc-900 flex items-center justify-center font-bold text-xs shadow-sm">
                    🏆
                  </div>
                  <div>
                    <h4 class="font-extrabold text-xs text-zinc-900 uppercase tracking-tight">Vòng Chung Kết</h4>
                    <span class="text-[11px] text-zinc-500 font-medium">Tranh cúp Vô Địch</span>
                  </div>
                </div>

                <div id="sched_card_finals" class="bg-[#06301a] text-white rounded-[10px] border-2 border-amber-400 p-4 space-y-3 shadow-lg my-auto">
                  <div class="flex items-center gap-2">
                    <span class="text-xl">👑</span>
                    <strong class="font-black text-sm text-amber-400">${fin.title || 'Vòng chung kết'}</strong>
                  </div>
                  <div class="text-xs text-zinc-200 space-y-1">
                    <div class="flex items-center gap-1.5">
                      <span>📍</span>
                      <span class="font-medium text-white">${fin.venue || clusterKey}</span>
                    </div>
                    <div class="text-[11px] text-[#8be33a] leading-tight pt-1">
                      ${fin.qualified || 'Thắng Bán kết 1 • Thắng Bán kết 2'}
                    </div>
                  </div>
                </div>

                <div class="h-10"></div>
              </div>
            </div>

            <!-- SVG Container for Connector Lines -->
            <svg id="bracketSvgOverlay" class="absolute inset-0 pointer-events-none w-full h-full z-0"></svg>
          </div>
        `;

        setTimeout(drawBracketSvgLines, 100);
      }

      function drawBracketSvgLines() {
        var svg = document.getElementById('bracketSvgOverlay');
        var wrapper = document.getElementById('schedDiagramWrapper');
        if (!svg || !wrapper) return;

        svg.innerHTML = '';
        var wrapRect = wrapper.getBoundingClientRect();

        function connect(el1, el2, isWinner) {
          if (!el1 || !el2) return;
          var r1 = el1.getBoundingClientRect();
          var r2 = el2.getBoundingClientRect();

          var x1 = r1.right - wrapRect.left;
          var y1 = r1.top + r1.height / 2 - wrapRect.top;
          var x2 = r2.left - wrapRect.left;
          var y2 = r2.top + r2.height / 2 - wrapRect.top;

          var midX = x1 + (x2 - x1) / 2;

          var path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
          path.setAttribute('d', `M ${x1} ${y1} H ${midX} V ${y2} H ${x2}`);
          path.setAttribute('fill', 'none');
          path.setAttribute('stroke', isWinner ? '#06301a' : '#9ca3af');
          path.setAttribute('stroke-width', isWinner ? '2.5' : '1.5');
          if (!isWinner) {
            path.setAttribute('stroke-dasharray', '4 4');
          }
          svg.appendChild(path);
        }

        var bA = document.getElementById('sched_grp_A');
        var bD = document.getElementById('sched_grp_D') || document.getElementById('sched_grp_B');
        var bB = document.getElementById('sched_grp_B');
        var bC = document.getElementById('sched_grp_C');
        var bk1 = document.getElementById('sched_card_bk1');
        var bk2 = document.getElementById('sched_card_bk2');
        var third = document.getElementById('sched_card_third');
        var fin = document.getElementById('sched_card_finals');

        if (bA && bk1) connect(bA, bk1, true);
        if (bD && bk1) connect(bD, bk1, true);
        if (bB && bk2) connect(bB, bk2, true);
        if (bC && bk2) connect(bC, bk2, true);

        if (bk1 && third) connect(bk1, third, false);
        if (bk2 && third) connect(bk2, third, false);

        if (bk1 && fin) connect(bk1, fin, true);
        if (bk2 && fin) connect(bk2, fin, true);
        if (third && fin) connect(third, fin, true);
      }

      function addNewGroupToVenue() {
        var clSelect = document.getElementById('adminScheduleClusterSelect');
        var venueKey = clSelect ? clSelect.value : 'Sân 1';
        if (!appConfig.scheduleData || !appConfig.scheduleData[venueKey]) return;

        var data = appConfig.scheduleData[venueKey];
        if (!data.groups) data.groups = {};

        var existingKeys = Object.keys(data.groups);
        var letters = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
        var nextLetter = 'E';
        for (var i = 0; i < letters.length; i++) {
          if (!existingKeys.includes(letters[i])) {
            nextLetter = letters[i];
            break;
          }
        }

        data.groups[nextLetter] = {
          title: 'Bảng ' + nextLetter,
          matchCount: '3 trận',
          teams: [
            { stt: '1', code: nextLetter + '1', name: 'Đội ' + nextLetter + '1', points: '0đ' },
            { stt: '2', code: nextLetter + '2', name: 'Đội ' + nextLetter + '2', points: '0đ' },
            { stt: '3', code: nextLetter + '3', name: 'Đội ' + nextLetter + '3', points: '0đ' }
          ],
          matches: []
        };

        var fixtures = generateRoundRobinFixtures(data.groups[nextLetter].teams, venueKey);
        var times = calculateSequentialTimes('07:30', 40, 10, fixtures.length);
        fixtures.forEach(function(m, idx) {
          m.time = times[idx] || '07:30';
          m.venue = venueKey;
        });
        data.groups[nextLetter].matches = fixtures;

        data.groupsCount = Object.keys(data.groups).length;

        saveAppConfig(appConfig);
        loadAdminScheduleEditor(venueKey);
        renderOngoingShowcase();
        alert('Đã thêm thành công ' + data.groups[nextLetter].title + ' vào ' + venueKey + '!');
      }

      function changeGroupsCount(count) {
        var clSelect = document.getElementById('adminScheduleClusterSelect');
        var venueKey = clSelect ? clSelect.value : 'Sân 1';
        if (!appConfig.scheduleData || !appConfig.scheduleData[venueKey]) return;

        var data = appConfig.scheduleData[venueKey];
        var n = parseInt(count, 10) || 1;
        data.groupsCount = n;

        var letters = ['A', 'B', 'C', 'D', 'E', 'F'];
        var newGroups = {};
        for (var i = 0; i < n; i++) {
          var k = letters[i];
          if (data.groups && data.groups[k]) {
            newGroups[k] = data.groups[k];
          } else {
            var teams = [
              { stt: '1', code: k + '1', name: 'Đội ' + k + '1', points: '0đ' },
              { stt: '2', code: k + '2', name: 'Đội ' + k + '2', points: '0đ' },
              { stt: '3', code: k + '3', name: 'Đội ' + k + '3', points: '0đ' }
            ];
            var fixtures = generateRoundRobinFixtures(teams, venueKey);
            var times = calculateSequentialTimes('07:30', 40, 10, fixtures.length);
            fixtures.forEach(function(m, idx) {
              m.time = times[idx] || '07:30';
              m.venue = venueKey;
            });
            newGroups[k] = {
              title: 'Bảng ' + k,
              matchCount: fixtures.length + ' trận',
              teams: teams,
              matches: fixtures
            };
          }
        }
        data.groups = newGroups;

        saveAppConfig(appConfig);
        loadAdminScheduleEditor(venueKey);
        renderOngoingShowcase();
      }

      function changeAdvanceRule(rule) {
        var clSelect = document.getElementById('adminScheduleClusterSelect');
        var venueKey = clSelect ? clSelect.value : 'Sân 1';
        if (!appConfig.scheduleData || !appConfig.scheduleData[venueKey]) return;
        appConfig.scheduleData[venueKey].advanceRule = rule;
        saveAppConfig(appConfig);
      }

      function changeTournamentFormat(fmt) {
        var clSelect = document.getElementById('adminScheduleClusterSelect');
        var venueKey = clSelect ? clSelect.value : 'Sân 1';
        if (!appConfig.scheduleData || !appConfig.scheduleData[venueKey]) return;
        appConfig.scheduleData[venueKey].format = fmt;
        saveAppConfig(appConfig);
        loadAdminScheduleEditor(venueKey);
      }

      function autoDrawAndAssignTeams() {
        var clSelect = document.getElementById('adminScheduleClusterSelect');
        var venueKey = clSelect ? clSelect.value : 'Sân 1';

        var regs = loadRegistrations();
        var activeSportId = appConfig.activeSport || (appConfig.sports && appConfig.sports[0] ? appConfig.sports[0].id : '');

        var list = regs.filter(function(r) {
          var st = r.status || 'PENDING';
          if (st === 'REJECTED') return false;
          if (!r.donVi || !r.donVi.trim()) return false;
          if (r.sportId && activeSportId && r.sportId !== activeSportId) return false;
          return true;
        }).map(function(r) {
          return r.donVi.trim();
        });

        // Nếu lọc theo môn không có thì lấy tất cả các đội hợp lệ
        if (list.length === 0) {
          list = regs.filter(function(r) {
            return r.donVi && r.donVi.trim() && r.status !== 'REJECTED';
          }).map(function(r) { return r.donVi.trim(); });
        }

        // Dự phòng danh sách cũ nếu có
        if (list.length === 0 && appConfig.hoSoDangKy && appConfig.hoSoDangKy.length > 0) {
          list = appConfig.hoSoDangKy.map(function(h) { return h.tenDoan || h.tenDonVi; }).filter(Boolean);
        }

        // Loại bỏ trùng tên
        list = list.filter(function(v, idx, arr) {
          return v && arr.indexOf(v) === idx;
        });

        if (list.length === 0) {
          openUxConfirmDialog({
            icon: '📥',
            title: 'Chưa Có Hồ Sơ Đội Đã Duyệt',
            desc: 'Hiện chưa có đội nào được duyệt. Mở công cụ Nạp Nhanh từ Zalo / Google Drive?',
            confirmLabel: 'Mở Nạp Đội Zalo / Drive',
            onConfirm: function() { openImportTeamsModal(); }
          });
          return;
        }

        var shuffled = list.slice().sort(function() { return 0.5 - Math.random(); });

        if (!appConfig.scheduleData) appConfig.scheduleData = {};
        if (!appConfig.scheduleData[venueKey]) appConfig.scheduleData[venueKey] = { groups: {} };

        var data = appConfig.scheduleData[venueKey];
        var grpCount = parseInt(data.groupsCount, 10) || Object.keys(data.groups || {}).length || 1;
        var groupLetters = ['A', 'B', 'C', 'D', 'E', 'F'];
        data.groups = {};

        for (var g = 0; g < grpCount; g++) {
          var k = groupLetters[g];
          var titleInput = document.getElementById('admin_grp_title_' + k);
          var grpTitle = titleInput ? titleInput.value.trim() : (data.groups[k] ? data.groups[k].title : ('Bảng ' + k));
          if (!grpTitle) grpTitle = 'Bảng ' + k;

          data.groups[k] = {
            title: grpTitle,
            matchCount: '0 trận',
            teams: [],
            matches: []
          };
        }

        shuffled.forEach(function(teamName, idx) {
          var targetGIndex = idx % grpCount;
          var gKey = groupLetters[targetGIndex];
          var teamSeq = Math.floor(idx / grpCount) + 1;
          data.groups[gKey].teams.push({
            stt: String(teamSeq),
            code: gKey + teamSeq,
            name: teamName,
            points: '0đ'
          });
        });

        Object.keys(data.groups).forEach(function(gKey) {
          var grp = data.groups[gKey];
          var fixtures = generateRoundRobinFixtures(grp.teams, venueKey);
          var times = calculateSequentialTimes('07:30', 40, 10, fixtures.length);
          fixtures.forEach(function(m, idx) {
            m.time = times[idx] || '07:30';
            m.venue = venueKey;
          });
          grp.matches = fixtures;
          grp.matchCount = fixtures.length + ' trận';
        });

        saveAppConfig(appConfig);
        loadAdminScheduleEditor(venueKey);
        renderOngoingShowcase();
        alert('🎉 BỐC THĂM TỪ HỒ SƠ ĐĂNG KÝ THÀNH CÔNG!\n- Đã chia ' + list.length + ' đội vào ' + grpCount + ' bảng trên ' + venueKey + '.\n- Đã tự động tạo các cặp đấu vòng tròn và tính giờ thi đấu nối tiếp.');
      }

      function resetScheduleGroupsToEmpty() {
        var clSelect = document.getElementById('adminScheduleClusterSelect');
        var venueKey = clSelect ? clSelect.value : 'Sân 1';
        if (!appConfig.scheduleData || !appConfig.scheduleData[venueKey]) return;

        var backupVenue = JSON.parse(JSON.stringify(appConfig.scheduleData[venueKey]));
        var data = appConfig.scheduleData[venueKey];
        Object.keys(data.groups || {}).forEach(function(k) {
          data.groups[k].teams = [];
          data.groups[k].matches = [];
          data.groups[k].matchCount = '0 trận';
        });

        saveAppConfig(appConfig);
        loadAdminScheduleEditor(venueKey);
        renderOngoingShowcase();
        triggerUndoToast('Đã xóa trắng bảng đấu của ' + venueKey, function() {
          appConfig.scheduleData[venueKey] = backupVenue;
          saveAppConfig(appConfig);
          loadAdminScheduleEditor(venueKey);
          renderOngoingShowcase();
          showToast('Đã khôi phục bảng đấu ' + venueKey, 'success');
        });
      }

      function autoRankAndAdvanceKnockout() {
        var clSelect = document.getElementById('adminScheduleClusterSelect');
        var venueKey = clSelect ? clSelect.value : 'Sân 1';
        if (!appConfig.scheduleData || !appConfig.scheduleData[venueKey]) return;

        var data = appConfig.scheduleData[venueKey];
        var grpA = (data.groups && data.groups.A) ? data.groups.A.teams || [] : [];
        var grpB = (data.groups && data.groups.B) ? data.groups.B.teams || [] : [];

        var tA1 = (grpA[0] && grpA[0].name) ? grpA[0].name : 'Nhất Bảng A';
        var tA2 = (grpA[1] && grpA[1].name) ? grpA[1].name : 'Nhì Bảng A';
        var tB1 = (grpB[0] && grpB[0].name) ? grpB[0].name : 'Nhất Bảng B';
        var tB2 = (grpB[1] && grpB[1].name) ? grpB[1].name : 'Nhì Bảng B';

        if (!data.semiFinal1) data.semiFinal1 = {};
        data.semiFinal1.teams = tA1 + ' — ' + tB2;
        data.semiFinal1.time = data.semiFinal1.time || 'CN 15/11 • 08:00';
        data.semiFinal1.venue = venueKey;

        if (!data.semiFinal2) data.semiFinal2 = {};
        data.semiFinal2.teams = tB1 + ' — ' + tA2;
        data.semiFinal2.time = data.semiFinal2.time || 'CN 15/11 • 09:15';
        data.semiFinal2.venue = venueKey;

        if (!data.thirdPlace) data.thirdPlace = {};
        data.thirdPlace.teams = 'Thua Bán kết 1 — Thua Bán kết 2';
        data.thirdPlace.time = data.thirdPlace.time || 'CN 15/11 • 14:00';
        data.thirdPlace.venue = venueKey;

        if (!data.finals) data.finals = {};
        data.finals.qualified = 'Thắng Bán kết 1 • Thắng Bán kết 2';

        saveAppConfig(appConfig);
        loadAdminScheduleEditor(venueKey);
        renderOngoingShowcase();
        alert('⚡ XẾP HẠNG & VÀO BÁN KẾT THÀNH CÔNG!\n- Bán kết 1 (Nhất A gặp Nhì B): ' + data.semiFinal1.teams + '\n- Bán kết 2 (Nhất B gặp Nhì A): ' + data.semiFinal2.teams + '\n- Chung kết: Thắng Bán kết 1 — Thắng Bán kết 2\n- Tranh Hạng Ba: Thua Bán kết 1 — Thua Bán kết 2');
      }

      function loadAdminScheduleEditor(clusterKey) {
        clusterKey = clusterKey || (document.getElementById('adminScheduleClusterSelect') ? document.getElementById('adminScheduleClusterSelect').value : 'Sân 1');
        if (!appConfig.scheduleData) appConfig.scheduleData = {};
        if (!appConfig.scheduleData[clusterKey]) {
          appConfig.scheduleData[clusterKey] = {
            clusterName: clusterKey,
            format: 'ROUND_ROBIN_KNOCKOUT',
            groupsCount: 1,
            advanceRule: 'TOP_2',
            groups: {}
          };
        }
        var data = appConfig.scheduleData[clusterKey];

        // Format, GroupsCount, AdvanceRule
        var formatSel = document.getElementById('adminTournFormat');
        if (formatSel) formatSel.value = data.format || 'ROUND_ROBIN_KNOCKOUT';

        var grpCountSel = document.getElementById('adminGroupsCountSelect');
        if (grpCountSel) grpCountSel.value = String(data.groupsCount || Object.keys(data.groups || {}).length || 1);

        var advRuleSel = document.getElementById('adminAdvanceRule');
        if (advRuleSel) advRuleSel.value = data.advanceRule || 'TOP_2';

        var grpSection = document.getElementById('adminGroupStageSection');
        var koSection = document.getElementById('adminKnockoutSection');

        // Bố trí theo thể thức thi đấu đã chọn
        if (data.format === 'ROUND_ROBIN_ONLY') {
          if (grpSection) grpSection.classList.remove('hidden');
          if (koSection) koSection.classList.add('hidden');
        } else if (data.format === 'KNOCKOUT_ONLY') {
          if (grpSection) grpSection.classList.add('hidden');
          if (koSection) koSection.classList.remove('hidden');
        } else {
          if (grpSection) grpSection.classList.remove('hidden');
          if (koSection) koSection.classList.remove('hidden');
        }

        // Lấy danh sách sân / địa điểm thi đấu từ thông số giải (appConfig.diaDiem) và các cụm sân
        var tournamentVenue = (appConfig.diaDiem || '').trim();
        var venueKeys = Object.keys(appConfig.scheduleData || {});
        var venueList = [];
        if (tournamentVenue) {
          var rawVenues = tournamentVenue.split(/[,;\n\r]+/);
          rawVenues.forEach(function(v) {
            v = v.trim();
            if (v && !venueList.includes(v)) venueList.push(v);
          });
        }
        venueKeys.forEach(function(v) {
          if (v && !venueList.includes(v)) venueList.push(v);
        });
        if (venueList.length === 0) venueList = ['Sân 1', 'Sân 2', 'Sân 3'];

        // Cập nhật datalist schedule_venue_list
        var venueDatalistEl = document.getElementById('schedule_venue_list');
        if (venueDatalistEl) {
          venueDatalistEl.innerHTML = venueList.map(function(v) {
            return '<option value="' + v + '">';
          }).join('');
        }

        var defaultKnockoutVenue = tournamentVenue || clusterKey;

        var grpGrid = document.getElementById('adminGroupsEditorGrid');
        if (grpGrid) {
          grpGrid.innerHTML = '';
          var groupKeys = Object.keys(data.groups || {});
          if (groupKeys.length === 0) groupKeys = ['A'];

          var numMatch = clusterKey.match(/\d+/);
          var clusterNum = numMatch ? parseInt(numMatch[0], 10) : (venueKeys.indexOf(clusterKey) >= 0 ? venueKeys.indexOf(clusterKey) + 1 : 1);
          var suggestedLetter = String.fromCharCode(64 + Math.min(clusterNum, 26));

          groupKeys.forEach(function(k) {
            var g = data.groups && data.groups[k] ? data.groups[k] : { title: '', teams: [], matches: [] };
            var autoTitle = 'Bảng ' + (k === 'A' && suggestedLetter !== 'A' ? suggestedLetter : k);
            var currentTitle = g.title ? ((g.title === 'Bảng A' && suggestedLetter !== 'A') ? autoTitle : g.title) : autoTitle;
            if (!g.title) g.title = currentTitle;
            var teamLines = (g.teams || []).map(function(t) {
              return (t.code ? t.code + '. ' : '') + t.name + ' | ' + (t.points || '0đ');
            }).join('\n');

            var matches = g.matches || [];

            // Datalist options cho chọn nhanh đội trong bảng
            var teamDatalistOptions = (g.teams || []).map(function(t) {
              return `<option value="${t.name}">`;
            }).join('');

            // Cấu hình giờ ca sáng và ca chiều
            var tc = g.timeConfig || {
              startAm: (matches[0] && matches[0].time) ? matches[0].time : '07:30',
              matchesAm: matches.length > 3 ? Math.ceil(matches.length / 2) : (matches.length || 3),
              startPm: '14:00',
              duration: 40,
              breakMin: 10
            };

            var matchRowsHtml = matches.map(function(m, idx) {
              var matchVenue = m.venue || clusterKey;
              var venueOptions = venueList.map(function(v) {
                return `<option value="${v}" ${matchVenue === v ? 'selected' : ''}>${v}</option>`;
              }).join('');

              var isFirst = idx === 0;
              var isLast = idx === matches.length - 1;

              return `
                <tr class="border-b border-zinc-100 hover:bg-zinc-50/70 text-xs">
                  <td class="p-1.5 text-center font-mono text-zinc-500 font-bold whitespace-nowrap">
                    <div class="inline-flex items-center gap-0.5">
                      <button type="button" onclick="moveMatchRow('${clusterKey}', '${k}', ${idx}, -1)" ${isFirst ? 'disabled class="opacity-20 cursor-not-allowed"' : 'class="hover:text-emerald-700 cursor-pointer"'} title="Chuyển trận lên trước">▲</button>
                      <span class="w-4 text-center">${idx + 1}</span>
                      <button type="button" onclick="moveMatchRow('${clusterKey}', '${k}', ${idx}, 1)" ${isLast ? 'disabled class="opacity-20 cursor-not-allowed"' : 'class="hover:text-emerald-700 cursor-pointer"'} title="Chuyển trận xuống sau">▼</button>
                    </div>
                  </td>
                  <td class="p-1.5">
                    <input type="text" id="m_time_${k}_${idx}" value="${m.time || '07:30'}" class="w-18 px-2 py-1 text-center font-mono font-bold border border-zinc-200 rounded text-xs focus:ring-1 focus:ring-[#06301a]" title="Giờ đá (HH:MM)" />
                  </td>
                  <td class="p-1.5">
                    <input list="team_list_${k}" id="m_t1_${k}_${idx}" value="${m.team1 || ''}" class="w-full px-2 py-1 border border-zinc-200 rounded text-xs font-semibold text-zinc-900" placeholder="Chọn / Nhập Đội 1" title="Nhấp đúp để chọn từ danh sách đội trong bảng" />
                  </td>
                  <td class="p-1 text-center">
                    <button type="button" onclick="swapMatchTeamsRow('${clusterKey}', '${k}', ${idx})" class="p-1 text-zinc-400 hover:text-emerald-700 hover:bg-emerald-50 rounded cursor-pointer transition-colors" title="Đảo sân: Đổi chỗ Đội 1 và Đội 2">⇄</button>
                  </td>
                  <td class="p-1.5">
                    <input type="text" id="m_sc_${k}_${idx}" value="${m.score || ''}" placeholder="Tỉ số" class="w-18 px-1.5 py-1 text-center font-mono font-bold border border-zinc-200 rounded text-xs text-amber-900 bg-amber-50/40 focus:bg-white" title="Tỉ số trận đấu (VD: 2 - 1)" />
                  </td>
                  <td class="p-1.5">
                    <input list="team_list_${k}" id="m_t2_${k}_${idx}" value="${m.team2 || ''}" class="w-full px-2 py-1 border border-zinc-200 rounded text-xs font-semibold text-zinc-900" placeholder="Chọn / Nhập Đội 2" title="Nhấp đúp để chọn từ danh sách đội trong bảng" />
                  </td>
                  <td class="p-1.5">
                    <select id="m_ven_${k}_${idx}" class="w-28 px-1.5 py-1 border border-zinc-200 rounded text-xs bg-white font-medium">
                      ${venueOptions}
                    </select>
                  </td>
                  <td class="p-1.5 text-center">
                    <button type="button" onclick="deleteGroupMatch('${clusterKey}', '${k}', ${idx})" class="p-1 text-rose-500 hover:text-rose-700 hover:bg-rose-50 rounded cursor-pointer" title="Xóa trận này">🗑️</button>
                  </td>
                </tr>
              `;
            }).join('');

            var box = document.createElement('div');
            box.className = 'p-4 rounded-[10px] bg-white border border-zinc-200 shadow-sm space-y-3 w-full';
            box.innerHTML = `
              <!-- Datalist gợi ý chọn đội -->
              <datalist id="team_list_${k}">
                ${teamDatalistOptions}
              </datalist>

              <div class="flex flex-col sm:flex-row sm:items-center justify-between border-b border-zinc-100 pb-2.5 gap-2">
                <div class="flex items-center gap-2">
                  <span class="w-3 h-3 rounded-full bg-[#06301a]"></span>
                  <div class="flex items-center gap-1.5">
                    <span class="text-xs font-bold text-zinc-700">Tên Bảng:</span>
                    <input type="text" id="admin_grp_title_${k}" value="${currentTitle}" onchange="saveScheduleConfigFromAdmin(true)" class="w-28 sm:w-36 px-2 py-0.5 border border-zinc-300 rounded font-black text-xs sm:text-sm text-zinc-900 bg-white focus:ring-1 focus:ring-[#06301a] shadow-2xs" placeholder="VD: Bảng B" title="Nhấp vào để đổi tên Bảng (Ví dụ: Bảng B, Bảng C...)" />
                  </div>
                  <span class="text-[11px] font-bold px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 border border-emerald-200">${clusterKey}</span>
                </div>
                <div class="flex items-center gap-1.5 flex-wrap">
                  <button type="button" onclick="populatePlaceholderTeams('${k}', 3)" class="px-2 py-1 rounded text-xs bg-zinc-100 hover:bg-zinc-200 text-zinc-700 font-semibold" title="Tạo nhanh 3 đội mẫu cho bảng này">+ 3 Đội mẫu</button>
                  <button type="button" onclick="populatePlaceholderTeams('${k}', 4)" class="px-2 py-1 rounded text-xs bg-zinc-100 hover:bg-zinc-200 text-zinc-700 font-semibold" title="Tạo nhanh 4 đội mẫu cho bảng này">+ 4 Đội mẫu</button>
                  <input type="text" id="admin_grp_count_${k}" value="${g.matchCount || (matches.length + ' trận')}" class="w-18 px-2 py-1 text-xs border border-zinc-200 rounded text-center font-bold text-zinc-800" />
                </div>
              </div>

              <div>
                <label class="block text-xs font-semibold text-zinc-700 mb-1">Danh sách các đội & Điểm số (mỗi dòng 1 đội | điểm):</label>
                <textarea id="admin_grp_teams_${k}" rows="3" class="w-full p-2.5 border border-zinc-200 rounded-[6px] text-xs font-mono leading-relaxed focus:ring-1 focus:ring-[#06301a]" placeholder="Tên đội | Điểm số (Ví dụ: THPT Trấn Biên | 3đ)">${teamLines}</textarea>
              </div>

              <!-- Lịch thi đấu & Cấu hình Giờ Sáng/Chiều cho Bảng -->
              <div class="pt-2.5 border-t border-zinc-100 space-y-2.5">
                <div class="bg-zinc-50 p-2.5 rounded-[8px] border border-zinc-200 text-xs space-y-2">
                  <div class="flex flex-wrap items-center justify-between gap-2">
                    <div class="flex items-center gap-2 flex-wrap">
                      <span class="font-bold text-amber-800 bg-amber-100/90 px-2 py-0.5 rounded border border-amber-300 text-[11px] flex items-center gap-1">🌅 Buổi sáng:</span>
                      <span class="text-zinc-600">Từ</span>
                      <input type="text" id="grp_start_am_${k}" value="${tc.startAm || '07:30'}" onchange="autoCalculateGroupMatchTimes('${clusterKey}', '${k}', true)" class="w-16 px-1.5 py-1 border border-zinc-300 rounded text-center font-mono font-bold text-xs bg-white focus:ring-1 focus:ring-[#06301a]" placeholder="07:30" title="Giờ bắt đầu buổi sáng (HH:MM)" />
                      <span class="text-zinc-600">Đá</span>
                      <input type="number" id="grp_matches_am_${k}" value="${tc.matchesAm || 3}" min="1" max="30" onchange="autoCalculateGroupMatchTimes('${clusterKey}', '${k}', true)" class="w-12 px-1.5 py-1 border border-zinc-300 rounded text-center text-xs font-bold bg-white focus:ring-1 focus:ring-[#06301a]" title="Số trận đá buổi sáng" />
                      <span class="text-zinc-600">trận</span>

                      <span class="font-bold text-blue-800 bg-blue-100/90 px-2 py-0.5 rounded border border-blue-300 text-[11px] ml-1 flex items-center gap-1">🌇 Buổi chiều:</span>
                      <span class="text-zinc-600">Từ</span>
                      <input type="text" id="grp_start_pm_${k}" value="${tc.startPm || '14:00'}" onchange="autoCalculateGroupMatchTimes('${clusterKey}', '${k}', true)" class="w-16 px-1.5 py-1 border border-zinc-300 rounded text-center font-mono font-bold text-xs bg-white focus:ring-1 focus:ring-[#06301a]" placeholder="14:00" title="Giờ bắt đầu ca chiều (HH:MM)" />
                    </div>

                    <div class="flex items-center gap-1.5 flex-wrap">
                      <button type="button" onclick="autoCalculateGroupMatchTimes('${clusterKey}', '${k}')" class="px-2.5 py-1.5 rounded bg-[#06301a] hover:bg-[#0a4224] text-[#8be33a] font-bold text-xs cursor-pointer shadow-xs flex items-center gap-1" title="Tự động tính lại giờ cho tất cả các trận trong bảng dựa trên cài đặt buổi sáng & chiều">⚡ Tính giờ tự động</button>
                      <button type="button" onclick="autoGenerateGroupFixtures('${clusterKey}', '${k}')" class="px-2.5 py-1.5 rounded bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs cursor-pointer shadow-xs" title="Tự sinh tất cả các cặp đấu vòng tròn cho các đội trong bảng">🔄 Xếp vòng tròn</button>
                      <button type="button" onclick="addCustomGroupMatch('${clusterKey}', '${k}')" class="px-2.5 py-1.5 rounded bg-zinc-200 hover:bg-zinc-300 text-zinc-800 font-bold text-xs cursor-pointer" title="Thêm 1 trận mới">+ Trận</button>
                    </div>
                  </div>

                  <div class="flex items-center gap-3 text-zinc-600 pt-1 border-t border-zinc-200/60 flex-wrap">
                    <div class="flex items-center gap-1">
                      <span>⏱️ Thời gian mỗi trận:</span>
                      <input type="number" id="grp_dur_${k}" value="${tc.duration || 40}" min="10" max="120" onchange="autoCalculateGroupMatchTimes('${clusterKey}', '${k}', true)" class="w-12 px-1.5 py-0.5 border border-zinc-300 rounded text-center text-xs font-bold bg-white" />
                      <span>phút</span>
                    </div>
                    <div class="flex items-center gap-1">
                      <span>☕ Nghỉ giữa trận:</span>
                      <input type="number" id="grp_break_${k}" value="${tc.breakMin || 10}" min="0" max="60" onchange="autoCalculateGroupMatchTimes('${clusterKey}', '${k}', true)" class="w-12 px-1.5 py-0.5 border border-zinc-300 rounded text-center text-xs font-bold bg-white" />
                      <span>phút</span>
                    </div>
                    <span class="text-[11px] text-zinc-400 italic">(Các trận vượt quá số trận sáng sẽ tự động xếp vào ca chiều)</span>
                  </div>
                </div>

                <!-- Bảng các trận đấu rộng rãi toàn màn hình -->
                <div class="overflow-x-auto border border-zinc-200 rounded-[8px]">
                  <table class="w-full text-left border-collapse">
                    <thead>
                      <tr class="bg-zinc-100 text-xs font-bold text-zinc-700 border-b border-zinc-200">
                        <th class="p-2 w-14 text-center" title="Thứ tự & Đẩy trận lên/xuống">#</th>
                        <th class="p-2 w-20 text-center">Giờ đấu</th>
                        <th class="p-2">Đội 1 (Chọn từ danh sách / Nhập)</th>
                        <th class="p-1 w-8 text-center" title="Đổi chỗ Đội 1 và Đội 2">⇄</th>
                        <th class="p-2 w-18 text-center">Tỉ số</th>
                        <th class="p-2">Đội 2 (Chọn từ danh sách / Nhập)</th>
                        <th class="p-2 w-28">Sân đấu</th>
                        <th class="p-2 w-10 text-center">Xóa</th>
                      </tr>
                    </thead>
                    <tbody>
                      ${matchRowsHtml || '<tr><td colspan="8" class="p-3 text-center text-zinc-400 text-xs">Chưa có trận nào. Bấm <strong>🔄 Xếp vòng tròn</strong> hoặc <strong>+ Trận</strong> để tạo lịch.</td></tr>'}
                    </tbody>
                  </table>
                </div>
              </div>
            `;
            grpGrid.appendChild(box);
          });
        }

        // Khởi tạo và chuẩn hóa các nhánh Knockout
        if (!data.semiFinal1) data.semiFinal1 = {};
        if (!data.semiFinal1.teams || data.semiFinal1.teams.includes('Nhất D') || data.semiFinal1.teams.includes('Nhất A — Nhất D')) {
          data.semiFinal1.teams = 'Nhất Bảng A — Nhì Bảng B';
        }
        if (!data.semiFinal1.time) data.semiFinal1.time = 'CN 15/11 • 08:00';

        if (!data.semiFinal2) data.semiFinal2 = {};
        if (!data.semiFinal2.teams || data.semiFinal2.teams.includes('Nhất C') || data.semiFinal2.teams.includes('Nhất B — Nhất C')) {
          data.semiFinal2.teams = 'Nhất Bảng B — Nhì Bảng A';
        }
        if (!data.semiFinal2.time) data.semiFinal2.time = 'CN 15/11 • 09:15';

        if (!data.thirdPlace) data.thirdPlace = {};
        if (!data.thirdPlace.teams || data.thirdPlace.teams.includes('Thua BK1')) {
          data.thirdPlace.teams = 'Thua Bán kết 1 — Thua Bán kết 2';
        }
        if (!data.thirdPlace.time) data.thirdPlace.time = 'CN 15/11 • 14:00';

        if (!data.finals) data.finals = {};
        if (!data.finals.qualified || data.finals.qualified.includes('suất 3') || data.finals.qualified.includes('Hạng Ba')) {
          data.finals.qualified = 'Thắng Bán kết 1 • Thắng Bán kết 2';
        }
        if (!data.finals.time) data.finals.time = 'CN 15/11 • 15:30';

        // Nạp và đồng bộ giá trị vào 4 ô Knockout
        // Bán Kết 1
        var bk1ElTime = document.getElementById('sched_bk1_time');
        if (bk1ElTime) bk1ElTime.value = data.semiFinal1.time || '';
        var bk1ElVen = document.getElementById('sched_bk1_venue');
        if (bk1ElVen) bk1ElVen.value = data.semiFinal1.venue || defaultKnockoutVenue;
        var bk1ElMatch = document.getElementById('sched_bk1_match');
        if (bk1ElMatch) bk1ElMatch.value = data.semiFinal1.teams || 'Nhất Bảng A — Nhì Bảng B';
        var bk1ElScore = document.getElementById('sched_bk1_score');
        if (bk1ElScore) bk1ElScore.value = data.semiFinal1.score || '';

        // Bán Kết 2
        var bk2ElTime = document.getElementById('sched_bk2_time');
        if (bk2ElTime) bk2ElTime.value = data.semiFinal2.time || '';
        var bk2ElVen = document.getElementById('sched_bk2_venue');
        if (bk2ElVen) bk2ElVen.value = data.semiFinal2.venue || defaultKnockoutVenue;
        var bk2ElMatch = document.getElementById('sched_bk2_match');
        if (bk2ElMatch) bk2ElMatch.value = data.semiFinal2.teams || 'Nhất Bảng B — Nhì Bảng A';
        var bk2ElScore = document.getElementById('sched_bk2_score');
        if (bk2ElScore) bk2ElScore.value = data.semiFinal2.score || '';

        // Tranh Hạng Ba
        var thirdElTime = document.getElementById('sched_third_time');
        if (thirdElTime) thirdElTime.value = data.thirdPlace.time || '';
        var thirdElVen = document.getElementById('sched_third_venue');
        if (thirdElVen) thirdElVen.value = data.thirdPlace.venue || defaultKnockoutVenue;
        var thirdElMatch = document.getElementById('sched_third_match');
        if (thirdElMatch) thirdElMatch.value = data.thirdPlace.teams || 'Thua Bán kết 1 — Thua Bán kết 2';
        var thirdElScore = document.getElementById('sched_third_score');
        if (thirdElScore) thirdElScore.value = data.thirdPlace.score || '';

        // Chung Kết
        var finElTime = document.getElementById('sched_finals_time');
        if (finElTime) finElTime.value = data.finals.time || '';
        var finElVen = document.getElementById('sched_finals_venue');
        if (finElVen) finElVen.value = data.finals.venue || defaultKnockoutVenue;
        var finElQual = document.getElementById('sched_finals_qual');
        if (finElQual) finElQual.value = data.finals.qualified || 'Thắng Bán kết 1 — Thắng Bán kết 2';
        var finElScore = document.getElementById('sched_finals_score');
        if (finElScore) finElScore.value = data.finals.score || '';

        // Nạp sơ đồ thi đấu dạng nhánh kẻ ở dưới cùng
        var branchContent = document.getElementById('adminKnockoutBranchContent');
        if (branchContent) {
          branchContent.innerHTML = renderTournamentBranchSvg(clusterKey, data);
        }

        // Tự động gắn bộ lắng nghe lưu sau 3 giây
        attachScheduleAutoSaveListener();
      }

      function saveScheduleConfigFromAdmin(silent) {
        var clSelect = document.getElementById('adminScheduleClusterSelect');
        var clusterKey = clSelect ? clSelect.value : 'Sân 1';
        if (!appConfig.scheduleData) appConfig.scheduleData = {};
        if (!appConfig.scheduleData[clusterKey]) appConfig.scheduleData[clusterKey] = { groups: {} };

        var data = appConfig.scheduleData[clusterKey];
        data.clusterName = clusterKey;

        var tournamentVenue = (appConfig.diaDiem || '').trim();

        var fmtEl = document.getElementById('adminTournFormat');
        if (fmtEl) data.format = fmtEl.value;

        var grpCountEl = document.getElementById('adminGroupsCountSelect');
        if (grpCountEl) data.groupsCount = parseInt(grpCountEl.value, 10) || 1;

        var advRuleEl = document.getElementById('adminAdvanceRule');
        if (advRuleEl) data.advanceRule = advRuleEl.value;

        var groupKeys = Object.keys(data.groups || {});
        if (groupKeys.length === 0) groupKeys = ['A'];

        groupKeys.forEach(function(k) {
          var countVal = document.getElementById('admin_grp_count_' + k) ? document.getElementById('admin_grp_count_' + k).value.trim() : '3 trận';
          var textVal = document.getElementById('admin_grp_teams_' + k) ? document.getElementById('admin_grp_teams_' + k).value.trim() : '';

          var teams = [];
          if (textVal) {
            var lines = textVal.split('\n');
            lines.forEach(function(l, idx) {
              l = l.trim();
              if (!l) return;
              var parts = l.split('|');
              var namePart = (parts[0] || '').trim();
              var ptsPart = (parts[1] || '0đ').trim();

              var code = k + (idx + 1);
              var teamName = namePart;
              if (namePart.includes('. ')) {
                var p2 = namePart.split('. ');
                code = p2[0];
                teamName = p2.slice(1).join('. ');
              }

              teams.push({
                stt: String(idx + 1),
                code: code,
                name: teamName,
                points: ptsPart
              });
            });
          }

          var existingMatches = (data.groups[k] && data.groups[k].matches) ? data.groups[k].matches : [];
          var updatedMatches = [];
          for (var mIdx = 0; mIdx < 60; mIdx++) {
            var timeEl = document.getElementById('m_time_' + k + '_' + mIdx);
            if (!timeEl) break;
            var t1El = document.getElementById('m_t1_' + k + '_' + mIdx);
            var scEl = document.getElementById('m_sc_' + k + '_' + mIdx);
            var t2El = document.getElementById('m_t2_' + k + '_' + mIdx);
            var venEl = document.getElementById('m_ven_' + k + '_' + mIdx);

            updatedMatches.push({
              id: 'M' + (mIdx + 1),
              time: timeEl.value.trim() || '07:30',
              team1: t1El ? t1El.value.trim() : '',
              score: scEl ? scEl.value.trim() : '',
              team2: t2El ? t2El.value.trim() : '',
              venue: venEl ? venEl.value.trim() : (tournamentVenue || clusterKey),
              status: scEl && scEl.value.trim() ? 'FINISHED' : 'SCHEDULED'
            });
          }

          if (updatedMatches.length === 0 && existingMatches.length > 0) {
            updatedMatches = existingMatches;
          }

          var startAmEl = document.getElementById('grp_start_am_' + k);
          var matchesAmEl = document.getElementById('grp_matches_am_' + k);
          var startPmEl = document.getElementById('grp_start_pm_' + k);
          var durEl = document.getElementById('grp_dur_' + k);
          var breakEl = document.getElementById('grp_break_' + k);

          var timeConfig = {
            startAm: startAmEl ? startAmEl.value.trim() : '07:30',
            matchesAm: matchesAmEl ? parseInt(matchesAmEl.value, 10) || 3 : 3,
            startPm: startPmEl ? startPmEl.value.trim() : '14:00',
            duration: durEl ? parseInt(durEl.value, 10) || 40 : 40,
            breakMin: breakEl ? parseInt(breakEl.value, 10) || 10 : 10
          };

          if (!data.groups) data.groups = {};
          data.groups[k] = {
            title: 'Bảng ' + k,
            matchCount: updatedMatches.length > 0 ? (updatedMatches.length + ' trận') : countVal,
            teams: teams,
            matches: updatedMatches,
            timeConfig: timeConfig
          };
        });

        data.semiFinal1 = {
          title: 'Bán kết 1 • Trận 60',
          time: document.getElementById('sched_bk1_time') ? document.getElementById('sched_bk1_time').value.trim() : '',
          venue: document.getElementById('sched_bk1_venue') ? document.getElementById('sched_bk1_venue').value.trim() : (tournamentVenue || clusterKey),
          teams: document.getElementById('sched_bk1_match') ? document.getElementById('sched_bk1_match').value.trim() : '',
          score: document.getElementById('sched_bk1_score') ? document.getElementById('sched_bk1_score').value.trim() : ''
        };

        data.semiFinal2 = {
          title: 'Bán kết 2 • Trận 61',
          time: document.getElementById('sched_bk2_time') ? document.getElementById('sched_bk2_time').value.trim() : '',
          venue: document.getElementById('sched_bk2_venue') ? document.getElementById('sched_bk2_venue').value.trim() : (tournamentVenue || clusterKey),
          teams: document.getElementById('sched_bk2_match') ? document.getElementById('sched_bk2_match').value.trim() : '',
          score: document.getElementById('sched_bk2_score') ? document.getElementById('sched_bk2_score').value.trim() : ''
        };

        data.thirdPlace = {
          title: 'Tranh Hạng Ba • Trận 62',
          time: document.getElementById('sched_third_time') ? document.getElementById('sched_third_time').value.trim() : '',
          venue: document.getElementById('sched_third_venue') ? document.getElementById('sched_third_venue').value.trim() : (tournamentVenue || clusterKey),
          teams: document.getElementById('sched_third_match') ? document.getElementById('sched_third_match').value.trim() : '',
          score: document.getElementById('sched_third_score') ? document.getElementById('sched_third_score').value.trim() : ''
        };

        data.finals = {
          title: 'Vòng chung kết',
          time: document.getElementById('sched_finals_time') ? document.getElementById('sched_finals_time').value.trim() : '',
          venue: document.getElementById('sched_finals_venue') ? document.getElementById('sched_finals_venue').value.trim() : (tournamentVenue || clusterKey),
          qualified: document.getElementById('sched_finals_qual') ? document.getElementById('sched_finals_qual').value.trim() : '',
          score: document.getElementById('sched_finals_score') ? document.getElementById('sched_finals_score').value.trim() : ''
        };

        // Lưu vào cấu hình hệ thống
        saveAppConfig(appConfig);
        renderOngoingShowcase();
        if (typeof syncAllTargets === 'function') syncAllTargets(false);

        // Cập nhật lại sơ đồ nhánh ở dưới
        var branchContent = document.getElementById('adminKnockoutBranchContent');
        if (branchContent) {
          branchContent.innerHTML = renderTournamentBranchSvg(clusterKey, data);
        }

        if (!silent) {
          alert('💾 Đã lưu cấu hình thể thức & lịch thi đấu ' + clusterKey + ' thành công!');
        }
      }

      // =========================================================
      // CHỨC NĂNG NẠP ĐỘI CHO BAN TỔ CHỨC (ZALO / GOOGLE DRIVE / SHEETS / THÊM TAY)
      // =========================================================
      var parsedImportTeamsList = [];

      function openImportTeamsModal() {
        var modal = document.getElementById('importTeamsModal');
        if (!modal) return;

        // Điền danh sách môn thi đấu
        var sportSelect = document.getElementById('importTargetSportSelect');
        if (sportSelect) {
          sportSelect.innerHTML = '';
          (appConfig.sports || []).forEach(function(s) {
            var opt = document.createElement('option');
            opt.value = s.id;
            opt.textContent = s.name;
            if (s.id === appConfig.activeSport) opt.selected = true;
            sportSelect.appendChild(opt);
          });
        }

        // Đặt lại các trường nhập liệu
        var gsheetInput = document.getElementById('importGSheetUrl');
        if (gsheetInput) gsheetInput.value = '';
        var zaloArea = document.getElementById('importZaloTextarea');
        if (zaloArea) zaloArea.value = '';
        parsedImportTeamsList = [];
        renderImportPreviewTable();

        switchImportTab('DRIVE');
        modal.classList.remove('hidden');
      }

      function closeImportTeamsModal() {
        var modal = document.getElementById('importTeamsModal');
        if (modal) modal.classList.add('hidden');
      }

      function switchImportTab(tab) {
        var btnDrive = document.getElementById('tabBtnImportDrive');
        var btnZalo = document.getElementById('tabBtnImportZalo');
        var contentDrive = document.getElementById('importTabContent_DRIVE');
        var contentZalo = document.getElementById('importTabContent_ZALO');

        if (tab === 'DRIVE') {
          if (btnDrive) btnDrive.className = 'flex-1 py-1.5 px-3 rounded-[8px] bg-white text-[#06301a] font-bold shadow-subtle flex items-center justify-center gap-1.5 transition-all cursor-pointer';
          if (btnZalo) btnZalo.className = 'flex-1 py-1.5 px-3 rounded-[8px] text-zinc-600 hover:text-zinc-900 font-medium flex items-center justify-center gap-1.5 transition-all cursor-pointer';
          if (contentDrive) contentDrive.classList.remove('hidden');
          if (contentZalo) contentZalo.classList.add('hidden');
        } else {
          if (btnZalo) btnZalo.className = 'flex-1 py-1.5 px-3 rounded-[8px] bg-white text-[#06301a] font-bold shadow-subtle flex items-center justify-center gap-1.5 transition-all cursor-pointer';
          if (btnDrive) btnDrive.className = 'flex-1 py-1.5 px-3 rounded-[8px] text-zinc-600 hover:text-zinc-900 font-medium flex items-center justify-center gap-1.5 transition-all cursor-pointer';
          if (contentZalo) contentZalo.classList.remove('hidden');
          if (contentDrive) contentDrive.classList.add('hidden');
        }
      }

      function handleZaloPasteInput() {
        var area = document.getElementById('importZaloTextarea');
        if (!area) return;
        var text = area.value.trim();
        parsedImportTeamsList = parseZaloOrPastedLines(text);
        renderImportPreviewTable();
      }

      function parseZaloOrPastedLines(rawText) {
        if (!rawText) return [];
        var lines = rawText.split('\n');
        var result = [];

        lines.forEach(function(line) {
          var clean = line.trim();
          if (!clean) return;

          // Bỏ qua các dòng tiêu đề nếu có
          if (/^(STT|DANH SÁCH|DANH SACH|CÁC ĐỘI|TÊN ĐỘI|DON VI|ĐƠN VỊ)/i.test(clean) && clean.length < 30) return;

          // Bỏ số thứ tự đầu dòng (1. 2. 1- 2- Đội 1:...)
          clean = clean.replace(/^(Đội\s*\d+[\s:.-]*|\d+[\s\t]*[./\-)\]:]\s*)/i, '').trim();
          if (!clean) return;

          var parts = [];
          if (clean.includes('\t')) {
            parts = clean.split('\t').map(function(p) { return p.trim(); });
          } else if (clean.includes('|')) {
            parts = clean.split('|').map(function(p) { return p.trim(); });
          } else if (clean.includes(' - ')) {
            parts = clean.split(' - ').map(function(p) { return p.trim(); });
          } else if (clean.includes(';')) {
            parts = clean.split(';').map(function(p) { return p.trim(); });
          } else {
            parts = [clean];
          }

          var teamName = parts[0] || '';
          var leader = parts[1] || '';
          var phone = parts[2] || '';

          // Nhận diện nếu cột 2 là số điện thoại
          if (leader && /^[0-9+().\s-]{8,15}$/.test(leader) && !phone) {
            phone = leader;
            leader = '';
          }

          if (teamName) {
            result.push({
              teamName: teamName,
              leader: leader || 'Ban Tổ Chức',
              phone: phone || ''
            });
          }
        });

        return result;
      }

      async function fetchAndParseGoogleSheet() {
        var input = document.getElementById('importGSheetUrl');
        var btn = document.getElementById('btnFetchGSheet');
        if (!input || !input.value.trim()) {
          alert('Vui lòng dán đường link Google Sheets vào ô trước khi bấm tải!');
          return;
        }

        var url = input.value.trim();
        var match = url.match(/\/d\/([a-zA-Z0-9-_]+)/);
        if (!match || !match[1]) {
          alert('Đường link Google Sheets không đúng định dạng!\nLink chuẩn dạng: https://docs.google.com/spreadsheets/d/.../edit');
          return;
        }

        var sheetId = match[1];
        var csvUrls = [
          'https://docs.google.com/spreadsheets/d/' + sheetId + '/gviz/tq?tqx=out:csv',
          'https://docs.google.com/spreadsheets/d/' + sheetId + '/export?format=csv'
        ];

        var oldBtnHtml = btn ? btn.innerHTML : '';
        if (btn) {
          btn.innerHTML = '<span>⏳ Đang tải...</span>';
          btn.disabled = true;
        }

        var successText = null;

        for (var i = 0; i < csvUrls.length; i++) {
          try {
            var res = await fetch(csvUrls[i]);
            if (res.ok) {
              successText = await res.text();
              if (successText && successText.length > 5) break;
            }
          } catch (e) {
            // tiếp tục thử link kế tiếp
          }
        }

        if (btn) {
          btn.innerHTML = oldBtnHtml;
          btn.disabled = false;
        }

        if (successText) {
          parsedImportTeamsList = parseCsvData(successText);
          renderImportPreviewTable();
          if (parsedImportTeamsList.length > 0) {
            alert('🎉 Đã tải thành công ' + parsedImportTeamsList.length + ' đội từ Google Sheet!\nBạn hãy kiểm tra bảng xem trước bên dưới và bấm "Xác Nhận Nạp Đội".');
          } else {
            alert('Đã kết nối được file Google Sheet nhưng chưa tìm thấy dòng dữ liệu đội bóng nào hợp lệ.');
          }
        } else {
          // Bị CORS hoặc file riêng tư
          openUxConfirmDialog({
            icon: '📋',
            title: 'Không Thể Tải Trực Tiếp Google Sheet',
            desc: 'File chưa mở quyền chia sẻ công khai hoặc bị chặn CORS. Hãy mở bảng tính, nhấn Ctrl+A rồi Ctrl+C, sau đó chuyển sang tab Dán từ Zalo / Excel để nạp ngay!',
            confirmLabel: 'Chuyển Sang Tab Dán Nhanh',
            onConfirm: function() {
              switchImportTab('ZALO');
              var zArea = document.getElementById('importZaloTextarea');
              if (zArea) zArea.focus();
            }
          });
        }
      }

      function parseCsvData(csvText) {
        var lines = csvText.split(/\r?\n/).filter(function(l) { return l.trim().length > 0; });
        if (lines.length === 0) return [];

        var parsedRows = lines.map(function(line) {
          var row = [];
          var inQuotes = false;
          var curVal = '';
          for (var i = 0; i < line.length; i++) {
            var char = line[i];
            if (char === '"' || char === "'") {
              inQuotes = !inQuotes;
            } else if (char === ',' && !inQuotes) {
              row.push(curVal.trim().replace(/^["']|["']$/g, ''));
              curVal = '';
            } else {
              curVal += char;
            }
          }
          row.push(curVal.trim().replace(/^["']|["']$/g, ''));
          return row;
        });

        if (parsedRows.length === 0) return [];

        // Tìm dòng tiêu đề
        var headerIdx = 0;
        var nameCol = 0;
        var leaderCol = -1;
        var phoneCol = -1;

        for (var r = 0; r < Math.min(3, parsedRows.length); r++) {
          var row = parsedRows[r];
          for (var c = 0; c < row.length; c++) {
            var cell = (row[c] || '').toLowerCase();
            if (cell.includes('tên đội') || cell.includes('đơn vị') || cell.includes('clb') || cell.includes('đoàn')) {
              nameCol = c;
              headerIdx = r + 1;
            }
            if (cell.includes('trưởng đoàn') || cell.includes('hlv') || cell.includes('đại diện') || cell.includes('liên hệ')) {
              leaderCol = c;
              headerIdx = r + 1;
            }
            if (cell.includes('sđt') || cell.includes('điện thoại') || cell.includes('phone') || cell.includes('zalo')) {
              phoneCol = c;
              headerIdx = r + 1;
            }
          }
          if (headerIdx > 0) break;
        }

        var results = [];
        for (var r = headerIdx; r < parsedRows.length; r++) {
          var row = parsedRows[r];
          var teamName = row[nameCol] || (row[0] && !/^\d+$/.test(row[0]) ? row[0] : row[1]);
          if (!teamName || teamName.length < 2) continue;
          if (/^(stt|thứ tự|tổng|ghi chú)$/i.test(teamName.trim())) continue;

          var leader = leaderCol >= 0 ? (row[leaderCol] || '') : (row[nameCol + 1] || '');
          var phone = phoneCol >= 0 ? (row[phoneCol] || '') : (row[nameCol + 2] || '');

          results.push({
            teamName: teamName.trim(),
            leader: leader.trim() || 'Ban Tổ Chức',
            phone: phone.trim() || ''
          });
        }
        return results;
      }

      function renderImportPreviewTable() {
        var tbody = document.getElementById('importPreviewTableBody');
        var box = document.getElementById('importPreviewContainer');
        var badge = document.getElementById('importPastedCountBadge');
        var total = document.getElementById('importPreviewTotal');
        if (!tbody || !box) return;

        if (badge) badge.textContent = parsedImportTeamsList.length + ' đội hợp lệ';
        if (total) total.textContent = '(' + parsedImportTeamsList.length + ')';

        if (parsedImportTeamsList.length === 0) {
          box.classList.add('hidden');
          tbody.innerHTML = '';
          return;
        }

        box.classList.remove('hidden');
        tbody.innerHTML = parsedImportTeamsList.map(function(item, idx) {
          return `
            <tr class="hover:bg-zinc-50">
              <td class="p-2 text-center font-mono font-bold text-zinc-500">${idx + 1}</td>
              <td class="p-2 font-bold text-zinc-900">${item.teamName}</td>
              <td class="p-2 text-zinc-700">${item.leader || '—'}</td>
              <td class="p-2 font-mono text-zinc-600">${item.phone || '—'}</td>
            </tr>
          `;
        }).join('');
      }

      function executeConfirmImportTeams() {
        if (!parsedImportTeamsList || parsedImportTeamsList.length === 0) {
          alert('Chưa có đội nào trong danh sách nhận diện!\nVui lòng dán danh sách từ Zalo hoặc tải từ Google Sheet trước.');
          return;
        }

        var sportSelect = document.getElementById('importTargetSportSelect');
        var chosenSportId = sportSelect ? sportSelect.value : (appConfig.activeSport || (appConfig.sports && appConfig.sports[0] ? appConfig.sports[0].id : ''));
        var chosenSport = (appConfig.sports || []).find(function(s) { return s.id === chosenSportId; }) || (appConfig.sports && appConfig.sports[0]);
        var autoApproveCheck = document.getElementById('importAutoApproveCheck');
        var isApproved = autoApproveCheck ? autoApproveCheck.checked : true;

        var regs = loadRegistrations();
        var nowStr = formatNowVietnam();

        var addedCount = 0;
        parsedImportTeamsList.forEach(function(item, idx) {
          var code = 'DK-BTC-' + Math.random().toString(36).substr(2, 6).toUpperCase();
          regs.push({
            code: code,
            sportId: chosenSport ? chosenSport.id : 'SPORT',
            sportName: chosenSport ? chosenSport.name : 'Môn Thi Đấu',
            donVi: item.teamName,
            truongDoan: item.leader || 'Đại diện BTC',
            sdt: item.phone || '',
            mauAo: 'Tự do',
            time: nowStr,
            status: isApproved ? 'APPROVED' : 'PENDING',
            athletes: []
          });

          if (!appConfig.hoSoDangKy) appConfig.hoSoDangKy = [];
          appConfig.hoSoDangKy.push({
            maHoSo: code,
            tenDonVi: item.teamName,
            tenDoan: item.teamName,
            truongDoan: item.leader || 'Đại diện BTC',
            sdt: item.phone || ''
          });
          addedCount++;
        });

        saveRegistrations(regs);
        saveAppConfig(appConfig);
        if (typeof pushToGoogleDrive === 'function') pushToGoogleDrive('SYNC_ALL', { config: appConfig, registrations: regs });

        updateTopStats();
        renderAdminDataTable();
        renderSportsGrid(currentCategory);

        closeImportTeamsModal();
        alert('🎉 ĐÃ NẠP THÀNH CÔNG ' + addedCount + ' ĐỘI VÀO HỆ THỐNG!\n- Các đội đã được lưu vào mục "Duyệt Hồ Sơ Đăng Ký".\n- Bạn có thể vào Tab Lịch Thi Đấu bấm "⚡ Bốc Thăm Từ Hồ Sơ Đăng Ký" để chia bảng và xếp lịch ngay.');
      }

      // THÊM ĐỘI THỦ CÔNG
      function openManualAddTeamModal() {
        var modal = document.getElementById('manualAddTeamModal');
        if (!modal) return;
        var sSelect = document.getElementById('manualTeamSportSelect');
        if (sSelect) {
          sSelect.innerHTML = '';
          (appConfig.sports || []).forEach(function(s) {
            var opt = document.createElement('option');
            opt.value = s.id;
            opt.textContent = s.name;
            if (s.id === appConfig.activeSport) opt.selected = true;
            sSelect.appendChild(opt);
          });
        }
        var nameInput = document.getElementById('manualTeamName');
        if (nameInput) nameInput.value = '';
        var leaderInput = document.getElementById('manualTeamLeader');
        if (leaderInput) leaderInput.value = '';
        var phoneInput = document.getElementById('manualTeamPhone');
        if (phoneInput) phoneInput.value = '';
        var colorInput = document.getElementById('manualTeamColor');
        if (colorInput) colorInput.value = '';
        var athArea = document.getElementById('manualTeamAthletes');
        if (athArea) athArea.value = '';

        modal.classList.remove('hidden');
      }

      function closeManualAddTeamModal() {
        var modal = document.getElementById('manualAddTeamModal');
        if (modal) modal.classList.add('hidden');
      }

      function handleManualAddTeamSubmit(e) {
        if (e) e.preventDefault();
        var nameInput = document.getElementById('manualTeamName');
        var teamName = nameInput ? nameInput.value.trim() : '';
        if (!teamName) {
          alert('Vui lòng nhập tên Đội / Đơn Vị!');
          return;
        }

        var sSelect = document.getElementById('manualTeamSportSelect');
        var chosenSportId = sSelect ? sSelect.value : (appConfig.activeSport || '');
        var chosenSport = (appConfig.sports || []).find(function(s) { return s.id === chosenSportId; }) || (appConfig.sports && appConfig.sports[0]);

        var leader = document.getElementById('manualTeamLeader') ? document.getElementById('manualTeamLeader').value.trim() : '';
        var phone = document.getElementById('manualTeamPhone') ? document.getElementById('manualTeamPhone').value.trim() : '';
        var color = document.getElementById('manualTeamColor') ? document.getElementById('manualTeamColor').value.trim() : '';
        var athText = document.getElementById('manualTeamAthletes') ? document.getElementById('manualTeamAthletes').value.trim() : '';

        var athletes = [];
        if (athText) {
          athletes = athText.split('\n').map(function(line) {
            var n = line.trim();
            return n ? { name: n } : null;
          }).filter(Boolean);
        }

        var regs = loadRegistrations();
        var code = 'DK-BTC-' + Math.random().toString(36).substr(2, 6).toUpperCase();
        var nowStr = formatNowVietnam();

        regs.push({
          code: code,
          sportId: chosenSport ? chosenSport.id : 'SPORT',
          sportName: chosenSport ? chosenSport.name : 'Môn Thi Đấu',
          donVi: teamName,
          truongDoan: leader || 'Ban Tổ Chức',
          sdt: phone || '',
          mauAo: color || 'Tự do',
          time: nowStr,
          status: 'APPROVED',
          athletes: athletes
        });

        if (!appConfig.hoSoDangKy) appConfig.hoSoDangKy = [];
        appConfig.hoSoDangKy.push({
          maHoSo: code,
          tenDonVi: teamName,
          tenDoan: teamName,
          truongDoan: leader || 'Ban Tổ Chức',
          sdt: phone || ''
        });

        saveRegistrations(regs);
        saveAppConfig(appConfig);
        if (typeof pushToGoogleDrive === 'function') pushToGoogleDrive('SYNC_ALL', { config: appConfig, registrations: regs });

        updateTopStats();
        renderAdminDataTable();
        renderSportsGrid(currentCategory);

        closeManualAddTeamModal();
        alert('🎉 Đã thêm đội "' + teamName + '" vào hệ thống thành công với trạng thái ĐÃ DUYỆT!');
      }

      function adminSwitchToOngoingMatch() {
        var activeSportId = appConfig.activeSport || (appConfig.sports && appConfig.sports[0] ? appConfig.sports[0].id : '');
        var sport = (appConfig.sports || []).find(function(s) { return s.id === activeSportId; }) || (appConfig.sports && appConfig.sports[0]);
        if (!sport) {
          alert('Không tìm thấy môn thi đấu!');
          return;
        }

        openUxConfirmDialog({
          icon: '🏁',
          title: 'Kết Thúc Đăng Ký & Bắt Đầu Thi Đấu',
          desc: 'Chuyển môn "' + sport.name + '" sang trạng thái 🔴 Đang thi đấu và đưa lịch thi đấu ra trang chủ?',
          confirmLabel: 'Bắt Đầu Thi Đấu Ngay',
          onConfirm: function() {
            sport.status = 'IN_PROGRESS';
            saveAppConfig(appConfig);
            renderAdminSportsTable();
            renderSportsGrid(currentCategory);
            updateTopStats();
            renderOngoingShowcase();
            if (typeof syncAllTargets === 'function') syncAllTargets(true);
            showToast('Đã chuyển "' + sport.name + '" sang Đang thi đấu!', 'success');
          }
        });
      }

      var currentLiveVenueFilter = 'ALL';

      function setOngoingVenueFilter(vKey) {
        currentLiveVenueFilter = vKey;
        renderOngoingShowcase();
      }

      function renderOngoingShowcase() {
        var section = document.getElementById('ongoingTournamentsSection');
        var container = document.getElementById('ongoingCardsContainer');
        var countBadge = document.getElementById('ongoingCountBadge');
        var fixturesContainer = document.getElementById('liveFixturesContainer');
        var venueTabsContainer = document.getElementById('liveFixturesVenueTabs');
        var statsSummaryEl = document.getElementById('liveFixturesStatsSummary');
        if (!container || !section) return;

        var isDeadlinePassed = new Date(appConfig.hanChot).getTime() <= new Date().getTime();
        var ongoingSports = (appConfig.sports || []).filter(function(s) {
          return s.status === 'IN_PROGRESS' || (s.status === 'OPEN' && isDeadlinePassed);
        });

        if (ongoingSports.length === 0) {
          section.classList.add('hidden');
          return;
        }

        section.classList.remove('hidden');
        if (countBadge) countBadge.textContent = ongoingSports.length;

        container.innerHTML = '';
        ongoingSports.forEach(function(s) {
          var quota = s.quota || 16;
          var card = document.createElement('div');
          card.className = 'ongoing-glow-card bg-[#072415] rounded-[14px] p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 transition-all shadow-elevated border border-amber-500/80';
          card.innerHTML = `
            <div class="flex items-start sm:items-center gap-3.5 flex-1 min-w-0">
              <div class="w-11 h-11 rounded-[12px] bg-[#041a0f] border border-amber-400/50 text-amber-400 flex items-center justify-center text-xl flex-shrink-0 shadow-subtle">
                🏆
              </div>
              <div class="space-y-1 min-w-0 flex-1">
                <h3 class="font-black text-base sm:text-lg text-white tracking-tight truncate hover:text-[#8be33a] transition-colors cursor-pointer" onclick="openScheduleModal('${s.id}')">
                  ${s.name} - ${appConfig.tenGiai}
                </h3>
                <div class="flex flex-wrap items-center gap-2 text-xs text-zinc-300">
                  <span class="px-2 py-0.5 rounded bg-[#041a0f] border border-zinc-700 text-zinc-300 font-medium text-[11px]">${quota} đội tham gia</span>
                  <span>•</span>
                  <span class="text-zinc-400 text-[11px]">Khai mạc: ${appConfig.ngayKhaiMac}</span>
                  <span>•</span>
                  <span class="text-[#8be33a] font-semibold text-[11px]">Đang thi đấu & cập nhật kết quả</span>
                </div>
              </div>
            </div>

            <div class="flex items-center gap-3 sm:gap-4 self-end md:self-center flex-shrink-0">
              <button
                type="button"
                onclick="openScheduleModal('${s.id}')"
                class="px-4 py-2 rounded-full bg-[#8be33a] hover:bg-[#9ef04a] text-[#06301a] font-black text-xs sm:text-sm flex items-center gap-1.5 shadow-[0_0_18px_rgba(139,227,58,0.55)] cursor-pointer transition-all hover:scale-105 active:scale-95"
              >
                <svg class="w-4 h-4 text-[#06301a]" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5"/></svg>
                <span>Lịch thi đấu</span>
              </button>

              <div class="inline-flex items-center gap-1.5 text-xs font-bold text-[#8be33a] pl-1 select-none">
                <div class="flex items-end gap-0.5 h-4 w-3.5 pb-0.5">
                  <span class="w-1 bg-[#8be33a] rounded-full eq-bar-1 inline-block"></span>
                  <span class="w-1 bg-[#8be33a] rounded-full eq-bar-2 inline-block"></span>
                  <span class="w-1 bg-[#8be33a] rounded-full eq-bar-3 inline-block"></span>
                </div>
                <span class="tracking-wider uppercase text-[11px] font-black">ĐANG THI ĐẤU →</span>
              </div>
            </div>
          `;
          container.appendChild(card);
        });

        // TỔNG HỢP & SẮP XẾP LỊCH THI ĐẤU TUẦN TỰ (TRẬN 1 ĐẾN TRẬN CUỐI CÙNG)
        if (fixturesContainer) {
          var schedData = appConfig.scheduleData || {};
          var venueKeys = Object.keys(schedData);
          if (venueKeys.length === 0) {
            venueKeys = ['Sân 1'];
          }

          // Cập nhật các tab Lọc theo Sân
          if (venueTabsContainer) {
            venueTabsContainer.innerHTML = '';
            var allBtn = document.createElement('button');
            allBtn.type = 'button';
            allBtn.onclick = function() { setOngoingVenueFilter('ALL'); };
            allBtn.className = (currentLiveVenueFilter === 'ALL')
              ? 'px-3.5 py-1.5 rounded-full bg-[#8be33a] text-[#06301a] font-bold text-xs shadow-sm cursor-pointer whitespace-nowrap flex-shrink-0 transition-all'
              : 'px-3.5 py-1.5 rounded-full bg-[#041a0f] text-zinc-300 hover:text-white border border-zinc-700 font-medium text-xs cursor-pointer whitespace-nowrap flex-shrink-0 transition-all';
            allBtn.innerHTML = '⚡ Tất cả các sân';
            venueTabsContainer.appendChild(allBtn);

            venueKeys.forEach(function(vKey) {
              var btn = document.createElement('button');
              btn.type = 'button';
              btn.onclick = function() { setOngoingVenueFilter(vKey); };
              btn.className = (currentLiveVenueFilter === vKey)
                ? 'px-3.5 py-1.5 rounded-full bg-[#8be33a] text-[#06301a] font-bold text-xs shadow-sm cursor-pointer whitespace-nowrap flex-shrink-0 transition-all'
                : 'px-3.5 py-1.5 rounded-full bg-[#041a0f] text-zinc-300 hover:text-white border border-zinc-700 font-medium text-xs cursor-pointer whitespace-nowrap flex-shrink-0 transition-all';
              btn.innerHTML = '🏟️ ' + vKey;
              venueTabsContainer.appendChild(btn);
            });
          }

          // XÂY DỰNG DANH SÁCH CÁC TRẬN ĐẤU SẮP XẾP CHUẨN XÁC, ĐỐI XỨNG CÂN BẰNG
          fixturesContainer.innerHTML = '';

          function renderSingleMatchCard(m) {
            var isFinal = m.stageType === 'FINAL';
            var isThird = m.stageType === 'THIRD';
            var isSemi = m.stageType === 'SEMI';

            var cardBg = isFinal
              ? 'bg-gradient-to-r from-[#0a3820] via-[#124227] to-[#0a3820] border-amber-400/90 shadow-[0_0_20px_rgba(251,191,36,0.3)] ring-1 ring-amber-400/40'
              : (isThird
                ? 'bg-[#062917] border-amber-600/50 hover:border-amber-500/80'
                : (isSemi
                  ? 'bg-[#06261c] border-blue-500/40 hover:border-blue-400/70'
                  : 'bg-[#041a0f]/90 border-zinc-800 hover:border-[#8be33a]/50 hover:bg-[#062415]'));

            var badgeStyle = '';
            var badgeText = '';

            if (isFinal) {
              badgeStyle = 'bg-gradient-to-r from-amber-400 to-yellow-300 text-[#06301a] border border-amber-300 font-black text-xs shadow-md animate-pulse';
              badgeText = '👑 CHUNG KẾT 🏆';
            } else if (isThird) {
              badgeStyle = 'bg-amber-900/60 border border-amber-500/50 text-amber-200 font-bold text-xs';
              badgeText = '🥉 TRANH HẠNG 3';
            } else if (isSemi) {
              badgeStyle = 'bg-blue-900/60 border border-blue-400/50 text-blue-200 font-bold text-xs';
              badgeText = m.stageName.includes('Bán Kết 2') ? '⚡ BÁN KẾT 2' : '⚡ BÁN KẾT 1';
            } else {
              badgeStyle = 'bg-[#072415] border border-[#8be33a]/40 text-[#8be33a] font-mono font-bold text-xs';
              badgeText = 'TRẬN ' + m.matchNumber;
            }

            var row = document.createElement('div');
            row.className = `${cardBg} rounded-[14px] p-3 sm:p-3.5 border transition-all shadow-subtle flex flex-col sm:flex-row items-center justify-between gap-3`;
            row.innerHTML = `
              <!-- CỘT 1: HUY HIỆU & GIỜ ĐẤU (KHÔNG BAO GIỜ BỊ XUỐNG HÀNG) -->
              <div class="flex sm:flex-col items-center justify-between sm:justify-center gap-1 flex-shrink-0 w-full sm:w-36 border-b sm:border-b-0 border-zinc-800/60 pb-2 sm:pb-0">
                <div class="whitespace-nowrap px-3 py-1 rounded-[6px] ${badgeStyle} text-center font-bold text-xs">
                  ${badgeText}
                </div>
                <div class="font-mono font-bold text-[#8be33a] text-xs sm:text-sm pt-0.5">
                  ⏱️ ${m.time}
                </div>
              </div>

              <!-- CỘT 2: KHU VỰC THI ĐẤU (ĐỐI XỨNG CÂN BẰNG, TỶ SỐ / VS Ở CHÍNH GIỮA) -->
              <div class="flex-1 min-w-0 w-full py-0.5">
                <!-- Grid 3 phần: Đội 1 (45%) | VS (Cố định ở giữa) | Đội 2 (45%) -->
                <div class="grid grid-cols-[1fr_auto_1fr] items-center gap-2 sm:gap-3 w-full">
                  <div class="text-right truncate font-bold text-xs sm:text-sm md:text-base ${isFinal ? 'text-amber-300 font-black' : 'text-zinc-100'}" title="${m.team1}">
                    ${m.team1}
                  </div>
                  <div class="flex items-center justify-center flex-shrink-0 min-w-[50px] sm:min-w-[58px]">
                    <span class="px-2.5 py-0.5 rounded-[6px] ${m.score ? 'bg-amber-400 text-[#06301a] font-black text-xs sm:text-sm shadow-sm' : 'bg-[#041a0f] border border-zinc-700 text-amber-400 font-mono font-bold text-xs'}">
                      ${m.score ? m.score : 'VS'}
                    </span>
                  </div>
                  <div class="text-left truncate font-bold text-xs sm:text-sm md:text-base ${isFinal ? 'text-amber-300 font-black' : 'text-zinc-100'}" title="${m.team2}">
                    ${m.team2}
                  </div>
                </div>

                <!-- Thông tin phụ: Bảng đấu / Vòng đấu • Địa điểm / Sân • Trạng thái -->
                <div class="flex items-center justify-center gap-2 text-[11px] text-zinc-400 pt-1.5 text-center truncate">
                  <span class="${isFinal ? 'text-amber-300 font-semibold' : 'text-zinc-300 font-medium'} truncate">${m.stageName}</span>
                  <span class="text-zinc-600">•</span>
                  <span class="text-[#8be33a] font-semibold flex-shrink-0">🏟️ ${m.venue}</span>
                  <span class="text-zinc-600">•</span>
                  ${m.score ? '<span class="text-emerald-400 font-bold flex-shrink-0">✓ Đã kết thúc</span>' : '<span class="text-zinc-400 flex-shrink-0">⏳ Sắp diễn ra</span>'}
                </div>
              </div>

              <!-- CỘT 3: NÚT XEM SƠ ĐỒ -->
              <div class="hidden sm:flex items-center justify-end flex-shrink-0 w-28">
                <button
                  type="button"
                  onclick="openScheduleModal('${m.venue}')"
                  class="px-3 py-1.5 rounded-[8px] bg-[#041a0f] hover:bg-[#072415] text-[#8be33a] border border-[#8be33a]/30 font-bold text-xs flex items-center gap-1 cursor-pointer transition-all hover:scale-105 active:scale-95 shadow-subtle"
                >
                  <span>Xem sơ đồ</span>
                  <span>→</span>
                </button>
              </div>
            `;
            return row;
          }

          var totalMatchesCount = 0;

          if (currentLiveVenueFilter === 'ALL') {
            // 1. TẬP HỢP CÁC TRẬN VÒNG BẢNG THEO TỪNG CỤM SÂN
            var groupStageBlocks = [];

            venueKeys.forEach(function(cKey) {
              var vData = schedData[cKey];
              if (!vData || !vData.groups) return;

              var grpMatches = [];
              Object.keys(vData.groups).forEach(function(gKey) {
                var grp = vData.groups[gKey];
                if (grp && grp.matches && Array.isArray(grp.matches)) {
                  grp.matches.forEach(function(m) {
                    if (m && m.team1 && m.team2) {
                      grpMatches.push({
                        time: m.time || '07:30',
                        stageType: 'GROUP',
                        stageName: (grp.title || ('Bảng ' + gKey)) + ' • Vòng Bảng',
                        team1: m.team1,
                        team2: m.team2,
                        score: m.score || '',
                        venue: m.venue || cKey
                      });
                    }
                  });
                }
              });

              if (grpMatches.length > 0) {
                grpMatches.sort(function(a, b) {
                  return a.time.replace(/[^0-9:]/g, '').localeCompare(b.time.replace(/[^0-9:]/g, ''));
                });
                grpMatches.forEach(function(m, idx) {
                  m.matchNumber = idx + 1;
                });
                groupStageBlocks.push({
                  venueName: cKey,
                  matches: grpMatches
                });
                totalMatchesCount += grpMatches.length;
              }
            });

            // 2. TẬP HỢP CÁC TRẬN VÒNG LOẠI TRỰC TIẾP & CHUNG KẾT (BÁN KẾT, TRANH HẠNG 3, CHUNG KẾT)
            var knockoutMatches = [];
            var seenKnockout = {};

            venueKeys.forEach(function(cKey) {
              var vData = schedData[cKey];
              if (!vData) return;

              // Bán kết 1
              if (vData.semiFinal1 && vData.semiFinal1.teams) {
                var t = vData.semiFinal1.teams;
                var kId = 'BK1_' + t;
                if (!seenKnockout[kId]) {
                  seenKnockout[kId] = true;
                  var t1 = t.split('—')[0] ? t.split('—')[0].trim() : (t.split('-')[0] ? t.split('-')[0].trim() : 'Nhất Bảng A');
                  var t2 = t.split('—')[1] ? t.split('—')[1].trim() : (t.split('-')[1] ? t.split('-')[1].trim() : 'Nhì Bảng B');
                  var tm = vData.semiFinal1.time ? (vData.semiFinal1.time.includes('•') ? vData.semiFinal1.time.split('•')[1].trim() : vData.semiFinal1.time) : '08:00';
                  knockoutMatches.push({
                    order: 1,
                    time: tm,
                    stageType: 'SEMI',
                    stageName: 'Bán Kết 1 (Vòng Loại Trực Tiếp)',
                    team1: t1,
                    team2: t2,
                    score: vData.semiFinal1.score || '',
                    venue: vData.semiFinal1.venue || cKey
                  });
                }
              }

              // Bán kết 2
              if (vData.semiFinal2 && vData.semiFinal2.teams) {
                var t = vData.semiFinal2.teams;
                var kId = 'BK2_' + t;
                if (!seenKnockout[kId]) {
                  seenKnockout[kId] = true;
                  var t1 = t.split('—')[0] ? t.split('—')[0].trim() : (t.split('-')[0] ? t.split('-')[0].trim() : 'Nhất Bảng B');
                  var t2 = t.split('—')[1] ? t.split('—')[1].trim() : (t.split('-')[1] ? t.split('-')[1].trim() : 'Nhì Bảng A');
                  var tm = vData.semiFinal2.time ? (vData.semiFinal2.time.includes('•') ? vData.semiFinal2.time.split('•')[1].trim() : vData.semiFinal2.time) : '09:15';
                  knockoutMatches.push({
                    order: 2,
                    time: tm,
                    stageType: 'SEMI',
                    stageName: 'Bán Kết 2 (Vòng Loại Trực Tiếp)',
                    team1: t1,
                    team2: t2,
                    score: vData.semiFinal2.score || '',
                    venue: vData.semiFinal2.venue || cKey
                  });
                }
              }

              // Tranh Hạng Ba
              if (vData.thirdPlace && vData.thirdPlace.teams) {
                var t = vData.thirdPlace.teams;
                var kId = 'THIRD_' + t;
                if (!seenKnockout[kId]) {
                  seenKnockout[kId] = true;
                  var t1 = t.split('—')[0] ? t.split('—')[0].trim() : (t.split('-')[0] ? t.split('-')[0].trim() : 'Thua Bán kết 1');
                  var t2 = t.split('—')[1] ? t.split('—')[1].trim() : (t.split('-')[1] ? t.split('-')[1].trim() : 'Thua Bán kết 2');
                  var tm = vData.thirdPlace.time ? (vData.thirdPlace.time.includes('•') ? vData.thirdPlace.time.split('•')[1].trim() : vData.thirdPlace.time) : '14:00';
                  knockoutMatches.push({
                    order: 3,
                    time: tm,
                    stageType: 'THIRD',
                    stageName: 'Tranh Hạng Ba (Huy Chương Đồng 🥉)',
                    team1: t1,
                    team2: t2,
                    score: vData.thirdPlace.score || '',
                    venue: vData.thirdPlace.venue || cKey
                  });
                }
              }

              // Chung Kết
              if (vData.finals) {
                var qual = vData.finals.qualified || 'Thắng Bán kết 1 — Thắng Bán kết 2';
                var kId = 'FIN_' + qual;
                if (!seenKnockout[kId]) {
                  seenKnockout[kId] = true;
                  var t1 = 'Thắng Bán kết 1';
                  var t2 = 'Thắng Bán kết 2';
                  if (qual.includes('—')) {
                    var p = qual.split('—'); t1 = p[0].trim(); t2 = p[1].trim();
                  } else if (qual.includes(' - ')) {
                    var p = qual.split(' - '); t1 = p[0].trim(); t2 = p[1].trim();
                  } else if (qual.includes('•')) {
                    var p = qual.split('•'); t1 = p[0].trim(); t2 = p[1].trim();
                  }
                  var tm = vData.finals.time ? (vData.finals.time.includes('•') ? vData.finals.time.split('•')[1].trim() : vData.finals.time) : '15:30';
                  knockoutMatches.push({
                    order: 4,
                    time: tm,
                    stageType: 'FINAL',
                    stageName: 'Vòng Chung Kết (Tranh Cúp Vô Địch 🏆)',
                    team1: t1,
                    team2: t2,
                    score: vData.finals.score || '',
                    venue: vData.finals.venue || cKey
                  });
                }
              }
            });

            knockoutMatches.sort(function(a, b) { return a.order - b.order; });
            totalMatchesCount += knockoutMatches.length;

            if (statsSummaryEl) {
              statsSummaryEl.textContent = 'Tổng số: ' + totalMatchesCount + ' trận (Vòng bảng & Chung kết)';
            }

            if (totalMatchesCount === 0) {
              fixturesContainer.innerHTML = `
                <div class="p-6 rounded-[12px] bg-[#041a0f]/80 border border-zinc-800 text-center space-y-1">
                  <div class="text-amber-400 font-bold text-xs uppercase tracking-wider">Chưa có lịch thi đấu được công bố</div>
                  <div class="text-[11px] text-zinc-400">Ban Tổ Chức sẽ cập nhật thời gian, sân thi đấu và các cặp trận ngay sau khi bốc thăm chia bảng.</div>
                </div>
              `;
              return;
            }

            // HIỂN THỊ CÁC BẢNG ĐẤU VÒNG BẢNG THEO TỪNG CỤM SÂN
            groupStageBlocks.forEach(function(block) {
              var secHeader = document.createElement('div');
              secHeader.className = 'flex items-center justify-between px-3.5 py-2 rounded-[8px] bg-[#041a0f] border border-[#8be33a]/30 text-[#8be33a] font-bold text-xs mt-3 first:mt-0';
              secHeader.innerHTML = `
                <div class="flex items-center gap-2">
                  <span class="text-sm">🏟️</span>
                  <span class="uppercase tracking-wide text-white">VÒNG BẢNG: ${block.venueName}</span>
                </div>
                <span class="text-[11px] text-zinc-300 font-mono">${block.matches.length} trận (Trận 1 → Trận ${block.matches.length})</span>
              `;
              fixturesContainer.appendChild(secHeader);

              block.matches.forEach(function(m) {
                fixturesContainer.appendChild(renderSingleMatchCard(m));
              });
            });

            // HIỂN THỊ VÒNG LOẠI TRỰC TIẾP & CHUNG KẾT
            if (knockoutMatches.length > 0) {
              var koHeader = document.createElement('div');
              koHeader.className = 'flex items-center justify-between px-3.5 py-2 rounded-[8px] bg-gradient-to-r from-amber-950/80 to-[#072415] border border-amber-500/50 text-amber-300 font-bold text-xs mt-4';
              koHeader.innerHTML = `
                <div class="flex items-center gap-2">
                  <span class="text-base">👑</span>
                  <span class="uppercase tracking-wide text-amber-200">VÒNG BÁN KẾT, TRANH HẠNG BA & CHUNG KẾT 🏆</span>
                </div>
                <span class="text-[11px] text-amber-400 font-mono">${knockoutMatches.length} trận tranh cúp & huy chương</span>
              `;
              fixturesContainer.appendChild(koHeader);

              knockoutMatches.forEach(function(m) {
                fixturesContainer.appendChild(renderSingleMatchCard(m));
              });
            }

          } else {
            // LỌC THEO 1 SÂN CỤ THỂ
            var cKey = currentLiveVenueFilter;
            var vData = schedData[cKey];
            var singleVenueMatches = [];
            var matchSeq = 1;

            if (vData && vData.groups) {
              Object.keys(vData.groups).forEach(function(gKey) {
                var grp = vData.groups[gKey];
                if (grp && grp.matches && Array.isArray(grp.matches)) {
                  grp.matches.forEach(function(m) {
                    if (m && m.team1 && m.team2) {
                      singleVenueMatches.push({
                        time: m.time || '07:30',
                        stageType: 'GROUP',
                        stageName: (grp.title || ('Bảng ' + gKey)) + ' • Vòng Bảng',
                        team1: m.team1,
                        team2: m.team2,
                        score: m.score || '',
                        venue: m.venue || cKey
                      });
                    }
                  });
                }
              });
            }

            singleVenueMatches.sort(function(a, b) {
              return a.time.replace(/[^0-9:]/g, '').localeCompare(b.time.replace(/[^0-9:]/g, ''));
            });
            singleVenueMatches.forEach(function(m, idx) {
              m.matchNumber = idx + 1;
            });
            matchSeq = singleVenueMatches.length + 1;

            // Bán kết 1 nếu đá ở sân này
            if (vData && vData.semiFinal1 && vData.semiFinal1.teams) {
              var sVenue = vData.semiFinal1.venue || cKey;
              if (sVenue === cKey) {
                var t = vData.semiFinal1.teams;
                var t1 = t.split('—')[0] ? t.split('—')[0].trim() : (t.split('-')[0] ? t.split('-')[0].trim() : 'Nhất Bảng A');
                var t2 = t.split('—')[1] ? t.split('—')[1].trim() : (t.split('-')[1] ? t.split('-')[1].trim() : 'Nhì Bảng B');
                var tm = vData.semiFinal1.time ? (vData.semiFinal1.time.includes('•') ? vData.semiFinal1.time.split('•')[1].trim() : vData.semiFinal1.time) : '08:00';
                singleVenueMatches.push({
                  matchNumber: matchSeq++,
                  time: tm,
                  stageType: 'SEMI',
                  stageName: 'Bán Kết 1 (Vòng Loại Trực Tiếp)',
                  team1: t1,
                  team2: t2,
                  score: vData.semiFinal1.score || '',
                  venue: sVenue
                });
              }
            }

            // Bán kết 2 nếu đá ở sân này
            if (vData && vData.semiFinal2 && vData.semiFinal2.teams) {
              var sVenue = vData.semiFinal2.venue || cKey;
              if (sVenue === cKey) {
                var t = vData.semiFinal2.teams;
                var t1 = t.split('—')[0] ? t.split('—')[0].trim() : (t.split('-')[0] ? t.split('-')[0].trim() : 'Nhất Bảng B');
                var t2 = t.split('—')[1] ? t.split('—')[1].trim() : (t.split('-')[1] ? t.split('-')[1].trim() : 'Nhì Bảng A');
                var tm = vData.semiFinal2.time ? (vData.semiFinal2.time.includes('•') ? vData.semiFinal2.time.split('•')[1].trim() : vData.semiFinal2.time) : '09:15';
                singleVenueMatches.push({
                  matchNumber: matchSeq++,
                  time: tm,
                  stageType: 'SEMI',
                  stageName: 'Bán Kết 2 (Vòng Loại Trực Tiếp)',
                  team1: t1,
                  team2: t2,
                  score: vData.semiFinal2.score || '',
                  venue: sVenue
                });
              }
            }

            // Tranh hạng 3 nếu đá ở sân này
            if (vData && vData.thirdPlace && vData.thirdPlace.teams) {
              var sVenue = vData.thirdPlace.venue || cKey;
              if (sVenue === cKey) {
                var t = vData.thirdPlace.teams;
                var t1 = t.split('—')[0] ? t.split('—')[0].trim() : (t.split('-')[0] ? t.split('-')[0].trim() : 'Thua Bán kết 1');
                var t2 = t.split('—')[1] ? t.split('—')[1].trim() : (t.split('-')[1] ? t.split('-')[1].trim() : 'Thua Bán kết 2');
                var tm = vData.thirdPlace.time ? (vData.thirdPlace.time.includes('•') ? vData.thirdPlace.time.split('•')[1].trim() : vData.thirdPlace.time) : '14:00';
                singleVenueMatches.push({
                  matchNumber: matchSeq++,
                  time: tm,
                  stageType: 'THIRD',
                  stageName: 'Tranh Hạng Ba (Huy Chương Đồng 🥉)',
                  team1: t1,
                  team2: t2,
                  score: vData.thirdPlace.score || '',
                  venue: sVenue
                });
              }
            }

            // Chung kết nếu đá ở sân này
            if (vData && vData.finals) {
              var sVenue = vData.finals.venue || cKey;
              if (sVenue === cKey) {
                var qual = vData.finals.qualified || 'Thắng Bán kết 1 — Thắng Bán kết 2';
                var t1 = 'Thắng Bán kết 1';
                var t2 = 'Thắng Bán kết 2';
                if (qual.includes('—')) {
                  var p = qual.split('—'); t1 = p[0].trim(); t2 = p[1].trim();
                } else if (qual.includes(' - ')) {
                  var p = qual.split(' - '); t1 = p[0].trim(); t2 = p[1].trim();
                } else if (qual.includes('•')) {
                  var p = qual.split('•'); t1 = p[0].trim(); t2 = p[1].trim();
                }
                var tm = vData.finals.time ? (vData.finals.time.includes('•') ? vData.finals.time.split('•')[1].trim() : vData.finals.time) : '15:30';
                singleVenueMatches.push({
                  matchNumber: matchSeq++,
                  time: tm,
                  stageType: 'FINAL',
                  stageName: 'Vòng Chung Kết (Tranh Cúp Vô Địch 🏆)',
                  team1: t1,
                  team2: t2,
                  score: vData.finals.score || '',
                  venue: sVenue
                });
              }
            }

            totalMatchesCount = singleVenueMatches.length;

            if (statsSummaryEl) {
              statsSummaryEl.textContent = cKey + ': ' + totalMatchesCount + ' trận (Trận 1 → Trận ' + totalMatchesCount + ')';
            }

            if (totalMatchesCount === 0) {
              fixturesContainer.innerHTML = `
                <div class="p-6 rounded-[12px] bg-[#041a0f]/80 border border-zinc-800 text-center space-y-1">
                  <div class="text-amber-400 font-bold text-xs uppercase tracking-wider">Chưa có trận đấu nào trên ${cKey}</div>
                  <div class="text-[11px] text-zinc-400">Các trận đấu của sân này sẽ được hiển thị ngay sau khi bốc thăm hoặc lên lịch.</div>
                </div>
              `;
              return;
            }

            var venueBanner = document.createElement('div');
            venueBanner.className = 'flex items-center justify-between px-3.5 py-2 rounded-[8px] bg-[#041a0f] border border-[#8be33a]/30 text-[#8be33a] font-bold text-xs';
            venueBanner.innerHTML = `
              <div class="flex items-center gap-2">
                <span class="text-sm">🏟️</span>
                <span class="uppercase tracking-wide text-white">LỊCH THI ĐẤU TOÀN BỘ: ${cKey}</span>
              </div>
              <span class="text-[11px] text-zinc-300 font-mono font-medium">${totalMatchesCount} trận (Trận 1 → Trận ${totalMatchesCount})</span>
            `;
            fixturesContainer.appendChild(venueBanner);

            singleVenueMatches.forEach(function(m) {
              fixturesContainer.appendChild(renderSingleMatchCard(m));
            });
          }
        }
      }


      /* ----------------------------------------------------
         11. KHỞI CHẠY HỆ THỐNG
         ---------------------------------------------------- */
      window.addEventListener('resize', function() {
        if (!document.getElementById('scheduleModal').classList.contains('hidden')) {
          drawBracketSvgLines();
        }
      });

      
      // ---------------------------------------------------------
      // TÍNH NĂNG MỞ RỘNG: ZALO FLOATING WIDGET, BIÊN BẢN & THẺ VĐV
      // ---------------------------------------------------------
      function updateZaloFloatingWidget() {
        var phone = (appConfig && appConfig.hotline) ? appConfig.hotline : '0984.724.131';
        var cleanPhone = phone.replace(/[^0-9]/g, '');
        var link = document.getElementById('zaloFloatingLink');
        var phoneText = document.getElementById('zaloWidgetPhone');
        if (link) link.href = 'https://zalo.me/' + cleanPhone;
        if (phoneText) phoneText.textContent = phone;
      }

      function openZaloChatForReg(phone, donVi, code, status) {
        var cleanPhone = (phone || '').replace(/[^0-9]/g, '');
        if (!cleanPhone) {
          alert('Hồ sơ này không có số điện thoại!');
          return;
        }
        window.open('https://zalo.me/' + cleanPhone, '_blank');
      }

      function openMatchSheetModal(filterCode) {
        renderMatchSheet(filterCode);
        document.body.classList.add('print-match-sheet');
        document.getElementById('matchSheetModal').classList.remove('hidden');
      }

      function closeMatchSheetModal() {
        document.body.classList.remove('print-match-sheet');
        document.getElementById('matchSheetModal').classList.add('hidden');
      }

      function renderMatchSheet(filterCode) {
        var container = document.getElementById('matchSheetPrintArea');
        if (!container) return;

        var regs = loadRegistrations();
        if (filterCode) {
          regs = regs.filter(function(r) { return r.code === filterCode; });
        } else {
          // Chỉ lấy các hồ sơ đã duyệt hoặc tất cả
          regs = regs.filter(function(r) { return r.status === 'APPROVED' || !filterCode; });
        }

        if (regs.length === 0) {
          container.innerHTML = '<div class="text-center py-12 text-zinc-400 text-sm">Chưa có hồ sơ hợp lệ nào để in biên bản thi đấu!</div>';
          return;
        }

        container.innerHTML = regs.map(function(r, regIdx) {
          var athletesRows = (r.athletes || []).map(function(a, idx) {
            return `
              <tr class="border-b border-black">
                <td class="p-2 text-center font-bold">${idx + 1}</td>
                <td class="p-2 font-bold">${a.hoTen || '--'}</td>
                <td class="p-2 text-center">${a.namSinh || '--'}</td>
                <td class="p-2 text-center">${a.gioiTinh || '--'}</td>
                <td class="p-2 text-center font-mono font-bold text-base">${a.soAo || '--'}</td>
                <td class="p-2 font-mono text-center">${a.cccd || '--'}</td>
                <td class="p-2 text-center">${a.vaiTro || a.noiDung || a.viTri || '--'}</td>
                <td class="p-2 text-center min-w-[80px]"></td>
              </tr>
            `;
          }).join('');

          return `
            <div class="${regIdx > 0 ? 'print-page-break pt-8' : ''} space-y-4 font-sans text-black">
              <!-- Official Document Header -->
              <div class="text-center space-y-1 border-b-2 border-black pb-3">
                <div class="text-xs uppercase font-bold tracking-widest">CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM</div>
                <div class="text-xs font-semibold underline underline-offset-4">Độc lập - Tự do - Hạnh phúc</div>
                <h2 class="text-lg font-black uppercase tracking-tight pt-2">${appConfig.tenGiai}</h2>
                <h3 class="text-base font-extrabold uppercase text-emerald-900">BIÊN BẢN ĐIỂM DANH & DANH SÁCH THI ĐẤU CHÍNH THỨC</h3>
              </div>

              <!-- Match & Team Info -->
              <div class="grid grid-cols-2 gap-2 text-xs border border-black p-3 bg-zinc-50">
                <div><strong>Đơn vị / Đội bóng:</strong> ${r.donVi || '--'}</div>
                <div><strong>Môn thi đấu:</strong> ${r.sportName || '--'}</div>
                <div><strong>Mã hồ sơ:</strong> <span class="font-mono font-bold">${r.code || '--'}</span></div>
                <div><strong>Trưởng đoàn / HLV:</strong> ${r.truongDoan || '--'} (SĐT: ${r.sdt || '--'})</div>
                <div><strong>Ngày giờ thi đấu:</strong> ${appConfig.ngayKhaiMac}</div>
                <div><strong>Địa điểm thi đấu:</strong> ${appConfig.diaDiem}</div>
              </div>

              <!-- Athletes Table -->
              <table class="w-full text-left text-xs border-collapse border-2 border-black">
                <thead>
                  <tr class="bg-zinc-200 border-b-2 border-black font-bold">
                    <th class="p-2 border-r border-black w-10 text-center">STT</th>
                    <th class="p-2 border-r border-black">Họ và Tên Vận Động Viên</th>
                    <th class="p-2 border-r border-black text-center w-16">Năm Sinh</th>
                    <th class="p-2 border-r border-black text-center w-16">Giới Tính</th>
                    <th class="p-2 border-r border-black text-center w-16">Số Áo</th>
                    <th class="p-2 border-r border-black text-center w-28">Số CCCD</th>
                    <th class="p-2 border-r border-black text-center">Vị Trí / Nội Dung</th>
                    <th class="p-2 text-center w-24">Chữ Ký Điểm Danh</th>
                  </tr>
                </thead>
                <tbody>
                  ${athletesRows || '<tr><td colspan="8" class="p-4 text-center">Chưa có danh sách vận động viên</td></tr>'}
                </tbody>
              </table>

              <!-- Signature Boxes -->
              <div class="grid grid-cols-3 gap-4 pt-6 text-center text-xs">
                <div class="space-y-16">
                  <div><strong>ĐẠI DIỆN TRƯỞNG ĐOÀN</strong><br><span class="italic text-[10px]">(Ký và ghi rõ họ tên)</span></div>
                  <div class="font-bold">${r.truongDoan || ''}</div>
                </div>
                <div class="space-y-16">
                  <div><strong>TRỌNG TÀI CHÍNH</strong><br><span class="italic text-[10px]">(Xác nhận đủ điều kiện thi đấu)</span></div>
                  <div class="font-bold">.........................................</div>
                </div>
                <div class="space-y-16">
                  <div><strong>BAN TỔ CHỨC GIẢI</strong><br><span class="italic text-[10px]">(Ký tên và đóng dấu)</span></div>
                  <div class="font-bold">.........................................</div>
                </div>
              </div>
            </div>
          `;
        }).join('');
      }

      function openBadgesModal(filterCode) {
        renderBadges(filterCode);
        document.body.classList.add('print-badges');
        document.getElementById('badgesModal').classList.remove('hidden');
      }

      function closeBadgesModal() {
        document.body.classList.remove('print-badges');
        document.getElementById('badgesModal').classList.add('hidden');
      }

      function renderBadges(filterCode) {
        var container = document.getElementById('badgesPrintArea');
        if (!container) return;

        var regs = loadRegistrations();
        if (filterCode) {
          regs = regs.filter(function(r) { return r.code === filterCode; });
        }

        var allBadges = [];
        regs.forEach(function(r) {
          (r.athletes || []).forEach(function(a) {
            allBadges.push({
              regCode: r.code,
              donVi: r.donVi,
              sportName: r.sportName,
              hoTen: a.hoTen,
              soAo: a.soAo,
              vaiTro: a.vaiTro || a.noiDung || a.viTri || 'Vận Động Viên'
            });
          });
        });

        if (allBadges.length === 0) {
          container.innerHTML = '<div class="text-center py-12 text-zinc-400 text-sm">Chưa có vận động viên nào để in thẻ!</div>';
          return;
        }

        var cardsHtml = allBadges.map(function(b) {
          return `
            <div class="w-[85mm] h-[120mm] bg-[#06301a] text-white rounded-[12px] p-4 flex flex-col justify-between border-2 border-[#8be33a]/50 shadow-elevated relative overflow-hidden print:border-black print:text-black print:bg-white inline-block m-2">
              <div class="text-center space-y-1 border-b border-[#8be33a]/30 pb-2">
                <span class="text-[9px] font-bold uppercase tracking-widest text-[#8be33a] block">BAN TỔ CHỨC</span>
                <h4 class="font-black text-xs uppercase leading-tight line-clamp-2">${appConfig.tenGiai}</h4>
              </div>

              <!-- Center Athlete Info -->
              <div class="text-center space-y-2 py-2">
                <div class="w-16 h-16 rounded-full bg-[#041f11] border-2 border-[#8be33a] mx-auto flex items-center justify-center text-2xl shadow-subtle">
                  🏃
                </div>
                <div>
                  <span class="text-[10px] text-zinc-300 uppercase block font-semibold">${b.vaiTro}</span>
                  <h3 class="font-extrabold text-base text-[#8be33a] leading-tight">${b.hoTen}</h3>
                  <div class="text-xs font-bold text-white pt-0.5">${b.donVi}</div>
                </div>
                <div class="inline-block px-3 py-1 rounded bg-[#041f11] border border-[#8be33a]/40 font-mono font-black text-base text-white">
                  SỐ ÁO: ${b.soAo || '--'}
                </div>
              </div>

              <!-- Badge Footer -->
              <div class="pt-2 border-t border-[#8be33a]/30 text-center text-[10px] text-zinc-300">
                <div class="font-bold text-white uppercase">${b.sportName}</div>
                <div class="font-mono text-[#8be33a] text-[9px]">${b.regCode}</div>
              </div>
            </div>
          `;
        }).join('');

        container.innerHTML = `<div class="flex flex-wrap items-center justify-center">${cardsHtml}</div>`;
      }

      window.addEventListener('DOMContentLoaded', function() {
        window.appReadyForLiveRefresh = function() {
          if (typeof refreshPortalAfterCloudSync === 'function') refreshPortalAfterCloudSync();
        };
        loadAppConfig(function() {
          applyConfigToUI();
          loadAdminTournamentList();
          if (typeof syncFromGoogleDrive === 'function' && (!window.driveSyncState || window.driveSyncState.status !== 'connected_v2' || !window.driveSyncState.updatedAt)) {
            syncFromGoogleDrive({ silent: true });
          }
        });
      });
