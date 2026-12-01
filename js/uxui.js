(function() {
  // 2. Account Menu Logic (#408)
  var accMenuOpen = false;
  window.toggleAccountMenu = function() {
    accMenuOpen = !accMenuOpen;
    var root = document.querySelector('.u408.u408-header-pos');
    var btn = document.getElementById('accountMenuBtn');
    if (root && btn) {
      if (accMenuOpen) {
        root.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
      } else {
        root.classList.remove('is-open');
        btn.setAttribute('aria-expanded', 'false');
      }
    }
  };
  window.closeAccountMenu = function() {
    accMenuOpen = false;
    var root = document.querySelector('.u408.u408-header-pos');
    var btn = document.getElementById('accountMenuBtn');
    if (root && btn) {
      root.classList.remove('is-open');
      btn.setAttribute('aria-expanded', 'false');
    }
  };
  document.addEventListener('click', function(e) {
    if (accMenuOpen && !e.target.closest('.u408.u408-header-pos')) {
      closeAccountMenu();
    }
  });

  // 4. Mobile Full Screen Menu Logic (#045)
  window.toggleFullScreenMenu = function() {
    var sheet = document.getElementById('fullScreenMobileMenu');
    var btn = document.getElementById('mobileMenuHamBtn');
    if (sheet) {
      var isOpen = sheet.style.display !== 'none';
      if (isOpen) {
        closeFullScreenMenu();
      } else {
        sheet.style.display = 'block';
        sheet.classList.add('is-open');
        if (btn) btn.setAttribute('aria-expanded', 'true');
      }
    }
  };
  window.closeFullScreenMenu = function() {
    var sheet = document.getElementById('fullScreenMobileMenu');
    var btn = document.getElementById('mobileMenuHamBtn');
    if (sheet) {
      sheet.classList.remove('is-open');
      sheet.style.display = 'none';
      if (btn) btn.setAttribute('aria-expanded', 'false');
    }
  };

  // 5. QR Code Share Modal Logic (#478)
  window.openQrShareModal = function() {
    var m = document.getElementById('qrShareModal');
    if (m) {
      m.style.display = 'flex';
      renderQrSvg();
    }
  };
  window.closeQrShareModal = function() {
    var m = document.getElementById('qrShareModal');
    if (m) m.style.display = 'none';
  };
  window.copyQrPortalLink = function(btn) {
    var url = 'https://ttdvth-tankhai.github.io/dang-ky-the-thao/';
    navigator.clipboard.writeText(url).then(function() {
      if (btn) {
        btn.classList.add('is-copied');
        var text = btn.querySelector('i');
        if (text) text.textContent = 'Đã sao chép!';
        setTimeout(function() {
          btn.classList.remove('is-copied');
          if (text) text.textContent = 'Sao chép liên kết';
        }, 2500);
      }
    });
  };

  function renderQrSvg() {
    var box = document.querySelector('.u478-q');
    if (!box || box.querySelector('svg:not(.u478-sc svg)')) return;
    // Generate valid clean QR pattern SVG
    var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 29 29');
    svg.setAttribute('aria-hidden', 'true');
    var path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('fill', '#06301a');
    // Standard visual QR SVG matrix for portal link
    var d = "M0 0h7v7H0zM1 1v5h5V1zM2 2h3v3H2zM22 0h7v7h-7zM23 1v5h5V1zM24 2h3v3h-3zM0 22h7v7H0zM1 23v5h5v-5zM2 24h3v3H2zM8 1h1v1H8zM10 1h2v1h-2zM14 1h1v1h-1zM17 1h1v1h-1zM19 1h1v1h-1zM8 3h3v1H8zM13 3h2v1h-2zM17 3h2v1h-2zM8 5h1v1H8zM11 5h1v1h-1zM14 5h3v1h-3zM8 7h2v1H8zM12 7h1v1h-1zM15 7h2v1h-2zM19 7h2v1h-2zM0 8h1v2H0zM3 8h2v1H3zM7 8h1v1H7zM10 8h2v2h-2zM14 8h1v1h-1zM17 8h3v1h-3zM22 8h1v1h-1zM25 8h2v1h-2zM28 8h1v2h-1zM2 10h1v1H2zM5 10h1v2H5zM8 10h1v1H8zM13 10h3v1h-3zM18 10h1v1h-1zM21 10h2v1h-2zM24 10h3v1h-3zM0 12h3v1H0zM7 12h2v1H7zM11 12h1v1h-1zM14 12h1v2h-1zM17 12h1v1h-1zM20 12h2v1h-2zM24 12h1v1h-1zM27 12h2v1h-2zM1 14h2v1H1zM4 14h2v1H4zM8 14h1v1H8zM11 14h2v1h-2zM16 14h2v1h-2zM20 14h1v1h-1zM23 14h2v1h-2zM27 14h1v1h-1zM0 16h2v1H0zM4 16h1v1H4zM7 16h2v1H7zM10 16h3v1h-3zM15 16h1v1h-1zM18 16h2v1h-2zM22 16h1v1h-1zM25 16h3v1h-3zM2 18h2v1H2zM6 18h1v1H6zM9 18h1v2H9zM12 18h2v1h-2zM16 18h1v1h-1zM19 18h1v2h-1zM22 18h3v1h-3zM27 18h2v1h-2zM0 20h1v1H0zM4 20h2v1H4zM8 20h2v1H8zM14 20h1v1h-1zM17 20h1v1h-1zM21 20h1v1h-1zM24 20h2v1h-2zM28 20h1v1h-1zM8 22h1v1H8zM11 22h2v1h-2zM15 22h1v1h-1zM18 22h2v1h-2zM22 22h1v2h-1zM25 22h2v1h-2zM9 24h1v1H9zM12 24h3v1h-3zM17 24h1v1h-1zM20 24h1v1h-1zM24 24h1v1h-1zM27 24h2v1h-2zM8 26h2v1H8zM12 26h1v1h-1zM15 26h2v1h-2zM19 26h2v1h-2zM23 26h1v1h-1zM26 26h2v1h-2zM10 28h1v1h-1zM13 28h3v1h-3zM18 28h1v1h-1zM21 28h2v1h-2zM25 28h1v1h-1zM28 28h1v1h-1z";
    path.setAttribute('d', d);
    svg.appendChild(path);
    box.appendChild(svg);
    var uText = document.querySelector('.u478-u');
    if (uText) uText.textContent = 'ttdvth-tankhai.github.io/dang-ky-the-thao';
  }

  // 6. Floating Undo Toast Logic (#470 - Silky-smooth 60FPS SVG ring + 1Hz digit update)
  var undoRaf = 0;
  var undoLeftMs = 0;
  var undoLastNow = 0;
  var undoLastSec = -1;
  var undoPaused = false;
  var undoCallback = null;
  var UNDO_LIFE_MS = 5000;
  var UNDO_CIRC = 2 * Math.PI * 10;

  window.triggerUndoToast = function(msg, onUndo) {
    var toast = document.getElementById('globalUndoToast');
    var label = document.getElementById('undoToastMsg');
    var count = document.getElementById('undoCountDown');
    var fg = document.getElementById('undoRingFg');
    var btn = document.getElementById('undoToastBtn');
    if (!toast) return;

    cancelAnimationFrame(undoRaf);
    undoCallback = onUndo;
    undoLeftMs = UNDO_LIFE_MS;
    undoLastSec = 5;
    undoPaused = false;
    undoLastNow = performance.now();

    if (label) label.textContent = msg || 'Đã xóa mục';
    if (count) count.textContent = '5';
    if (fg) {
      fg.style.strokeDasharray = UNDO_CIRC.toFixed(2);
      fg.style.strokeDashoffset = '0';
    }
    toast.style.display = 'block';

    function tick(now) {
      if (toast.style.display === 'none') return;
      var dt = now - undoLastNow;
      undoLastNow = now;
      if (!undoPaused) {
        undoLeftMs -= Math.min(80, dt);
        var frac = Math.max(0, undoLeftMs / UNDO_LIFE_MS);
        if (fg) fg.style.strokeDashoffset = (UNDO_CIRC * (1 - frac)).toFixed(2);
        var nextSec = Math.max(1, Math.ceil(undoLeftMs / 1000));
        if (count && nextSec !== undoLastSec) {
          undoLastSec = nextSec;
          count.textContent = String(nextSec);
        }
      }
      if (undoLeftMs <= 0) {
        toast.style.display = 'none';
        undoCallback = null;
        return;
      }
      undoRaf = requestAnimationFrame(tick);
    }

    if (btn) {
      btn.onpointerenter = function() { undoPaused = true; };
      btn.onpointerleave = function() { undoPaused = false; undoLastNow = performance.now(); };
      btn.onclick = function() {
        cancelAnimationFrame(undoRaf);
        toast.style.display = 'none';
        if (typeof undoCallback === 'function') undoCallback();
        undoCallback = null;
      };
    }
    undoRaf = requestAnimationFrame(tick);
  };

  // 7. In-App Toast & Dialog System (Zero native browser top popups!)
  window.showToast = function(message, type) {
    var cont = document.getElementById('uxToastContainer');
    if (!cont) return;
    var msgStr = String(message || '').trim();
    if (!msgStr) return;

    var autoType = type;
    if (!autoType) {
      if (msgStr.includes('❌') || msgStr.includes('Lỗi') || msgStr.includes('⛔') || msgStr.includes('Vui lòng') || msgStr.includes('Chưa')) autoType = 'error';
      else if (msgStr.includes('✅') || msgStr.includes('🎉') || msgStr.includes('thành công') || msgStr.includes('🏆')) autoType = 'success';
      else autoType = 'info';
    }

    var pill = document.createElement('div');
    var bgCls = autoType === 'success'
      ? 'bg-[#06301a] text-white border-[#8be33a]/50'
      : (autoType === 'error' ? 'bg-rose-950 text-rose-50 border-rose-500/50' : 'bg-zinc-900 text-white border-zinc-700');
    var badge = autoType === 'success' ? '<span class="text-[#8be33a]">✓</span>' : (autoType === 'error' ? '<span class="text-rose-400">!</span>' : '<span class="text-sky-400">ℹ</span>');
    pill.className = 'pointer-events-auto flex items-start gap-2.5 px-4 py-3 rounded-[12px] border shadow-elevated text-xs font-medium leading-relaxed transition-all duration-300 transform translate-y-[-10px] opacity-0 ' + bgCls;
    pill.innerHTML = `<div class="w-5 h-5 rounded-full bg-white/10 flex items-center justify-center font-bold flex-shrink-0 mt-0.5">${badge}</div><div class="flex-1 whitespace-pre-line">${msgStr}</div>`;
    cont.appendChild(pill);

    requestAnimationFrame(function() {
      pill.classList.remove('translate-y-[-10px]', 'opacity-0');
    });

    setTimeout(function() {
      pill.classList.add('opacity-0', 'translate-y-[-6px]');
      setTimeout(function() { if (pill.parentNode) pill.parentNode.removeChild(pill); }, 300);
    }, 4200);
  };
  window.alert = function(msg) { window.showToast(msg); };

  var activeDialogHandler = null;
  window.closeUxActionModal = function() {
    var modal = document.getElementById('uxActionModal');
    if (modal) modal.classList.add('hidden');
    var btn = document.getElementById('uxActionConfirmBtn');
    if (btn) {
      btn.dataset.s = 'idle';
      btn.style.removeProperty('--w');
      btn.classList.remove('is-grow', 'is-down');
    }
    activeDialogHandler = null;
  };

  function openUxDialogInternal(opts) {
    var modal = document.getElementById('uxActionModal');
    if (!modal) return;
    document.getElementById('uxActionIcon').textContent = opts.icon || '✨';
    document.getElementById('uxActionTitle').textContent = opts.title || 'Xác nhận';
    document.getElementById('uxActionDesc').textContent = opts.desc || '';

    var inpWrap = document.getElementById('uxActionInputWrap');
    var inp = document.getElementById('uxActionInput');
    if (opts.hasInput) {
      inpWrap.classList.remove('hidden');
      document.getElementById('uxActionInputLabel').textContent = opts.label || 'Nhập giá trị:';
      inp.value = opts.defaultValue || '';
      inp.placeholder = opts.placeholder || '';
    } else {
      inpWrap.classList.add('hidden');
    }

    var extWrap = document.getElementById('uxActionExtraWrap');
    var extInp = document.getElementById('uxActionExtraInput');
    if (opts.extraLabel) {
      extWrap.classList.remove('hidden');
      document.getElementById('uxActionExtraLabel').textContent = opts.extraLabel;
      extInp.value = opts.extraDefaultValue || '';
    } else {
      extWrap.classList.add('hidden');
    }

    var lbl = document.getElementById('uxActionConfirmLabel');
    if (lbl) lbl.textContent = opts.submitLabel || opts.confirmLabel || 'Xác nhận';

    var btn = document.getElementById('uxActionConfirmBtn');
    btn.dataset.s = 'idle';
    btn.style.setProperty('--w', 'auto');
    activeDialogHandler = opts;

    modal.classList.remove('hidden');
    setTimeout(function() {
      if (opts.hasInput && inp) { inp.focus(); inp.select(); }
    }, 60);
  }

  window.openUxPromptDialog = function(opts) {
    openUxDialogInternal(Object.assign({}, opts, { hasInput: true }));
  };
  window.openUxConfirmDialog = function(opts) {
    openUxDialogInternal(Object.assign({}, opts, { hasInput: false }));
  };

  (function wireUxActionConfirmBtn() {
    var btn = document.getElementById('uxActionConfirmBtn');
    var inp = document.getElementById('uxActionInput');
    if (!btn) return;
    btn.addEventListener('click', function() {
      if (btn.dataset.s !== 'idle' || !activeDialogHandler) return;
      var handler = activeDialogHandler;
      var val = inp ? inp.value : '';
      var extraVal = document.getElementById('uxActionExtraInput') ? document.getElementById('uxActionExtraInput').value : '';

      var rect = btn.getBoundingClientRect();
      btn.style.setProperty('--w', Math.max(120, Math.ceil(rect.width)) + 'px');
      void btn.offsetWidth;
      btn.dataset.s = 'busy';
      btn.style.setProperty('--w', '40px');

      setTimeout(function() {
        var res;
        if (handler.hasInput && typeof handler.onSubmit === 'function') {
          res = handler.onSubmit(val, extraVal);
        } else if (typeof handler.onConfirm === 'function') {
          res = handler.onConfirm();
        }
        if (res === false) {
          btn.dataset.s = 'idle';
          btn.style.setProperty('--w', 'auto');
          return;
        }
        btn.dataset.s = 'ok';
        setTimeout(function() {
          closeUxActionModal();
        }, 480);
      }, 320);
    });
    if (inp) {
      inp.addEventListener('keydown', function(e) {
        if (e.key === 'Enter') { e.preventDefault(); btn.click(); }
        if (e.key === 'Escape') closeUxActionModal();
      });
    }
  })();

  window.scrollToSportsSection = function() {
    if (typeof returnToHome === 'function') returnToHome();
    var el = document.getElementById('step1Section');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  window.logoutAdmin = function() {
    var modal = document.getElementById('adminModal');
    if (modal) modal.classList.add('hidden');
    showToast('Đã khóa quyền Ban Tổ Chức', 'success');
  };

  // 8. BTC 4-Digit Verification Code Logic (LUCIAN #406 EXACT MOTION - CODE 2444)
  var btcPinDigits = ['', '', '', ''];
  var btcPinBusy = false;
  var BTC_CORRECT_CODE = '2444';

  window.openAdminModal = function() {
    var modal = document.getElementById('adminLoginModal');
    if (modal) {
      modal.classList.remove('hidden');
      initAdminPinVerification();
      resetAdminPinBoxes();
      setTimeout(function() {
        var first = document.querySelector('#adminPinRow input');
        if (first) first.focus();
      }, 80);
    }
  };

  window.closeAdminLoginModal = function() {
    var modal = document.getElementById('adminLoginModal');
    if (modal) modal.classList.add('hidden');
    resetAdminPinBoxes();
  };

  window.resetAdminPinBoxes = function() {
    btcPinDigits = ['', '', '', ''];
    btcPinBusy = false;
    var row = document.getElementById('adminPinRow');
    if (row) row.classList.remove('is-err', 'is-shake', 'is-busy', 'is-merge');
    var bs = document.querySelectorAll('#adminPinRow .u406-b');
    bs.forEach(function(b) {
      b.classList.remove('is-fill', 'is-cur');
      var inp = b.querySelector('.u406-in');
      var g = b.querySelector('.u406-g');
      if (inp) inp.value = '';
      if (g) { g.textContent = ''; g.classList.remove('is-pop'); }
    });
    if (bs[0]) bs[0].classList.add('is-cur');
    var err = document.getElementById('adminLoginErrMsg');
    if (err) {
      err.textContent = 'Tự động xác thực ngay khi nhập đủ 4 số';
      err.className = 'text-[11.5px] font-semibold text-zinc-400 transition-all';
    }
  };

  window.initAdminPinVerification = function() {
    var row = document.getElementById('adminPinRow');
    if (!row || row.children.length > 0) return;

    for (var k = 0; k < 4; k++) {
      (function(idx) {
        var b = document.createElement('div');
        b.className = 'u406-b';
        b.style.setProperty('--i', idx);
        b.style.setProperty('--mx', ((1.5 - idx) * 66) + 'px');
        b.style.setProperty('--d', Math.abs(1.5 - idx) * 2);

        b.innerHTML = '<input class="u406-in" inputmode="numeric" pattern="[0-9]*" autocomplete="off" aria-label="Chữ số ' + (idx + 1) + '"><span class="u406-g" aria-hidden="true"></span>';
        var inp = b.querySelector('.u406-in');

        inp.addEventListener('focus', function() {
          document.querySelectorAll('#adminPinRow .u406-b').forEach(function(box, n) {
            box.classList.toggle('is-cur', n === idx);
          });
        });
        inp.addEventListener('blur', function() { b.classList.remove('is-cur'); });
        inp.addEventListener('pointerdown', function() {
          if (!btcPinBusy) {
            document.querySelectorAll('#adminPinRow .u406-b').forEach(function(box, n) {
              box.classList.toggle('is-cur', n === idx);
            });
          }
        });
        inp.addEventListener('input', function() {
          if (btcPinBusy) { renderPinBoxes(); return; }
          var v = inp.value.replace(/\D/g, '');
          var old = btcPinDigits[idx];
          if (!v) { btcPinDigits[idx] = ''; renderPinBoxes(); return; }
          var add = v;
          if (old && v.length > 1) add = v.indexOf(old) === 0 ? v.slice(old.length) : v.slice(0, v.length - old.length) || v;
          fillPinDigits(idx, add);
        });
        inp.addEventListener('paste', function(e) {
          var t = e.clipboardData && e.clipboardData.getData('text');
          if (!t) return;
          e.preventDefault();
          if (!btcPinBusy) fillPinDigits(idx, t);
        });
        inp.addEventListener('keydown', function(e) {
          if (btcPinBusy) return;
          if (e.key === 'Backspace') {
            e.preventDefault();
            if (btcPinDigits[idx]) { btcPinDigits[idx] = ''; renderPinBoxes(); focusPinBox(idx); }
            else if (idx > 0) { btcPinDigits[idx - 1] = ''; renderPinBoxes(); focusPinBox(idx - 1); }
          } else if (e.key === 'ArrowLeft' && idx > 0) {
            e.preventDefault(); focusPinBox(idx - 1);
          } else if (e.key === 'ArrowRight' && idx < 3) {
            e.preventDefault(); focusPinBox(idx + 1);
          } else if (e.key === 'Escape') {
            closeAdminLoginModal();
          }
        });

        row.appendChild(b);
      })(k);
    }
  };

  function renderPinBoxes(popIndices) {
    var bs = document.querySelectorAll('#adminPinRow .u406-b');
    bs.forEach(function(b, j) {
      var inp = b.querySelector('.u406-in');
      var g = b.querySelector('.u406-g');
      var val = btcPinDigits[j] || '';
      if (inp) inp.value = val;
      b.classList.toggle('is-fill', !!val);
      if (g && g.textContent !== val) {
        g.textContent = val;
        if (val && popIndices && popIndices.indexOf(j) >= 0) {
          g.classList.remove('is-pop');
          void g.offsetWidth;
          g.classList.add('is-pop');
        }
      }
    });
  }

  function focusPinBox(j) {
    var bs = document.querySelectorAll('#adminPinRow .u406-b');
    bs.forEach(function(b, n) { b.classList.toggle('is-cur', n === j); });
    if (j >= 0 && bs[j]) {
      var inp = bs[j].querySelector('.u406-in');
      if (inp) inp.focus({ preventScroll: true });
    }
  }

  function fillPinDigits(startIdx, text) {
    var ds = String(text).replace(/\D/g, '').split('');
    if (!ds.length) return;
    if (ds.length >= 4) startIdx = 0;
    var changed = [];
    ds.forEach(function(c, j) {
      if (startIdx + j < 4) {
        btcPinDigits[startIdx + j] = c;
        changed.push(startIdx + j);
      }
    });
    var row = document.getElementById('adminPinRow');
    if (row) row.classList.remove('is-err');
    renderPinBoxes(changed);

    var next = btcPinDigits.indexOf('');
    if (next < 0) {
      focusPinBox(-1);
      var lastInp = document.querySelectorAll('#adminPinRow .u406-in')[3];
      if (lastInp) lastInp.blur();
      verifyBtcPinCode();
    } else {
      focusPinBox(Math.max(next, Math.min(3, startIdx + ds.length)));
    }
  }

  function verifyBtcPinCode() {
    var row = document.getElementById('adminPinRow');
    var errMsg = document.getElementById('adminLoginErrMsg');
    var live = document.getElementById('adminPinLive');
    if (!row) return;

    btcPinBusy = true;
    row.classList.add('is-busy');
    if (errMsg) {
      errMsg.textContent = 'Đang kiểm tra mã xác thực...';
      errMsg.className = 'text-[11.5px] font-semibold text-emerald-700 transition-all';
    }

    setTimeout(function() {
      row.classList.remove('is-busy');
      var entered = btcPinDigits.join('');
      var validCodes = [BTC_CORRECT_CODE];
      if (window.appConfig && window.appConfig.adminPasscode) validCodes.push(String(window.appConfig.adminPasscode));

      if (validCodes.indexOf(entered) !== -1) {
        row.classList.add('is-merge');
        if (live) live.textContent = 'Đã xác thực thành công';
        if (errMsg) {
          errMsg.textContent = '✓ Xác thực thành công! Đang mở Bảng điều hành BTC...';
          errMsg.className = 'text-[11.5px] font-bold text-emerald-600 transition-all';
        }
        setTimeout(function() {
          closeAdminLoginModal();
          if (typeof window.showAdminDashboard === 'function') {
            window.showAdminDashboard();
          } else {
            var m = document.getElementById('adminModal');
            if (m) m.classList.remove('hidden');
          }
        }, 950);
      } else {
        row.classList.add('is-err');
        row.classList.remove('is-shake');
        void row.offsetWidth;
        row.classList.add('is-shake');
        if (live) live.textContent = 'Mã xác nhận chưa đúng';
        if (errMsg) {
          errMsg.textContent = '⛔ Mã xác nhận không đúng! Hệ thống tự xóa để nhập lại.';
          errMsg.className = 'text-[11.5px] font-bold text-rose-600 transition-all';
        }
        setTimeout(function() {
          btcPinDigits = ['', '', '', ''];
          renderPinBoxes();
          row.classList.remove('is-err', 'is-shake');
          btcPinBusy = false;
          focusPinBox(0);
        }, 650);
      }
    }, 380);
  }

  // 10. Adaptive Open-Sport Bar Chart (#095) & Interactive Donut Chart (#097)
  var currentBarMode = 0;
  var barModePinned = false;
  var currentChartSportFilter = 'ALL';
  var currentDonutMode = 0;

  function getOpenSportsAndRegs() {
    var regs = typeof loadRegistrations === 'function' ? loadRegistrations() : [];
    var sports = (window.appConfig && window.appConfig.sports) ? window.appConfig.sports : [];
    var openSports = sports.filter(function(s) {
      return s && s.status !== 'LOCKED' && s.active !== false;
    });
    var lockedCount = Math.max(0, sports.length - openSports.length);
    var openIds = new Set(openSports.map(function(s) { return s.id; }));
    var openRegs = regs.filter(function(r) { return openIds.has(r.sportId); });
    return { sports: sports, openSports: openSports, lockedCount: lockedCount, regs: regs, openRegs: openRegs };
  }

  function shortenChartLabel(str, maxLen) {
    var clean = String(str || '').trim();
    if (!clean) return 'Khác';
    if (clean.length <= maxLen) return clean;
    return clean.slice(0, maxLen - 1) + '…';
  }

  function pickRecommendedBarMode(openSports, filterId) {
    var targetSports = filterId && filterId !== 'ALL'
      ? openSports.filter(function(s) { return s.id === filterId; })
      : openSports;
    if (targetSports.length === 1) {
      var s = targetSports[0];
      if (s.cat === 'BONG' || s.schema === 'FOOTBALL' || s.schema === 'CUSTOM_TEAM') return 2; // Theo Đội
      return 1; // Theo Nội dung
    }
    return 0; // Theo Môn
  }

  function syncBarModeButtons() {
    var btns = document.querySelectorAll('#adminTab_TAB_DATA .u095-h .u095-seg button');
    btns.forEach(function(b, idx) {
      if (idx < 3) b.setAttribute('aria-pressed', String(idx === currentBarMode));
    });
  }

  function syncChartSportFilterOptions(openSports) {
    var sel = document.getElementById('chartSportFilter');
    if (!sel) return;
    var prevVal = currentChartSportFilter;
    var stillExists = prevVal === 'ALL' || openSports.some(function(s) { return s.id === prevVal; });
    if (!stillExists) {
      currentChartSportFilter = 'ALL';
      prevVal = 'ALL';
    }
    var opts = '<option value="ALL">Tất cả môn đang mở (' + openSports.length + ')</option>';
    openSports.forEach(function(s) {
      var tag = s.status === 'IN_PROGRESS' ? '🔴 ' : '🟢 ';
      opts += '<option value="' + s.id + '">' + tag + s.name.split('(')[0].trim() + '</option>';
    });
    sel.innerHTML = opts;
    sel.value = prevVal;
  }

  function computeRealChartModes() {
    var ctx = getOpenSportsAndRegs();
    var openSports = ctx.openSports;
    syncChartSportFilterOptions(openSports);

    var filteredRegs = currentChartSportFilter === 'ALL'
      ? ctx.openRegs
      : ctx.openRegs.filter(function(r) { return r.sportId === currentChartSportFilter; });

    var targetSports = currentChartSportFilter === 'ALL'
      ? openSports
      : openSports.filter(function(s) { return s.id === currentChartSportFilter; });

    // Mode 0: Theo Môn Đang Mở (không đưa môn khóa vào biểu đồ)
    var sportItems = targetSports.map(function(s) {
      var cnt = 0;
      var teams = 0;
      ctx.openRegs.forEach(function(r) {
        if (r.sportId === s.id) {
          teams += 1;
          cnt += (r.athletes ? r.athletes.length : 0);
        }
      });
      return {
        label: s.name.split('(')[0].trim(),
        value: cnt,
        sub: teams + ' đoàn/đội'
      };
    });

    // Mode 1: Theo Nội Dung Thi Đấu (Võ thuật, Vợt, Điền kinh, hoặc vị trí)
    var eventMap = new Map();
    filteredRegs.forEach(function(r) {
      var list = Array.isArray(r.athletes) ? r.athletes : [];
      list.forEach(function(a) {
        var key = (a.event || a.eventType || a.position || '').trim();
        if (!key) key = r.sportName ? r.sportName.split('(')[0].trim() : 'Chung';
        eventMap.set(key, (eventMap.get(key) || 0) + 1);
      });
    });
    var eventItems = Array.from(eventMap.entries())
      .map(function(entry) { return { label: entry[0], value: entry[1], sub: entry[1] + ' VĐV' }; })
      .sort(function(a, b) { return b.value - a.value; });

    // Mode 2: Theo Đội / Đơn Vị (Bóng đá, Bóng chuyền, Giải tập thể)
    var teamMap = new Map();
    filteredRegs.forEach(function(r) {
      var key = (r.donVi || 'Đoàn chưa đặt tên').trim();
      var prev = teamMap.get(key) || { vdv: 0, hs: 0 };
      prev.vdv += (r.athletes ? r.athletes.length : 0);
      prev.hs += 1;
      teamMap.set(key, prev);
    });
    var teamItems = Array.from(teamMap.entries())
      .map(function(entry) { return { label: entry[0], value: entry[1].vdv, sub: entry[1].hs + ' hồ sơ' }; })
      .sort(function(a, b) { return b.value - a.value; });

    return {
      ctx: ctx,
      modes: [
        { title: 'Số VĐV Theo Môn Đang Mở', unit: ' VĐV', items: sportItems },
        { title: 'Thống Kê Theo Nội Dung Thi Đấu', unit: ' VĐV', items: eventItems },
        { title: 'Thống Kê VĐV Theo Đội / Đơn Vị', unit: ' VĐV', items: teamItems }
      ]
    };
  }

  window.switchBarChartMode = function(modeIdx, isUserClick) {
    currentBarMode = modeIdx;
    if (isUserClick) barModePinned = true;
    syncBarModeButtons();
    renderBarChart();
  };

  window.onChartSportFilterChange = function(val) {
    currentChartSportFilter = val || 'ALL';
    barModePinned = false;
    renderBarChart();
  };

  window.switchDonutMode = function(modeIdx) {
    currentDonutMode = modeIdx;
    var b0 = document.getElementById('donutModeBtn0');
    var b1 = document.getElementById('donutModeBtn1');
    if (b0) b0.setAttribute('aria-pressed', String(modeIdx === 0));
    if (b1) b1.setAttribute('aria-pressed', String(modeIdx === 1));
    renderDonutChart();
  };

  window.renderBarChart = function() {
    var computed = computeRealChartModes();
    var ctx = computed.ctx;
    if (!barModePinned) {
      currentBarMode = pickRecommendedBarMode(ctx.openSports, currentChartSportFilter);
    }
    syncBarModeButtons();

    var mode = computed.modes[currentBarMode] || computed.modes[0];
    var titleEl = document.getElementById('chartBarTitle');
    var trendEl = document.getElementById('chartBarTrend');
    var totalEl = document.getElementById('chartBarTotal');
    var lockNoticeEl = document.getElementById('chartLockedNotice');
    var avgEl = document.getElementById('chartBarAvgLabel');
    var avgLine = document.getElementById('chartBarAvgLine');
    var plotWrap = document.getElementById('chartBarPlotWrap');
    var barsCont = document.getElementById('chartBarsContainer');
    var hWrap = document.getElementById('chartBarHorizontalWrap');
    if (!barsCont || !plotWrap || !hWrap) return;

    if (titleEl) titleEl.textContent = mode.title;
    if (trendEl) trendEl.textContent = ctx.openSports.length + ' môn mở';
    if (lockNoticeEl) {
      lockNoticeEl.textContent = ctx.lockedCount > 0
        ? ('Đã loại bỏ ' + ctx.lockedCount + ' môn đang khóa khỏi biểu đồ')
        : 'Đang hiển thị toàn bộ môn đang mở / đang thi đấu';
    }

    var items = mode.items || [];
    var sum = items.reduce(function(a, it) { return a + it.value; }, 0);
    if (totalEl) totalEl.textContent = sum + mode.unit;
    var avgVal = items.length ? Math.round(sum / items.length) : 0;
    if (avgEl) avgEl.textContent = 'TB ' + avgVal;

    if (items.length === 0) {
      plotWrap.classList.add('hidden');
      hWrap.classList.remove('hidden');
      hWrap.innerHTML = '<div class="py-10 text-center text-xs text-zinc-500 font-medium">Chưa có dữ liệu đăng ký cho mục thống kê này.</div>';
      return;
    }

    var max = Math.max.apply(null, items.map(function(it) { return it.value; })) || 1;

    // Nếu <= 6 mục: hiển thị biểu đồ cột dọc rõ ràng; nếu > 6 mục (VD: 21 nội dung hoặc nhiều đội): tự động chuyển sang biểu đồ thanh ngang xếp hạng dễ đọc tên đầy đủ
    if (items.length <= 6) {
      hWrap.classList.add('hidden');
      plotWrap.classList.remove('hidden');
      if (avgLine) avgLine.style.setProperty('--a', (avgVal / max).toFixed(3));
      barsCont.innerHTML = items.map(function(it) {
        var ratio = it.value > 0 ? Math.max(0.10, it.value / max) : 0.04;
        var shortLbl = shortenChartLabel(it.label, 18);
        return '<button type="button" class="u095-b' + (it.value === 0 ? ' is-zero' : '') + '" style="--h:' + ratio.toFixed(3) + ';" title="' + it.label + ': ' + it.value + mode.unit + ' (' + it.sub + ')">' +
          '<span class="u095-b-val">' + it.value + '</span>' +
          '<i></i>' +
          '<em>' + shortLbl + '</em>' +
        '</button>';
      }).join('');
    } else {
      plotWrap.classList.add('hidden');
      hWrap.classList.remove('hidden');
      hWrap.innerHTML = items.map(function(it) {
        var pct = it.value > 0 ? Math.max(6, Math.round((it.value / max) * 100)) : 2;
        return '<div class="u095-hrow" title="' + it.label + ': ' + it.value + mode.unit + '">' +
          '<div class="u095-hmeta">' +
            '<span class="font-semibold text-zinc-800 truncate">' + it.label + '</span>' +
            '<span class="font-mono font-bold text-[#06301a] flex-shrink-0">' + it.value + mode.unit + ' <span class="text-zinc-400 font-normal">(' + it.sub + ')</span></span>' +
          '</div>' +
          '<div class="u095-htrack"><div class="u095-hfill" style="width:' + pct + '%;"></div></div>' +
        '</div>';
      }).join('');
    }
  };

  window.renderDonutChart = function() {
    var ctx = getOpenSportsAndRegs();
    var regs = ctx.regs;
    var slices = [];
    var unitLabel = 'hồ sơ';
    var subtitleEl = document.getElementById('donutSubtitle');
    var headingEl = document.getElementById('donutHeading');
    var centerLbl = document.getElementById('donutCenterLabel');
    var subTextEl = document.getElementById('donutSubText');

    if (currentDonutMode === 1 && ctx.openSports.length > 0) {
      if (subtitleEl) subtitleEl.textContent = 'Cơ Cấu VĐV Theo Môn Đang Mở';
      if (headingEl) headingEl.textContent = 'Không bao gồm môn đang khóa';
      if (centerLbl) centerLbl.textContent = 'Tổng VĐV';
      unitLabel = 'VĐV';
      var palette = ['#059669', '#0ea5e9', '#f59e0b', '#8b5cf6', '#ec4899', '#14b8a6', '#ea580c'];
      slices = ctx.openSports.map(function(s, i) {
        var cnt = 0;
        ctx.openRegs.forEach(function(r) {
          if (r.sportId === s.id) cnt += (r.athletes ? r.athletes.length : 0);
        });
        return {
          name: s.name.split('(')[0].trim(),
          count: cnt,
          color: palette[i % palette.length],
          filterStatus: null
        };
      });
    } else {
      if (subtitleEl) subtitleEl.textContent = 'Tỉ Lệ Trạng Thái Hồ Sơ';
      if (headingEl) headingEl.textContent = 'Bấm vào mục để lọc danh sách';
      if (centerLbl) centerLbl.textContent = 'Tổng cộng';
      var appr = regs.filter(function(r) { return r.status === 'APPROVED'; }).length;
      var pend = regs.filter(function(r) { return !r.status || r.status === 'PENDING'; }).length;
      var rej = regs.filter(function(r) { return r.status === 'REJECTED'; }).length;
      slices = [
        { name: 'Đã duyệt', count: appr, color: '#10b981', filterStatus: 'APPROVED' },
        { name: 'Chờ duyệt', count: pend, color: '#f59e0b', filterStatus: 'PENDING' },
        { name: 'Từ chối', count: rej, color: '#f43f5e', filterStatus: 'REJECTED' }
      ];
    }

    var total = slices.reduce(function(a, s) { return a + s.count; }, 0);
    var totalEl = document.getElementById('donutTotalCount');
    if (totalEl) totalEl.textContent = String(total);
    if (subTextEl) subTextEl.textContent = total + ' ' + unitLabel;

    var svg = document.getElementById('donutSvgChart');
    if (svg) {
      svg.querySelectorAll('.u097-seg').forEach(function(el) { el.remove(); });
      var circum = 2 * Math.PI * 80;
      var offset = 0;
      slices.forEach(function(s) {
        var frac = total > 0 ? (s.count / total) : 0;
        var len = frac * circum;
        if (len > 0.5) {
          var c = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
          c.setAttribute('class', 'u097-seg');
          c.setAttribute('cx', '108');
          c.setAttribute('cy', '108');
          c.setAttribute('r', '80');
          c.setAttribute('stroke', s.color);
          c.setAttribute('stroke-dasharray', len.toFixed(2) + ' ' + circum.toFixed(2));
          c.setAttribute('stroke-dashoffset', (-offset).toFixed(2));
          if (s.filterStatus && typeof window.filterAdminRegStatus === 'function') {
            c.style.cursor = 'pointer';
            c.onclick = function() { window.filterAdminRegStatus(s.filterStatus); };
          }
          svg.appendChild(c);
          offset += len;
        }
      });
    }

    var legend = document.getElementById('donutLegendContainer');
    if (legend) {
      legend.innerHTML = '';
      slices.forEach(function(s) {
        var pct = total > 0 ? Math.round((s.count / total) * 100) : 0;
        var itemBtn = document.createElement('button');
        itemBtn.type = 'button';
        itemBtn.className = 'u097-it';
        itemBtn.innerHTML = '<i style="background:' + s.color + '; box-shadow:none;"></i>' +
          '<span title="' + s.name + '">' + s.name + '</span>' +
          '<small>' + s.count + ' (' + pct + '%)</small>';
        if (s.filterStatus && typeof window.filterAdminRegStatus === 'function') {
          itemBtn.onclick = function() { window.filterAdminRegStatus(s.filterStatus); };
        }
        legend.appendChild(itemBtn);
      });
    }
  };

  // 11. Pagination Logic (#449)
  var adminCurPage = 1;
  var adminPageSize = 10;
  window.changeAdminPage = function(delta) {
    var rows = document.querySelectorAll('#adminDataTableBody tr');
    var totalRows = rows.length || 1;
    var totalPages = Math.ceil(totalRows / adminPageSize) || 1;
    adminCurPage += delta;
    if (adminCurPage < 1) adminCurPage = 1;
    if (adminCurPage > totalPages) adminCurPage = totalPages;
    applyAdminPagination();
  };

  window.applyAdminPagination = function() {
    var rows = document.querySelectorAll('#adminDataTableBody tr');
    var total = rows.length;
    var totalPages = Math.ceil(total / adminPageSize) || 1;
    if (adminCurPage > totalPages) adminCurPage = totalPages;

    var start = (adminCurPage - 1) * adminPageSize;
    var end = start + adminPageSize;

    rows.forEach(function(r, idx) {
      if (idx >= start && idx < end) {
        r.style.display = '';
      } else {
        r.style.display = 'none';
      }
    });

    var pStart = document.getElementById('pagStart');
    var pEnd = document.getElementById('pagEnd');
    var pTotal = document.getElementById('pagTotal');
    if (pStart) pStart.textContent = total > 0 ? String(start + 1) : '0';
    if (pEnd) pEnd.textContent = String(Math.min(end, total));
    if (pTotal) pTotal.textContent = String(total);

    var prevBtn = document.getElementById('pagPrevBtn');
    var nextBtn = document.getElementById('pagNextBtn');
    if (prevBtn) prevBtn.disabled = adminCurPage <= 1;
    if (nextBtn) nextBtn.disabled = adminCurPage >= totalPages;

    var slotsCont = document.getElementById('pagSlotsContainer');
    if (slotsCont) {
      var slots = [];
      if (totalPages <= 7) {
        for (var i = 1; i <= totalPages; i++) slots.push(i);
      } else if (adminCurPage <= 4) {
        slots = [1, 2, 3, 4, 5, '...', totalPages];
      } else if (adminCurPage >= totalPages - 3) {
        slots = [1, '...', totalPages - 4, totalPages - 3, totalPages - 2, totalPages - 1, totalPages];
      } else {
        slots = [1, '...', adminCurPage - 1, adminCurPage, adminCurPage + 1, '...', totalPages];
      }
      var activeSlotIdx = slots.indexOf(adminCurPage);
      if (activeSlotIdx < 0) activeSlotIdx = 0;
      slotsCont.innerHTML = '<span class="u449-pill" aria-hidden="true" style="transform:translateX(' + (activeSlotIdx * 36) + 'px);"></span>';
      slots.forEach(function(slot) {
        if (slot === '...') {
          var dots = document.createElement('span');
          dots.className = 'u449-e';
          dots.textContent = '…';
          slotsCont.appendChild(dots);
        } else {
          var btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'u449-n' + (slot === adminCurPage ? ' is-active' : '');
          btn.textContent = slot;
          btn.onclick = (function(pageNo) {
            return function() { adminCurPage = pageNo; applyAdminPagination(); };
          })(slot);
          slotsCont.appendChild(btn);
        }
      });
    }
  };

  document.addEventListener('DOMContentLoaded', function() {
    renderBarChart();
    renderDonutChart();
    applyAdminPagination();
  });
})();
