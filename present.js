/* 삼성SDI 상생협력 프로그램 — 발표 모드
   한 화면에 한 장씩 보여 주는 슬라이드 방식. content.js 데이터로 슬라이드를 자동 생성한다.
   페이지를 열면 자동으로 시작 / 이동: ← → Space PageUp PageDown Home End */
(function () {
  'use strict';
  var R = window.SDIRender, C = window.CONTENT;
  var btn = document.getElementById('pm-btn');
  if (!R || !C) { if (btn) btn.style.display = 'none'; return; }

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var norm = function (s) { return (s || '').replace(/<[^>]+>/g, '').replace(/\s+/g, '').replace(/[()（）]/g, '').toLowerCase(); };
  var stripRev = function (h) { return h.replace(/ rev(-scale)?(?=["\s])/g, ''); };
  function clean(el) {            // DOM 복제 + 스크롤 등장 효과·id 제거
    var c = el.cloneNode(true);
    [c].concat([].slice.call(c.querySelectorAll('.rev,.rev-scale'))).forEach(function (x) { x.classList.remove('rev', 'rev-scale', 'vis'); });
    [].slice.call(c.querySelectorAll('[id]')).forEach(function (x) { x.removeAttribute('id'); });
    return c.outerHTML;
  }

  /* ───────── 슬라이드 목록 만들기 ───────── */
  var slides = [];
  function add(s) { slides.push(s); }

  // 하단 칩에 숫자 대신 쓸 분야 이름 (상단 메뉴와 같은 이름)
  var SEC_NAME = { sec02: '금융지원', sec03: '역량향상', sec04: '기술지원', sec05: '준법경영', sec06: '소통', sec07: '교육채용' };

  // 1) 인트로 (히어로 + 핵심 수치)
  (function () {
    var hero = $('#top'); if (!hero) return;
    var stats = [].slice.call(document.querySelectorAll('.stat-ring-wrap')).map(function (w) {
      var cu = $('.count-up', w), num = cu ? cu.getAttribute('data-target') + (cu.getAttribute('data-suffix') || '') : ($('.ring-num', w) || {}).textContent;
      return '<div class="pm-stat"><b>' + (num || '').trim() + '</b><span>' + ($('.stat-label', w) || {}).textContent + '</span><i>' + ($('.stat-sub', w) || {}).textContent + '</i></div>';
    }).join('');
    add({ secId: 'top', sec: '홈', kind: 'intro', keys: [],
      html: '<div class="pm-intro"><div class="pm-badge">' + ($('.badge', hero) || {}).innerHTML + '</div>' +
        '<h1>' + $('h1', hero).innerHTML + '</h1><p>' + $('p', hero).innerHTML + '</p>' +
        '<div class="pm-stats">' + stats + '</div></div>' });
  })();

  // 1-2) 핵심 가치 (홈 다음 순서)
  (function () {
    var cg = $('.cg'); if (!cg) return;
    var sec = cg.closest('section');
    add({ secId: 'contact', sec: '핵심가치', kind: 'wide', keys: [],
      html: '<div class="pm-values">' + clean($('.slabel', sec)) + clean($('.stitle', sec)) + (sec.querySelector('.sdesc') ? clean($('.sdesc', sec)) : '') + clean(cg) + '</div>' });
  })();

  // 2) 01 추진체계 (정적 HTML) — 개요 / 활동 경과
  (function () {
    var s = $('#sec01'); if (!s) return;
    var chap = $('.chap', s), fwg = $('.fwg', s), sh = $('.sh', s), tlg = $('.tlg', s);
    if (chap && fwg) add({ secId: 'sec01', sec: '개요', kind: 'wide', keys: ['sec01'], html: clean(chap) + '<div class="pm-gap"></div>' + clean(fwg) });
    if (sh && tlg) add({ secId: 'sec01', sec: '개요', kind: 'wide', keys: [], html: '<h3 class="sh pm-sh">' + sh.innerHTML + '</h3>' + clean(tlg) });
  })();

  // 3) 02~07 (content.js 데이터)
  C.sections.forEach(function (s) {
    var n = SEC_NAME[s.id] || s.id.replace('sec', '');
    var banner = s.blocks.filter(function (b) { return b.t === 'banner'; })[0];
    var chap = s.blocks.filter(function (b) { return b.t === 'chap'; })[0];
    if (chap) {
      add({ secId: s.id, sec: n, kind: 'wide', keys: [], chapTags: true,
        html: (banner ? '<div class="pm-banner">' + R.block.banner(banner) + '</div>' : '') + stripRev(R.block.chap(chap)) });
    }
    s.blocks.forEach(function (b) {
      if (b.t !== 'group') return;
      b.cards.forEach(function (c) {
        add({ secId: s.id, sec: n, kind: 'card',
          keys: c.head.title.split('/').map(norm).filter(Boolean),
          html: stripRev(R.card(c, true)) });
      });
    });
  });

  // 4) 문의·연락처 (정적 HTML)
  (function () {
    var ct = $('#contact'); if (ct) {
      add({ secId: 'contact', sec: '마무리', kind: 'wide', keys: [],
        html: '<div class="pm-contact">' + clean($('h2', ct)) + ($('p', ct) ? clean($('p', ct)) : '') + ($('.cbox', ct) ? clean($('.cbox', ct)) : '') + '</div>' });
    }
  })();

  // 슬라이드별 소속 섹션 라벨(상단 칩) 목록
  var chips = [];
  slides.forEach(function (s, i) { if (!chips.some(function (c) { return c.label === s.sec; })) chips.push({ label: s.sec, first: i, secId: s.secId }); });

  /* ───────── 오버레이 DOM ───────── */
  var pm = document.createElement('div');
  pm.id = 'pm'; pm.setAttribute('role', 'dialog'); pm.setAttribute('aria-modal', 'true'); pm.setAttribute('aria-label', '발표 모드');
  pm.innerHTML =
    '<div id="pm-progress"><i></i></div>' +
    '<div id="pm-stage" tabindex="-1"><div id="pm-slide" class="pm-sec"></div></div>' +
    '<div id="pm-bar">' +
      '<div id="pm-chips" role="tablist">' + chips.map(function (c, i) { return '<button type="button" class="pm-chip" data-i="' + c.first + '">' + c.label + '</button>'; }).join('') + '</div>' +
      '<div id="pm-tools">' +
        '<button type="button" id="pm-qr" aria-label="자료 QR 열기">자료 QR</button>' +
        '<div id="pm-timer" role="timer" aria-label="발표 타이머"><button type="button" id="pm-tplay" aria-label="타이머 시작/일시정지">▶</button><span id="pm-time">00:00</span><button type="button" id="pm-treset" aria-label="타이머 초기화">↺</button></div>' +
      '</div>' +
      '<div id="pm-nav">' +
        '<button type="button" id="pm-prev" aria-label="이전 장">‹</button>' +
        '<span id="pm-count" aria-live="polite"></span>' +
        '<button type="button" id="pm-next" aria-label="다음 장">›</button>' +
      '</div>' +
    '</div>';
  document.body.appendChild(pm);
  var stage = $('#pm-stage'), slideEl = $('#pm-slide'), countEl = $('#pm-count'), progEl = $('#pm-progress i');

  /* ───────── 표시 ───────── */
  var cur = -1, open = false;
  // 화면 크기·해상도·비율이 달라도 한 장이 통째로 보이도록 크기를 맞춘다.
  // (축소 하한 없음: 작은 화면에서는 더 줄여서라도 잘리지 않게 한다. 확대는 최대 1.5배.)
  // 폭 = 화면폭/배율 로 두고, 높이까지 들어가는 가장 큰 배율을 이진 탐색한다.
  function setW(inner, w) {   // 폭이 넓으면 박스를 3열로 배치해 높이를 줄인다(그만큼 글자를 더 키울 수 있다)
    inner.style.width = w + 'px';
    if (!/pm-card/.test(inner.className)) return;
    var n = inner.querySelectorAll('.pc > .pbox').length;       // 박스 수에 맞춰 열 수를 정해 빈 칸이 남지 않게 한다
    inner.style.setProperty('--pcols', n <= 1 ? 1 : (n === 2 || w < 1500 ? 2 : 3));
  }
  function bestScale(inner, aw, ah, kMax, wMax) {
    inner.style.zoom = 1;
    var lo = .2, hi = kMax;
    setW(inner, Math.min(aw / hi, wMax));
    if (inner.offsetHeight * hi <= ah) return hi;
    for (var it = 0; it < 16; it++) {
      var mid = (lo + hi) / 2;
      setW(inner, Math.min(aw / mid, wMax));
      if (inner.offsetHeight * mid <= ah) lo = mid; else hi = mid;
    }
    return lo;
  }
  // 모든 카드 장을 숨겨진 영역에서 재어, 가장 큰 카드까지 들어가는 공통 배율을 구한다.
  var cardK = null, cardKKey = '', measureEl = null;
  function cardScale(aw, ah, kMax, wMax) {
    var key = Math.round(aw) + 'x' + Math.round(ah);
    if (cardK !== null && cardKKey === key) return cardK;
    if (!measureEl) {
      measureEl = document.createElement('div');
      measureEl.className = 'pm-sec'; measureEl.setAttribute('aria-hidden', 'true');
      measureEl.style.cssText = 'position:absolute;left:0;top:0;width:100%;visibility:hidden;pointer-events:none;';
      pm.appendChild(measureEl);
    }
    var min = kMax;
    slides.forEach(function (s) {
      if (s.kind !== 'card') return;
      measureEl.setAttribute('data-sec', s.secId);
      measureEl.innerHTML = '<div class="pm-inner pm-card">' + s.html + '</div>';
      [].slice.call(measureEl.querySelectorAll('img')).forEach(function (im) {   // 사진이 늦게 뜨면 높이가 달라지므로 다시 잰다
        if (!im.complete) im.addEventListener('load', function () { cardK = null; if (open) fit(); });
      });
      min = Math.min(min, bestScale(measureEl.firstChild, aw, ah, kMax, wMax));
    });
    measureEl.innerHTML = '';
    cardK = min; cardKKey = key;
    return cardK;
  }
  function fit() {
    var inner = $('.pm-inner', slideEl); if (!inner) return;
    inner.style.zoom = 1;
    // 가장자리에 숨 쉴 여백을 둔다(가로 5%·세로 6% 안쪽). 내용이 적은 장은 과하게 키우지 않는다.
    var aw = stage.clientWidth - 24, ah = stage.clientHeight - 12;   // 여백 최소화
    if (aw <= 0 || ah <= 0) return;
    var uni = /pm-uni/.test(inner.className);   // 카드·장 표지·추진체계: 모두 같은 배율(인력채용 지원 카드 크기)로 통일
    var kMax = uni ? 2.6 : 1.35, wMax = uni ? 4000 : 1000;     // 폭 제한 없이 화면 끝까지
    var k = bestScale(inner, aw, ah, kMax, wMax);
    if (uni) k = Math.min(k, cardScale(aw, ah, kMax, wMax));
    setW(inner, Math.min(aw / k, wMax));
    inner.style.zoom = k;
    // 안전장치: 그래도 넘치면 조금씩 더 줄인다
    for (var n = 0; n < 12 && (inner.getBoundingClientRect().height > ah + 1 || inner.getBoundingClientRect().width > aw + 1) && k > .2; n++) {
      k = Math.max(.2, k * .96); inner.style.zoom = k;
    }
  }
  window.addEventListener('orientationchange', function () { if (open) setTimeout(fit, 200); });
  document.addEventListener('fullscreenchange', function () { if (open) { setTimeout(fit, 80); setTimeout(fit, 400); } });
  if (window.ResizeObserver) { new ResizeObserver(function () { if (open) fit(); }).observe(stage); }
  function show(i, dir) {
    if (i < 0 || i >= slides.length) return;
    var s = slides[i];
    cur = i;
    slideEl.setAttribute('data-sec', s.secId);
    pm.setAttribute('data-sec', s.secId);   // 하단 이름표가 분야 색을 따라가도록
    slideEl.innerHTML = '<div class="pm-inner pm-' + s.kind + ((s.kind === 'card' || s.chapTags || s.secId === 'sec01') ? ' pm-uni' : '') + (dir ? ' pm-go-' + dir : '') + '">' + s.html + '</div>';
    // 장 안의 소그룹 칩 → 해당 카드 장으로 바로 이동
    if (s.chapTags) {
      [].slice.call(slideEl.querySelectorAll('.ctag')).forEach(function (t) {
        var k = norm(t.textContent);
        var hit = -1;
        for (var j = 0; j < slides.length && hit < 0; j++) {
          if (slides[j].secId === s.secId && slides[j].kind === 'card' && slides[j].keys.some(function (x) { return x === k || x.indexOf(k) >= 0 || k.indexOf(x) >= 0; })) hit = j;
        }
        if (hit < 0) return;
        t.setAttribute('role', 'button'); t.setAttribute('tabindex', '0');
        var go = function () { show(hit, 'next'); };
        t.addEventListener('click', go);
        t.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); go(); } });
      });
    }
    stage.scrollTop = 0;
    fit();
    [].slice.call(slideEl.querySelectorAll('img')).forEach(function (im) { if (!im.complete) im.addEventListener('load', function () { cardK = null; fit(); }); });
    countEl.textContent = (i + 1) + ' / ' + slides.length;
    progEl.style.width = ((i + 1) / slides.length * 100) + '%';
    [].slice.call(pm.querySelectorAll('.pm-chip')).forEach(function (c) { c.classList.toggle('on', c.textContent === s.sec); });
    $('#pm-prev').disabled = i === 0; $('#pm-next').disabled = i === slides.length - 1;
  }
  function go(d) { var n = cur + d; if (n >= 0 && n < slides.length) show(n, d > 0 ? 'next' : 'prev'); }

  function startIndex() {   // 지금 보고 있던 섹션의 첫 장에서 시작
    try {
      var id = SECTIONS[getCurrentSectionIdx()].id;
      for (var i = 0; i < slides.length; i++) if (slides[i].secId === id) return i;
    } catch (e) { }
    return 0;
  }
  function openPm() {
    if (open) return;
    open = true; document.documentElement.classList.add('pm-open'); pm.classList.add('open');
    if (btn) btn.classList.add('active');
    show(startIndex()); stage.focus({ preventScroll: true });
  }

  /* ───────── 자료 QR / 타이머 ───────── */
  $('#pm-qr').addEventListener('click', function () { if (typeof toggleQR === 'function') toggleQR(); });
  var tSec = 0, tId = null, timeEl = $('#pm-time'), playEl = $('#pm-tplay');
  function paintTime() {
    var m = Math.floor(tSec / 60), s = tSec % 60;
    timeEl.textContent = (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
  }
  function tickToggle() {
    if (tId) { clearInterval(tId); tId = null; playEl.textContent = '▶'; $('#pm-timer').classList.remove('run'); }
    else { tId = setInterval(function () { tSec++; paintTime(); }, 1000); playEl.textContent = '❚❚'; $('#pm-timer').classList.add('run'); }
  }
  playEl.addEventListener('click', tickToggle);
  $('#pm-treset').addEventListener('click', function () {
    if (tId) tickToggle();
    tSec = 0; paintTime();
  });

  tickToggle();   // 발표 모드 시작과 함께 타이머 자동 시작

  /* ───────── 입력 ───────── */
  $('#pm-prev').addEventListener('click', function () { go(-1); });
  $('#pm-next').addEventListener('click', function () { go(1); });
  pm.addEventListener('click', function (e) {
    var chip = e.target.closest && e.target.closest('.pm-chip');
    if (chip) show(+chip.getAttribute('data-i'), +chip.getAttribute('data-i') > cur ? 'next' : 'prev');
  });

  // 캡처 단계에서 가로채 기존 섹션 이동(←→)이 같이 실행되지 않게 한다
  window.addEventListener('keydown', function (e) {
    if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    var overlayOpen = ['toc-overlay', 'qr-overlay'].some(function (id) { var o = document.getElementById(id); return o && o.classList.contains('open'); });
    if (!open || overlayOpen) return;
    var k = e.key, handled = true;
    if (k === 'ArrowRight' || k === 'PageDown' || (k === ' ' && !e.shiftKey)) go(1);
    else if (k === 'ArrowLeft' || k === 'PageUp' || (k === ' ' && e.shiftKey)) go(-1);
    else if (k === 'Home') show(0, 'prev');
    else if (k === 'End') show(slides.length - 1, 'next');
    else handled = false;
    if (handled) { e.preventDefault(); e.stopImmediatePropagation(); }
  }, true);

  // 마우스 휠: 아래로 → 다음 장, 위로 → 이전 장 (연속 휠 입력은 한 번만 처리)
  var wheelLock = 0;
  pm.addEventListener('wheel', function (e) {
    if (!open) return;
    var o = document.getElementById('toc-overlay'), q = document.getElementById('qr-overlay');
    if ((o && o.classList.contains('open')) || (q && q.classList.contains('open'))) return;
    e.preventDefault();
    var now = Date.now();
    if (now - wheelLock < 450 || Math.abs(e.deltaY) < 4) return;
    wheelLock = now;
    go(e.deltaY > 0 ? 1 : -1);
  }, { passive: false });

  // 터치 스와이프
  var tx = null;
  stage.addEventListener('touchstart', function (e) { tx = e.touches[0].clientX; }, { passive: true });
  stage.addEventListener('touchend', function (e) {
    if (tx === null) return; var dx = e.changedTouches[0].clientX - tx; tx = null;
    if (Math.abs(dx) > 60) go(dx < 0 ? 1 : -1);
  }, { passive: true });

  var rt; window.addEventListener('resize', function () { if (!open) return; clearTimeout(rt); rt = setTimeout(fit, 120); });

  // 처음 실행 시 바로 발표 모드로 시작 (첫 장부터)
  openPm();
})();
