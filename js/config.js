/* ----------------------------------------------------
         1. HỆ THỐNG BIỂU TƯỢNG VECTOR SVG & SMART ASSET MATCHER
         ---------------------------------------------------- */
      var SPORT_VECTOR_ICONS = {
        'MARTIAL_ARTS': `<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 2a2 2 0 100 4 2 2 0 000-4zM6 8l3 4-2 7M18 7l-4 3 2 9M9 12h6M8 21l3-5 2 2 4-4"/></svg>`,
        'SOCCER': `<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M12 7l3.5 2.5-1.5 4.5h-4L8.5 9.5z"/><path d="M12 7V2M15.5 9.5l4-2M14 14l3.5 3M10 14l-3.5 3M8.5 9.5l-4-2"/></svg>`,
        'VOLLEY': `<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M12 2a14 14 0 0 0 0 20M2 12a14 14 0 0 0 20 0M5 5l14 14M5 19L19 5"/></svg>`,
        'RACKET': `<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><circle cx="9" cy="9" r="6"/><path d="m13.5 13.5 7.5 7.5M9 3v12M3 9h12"/></svg>`,
        'PADDLE': `<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6M10 3v14M3 10h14"/></svg>`,
        'TENNIS': `<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><circle cx="9.5" cy="9.5" r="6.5"/><path d="m14.5 14.5 6.5 6.5M9.5 3v13M3 9.5h13"/><circle cx="19" cy="5" r="2.5"/></svg>`,
        'RUNNER': `<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><circle cx="16" cy="4" r="2"/><path d="m18 19-4-4 2-5-4 2-2-3M6 13l4-2 3 3-1 6M6 19l2-4"/></svg>`,
        'TUG': `<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path d="M4 12h16M7 9l-3 3 3 3M17 9l3 3-3 3M12 8v8"/></svg>`,
        'CHESS': `<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path d="M8 20h8M9 20v-4h6v4M10 16l-1-7 3-2 3 2-1 7M9 9h6M12 3v4"/></svg>`,
        'SWIM': `<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><path d="M2 12c1.5-1.5 3.5-1.5 5 0s3.5 1.5 5 0 3.5-1.5 5 0 3.5 1.5 5 0M2 17c1.5-1.5 3.5-1.5 5 0s3.5 1.5 5 0 3.5-1.5 5 0 3.5 1.5 5 0M12 8a2 2 0 100-4 2 2 0 000 4z"/></svg>`,
        'BASKET': `<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M2.5 12h19M12 2.5a15 15 0 010 19M12 2.5a15 15 0 000 19"/></svg>`
      };

      // KHO HÌNH ẢNH THỂ THAO CHUẨN XÁC THEO TỪNG BỘ MÔN
      var SPORT_PHOTO_DATABASE = {
        'MARTIAL_ARTS': 'assets/images/vo_co_truyen_viet_nam_1796098499171.jpg',
        'TAEKWONDO': 'assets/images/taekwondo_doi_khang_1796098498196.jpg',
        'VO_CO_TRUYEN': 'assets/images/vo_co_truyen_viet_nam_1796098499171.jpg',
        'VOVINAM': 'assets/images/vovinam_viet_vo_dao_1796098500777.jpg',
        'KARATE': 'assets/images/karate_kumite_kata_1796098501896.jpg',
        'SOCCER': 'assets/images/bong_da_mini_san_5_1796098496865.jpg',
        'VOLLEY': 'assets/images/sport_volleyball_court_1796096429503.jpg',
        'RACKET': 'assets/images/sport_racket_badminton_1796096427183.jpg',
        'PADDLE': 'assets/images/sport_racket_badminton_1796096427183.jpg',
        'TENNIS': 'assets/images/sport_racket_badminton_1796096427183.jpg',
        'RUNNER': 'assets/images/sport_athletics_running_1796096428898.jpg',
        'TUG': 'assets/images/sport_martial_arts_1796096427309.jpg',
        'CHESS': 'assets/images/sport_athletics_running_1796096428898.jpg',
        'SWIM': 'assets/images/sport_athletics_running_1796096428898.jpg',
        'BASKET': 'assets/images/sport_volleyball_court_1796096429503.jpg'
      };

      // TỰ ĐỘNG NHẬN DIỆN MÔN THỂ THAO VÀ GÁN ICON + ẢNH TƯƠNG ỨNG
      function detectSportAssets(sportName) {
        var lower = (sportName || '').toLowerCase().trim();

        // MÔN VÕ THUẬT
        if (lower.includes('taekwondo') || lower.includes('tae kwon do') || lower.includes('tkd')) {
          return { iconCode: 'MARTIAL_ARTS', photo: SPORT_PHOTO_DATABASE.TAEKWONDO, cat: 'VO_THUAT' };
        }
        if (lower.includes('cổ truyền') || lower.includes('võ cổ truyền') || lower.includes('binh khí')) {
          return { iconCode: 'MARTIAL_ARTS', photo: SPORT_PHOTO_DATABASE.VO_CO_TRUYEN, cat: 'VO_THUAT' };
        }
        if (lower.includes('vovinam') || lower.includes('việt võ đạo')) {
          return { iconCode: 'MARTIAL_ARTS', photo: SPORT_PHOTO_DATABASE.VOVINAM, cat: 'VO_THUAT' };
        }
        if (lower.includes('karate') || lower.includes('karatedo')) {
          return { iconCode: 'MARTIAL_ARTS', photo: SPORT_PHOTO_DATABASE.KARATE, cat: 'VO_THUAT' };
        }
        if (lower.includes('võ') || lower.includes('martial') || lower.includes('wushu') || lower.includes('judo') || lower.includes('boxing') || lower.includes('đối kháng')) {
          return { iconCode: 'MARTIAL_ARTS', photo: SPORT_PHOTO_DATABASE.MARTIAL_ARTS, cat: 'VO_THUAT' };
        }

        if (lower.includes('bóng đá') || lower.includes('futsal') || lower.includes('sân 7') || lower.includes('sân 5') || lower.includes('soccer') || lower.includes('football')) {
          return { iconCode: 'SOCCER', photo: SPORT_PHOTO_DATABASE.SOCCER, cat: 'BONG' };
        }
        if (lower.includes('bóng chuyền') || lower.includes('chuyền da') || lower.includes('chuyền hơi') || lower.includes('volleyball')) {
          return { iconCode: 'VOLLEY', photo: SPORT_PHOTO_DATABASE.VOLLEY, cat: 'BONG' };
        }
        if (lower.includes('bóng rổ') || lower.includes('basketball')) {
          return { iconCode: 'BASKET', photo: SPORT_PHOTO_DATABASE.BASKET, cat: 'BONG' };
        }
        if (lower.includes('cầu lông') || lower.includes('badminton')) {
          return { iconCode: 'RACKET', photo: SPORT_PHOTO_DATABASE.RACKET, cat: 'VOT' };
        }
        if (lower.includes('bóng bàn') || lower.includes('ping pong') || lower.includes('table tennis')) {
          return { iconCode: 'PADDLE', photo: SPORT_PHOTO_DATABASE.PADDLE, cat: 'VOT' };
        }
        if (lower.includes('pickleball')) {
          return { iconCode: 'PADDLE', photo: 'assets/images/sport_racket_badminton_1796096427183.jpg', cat: 'VOT' };
        }
        if (lower.includes('tennis') || lower.includes('quần vợt')) {
          return { iconCode: 'TENNIS', photo: SPORT_PHOTO_DATABASE.TENNIS, cat: 'VOT' };
        }
        if (lower.includes('chạy') || lower.includes('việt dã') || lower.includes('điền kinh') || lower.includes('marathon')) {
          return { iconCode: 'RUNNER', photo: SPORT_PHOTO_DATABASE.RUNNER, cat: 'DIEN_KINH' };
        }
        if (lower.includes('kéo co') || lower.includes('tug')) {
          return { iconCode: 'TUG', photo: SPORT_PHOTO_DATABASE.TUG, cat: 'DAN_GIAN' };
        }
        if (lower.includes('nhảy bao bố') || lower.includes('bao bố')) {
          return { iconCode: 'TUG', photo: 'assets/images/sport_athletics_running_1796096428898.jpg', cat: 'DAN_GIAN' };
        }
        if (lower.includes('đẩy gậy')) {
          return { iconCode: 'TUG', photo: 'assets/images/sport_martial_arts_1796096427309.jpg', cat: 'DAN_GIAN' };
        }
        if (lower.includes('cờ tướng') || lower.includes('cờ vua') || lower.includes('cờ') || lower.includes('chess')) {
          return { iconCode: 'CHESS', photo: SPORT_PHOTO_DATABASE.CHESS, cat: 'DAN_GIAN' };
        }
        if (lower.includes('bơi') || lower.includes('swimming')) {
          return { iconCode: 'SWIM', photo: SPORT_PHOTO_DATABASE.SWIM, cat: 'DIEN_KINH' };
        }

        // Mặc định
        return { iconCode: 'SOCCER', photo: SPORT_PHOTO_DATABASE.SOCCER, cat: 'BONG' };
      }

      // KHO MẪU MÔN CHUẨN CỦA BAN TỔ CHỨC (BÓNG ĐÁ SÂN 5 & CÁC MÔN VÕ THUẬT)
      var SPORT_PRESETS = {
        'BONG_DA_5': {
          name: 'Bóng Đá Mini Sân 5',
          iconCode: 'SOCCER',
          cat: 'BONG',
          schema: 'FOOTBALL',
          minVdv: 5,
          maxVdv: 14,
          quota: 16,
          desc: 'Thi đấu sân cỏ nhân tạo 5 người. Đội hình chính thức 5 cầu thủ + tối đa 9 dự bị.'
        },
        'TAEKWONDO': {
          name: 'Taekwondo (Đối Kháng & Poomsae Quyền)',
          iconCode: 'MARTIAL_ARTS',
          cat: 'VO_THUAT',
          schema: 'MARTIAL_ARTS',
          minVdv: 1,
          maxVdv: 30,
          quota: 32,
          desc: 'Thi đấu Đối kháng các hạng cân (Nam/Nữ) và thi đấu Quyền tiêu chuẩn Poomsae (Cá nhân, Đôi, Đồng đội).'
        },
        'VO_CO_TRUYEN': {
          name: 'Võ Thuật Cổ Truyền Thanh Thiếu Niên 2026',
          iconCode: 'MARTIAL_ARTS',
          cat: 'VO_THUAT',
          schema: 'VO_CO_TRUYEN',
          minVdv: 1,
          maxVdv: 40,
          quota: 32,
          desc: '21 nội dung theo Điều lệ P. Tân Khai: Đối kháng (14-17t), Quyền quy định, Quyền tự chọn, Đối luyện & Đồng đội 27 động tác (6-17t).'
        },
        'VOVINAM': {
          name: 'Vovinam - Việt Võ Đạo',
          iconCode: 'MARTIAL_ARTS',
          cat: 'VO_THUAT',
          schema: 'MARTIAL_ARTS',
          minVdv: 1,
          maxVdv: 30,
          quota: 32,
          desc: 'Thi đấu Đối kháng các hạng cân và Hội diễn Quyền, Song luyện, Đa luyện vũ khí, Đòn chân tấn công.'
        },
        'KARATE': {
          name: 'Karate (Kumite & Kata)',
          iconCode: 'MARTIAL_ARTS',
          cat: 'VO_THUAT',
          schema: 'MARTIAL_ARTS',
          minVdv: 1,
          maxVdv: 30,
          quota: 32,
          desc: 'Thi đấu Kumite (Đối kháng cá nhân & đồng đội theo hạng cân) và Kata (Quyền cá nhân & đồng đội).'
        },
        'BONG_CHUYEN_DA': {
          name: 'Bóng Chuyền Da (Nam / Nữ)',
          iconCode: 'VOLLEY',
          cat: 'BONG',
          schema: 'CUSTOM_TEAM',
          minVdv: 6,
          maxVdv: 12,
          quota: 16,
          desc: 'Thi đấu bóng chuyền da 6 người trên sân + dự bị theo luật hiện hành.'
        },
        'BONG_CHUYEN_HOI': {
          name: 'Bóng Chuyền Hơi Phong Trào',
          iconCode: 'VOLLEY',
          cat: 'BONG',
          schema: 'CUSTOM_TEAM',
          minVdv: 5,
          maxVdv: 10,
          quota: 20,
          desc: 'Mỗi đội 5 người thi đấu trên sân, dành cho nam hoặc nữ hoặc phong trào liên tịch.'
        },
        'CAU_LONG': {
          name: 'Cầu Lông (Đơn & Đôi Hỗn Hợp)',
          iconCode: 'RACKET',
          cat: 'VOT',
          schema: 'RACKET_MIXED',
          minVdv: 1,
          maxVdv: 15,
          quota: 32,
          desc: 'Đăng ký hỗn hợp theo các nội dung: Đơn Nam, Đơn Nữ, Đôi Nam, Đôi Nữ, Đôi Nam Nữ.'
        },
        'BONG_BAN': {
          name: 'Bóng Bàn (Đơn & Đôi Hỗn Hợp)',
          iconCode: 'PADDLE',
          cat: 'VOT',
          schema: 'RACKET_MIXED',
          minVdv: 1,
          maxVdv: 10,
          quota: 32,
          desc: 'Thi đấu bóng bàn đơn nam, đơn nữ, đôi nam, đôi nữ và đôi nam nữ.'
        },
        'PICKLEBALL': {
          name: 'Pickleball (Đơn & Đôi)',
          iconCode: 'PADDLE',
          cat: 'VOT',
          schema: 'RACKET_MIXED',
          minVdv: 1,
          maxVdv: 10,
          quota: 24,
          desc: 'Bộ môn Pickleball thời thượng: Đơn nam, Đơn nữ, Đôi nam, Đôi nữ và Đôi nam nữ.'
        },
        'TENNIS': {
          name: 'Quần Vợt / Tennis (Đôi)',
          iconCode: 'TENNIS',
          cat: 'VOT',
          schema: 'RACKET_MIXED',
          minVdv: 2,
          maxVdv: 6,
          quota: 16,
          desc: 'Thi đấu các nội dung Đôi nam, Đôi nữ và Đôi phối hợp nam nữ.'
        },
        'CHAY_VIET_DA': {
          name: 'Chạy Việt Dã (3km & 5km)',
          iconCode: 'RUNNER',
          cat: 'DIEN_KINH',
          schema: 'ATHLETICS',
          minVdv: 1,
          maxVdv: 50,
          quota: 300,
          desc: 'Cự ly 3km (nữ) và 5km (nam). Đăng ký theo danh sách cá nhân hoặc đoàn thể.'
        },
        'KEO_CO': {
          name: 'Kéo Co Đồng Đội',
          iconCode: 'TUG',
          cat: 'DAN_GIAN',
          schema: 'TUG_OF_WAR',
          minVdv: 10,
          maxVdv: 12,
          quota: 16,
          desc: 'Mỗi đội 10 VĐV (5 nam + 5 nữ) thi đấu 3 hiệp thắng 2.'
        },
        'NHAY_BAO_BO': {
          name: 'Nhảy Bao Bố (Đơn & Tiếp Sức)',
          iconCode: 'TUG',
          cat: 'DAN_GIAN',
          schema: 'SACK_RACE',
          minVdv: 2,
          maxVdv: 8,
          quota: 20,
          desc: 'Thi đấu cự ly 30m đơn nam, đơn nữ và tiếp sức phối hợp nam nữ.'
        },
        'DAY_GAY': {
          name: 'Đẩy Gậy Truyền Thống',
          iconCode: 'TUG',
          cat: 'DAN_GIAN',
          schema: 'RACKET_MIXED',
          minVdv: 1,
          maxVdv: 6,
          quota: 30,
          desc: 'Thi đấu đối kháng cá nhân theo các hạng cân quy định của Ban Tổ Chức.'
        },
        'CO_TUONG': {
          name: 'Cờ Tướng (Đồng Đội & Cá Nhân)',
          iconCode: 'CHESS',
          cat: 'DAN_GIAN',
          schema: 'RACKET_MIXED',
          minVdv: 1,
          maxVdv: 4,
          quota: 32,
          desc: 'Thi đấu cờ tiêu chuẩn theo hệ Thụy Sĩ hoặc loại trực tiếp.'
        },
        'BOI_LOI': {
          name: 'Bơi Lội (Tự Do & Tiếp Sức)',
          iconCode: 'SWIM',
          cat: 'DIEN_KINH',
          schema: 'ATHLETICS',
          minVdv: 1,
          maxVdv: 10,
          quota: 50,
          desc: 'Thi đấu cự ly 50m, 100m tự do nam/nữ và tiếp sức.'
        },
        'BONG_RO': {
          name: 'Bóng Rổ (3x3 & 5x5)',
          iconCode: 'BASKET',
          cat: 'BONG',
          schema: 'CUSTOM_TEAM',
          minVdv: 3,
          maxVdv: 10,
          quota: 16,
          desc: 'Thi đấu bóng rổ phong trào theo điều lệ ban hành.'
        }
      };

      /* ----------------------------------------------------
         2. CẤU HÌNH BAN TỔ CHỨC & LOCALSTORAGE
         ---------------------------------------------------- */
      var STORAGE_KEY_CONFIG = 'sport_portal_config_v19';
      var STORAGE_KEY_REGS = 'sport_portal_registrations_v17';
      var DEFAULT_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbylRRa7eUaaVf4qBTh87fS-44zeW2KpZVHUwDuRcr6G-zZiLJgvU8eXX2elUjSmVikyFA/exec';

      var DEFAULT_CONFIG = {
        "id": "giai-vo-co-truyen-tan-khai-2026",
        "slug": "giai-vo-co-truyen-tan-khai-2026",
        "tenGiai": "GIẢI VÕ THUẬT CỔ TRUYỀN & THỂ THAO PHƯỜNG TÂN KHAI 2026",
        "chuDe": "CỔNG ĐĂNG KÝ TRỰC TUYẾN: VÕ THUẬT CỔ TRUYỀN (19–20/12) & BÓNG ĐÁ MINI SÂN 5",
        "ngayKhaiMac": "07h30 • 20/12/2026 (Thi đấu 19–20/12)",
        "diaDiem": "Đình Thần Tân Khai, KP. Tân Minh & Sân Cỏ QT",
        "hanChot": "2026-12-15T23:59",
        "hotline": "0984.724.131",
        "scriptUrl": DEFAULT_SCRIPT_URL,
        "githubRepo": "",
        "githubBranch": "main",
        "githubToken": "",
        "banners": [
                {
                        "id": "b1",
                        "title": "GIẢI BÓNG ĐÁ MINI SÂN 5 & CÁC MÔN VÕ THUẬT LẦN THỨ I 2026",
                        "subtitle": "SÔI ĐỘNG - ĐOÀN KẾT - TRUNG THỰC - CAO THƯỢNG - TINH THẦN THƯỢNG VÕ",
                        "img": "assets/images/hero_banner_sports_arena_1796098503013.jpg"
                },
                {
                        "id": "b2",
                        "title": "ĐẠI HỘI CÁC MÔN VÕ (TAEKWONDO - VÕ CỔ TRUYỀN - VOVINAM - KARATE)",
                        "subtitle": "TRANH TÀI ĐỐI KHÁNG CÁC HẠNG CÂN VÀ BIỂU DIỄN QUYỀN - BINH KHÍ ĐỈNH CAO",
                        "img": "assets/images/vovinam_viet_vo_dao_1796098500777.jpg"
                },
                {
                        "id": "b3",
                        "title": "BÓNG ĐÁ SÂN 5 & TINH THẦN THỂ THAO ĐOÀN KẾT",
                        "subtitle": "CHÀO ĐÓN CÁC ĐƠN VỊ, CÂU LẠC BỘ VÀ VẬN ĐỘNG VIÊN THAM GIA TRANH TÀI",
                        "img": "assets/images/bong_da_mini_san_5_1796098496865.jpg"
                }
        ],
        "scheduleData": {
                "Sân 1": {
                        "clusterName": "Sân 1",
                        "groupsCount": 1,
                        "format": "ROUND_ROBIN_KNOCKOUT",
                        "advanceRule": "TOP_2",
                        "groups": {
                                "A": {
                                        "title": "Bảng A",
                                        "matchCount": "6 trận",
                                        "teams": [
                                                {
                                                        "stt": "1",
                                                        "code": "A1",
                                                        "name": "Tân Minh",
                                                        "points": "0đ"
                                                },
                                                {
                                                        "stt": "2",
                                                        "code": "A2",
                                                        "name": "Tân Hiệp",
                                                        "points": "0đ"
                                                },
                                                {
                                                        "stt": "3",
                                                        "code": "A3",
                                                        "name": "Tàu Ô",
                                                        "points": "0đ"
                                                },
                                                {
                                                        "stt": "4",
                                                        "code": "A4",
                                                        "name": "Đồng Tâm",
                                                        "points": "0đ"
                                                }
                                        ],
                                        "matches": [
                                                {
                                                        "id": "M1",
                                                        "time": "07:30",
                                                        "team1": "Tân Minh",
                                                        "team2": "Đồng Tâm",
                                                        "score": "",
                                                        "venue": "Sân 1",
                                                        "status": "SCHEDULED"
                                                },
                                                {
                                                        "id": "M2",
                                                        "time": "08:20",
                                                        "team1": "Tân Hiệp",
                                                        "team2": "Tàu Ô",
                                                        "score": "",
                                                        "venue": "Sân 1",
                                                        "status": "SCHEDULED"
                                                },
                                                {
                                                        "id": "M3",
                                                        "time": "09:10",
                                                        "team1": "Tân Minh",
                                                        "team2": "Tàu Ô",
                                                        "score": "",
                                                        "venue": "Sân 1",
                                                        "status": "SCHEDULED"
                                                },
                                                {
                                                        "id": "M4",
                                                        "time": "10:00",
                                                        "team1": "Đồng Tâm",
                                                        "team2": "Tân Hiệp",
                                                        "score": "",
                                                        "venue": "Sân 1",
                                                        "status": "SCHEDULED"
                                                },
                                                {
                                                        "id": "M5",
                                                        "time": "10:50",
                                                        "team1": "Tân Minh",
                                                        "team2": "Tân Hiệp",
                                                        "score": "",
                                                        "venue": "Sân 1",
                                                        "status": "SCHEDULED"
                                                },
                                                {
                                                        "id": "M6",
                                                        "time": "11:40",
                                                        "team1": "Tàu Ô",
                                                        "team2": "Đồng Tâm",
                                                        "score": "",
                                                        "venue": "Sân 1",
                                                        "status": "SCHEDULED"
                                                }
                                        ],
                                        "timeConfig": {
                                                "startAm": "07:30",
                                                "matchesAm": 3,
                                                "startPm": "14:00",
                                                "duration": 40,
                                                "breakMin": 10
                                        }
                                }
                        },
                        "semiFinal1": {
                                "title": "Bán kết 1 • Trận 60",
                                "time": "CN 22/11 • 07:00",
                                "venue": "Sân 1",
                                "teams": "Nhất Bảng A — Nhì Bảng B",
                                "score": ""
                        },
                        "semiFinal2": {
                                "title": "Bán kết 2 • Trận 61",
                                "time": "CN 22/11 • 07:00",
                                "venue": "Sân 1",
                                "teams": "Nhất Bảng B — Nhì Bảng A",
                                "score": ""
                        },
                        "thirdPlace": {
                                "title": "Tranh Hạng Ba • Trận 62",
                                "time": "CN 22/11 • 09:00",
                                "venue": "Sân 1",
                                "teams": "Thua Bán kết 1 — Thua Bán kết 2",
                                "score": ""
                        },
                        "finals": {
                                "title": "Vòng chung kết",
                                "time": "CN 22/11 • 10:00",
                                "venue": "Sân 1",
                                "qualified": "Thắng Bán kết 1 — Thắng Bán kết 2",
                                "score": ""
                        },
                        "venueDetail": {
                                "name": "Sân 1 - Sân Cỏ Nhân Tạo QT",
                                "address": "SÂN CỎ NHÂN TẠO QT"
                        }
                },
                "Sân 2": {
                        "clusterName": "Sân 2",
                        "groupsCount": 1,
                        "format": "ROUND_ROBIN_KNOCKOUT",
                        "advanceRule": "TOP_2",
                        "groups": {
                                "B": {
                                        "title": "Bảng B",
                                        "matchCount": "3 trận",
                                        "teams": [
                                                {
                                                        "stt": "1",
                                                        "code": "B1",
                                                        "name": "Đội B1",
                                                        "points": "0đ"
                                                },
                                                {
                                                        "stt": "2",
                                                        "code": "B2",
                                                        "name": "Đội B2",
                                                        "points": "0đ"
                                                },
                                                {
                                                        "stt": "3",
                                                        "code": "B3",
                                                        "name": "Đội B3",
                                                        "points": "0đ"
                                                }
                                        ],
                                        "matches": [
                                                {
                                                        "id": "M1",
                                                        "time": "07:30",
                                                        "team1": "Đội B1",
                                                        "team2": "Đội B2",
                                                        "score": "",
                                                        "venue": "Sân 2",
                                                        "status": "SCHEDULED"
                                                },
                                                {
                                                        "id": "M2",
                                                        "time": "08:20",
                                                        "team1": "Đội B2",
                                                        "team2": "Đội B3",
                                                        "score": "",
                                                        "venue": "Sân 2",
                                                        "status": "SCHEDULED"
                                                },
                                                {
                                                        "id": "M3",
                                                        "time": "09:10",
                                                        "team1": "Đội B3",
                                                        "team2": "Đội B1",
                                                        "score": "",
                                                        "venue": "Sân 2",
                                                        "status": "SCHEDULED"
                                                }
                                        ],
                                        "timeConfig": {
                                                "startAm": "07:30",
                                                "matchesAm": 3,
                                                "startPm": "14:00",
                                                "duration": 40,
                                                "breakMin": 10
                                        }
                                }
                        },
                        "semiFinal1": {
                                "title": "Bán kết 1 • Trận 30",
                                "time": "CN 22/11 • 07:00",
                                "venue": "Sân 2",
                                "teams": "Nhất Bảng B — Nhì Bảng A",
                                "score": ""
                        },
                        "semiFinal2": {
                                "title": "Bán kết 2 • Trận 31",
                                "time": "CN 22/11 • 07:00",
                                "venue": "Sân 2",
                                "teams": "Nhất Bảng A — Nhì Bảng B",
                                "score": ""
                        },
                        "thirdPlace": {
                                "title": "Tranh Hạng Ba • Trận 32",
                                "time": "CN 22/11 • 09:00",
                                "venue": "Sân 2",
                                "teams": "Thua Bán kết 1 — Thua Bán kết 2",
                                "score": ""
                        },
                        "finals": {
                                "title": "Vòng chung kết",
                                "time": "CN 22/11 • 10:00",
                                "venue": "Sân 2",
                                "qualified": "Thắng Bán kết 1 — Thắng Bán kết 2",
                                "score": ""
                        },
                        "venueDetail": {
                                "name": "Sân 2 - Sân Cỏ Nhân Tạo QT",
                                "address": "SÂN CỎ NHÂN TẠO QT"
                        }
                },
                "Sân 3": {
                        "clusterName": "Sân 3",
                        "groupsCount": 1,
                        "format": "ROUND_ROBIN_KNOCKOUT",
                        "advanceRule": "TOP_2",
                        "groups": {
                                "C": {
                                        "title": "Bảng C",
                                        "matchCount": "3 trận",
                                        "teams": [
                                                {
                                                        "stt": "1",
                                                        "code": "C1",
                                                        "name": "Đồng Nơ",
                                                        "points": "0đ"
                                                },
                                                {
                                                        "stt": "2",
                                                        "code": "C2",
                                                        "name": "Tân Bình",
                                                        "points": "0đ"
                                                },
                                                {
                                                        "stt": "3",
                                                        "code": "C3",
                                                        "name": "Hiệp Thành",
                                                        "points": "0đ"
                                                }
                                        ],
                                        "matches": [
                                                {
                                                        "id": "M1",
                                                        "time": "07:30",
                                                        "team1": "Tân Bình",
                                                        "team2": "Hiệp Thành",
                                                        "score": "",
                                                        "venue": "Sân 3",
                                                        "status": "SCHEDULED"
                                                },
                                                {
                                                        "id": "M2",
                                                        "time": "08:20",
                                                        "team1": "Đồng Nơ",
                                                        "team2": "Hiệp Thành",
                                                        "score": "",
                                                        "venue": "Sân 3",
                                                        "status": "SCHEDULED"
                                                },
                                                {
                                                        "id": "M3",
                                                        "time": "09:10",
                                                        "team1": "Đồng Nơ",
                                                        "team2": "Tân Bình",
                                                        "score": "",
                                                        "venue": "Sân 3",
                                                        "status": "SCHEDULED"
                                                }
                                        ],
                                        "timeConfig": {
                                                "startAm": "07:30",
                                                "matchesAm": 3,
                                                "startPm": "14:00",
                                                "duration": 40,
                                                "breakMin": 10
                                        }
                                }
                        },
                        "semiFinal1": {
                                "title": "Bán kết 1 • Trận 15",
                                "time": "CN 22/11 • 07:00",
                                "venue": "Sân 3",
                                "teams": "Nhất Bảng C — Nhì Bảng D",
                                "score": ""
                        },
                        "semiFinal2": {
                                "title": "Bán kết 2 • Trận 16",
                                "time": "CN 22/11 • 07:00",
                                "venue": "Sân 3",
                                "teams": "Nhất Bảng D — Nhì Bảng C",
                                "score": ""
                        },
                        "thirdPlace": {
                                "title": "Tranh Hạng Ba • Trận 17",
                                "time": "CN 22/11 • 09:00",
                                "venue": "Sân 3",
                                "teams": "Thua Bán kết 1 — Thua Bán kết 2",
                                "score": ""
                        },
                        "finals": {
                                "title": "Vòng chung kết",
                                "time": "CN 22/11 • 10:00",
                                "venue": "Sân 3",
                                "qualified": "Thắng Bán kết 1 — Thắng Bán kết 2",
                                "score": ""
                        },
                        "venueDetail": {
                                "name": "Sân 3 - Sân Cỏ Nhân Tạo QT",
                                "address": "SÂN CỎ NHÂN TẠO QT"
                        }
                }
        },
        sports: [
          Object.assign({ id: 'VO_CO_TRUYEN', status: 'OPEN' }, SPORT_PRESETS.VO_CO_TRUYEN),
          Object.assign({ id: 'BONG_DA_5', status: 'IN_PROGRESS' }, SPORT_PRESETS.BONG_DA_5),
          Object.assign({ id: 'TAEKWONDO', status: 'OPEN' }, SPORT_PRESETS.TAEKWONDO),
          Object.assign({ id: 'VOVINAM', status: 'OPEN' }, SPORT_PRESETS.VOVINAM),
          Object.assign({ id: 'KARATE', status: 'OPEN' }, SPORT_PRESETS.KARATE)
        ]
      };

      var appConfig = null;
      var currentStep = 1;
      var selectedSport = null;
      var currentAthletes = [];
      var countdownInterval = null;

      function getUrlTournamentSlug() {
        try {
          var params = new URLSearchParams(window.location.search);
          return params.get('giai') || params.get('tournament') || '';
        } catch(e) {
          return '';
        }
      }

      function loadAppConfig(onLoaded) {
        var slugFromUrl = getUrlTournamentSlug();

        if (slugFromUrl) {
          fetch('tournaments/' + slugFromUrl + '.json?_t=' + Date.now(), { cache: 'no-store' })
            .then(function(res) {
              if (res.ok) return res.json();
              throw new Error('404 Not Found');
            })
            .then(function(data) {
              appConfig = normalizeConfigAssets(data);
              if (!appConfig.slug) appConfig.slug = slugFromUrl;
              saveAppConfig(appConfig);
              if (onLoaded) onLoaded();
            })
            .catch(function(err) {
              console.warn('Không tải được tournaments/' + slugFromUrl + '.json, sử dụng cache:', err);
              fallbackLocalConfig();
              if (onLoaded) onLoaded();
            });
          return;
        }

        // Nếu mở ở trình duyệt mới / ẩn danh / máy lạ (chưa có localStorage), ưu tiên kéo bản mới nhất từ Drive hoặc GitHub trước khi dựng UI
        var hasLocal = false;
        try { hasLocal = !!localStorage.getItem(STORAGE_KEY_CONFIG); } catch (e) {}

        if (!hasLocal && typeof syncFromGoogleDrive === 'function') {
          fallbackLocalConfig();
          var doneCalled = false;
          function finishBoot() {
            if (doneCalled) return;
            doneCalled = true;
            if (onLoaded) onLoaded();
          }
          var timer = setTimeout(finishBoot, 4500);
          syncFromGoogleDrive({ silent: true, slug: '', _isBootCheck: true })
            .then(function(res) {
              clearTimeout(timer);
              if (res && res.status === 'connected_v2' && res.changed) {
                finishBoot();
                return;
              }
              // Nếu Drive chưa có bản ghi, thử lấy giải mới nhất từ tournaments-list.json trên GitHub
              return fetch('tournaments/tournaments-list.json?_t=' + Date.now(), { cache: 'no-store' })
                .then(function(r) { return r.ok ? r.json() : []; })
                .then(function(list) {
                  if (Array.isArray(list) && list.length > 0 && list[0].slug) {
                    return fetch('tournaments/' + list[0].slug + '.json?_t=' + Date.now(), { cache: 'no-store' })
                      .then(function(r2) { return r2.ok ? r2.json() : null; })
                      .then(function(cfgData) {
                        if (cfgData && cfgData.tenGiai) {
                          appConfig = normalizeConfigAssets(cfgData);
                          saveAppConfig(appConfig);
                        }
                      });
                  }
                })
                .catch(function() {})
                .finally(finishBoot);
            })
            .catch(function() {
              clearTimeout(timer);
              finishBoot();
            });
          return;
        }

        fallbackLocalConfig();
        if (onLoaded) onLoaded();
      }

      function normalizeConfigAssets(cfg) {
        if (!cfg) return cfg;
        if (!cfg.scriptUrl) cfg.scriptUrl = DEFAULT_SCRIPT_URL;
        if (Array.isArray(cfg.banners)) {
          var fallbackBanners = [
            'assets/images/hero_banner_sports_arena_1796098503013.jpg',
            'assets/images/vovinam_viet_vo_dao_1796098500777.jpg',
            'assets/images/bong_da_mini_san_5_1796098496865.jpg'
          ];
          cfg.banners.forEach(function(b, i) {
            if (!b.img || b.img.indexOf('unsplash.com') !== -1 || b.img.indexOf('/src/assets/') === 0) {
              if (b.img && b.img.indexOf('/src/assets/images/') === 0) {
                b.img = b.img.replace('/src/assets/', 'assets/');
              } else {
                b.img = fallbackBanners[i % fallbackBanners.length];
              }
            }
          });
        }
        if (Array.isArray(cfg.sports)) {
          cfg.sports.forEach(function(s) {
            if (s.customPhoto) {
              if (s.customPhoto.indexOf('/src/assets/images/') === 0) {
                s.customPhoto = s.customPhoto.replace('/src/assets/', 'assets/');
              } else if (s.customPhoto.indexOf('unsplash.com') !== -1) {
                delete s.customPhoto;
              }
            }
          });
        }
        return cfg;
      }

      function fallbackLocalConfig() {
        var str = localStorage.getItem(STORAGE_KEY_CONFIG);
        if (str) {
          try {
            appConfig = normalizeConfigAssets(JSON.parse(str));
            var needsSave = false;
            if (appConfig && appConfig.sports) {
              var hasOldDemo = appConfig.sports.some(function(s) {
                return s.id === 'BONG_DA_7' || s.id === 'BONG_CHUYEN_DA' || s.id === 'CAU_LONG';
              });
              if (hasOldDemo) {
                appConfig.sports = DEFAULT_CONFIG.sports;
                needsSave = true;
              }
            }
            if (needsSave) saveAppConfig(appConfig);
          } catch(e) {
            appConfig = DEFAULT_CONFIG;
          }
        } else {
          appConfig = DEFAULT_CONFIG;
          saveAppConfig(appConfig);
        }
      }

      function saveAppConfig(cfg) {
        localStorage.setItem(STORAGE_KEY_CONFIG, JSON.stringify(cfg));
      }

      function loadRegistrations() {
        var str = localStorage.getItem(STORAGE_KEY_REGS);
        if (str) {
          try {
            return JSON.parse(str);
          } catch(e) {
            return [];
          }
        }
        var sample = [
          {
            code: 'DK-BD5-001',
            sportId: 'BONG_DA_5',
            sportName: 'Bóng Đá Mini Sân 5',
            donVi: 'Đội Bóng Đá Tân Khai',
            truongDoan: 'Nguyễn Văn Tuấn',
            sdt: '0984.724.131',
            mauAo: 'Đỏ Trắng',
            time: '08:30:00 01/11/2026',
            status: 'APPROVED',
            rejectReason: '',
            athletes: [
              { name: 'Nguyễn Văn An', yob: '1998', gender: 'Nam', cccd: '070098001111', roleOrEvent: 'Thủ Môn (Chính thức) - Số áo: 1' },
              { name: 'Trần Văn Bình', yob: '1999', gender: 'Nam', cccd: '070099002222', roleOrEvent: 'Hậu Vệ (Chính thức) - Số áo: 4' },
              { name: 'Lê Hoàng Cường', yob: '1997', gender: 'Nam', cccd: '070097003333', roleOrEvent: 'Tiền Vệ (Chính thức) - Số áo: 7' },
              { name: 'Phạm Đức Dũng', yob: '2000', gender: 'Nam', cccd: '070100004444', roleOrEvent: 'Tiền Đạo (Chính thức) - Số áo: 10' },
              { name: 'Võ Minh Hải', yob: '2001', gender: 'Nam', cccd: '070101005555', roleOrEvent: 'Hậu Vệ (Chính thức) - Số áo: 3' },
              { name: 'Đặng Quốc Khánh', yob: '2002', gender: 'Nam', cccd: '070102006666', roleOrEvent: 'Tiền Đạo (Dự bị) - Số áo: 9' }
            ]
          },
          {
            code: 'DK-TKD-002',
            sportId: 'TAEKWONDO',
            sportName: 'Taekwondo (Đối Kháng & Poomsae Quyền)',
            donVi: 'CLB Taekwondo Thiếu Niên Tân Khai',
            truongDoan: 'Võ Sư Trần Đình Dũng',
            sdt: '0912.345.678',
            mauAo: 'Võ phục Trắng / Giáp Xanh Đỏ',
            time: '09:15:20 02/11/2026',
            status: 'APPROVED',
            rejectReason: '',
            athletes: [
              { name: 'Nguyễn Văn Hoàng', yob: '2005', gender: 'Nam', cccd: '070205001234', roleOrEvent: 'Đối kháng: Đối kháng Nam 54-58kg' },
              { name: 'Lê Thị Mai', yob: '2007', gender: 'Nữ', cccd: '070307005678', roleOrEvent: 'Quyền / Binh khí: Quyền tiêu chuẩn Poomsae cá nhân Nữ' },
              { name: 'Trần Quốc Bảo', yob: '2004', gender: 'Nam', cccd: '070204009876', roleOrEvent: 'Đối kháng: Đối kháng Nam 58-63kg' }
            ]
          },
          {
            code: 'DK-VCT-003',
            sportId: 'VO_CO_TRUYEN',
            sportName: 'Võ Thuật Cổ Truyền Thanh Thiếu Niên 2026',
            donVi: 'Khu Phố Tân Minh',
            truongDoan: 'Ông Lê Quang Hùng',
            hlv: 'Võ sư Phạm Minh Tuấn',
            sdt: '0908.777.888',
            mauAo: 'Võ phục Đen',
            time: '09:20:00 01/12/2026',
            status: 'APPROVED',
            rejectReason: '',
            athletes: [
              { name: 'Nguyễn Minh Hoàng', yob: '2010', gender: 'Nam', cccd: '075210008899', eventGroup: '1. Đối kháng', eventName: 'Đối kháng Nam: Trên 45kg đến 48kg', roleOrEvent: '1. Đối kháng: Đối kháng Nam: Trên 45kg đến 48kg' },
              { name: 'Võ Thị Kim Oanh', yob: '2013', gender: 'Nữ', cccd: '075313004455', eventGroup: '2. Quyền quy định', eventName: 'Hùng Kê Quyền (Nữ)', roleOrEvent: '2. Quyền quy định: Hùng Kê Quyền (Nữ)' }
            ]
          }
        ];
        saveRegistrations(sample);
        return sample;
      }

      function saveRegistrations(list) {
        localStorage.setItem(STORAGE_KEY_REGS, JSON.stringify(list));
      }

      window.driveSyncState = { status: 'idle', updatedAt: '', tournaments: [], message: '' };

      function sanitizeConfigForCloud(cfg) {
        if (!cfg) return null;
        var clone = JSON.parse(JSON.stringify(cfg));
        delete clone.githubToken;
        return clone;
      }

      function refreshPortalAfterCloudSync() {
        try {
          if (typeof applyConfigToUI === 'function') applyConfigToUI();
          if (typeof renderAdminBanners === 'function') renderAdminBanners();
          if (typeof renderAdminSportsTable === 'function') renderAdminSportsTable();
          if (typeof renderAdminDataTable === 'function') renderAdminDataTable();
          if (typeof renderDriveSyncStatusBadge === 'function') renderDriveSyncStatusBadge();
          if (typeof renderDieuLeConfigUI === 'function') renderDieuLeConfigUI();
        } catch (err) {
          console.warn('Refresh UI after Drive sync:', err);
        }
      }

      function pushToGoogleDrive(action, extraPayload) {
        var url = (appConfig && appConfig.scriptUrl) ? appConfig.scriptUrl.trim() : DEFAULT_SCRIPT_URL;
        if (!url || !url.startsWith('http')) return Promise.resolve({ skipped: true });

        var slug = (appConfig && (appConfig.slug || appConfig.id)) || getUrlTournamentSlug() || 'giai-phong-trao-2026';
        var payload = Object.assign({
          action: action || 'SYNC_ALL',
          slug: slug,
          tournamentId: slug,
          tournamentName: (appConfig && appConfig.tenGiai) ? appConfig.tenGiai : 'GIẢI THỂ THAO'
        }, extraPayload || {});

        if (payload.config) {
          payload.config = sanitizeConfigForCloud(payload.config);
        }

        var bodyStr = JSON.stringify(payload);
        return fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: bodyStr
        }).then(function(res) {
          return res.text().then(function(txt) {
            try {
              var parsed = JSON.parse(txt);
              if (parsed && parsed.updatedAt) {
                window.driveSyncState.status = parsed.mode === 'two_way_v2' ? 'connected_v2' : 'legacy_v1';
                window.driveSyncState.updatedAt = parsed.updatedAt;
                if (typeof renderDriveSyncStatusBadge === 'function') renderDriveSyncStatusBadge();
              }
              return parsed;
            } catch (e) {
              return { success: res.ok, raw: txt };
            }
          });
        }).catch(function() {
          // Fallback no-cors nếu trình duyệt chặn đọc response chuyển hướng POST từ Apps Script
          return fetch(url, {
            method: 'POST',
            mode: 'no-cors',
            headers: { 'Content-Type': 'text/plain;charset=utf-8' },
            body: bodyStr
          }).then(function() {
            return { success: true, opaque: true };
          });
        });
      }

      function syncFromGoogleDrive(options) {
        options = options || {};
        var url = (appConfig && appConfig.scriptUrl) ? appConfig.scriptUrl.trim() : DEFAULT_SCRIPT_URL;
        if (!url || !url.startsWith('http')) return Promise.resolve({ skipped: true });

        var urlSlug = getUrlTournamentSlug();
        var slug = (options.slug !== undefined) ? options.slug : urlSlug;
        var sep = url.indexOf('?') === -1 ? '?' : '&';
        var reqUrl = url + sep + 'action=loadState' + (slug ? '&slug=' + encodeURIComponent(slug) : '') + '&_t=' + Date.now();

        window.driveSyncState.status = 'checking';
        if (typeof renderDriveSyncStatusBadge === 'function') renderDriveSyncStatusBadge();

        return fetch(reqUrl, { method: 'GET', redirect: 'follow' })
          .then(function(res) {
            if (!res.ok) throw new Error('HTTP ' + res.status);
            return res.json();
          })
          .then(function(data) {
            if (!data || data.mode !== 'two_way_v2') {
              window.driveSyncState = {
                status: 'legacy_v1',
                updatedAt: '',
                tournaments: [],
                message: 'Link Apps Script đang dùng mã cũ 1 chiều. Hãy cập nhật mã mới trong google_apps_script.js để bật đồng bộ 2 chiều.'
              };
              if (typeof renderDriveSyncStatusBadge === 'function') renderDriveSyncStatusBadge();
              return { status: 'legacy_v1', data: data };
            }

            window.driveSyncState = {
              status: 'connected_v2',
              updatedAt: data.updatedAt || '',
              tournaments: Array.isArray(data.tournaments) ? data.tournaments : [],
              message: 'Đã kết nối đồng bộ 2 chiều với Google Drive'
            };

            if (!data.config && !slug && Array.isArray(data.tournaments) && data.tournaments.length > 0 && data.tournaments[0].slug && !options._followedActive) {
              return syncFromGoogleDrive(Object.assign({}, options, { slug: data.tournaments[0].slug, _followedActive: true }));
            }

            var changed = false;
            if (data.config && typeof data.config === 'object') {
              var preservedToken = (appConfig && appConfig.githubToken) || localStorage.getItem('sport_portal_gh_token') || '';
              var preservedRepo = (appConfig && appConfig.githubRepo) || localStorage.getItem('sport_portal_gh_repo') || '';
              appConfig = normalizeConfigAssets(data.config);
              if (preservedToken && !appConfig.githubToken) appConfig.githubToken = preservedToken;
              if (preservedRepo && !appConfig.githubRepo) appConfig.githubRepo = preservedRepo;
              saveAppConfig(appConfig);
              changed = true;
            }
            if (Array.isArray(data.registrations)) {
              saveRegistrations(data.registrations);
              changed = true;
            }

            if (!options._isBootCheck && (changed || options.force)) {
              refreshPortalAfterCloudSync();
            } else if (options._isBootCheck && changed && typeof window.appReadyForLiveRefresh === 'function') {
              window.appReadyForLiveRefresh();
            } else if (!options._isBootCheck && typeof renderDriveSyncStatusBadge === 'function') {
              renderDriveSyncStatusBadge();
            }

            if (options.onDone) options.onDone(data);
            return { status: 'connected_v2', changed: changed, data: data };
          })
          .catch(function(err) {
            window.driveSyncState = {
              status: 'error',
              updatedAt: '',
              tournaments: [],
              message: err ? err.message : 'Không thể kết nối Google Drive'
            };
            if (typeof renderDriveSyncStatusBadge === 'function') renderDriveSyncStatusBadge();
            return { status: 'error', error: err };
          });
      }
