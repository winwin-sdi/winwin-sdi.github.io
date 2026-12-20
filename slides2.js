/* 발표 모드 v2 — 고정 1920×1080 캔버스 + 카드 자동 분할
   - 모든 슬라이드를 1920×1080 한 장의 무대에 그리고, 화면 크기에 맞춰 통째로 확대/축소한다.
   - 카드 한 장 = 「개요 장」 + 「상세 장(박스 단위)」. 넘치면 자동으로 다음 장으로 나눈다.
   - 입력: ← → Space PageUp/Down Home End, 마우스 휠, 스와이프, F(전체화면). 주소 #번호로 현재 장을 기억한다. */
(function () {
  'use strict';
  // 사진이 늦게 뜨면 높이를 잘못 재서 장 나눔이 틀어지므로, 사진을 모두 불러온 뒤(최대 4초) 슬라이드를 만든다
  var srcs = {};
  (JSON.stringify(window.CONTENT || {}).match(/images\/[^"\\]+\.(?:jpg|jpeg|png|webp|gif)/gi) || []).forEach(function (s) { srcs[s] = 1; });
  var waits = Object.keys(srcs).map(function (s) { return new Promise(function (ok) { var im = new Image(); im.onload = im.onerror = ok; im.src = s; }); });
  // 글꼴도 함께 기다린다(글꼴이 늦게 적용되면 줄 바꿈이 달라져 장 나눔이 틀어진다)
  if (document.fonts && document.fonts.load) waits.push(document.fonts.load('400 28px Pretendard').then(function () { return document.fonts.load('900 28px Pretendard'); }).catch(function () { }));
  var go0 = false; function once() { if (go0) return; go0 = true; main(); }
  Promise.all(waits).then(once); setTimeout(once, 4000);
  function main() {
  var C = JSON.parse(JSON.stringify(window.CONTENT).split('현금(성)').join('현금성')), S = window.STATIC_HTML;   // 발표용 복사본(원본 content.js 는 건드리지 않는다)
  /* 발표용 내용 보정 */
  (function () {
    var all = {};
    C.sections.forEach(function (s) { s.blocks.forEach(function (b) { if (b.t === 'group') b.cards.forEach(function (c) { (all[c.head.title] = all[c.head.title] || []).push(c); }); }); });
    // 나이스윙크: "통합 플랫폼 1개" 대신 현금결제 모니터링을 강조
    (all['나이스윙크'] || []).forEach(function (c) {
      c.head.key = { v: '현금결제 모니터링', l: '세금계산서·결제 정보를 자동 수집·매핑하여 데이터 기반으로 점검 · 공정거래협약 · VOP 접수 · 경영지원 병행' };
      var i = -1; c.parts.forEach(function (p, k) { if (p.t === 'box' && /현금결제 모니터링 프로세스/.test(p.title)) i = k; });
      if (i > 0) { var pr = c.parts.splice(i, 1)[0]; var j = 0; c.parts.forEach(function (p, k) { if (p.t === 'box' && j === 0) j = k; }); c.parts.splice(j + 1, 0, pr); }   // 지원 내용 바로 다음에 프로세스
    });
    // 경영테마 컨설팅: "SSP 회원사 대상"을 핵심 문구로 올리고, "월 1회 이상 컨설팅"은 아래 설명으로 내린다
    (all['경영테마 컨설팅'] || []).forEach(function (c) {
      c.head.key = { v: 'SSP 회원사 대상', l: '월 1회 이상 컨설팅 · 퇴임 임원 · 3~11월 정기 과제' };
    });
    // 준법경영(sec05): 모든 카드에서 소제목을 핵심(강조) 문구로 올리고, 기존 핵심 문구는 아래 설명 앞머리(굵게)로 내린다
    C.sections.filter(function (s) { return s.id === 'sec05'; }).forEach(function (s) {
      s.blocks.forEach(function (b) {
        if (b.t !== 'group') return;
        b.cards.forEach(function (c) {
          var h = c.head;
          if (!h.sub || !h.key) return;
          var SHORT = { '글로벌 기준의 ESG 경영 지원': '환경안전 컨설팅', '투명한 거래의 법적 기준': '공정거래 준수', '합리적 대금 조정을 위한 공식 절차': '대금 조정 절차' };
          if (h.sub === '투명한 거래의 법적 기준') { /* 표준하도급계약서: 핵심 문구(전자서명 계약)를 그대로 크게, 설명은 보통 굵기 */ }
          else h.key = { v: SHORT[h.sub] || h.sub, l: h.key.v + ' · ' + h.key.l };
          h.sub = '';
        });
      });
    });
    // A-DAY: "연례 행사" → "협력사에 대한 감사"
    (all['A-DAY'] || []).forEach(function (c) { if (c.head.key && c.head.key.v === '연례 행사') c.head.key.v = '협력사에 대한 감사'; });
    // 우수협력사 시상: 핵심 문구 설명과 카드 설명을 알기 쉽게 다듬는다
    (all['우수협력사 시상'] || []).forEach(function (c) {
      c.head.key.v = '경쟁력 우수 협력사 시상';
      c.head.key.l = '동반성장·혁신활동에 기여한 협력사에 감사패·시상금 수여 · 삼성SDI A-DAY에서 시상';
      c.parts.forEach(function (p) { if (p.t === 'desc') p.html = '동반성장·혁신활동에 적극 참여하고 경쟁력 향상에 기여한 협력사에 감사를 표하고, 동반성장 Partnership을 강화하여 WIN-WIN의 경영환경을 만드는 제도'; });
      c.parts = c.parts.filter(function (p) { return p.t === 'desc' || p.t === 'tags'; });   // 상세 쪽(지원 내용·선정 절차)은 두지 않고 개요 쪽만 남긴다
    });    // 구매상담회: "연 10회 이상 참여" → "중소기업 판로개척"
    (all['구매상담회'] || []).forEach(function (c) { c.parts = c.parts.filter(function (p) { return !(p.t === 'raw' && /photo-grid|구매상담회 현장 \(좌\)/.test(p.html || '')); }); c.head.key.v = '중소기업 판로개척'; c.head.key.l = c.head.key.l.replace('외부 기관', '대·중소 협력재단').replace('삼성관계사 · ', '삼성관계사, ').replace('주최 구매상담회', '주관 구매상담회'); });
    // 성과공유제도: 핵심 문구 "5단계 절차" 대신 "현물지원" (아래 설명 줄은 그대로)
    (all['성과공유제도'] || []).forEach(function (c) { c.head.key.v = '현물지원'; });
    // 상생형 스마트공장: 첫 카드 개요의 오른쪽을 두 번째 카드 개요의 오른쪽(최대 1.5억원)으로 바꾸고, 두 번째 카드 개요 장은 없앤다
    var sf = all['상생형 스마트공장'];
    if (sf && sf.length === 2) {
      sf[0].head.key = sf[1].head.key;
      var t2 = sf[1].parts.filter(function (p) { return p.t === 'tags'; })[0];
      sf[0].parts = sf[0].parts.filter(function (p) { return p.t !== 'tags'; }).concat(t2 ? [t2] : []);
      sf[1].noOverview = true;
    }
    // 인력채용 지원: 사진 장 삭제
    (all['인력채용 지원'] || []).forEach(function (c) { c.parts = c.parts.filter(function (p) { return p.t !== 'raw'; }); });
  })();
  if (!C || !S) { document.body.textContent = 'content.js / static2.js 를 불러오지 못했습니다.'; return; }

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var txt = function (el) { return el ? el.textContent.trim() : ''; };
  var norm = function (s) { return (s || '').replace(/<[^>]+>/g, '').replace(/\s+/g, '').replace(/[()（）]/g, '').toLowerCase(); };
  function parse(html) { var d = document.createElement('div'); d.innerHTML = html; return d; }
  // 줄바꿈 보정: "(…)" 괄호 안은 한 덩어리(nowrap)로 묶어 괄호 중간에서 줄이 바뀌지 않게 한다. 태그는 건드리지 않는다.
  // 긴 괄호(21자 초과)는 10자 안팎 덩어리로 나눠 덩어리 사이에서만 줄이 바뀐다.
  function fx(html) {
    if (!html) return html;
    return String(html).split(/(<[^>]*>)/).map(function (seg) {
      if (seg.charAt(0) === '<') return seg;
      // 괄호에 붙은 앞뒤 글자(예: "현금(성)으로")도 같은 덩어리로 묶어, "(성)"만 따로 떨어지지 않게 한다
      return seg.replace(/([^\s()]*)\(([^()]{1,80})\)([^\s()]*)/g, function (m, pre, inner, post) {
        if (inner.length <= 21) return '<span class="nb">' + pre + '(' + inner + ')' + post + '</span>';
        var chunks = [], cur = '';
        inner.split(' ').forEach(function (w) {
          if (cur && (cur + ' ' + w).length > 10) { chunks.push(cur); cur = w; } else cur = cur ? cur + ' ' + w : w;
        });
        if (cur) chunks.push(cur);
        chunks[0] = pre + '(' + chunks[0]; chunks[chunks.length - 1] += ')' + post;
        return chunks.map(function (c) { return '<span class="nb">' + c + '</span>'; }).join(' ');
      });
    }).join('');
  }

  /* 이모지 아이콘은 기기마다 모양이 달라 파란 선 아이콘(SVG)으로 통일한다 */
  var SPROUT = '<svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21v-9"/><path d="M12 12C12 8 9 5.5 4.5 5.5 4.5 10 7.5 12 12 12Z"/><path d="M12 14c0-3.6 2.6-6 7.5-6 0 4.2-3 6-7.5 6Z"/></svg>';
  function ico(h) { return /<svg/i.test(h || '') ? h : SPROUT; }

  var canvas = $('#canvas');
  var SEC_NAME = { sec02: '금융지원', sec03: '역량향상', sec04: '기술지원', sec05: '준법경영', sec06: '소통', sec07: '교육채용' };
  var slides = [];            // { el, sec, cont, keys, secId, kind }

  /* ───────── 슬라이드 요소 만들기 ───────── */
  function newSlide(cls, sec, cont) {
    var el = document.createElement('section');
    el.className = 'slide ' + cls;
    el.innerHTML = '<div class="sl-top"><span class="sl-nav"><span class="sl-nb" data-nav="prev" role="button" aria-label="이전 장" title="이전 장">‹</span><span class="sl-nb" data-nav="next" role="button" aria-label="다음 장" title="다음 장">›</span><span class="sl-nb sl-nb-g" data-nav="grid" role="button" aria-label="목차" title="목차 (G)">☰</span></span><span class="sl-sec">' + sec + '</span><span class="sl-cont">' + (cont || '') + '</span></div><div class="sl-body"></div><span class="sl-no"></span>';
    canvas.appendChild(el);
    return el;
  }
  function body(el) { return $('.sl-body', el); }
  function push(el, meta) { meta = meta || {}; meta.el = el; slides.push(meta); return meta; }

  /* ───────── 1) 인트로 ───────── */
  (function () {
    var stats = $$('.stat-ring-wrap', parse(S.stats)).map(function (w) {
      var cu = $('.count-up', w);
      var num = cu ? cu.getAttribute('data-target') + (cu.getAttribute('data-suffix') || '') : txt($('.ring-num', w));
      return '<div class="stat"><b>' + num + '</b><span>' + txt($('.stat-label', w)) + '</span><i>' + txt($('.stat-sub', w)) + '</i></div>';
    }).join('');
    var el = newSlide('s-intro', '홈', '');
    body(el).innerHTML = '<div class="badge">삼성SDI 상생협력 프로그램</div>' +
      '<h1>함께 성장하여<br><em>미래를 선도합니다</em></h1>' +
      '<p class="lead">상생협력을 통한 글로벌 Top Tier로 동반 성장.<br>협력사와 동반 성장하는 상생협력 생태계를 조성합니다.</p>' +
      '<div class="stats">' + stats + '</div>';
    push(el, { sec: '홈', kind: 'intro' });
  })();

  /* ───────── 2) 핵심 가치 / 추진체계 / 활동 경과 ───────── */
  (function () {
    var el = newSlide('', '핵심가치', '');
    /* 카드 하단 여백용 설명 그림 (공정한 거래 / 경쟁력 강화 / 지속가능 성장) */
    /* 카드 하단 사진 (Pexels 무료 라이선스, images/ 폴더) */
    function PH(f, alt, pos) { return '<div class="ill"><img src="images/' + f + '.jpg" alt="' + alt + '" style="object-position:' + pos + '"></div>'; }
    var B = '#2563eb', L = '#dbeafe', M = '#93b8f7', N = '#0f1f4a', G = '#5fb34a', G2 = '#a8d98f';
    var ILL = [
      /* 공정한 거래: 계약서 + 체크 + 악수 대신 서로 맞닿은 두 카드 */
      '<svg viewBox="0 0 400 220" xmlns="http://www.w3.org/2000/svg"><ellipse cx="200" cy="200" rx="170" ry="12" fill="' + L + '"/>' +
      '<rect x="62" y="40" width="130" height="150" rx="14" fill="#fff" stroke="' + B + '" stroke-width="5"/>' +
      '<rect x="82" y="64" width="62" height="9" rx="4.5" fill="' + M + '"/><rect x="82" y="88" width="90" height="9" rx="4.5" fill="' + L + '"/><rect x="82" y="108" width="90" height="9" rx="4.5" fill="' + L + '"/><rect x="82" y="128" width="54" height="9" rx="4.5" fill="' + L + '"/>' +
      '<path d="M84 166 q14 -14 26 0 t26 0" fill="none" stroke="' + B + '" stroke-width="4" stroke-linecap="round"/>' +
      '<rect x="208" y="40" width="130" height="150" rx="14" fill="#fff" stroke="' + B + '" stroke-width="5"/>' +
      '<rect x="228" y="64" width="62" height="9" rx="4.5" fill="' + M + '"/><rect x="228" y="88" width="90" height="9" rx="4.5" fill="' + L + '"/><rect x="228" y="108" width="90" height="9" rx="4.5" fill="' + L + '"/><rect x="228" y="128" width="54" height="9" rx="4.5" fill="' + L + '"/>' +
      '<path d="M230 166 q14 -14 26 0 t26 0" fill="none" stroke="' + B + '" stroke-width="4" stroke-linecap="round"/>' +
      '<circle cx="200" cy="112" r="34" fill="' + B + '" stroke="#fff" stroke-width="6"/><path d="M184 112 l11 12 l22 -24" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
      /* 경쟁력 강화: 상승 막대 + 화살표 + 톱니 */
      '<svg viewBox="0 0 400 220" xmlns="http://www.w3.org/2000/svg"><ellipse cx="200" cy="200" rx="170" ry="12" fill="' + L + '"/>' +
      '<rect x="62" y="132" width="52" height="62" rx="8" fill="' + M + '"/><rect x="132" y="104" width="52" height="90" rx="8" fill="' + M + '"/><rect x="202" y="72" width="52" height="122" rx="8" fill="#6c9cf3"/><rect x="272" y="40" width="52" height="154" rx="8" fill="' + B + '"/>' +
      '<path d="M70 106 L146 74 L214 48 L296 14" fill="none" stroke="' + N + '" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="1 0"/>' +
      '<path d="M268 12 L298 12 L298 42" fill="none" stroke="' + N + '" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<circle cx="354" cy="150" r="24" fill="#fff" stroke="' + N + '" stroke-width="6"/><circle cx="354" cy="150" r="8" fill="' + N + '"/>' +
      '<g stroke="' + N + '" stroke-width="8" stroke-linecap="round"><path d="M354 114v10M354 176v10M318 150h10M380 150h10M328 124l7 7M373 169l7 7M380 124l-7 7M335 169l-7 7"/></g></svg>',
      /* 지속가능 성장: 땅 + 새싹 + 나무 + 해 */
      '<svg viewBox="0 0 400 220" xmlns="http://www.w3.org/2000/svg"><circle cx="330" cy="52" r="26" fill="#ffd966"/>' +
      '<g stroke="#ffd966" stroke-width="6" stroke-linecap="round"><path d="M330 10v8M330 86v8M288 52h8M364 52h8M300 22l6 6M354 76l6 6M360 22l-6 6M306 76l-6 6"/></g>' +
      '<path d="M20 200 Q200 160 380 200 L380 214 L20 214 Z" fill="' + L + '"/>' +
      '<path d="M200 190 V120" stroke="' + G + '" stroke-width="9" stroke-linecap="round"/>' +
      '<path d="M200 140 C160 140 140 116 140 90 C180 90 200 112 200 140 Z" fill="' + G + '"/>' +
      '<path d="M200 118 C236 118 258 94 258 64 C220 64 200 90 200 118 Z" fill="' + G2 + '"/>' +
      '<path d="M96 196 V150" stroke="#8a6a4a" stroke-width="8" stroke-linecap="round"/><circle cx="96" cy="130" r="26" fill="' + G2 + '"/><circle cx="80" cy="144" r="18" fill="' + G + '"/><circle cx="114" cy="144" r="18" fill="' + G + '"/>' +
      '<path d="M300 196 V164" stroke="#8a6a4a" stroke-width="6" stroke-linecap="round"/><circle cx="300" cy="150" r="16" fill="' + G + '"/></svg>'
    ];
    var cc = $$('.cc', parse(S.cg)).map(function (c, i) {
      return '<div class="col"><div class="ico">' + ico($('.ci', c).innerHTML) + '</div><h3>' + txt($('h3', c)) + '</h3><p>' + txt($('p', c)) + '</p>' + PH(['val-fair', 'val-growth', 'val-sustain'][i], ['공정한 거래: 악수', '경쟁력 강화: 상승 계단', '지속가능 성장: 새싹'][i], ['50% 40%', '50% 42%', '55% 50%'][i]) + '</div>';
    }).join('');
    body(el).innerHTML = '<div class="t-l">세 가지 <em>핵심 가치</em></div><p class="t-b" style="margin-top:10px;color:var(--mute)">삼성SDI가 협력사에게 드리는 변함없는 약속입니다.</p><div class="cols3">' + cc + '</div>';
    push(el, { sec: '핵심가치', kind: 'values' });

    var ILL2 = [
      /* 협력사 경쟁력 강화: 계단을 올라 깃발에 도달 + 전구(역량·아이디어) */
      '<svg viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg"><ellipse cx="200" cy="188" rx="170" ry="10" fill="' + L + '"/>' +
      '<path d="M50 180 H130 V140 H210 V100 H290 V60 H350 V180 Z" fill="' + M + '"/><path d="M50 180 H130 V140 H210 V100 H290 V60 H350" fill="none" stroke="' + B + '" stroke-width="6" stroke-linejoin="round"/>' +
      '<path d="M320 60 V18" stroke="' + N + '" stroke-width="6" stroke-linecap="round"/><path d="M320 18 L354 28 L320 40 Z" fill="' + B + '"/>' +
      '<circle cx="168" cy="100" r="11" fill="' + N + '"/><path d="M168 112 V132" stroke="' + N + '" stroke-width="9" stroke-linecap="round"/>' +
      '<circle cx="86" cy="62" r="24" fill="#ffe08a" stroke="' + N + '" stroke-width="5"/><path d="M76 90 h20 M80 98 h12" stroke="' + N + '" stroke-width="5" stroke-linecap="round"/><path d="M86 20v8M52 34l6 6M120 34l-6 6M40 62h8M124 62h8" stroke="#f0b429" stroke-width="5" stroke-linecap="round"/></svg>',
      /* 공정거래 준수: 저울 + 방패 체크 */
      '<svg viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg"><ellipse cx="200" cy="188" rx="170" ry="10" fill="' + L + '"/>' +
      '<path d="M200 28 V170 M150 174 H250" stroke="' + N + '" stroke-width="8" stroke-linecap="round"/><path d="M80 52 H320" stroke="' + N + '" stroke-width="8" stroke-linecap="round"/><circle cx="200" cy="28" r="9" fill="' + B + '"/>' +
      '<path d="M80 52 L48 112 H112 Z M320 52 L288 112 H352 Z" fill="none" stroke="' + N + '" stroke-width="5" stroke-linejoin="round"/><path d="M40 112 Q80 146 120 112 Z M280 112 Q320 146 360 112 Z" fill="' + B + '"/>' +
      '<path d="M200 76 L238 90 V120 Q238 146 200 160 Q162 146 162 120 V90 Z" fill="#fff" stroke="' + B + '" stroke-width="6" stroke-linejoin="round"/><path d="M183 118 l12 12 l22 -26" fill="none" stroke="' + B + '" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
      /* 지속성장 기반확보: 서로 소통하는 말풍선 + 새싹 */
      '<svg viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg"><ellipse cx="200" cy="188" rx="170" ry="10" fill="' + L + '"/>' +
      '<rect x="40" y="26" width="164" height="84" rx="16" fill="' + B + '"/><path d="M64 108 H104 L76 138 Z" fill="' + B + '"/><path d="M64 56 H170 M64 78 H140" stroke="#fff" stroke-width="7" stroke-linecap="round"/>' +
      '<path d="M360 80 H230 a14 14 0 0 0 -14 14 V138 a14 14 0 0 0 14 14 H290 L322 178 V152 H346 a14 14 0 0 0 14 -14 Z" fill="' + L + '" stroke="' + B + '" stroke-width="5" stroke-linejoin="round"/>' +
      '<path d="M288 140 V112" stroke="' + G + '" stroke-width="7" stroke-linecap="round"/><path d="M288 124 C262 124 252 108 252 92 C274 92 288 106 288 124 Z" fill="' + G + '"/><path d="M288 114 C312 114 324 100 324 84 C302 84 288 98 288 114 Z" fill="' + G2 + '"/></svg>'
    ];
    var axes = $$('.fwc', parse(S.fwg)).map(function (c, i) {
      var items = txt($('p', c)).split(' · ').map(function (t) { return '<li>' + t + '</li>'; }).join('');
      return '<div class="col"><div class="ico">' + ico($('.fwi', c).innerHTML) + '</div><h3>' + txt($('h3', c)) + '</h3><ul>' + items + '</ul>' + PH(['axis-train', 'axis-fair', 'axis-sustain'][i], ['협력사 경쟁력 강화: 교육', '공정거래 준수: 악수', '지속성장 기반확보: 새싹'][i], ['40% 40%', '50% 45%', '50% 50%'][i]) + '</div>';
    }).join('');
    var el2 = newSlide('', '추진체계', '');
    body(el2).innerHTML = '<div class="t-l">상생협력 <em>추진체계</em></div><p class="t-b" style="margin-top:10px;color:var(--mute)">협력사와 동반 성장하는 상생협력 생태계를 세 축으로 추진합니다.</p><div class="cols3">' + axes + '</div>';
    push(el2, { sec: '추진체계', kind: 'axes' });

    var tl = $$('.tlc', parse(S.tlg)).map(function (c, i) {
      var items = $$('li', c).map(function (l) { return '<li>' + txt(l) + '</li>'; }).join('');
      return '<div class="col"><div class="ph">' + txt($('.tlph', c)) + '</div><h3>' + txt($('.tlnm', c)) + '</h3><div class="pr">' + $('.tlpr', c).innerHTML.trim() + '</div><ul>' + items + '</ul>' + PH(['phase-1', 'phase-2', 'phase-3'][i], ['기반조성: 제조 현장', '활성화: 컨설팅·성과 점검', '고도화: 업무 시스템·대시보드 점검'][i], ['50% 55%', '40% 40%', '30% 45%'][i]) + '</div>';
    }).join('');
    var el3 = newSlide('', '추진체계', '활동 경과');
    body(el3).innerHTML = '<div class="t-l">상생협력 <em>활동 경과</em></div><div class="cols3 tlc3">' + tl + '</div>';
    push(el3, { sec: '추진체계', kind: 'timeline' });
  })();

  /* ───────── 3) 분야 표지 + 카드(개요/상세 자동 분할) ───────── */
  var LIMIT_H = 1;   // 넘침 허용 오차(px)

  function overflows(el) {
    var b = body(el);
    if (b.scrollHeight > b.clientHeight + LIMIT_H) return true;
    var pn = $('.panels', el);
    if (pn && (pn.scrollWidth > pn.clientWidth + LIMIT_H)) return true;
    var bad = false;
    $$('.panel', el).forEach(function (p) { if (p.scrollWidth > p.clientWidth + LIMIT_H) bad = true; });
    return bad;
  }
  /* "* 주석" 항목은 불릿 대신 ※ 로 표시한다(불릿 + 별표가 겹쳐 보이지 않게) */
  /* 제목: 마지막 낱말(괄호 부분 제외)을 강조(검정 글씨 + 밝은 외곽선), 앞부분은 밝은 글씨 */
  /* 장 제목: 4글자 이상이면 끝 2글자만 강조, 그보다 짧으면 전체 강조 */
  function chTtl(t) {
    t = String(t); if (t.indexOf('<') >= 0) return t;
    return t.length >= 4 ? t.slice(0, -2) + '<em>' + t.slice(-2) + '</em>' : '<em>' + t + '</em>';
  }
  function ttlHtml(t) {
    t = String(t); if (t.indexOf('<') >= 0) return t;
    var suf = '', m = /\s*(\([^)]*\))\s*$/.exec(t); if (m) { suf = ' ' + m[1]; t = t.slice(0, m.index); }
    var i = t.lastIndexOf(' '), a = i > 0 ? t.slice(0, i + 1) : '', b = i > 0 ? t.slice(i + 1) : t;
    return a + '<em class="ke">' + b + '</em>' + suf;
  }
  function noteLi(t) { var m = /^\s*\*\s*(.+)$/.exec(t); return m ? '<li class="note"><i>※</i>' + fx(m[1]) + '</li>' : '<li>' + fx(t) + '</li>'; }
  /* 가로 절차 도식 재설계: 박스+화살표 → "번호 원이 선으로 이어진 타임라인"(원 아래에 단계명, 괄호 부분은 보조 칩) */
  function hstep(n, raw, last) {
    var lines = raw.replace(/<\/?span[^>]*>/g, '').split(/<br\s*\/?>/i).map(function (s) { return s.replace(/^\s*[①-⑩]\s*/, '').trim(); }).filter(function (s) { return s && !/^\d+단계$/.test(s); });
    var main = [], sub = [];
    lines.forEach(function (l) {
      var m = /^(.*?)\s*(\([^()]*\))\s*$/.exec(l);
      if (m) { if (m[1]) main.push(m[1]); sub.push(m[2].replace(/^\(|\)$/g, '')); } else main.push(l);
    });
    return '<div class="hs' + (last ? ' last' : '') + '"><i>' + n + '</i><b>' + main.join('<br>') + '</b>' + (sub.length ? '<em>' + sub.join(' · ') + '</em>' : '') + '</div>';
  }
  function hflow(html) {
    var steps = [], re = /<div class="fi-step"><div class="fi-step-num">(\d+)<\/div>([\s\S]*?)<\/div>|<span class="fs"[^>]*>([\s\S]*?)<\/span>/g, m, tail = html.replace(/<div class="flow(-infographic)?"[^>]*>[\s\S]*?(?=<p |$)/, function (blk) { var k = 0; while ((m = re.exec(blk))) steps.push(m[2] !== undefined ? m[2] : m[3]); return '\u0001'; });
    if (!steps.length) return html;
    return tail.replace('\u0001', '<div class="hflow n' + steps.length + '">' + steps.map(function (s, i) { return hstep(i + 1, s, i === steps.length - 1); }).join('') + '</div>');
  }
  function panelHtml(p) {
    if (p.t === 'raw') return '<div class="panel raw">' + p.html + '</div>';
    var CIRC = '①②③④⑤⑥⑦⑧⑨⑩';
    var isSteps = p.items && p.items.length >= 3 && (p.steps || /절차|프로세스/.test(p.title || '')) && p.items.every(function (t) { return CIRC.indexOf(t.charAt(0)) >= 0; });
    if (isSteps) {   // 번호가 붙은 절차 목록 → 세로 스텝 (가로 절차 도식과 같은 번호 배지 언어)
      var steps = p.items.map(function (t, i) {
        var s = t.replace(/^[①-⑩]\s*/, ''), m = /^([^:：]{1,30})[:：]\s*(.+)$/.exec(s);
        return '<div class="vs"><i>' + (CIRC.indexOf(t.charAt(0)) + 1) + '</i><div>' + (m ? '<b>' + fx(m[1]) + '</b><span class="vd">' + fx(m[2]) + '</span>' : '<b>' + fx(s) + '</b>') + '</div></div>';
      }).join('');
      return '<div class="panel"><h3>' + fx(p.title) + '</h3><div class="vsteps' + (p.items.length >= 6 ? ' two' : '') + '">' + steps + '</div></div>';   // 6단계 이상은 한 박스 안에서 두 줄(왼쪽 1~3, 오른쪽 4~6)로 보여 준다
    }
    if (p.tiles) {   // 핵심 키워드 타일/카드: 작은 라벨(또는 아이콘) + 큰 글씨(k) + 한 줄 설명(d)
      return '<div class="panel tiles"><h3>' + fx(p.title) + '</h3><div class="tl n' + p.tiles.length + '">' + p.tiles.map(function (t) {
        return '<div class="tile">' + (t.ic ? '<i class="ti">' + t.ic + '</i>' : '') + (t.l ? '<small>' + fx(t.l) + '</small>' : '') + '<b>' + fx(t.k) + '</b>' + (t.d ? '<span>' + fx(t.d) + '</span>' : '') + '</div>';
      }).join('') + '</div></div>';
    }
    if (p.html && /flow-infographic|class="flow"/.test(p.html)) p = Object.assign({}, p, { html: hflow(p.html) });
    var inner = p.items ? '<ul class="pbl">' + p.items.map(noteLi).join('') + '</ul>' : fx(p.html || '').replace(/<li>(\s*)\*\s*([^<]*)/g, '<li class="note"><i>※</i>$2');
    var warn = /주의|유의|예외|제외|필수/.test(p.title || '') ? ' warn' : ''; if (p.plain) warn += ' plain';   // 주의·예외 박스는 보조색(주황)
    return '<div class="panel' + warn + '"><h3>' + fx(p.title) + '</h3>' + inner + '</div>';
  }
  function isWide(p) { return p.t === 'raw' || (p.html && /flow-infographic|class="flow"|tbl|<table|photo-grid|<img/.test(p.html)); }

  function buildDetail(card, secName, parts, titleNote) {
    var h = card.head;
    var el = newSlide('', secName, h.title + (titleNote ? ' · ' + titleNote : ''));
    body(el).innerHTML = '<div class="dt-title"><div class="mini">' + h.icon + '</div><h2>' + ttlHtml(h.title) + '</h2></div><div class="panels"></div>';
    var pn = $('.panels', el);
    function layout(cols) {
      pn.className = 'panels c' + cols;
      pn.innerHTML = parts.map(panelHtml).join('');
    }
    el._layout = layout; el._parts = parts;
    return el;
  }
  function fitDetail(el) {   // 가능한 배치(2열 → 1열) 중 넘치지 않는 것을 고른다. 실패하면 false
    var n = el._parts.length, tries = [];
    if (n === 2 && !el._parts.some(isWide)) tries.push(2);
    if (n === 3 && !el._parts.some(isWide)) tries.push(3, 1);
    tries.push(1);
    // 먼저 보통 간격으로, 안 들어가면 간격·여백을 조금 줄인 "촘촘" 모드로 한 장에 담아 본다 (글자는 30px 이상 유지)
    for (var pass = 0; pass < 2; pass++) {
      el.classList.toggle('compact', pass === 1);
      for (var i = 0; i < tries.length; i++) { el._layout(tries[i]); if (!overflows(el)) return true; }
    }
    el.classList.remove('compact');
    return false;
  }
  var BUDGET = 250;   // 한 장에 담는 본문 글자 수 상한(박스가 2개 이상 모일 때). 읽기 부담을 줄이려고 넘기면 다음 장으로 넘긴다
  var MERGE_MAX = 440;   // 휑한 장끼리 합칠 때 허용하는 글자 수
  function textLen(el) { return $('.panels', el).textContent.replace(/\s+/g, ' ').length; }
  /* 모든 박스에서 내용이 박스 높이의 min 비율 이상을 차지하는가 (min=0이면 항상 참) */
  function stretchedFull(pn, min) {
    return $$('.panel', pn).every(function (p) {
      var kids = [].slice.call(p.children); if (!kids.length) return true;
      var top = kids[0].offsetTop, last = kids[kids.length - 1], bot = last.offsetTop + last.offsetHeight;
      return (bot - top) / p.clientHeight >= min;
    });
  }
  function trial(card, secName, parts, free) {   // 임시 슬라이드를 만들어 들어가는지 본다
    var el = buildDetail(card, secName, parts, '');
    var ok = fitDetail(el);
    if (ok && !free && parts.length > 1 && textLen(el) > BUDGET) ok = false;
    return { el: el, ok: ok };
  }
  /* 한 장이 얼마나 채워졌는지(%) — 박스 높이 합 ÷ 본문 영역 높이 */
  function fillOf(el) {
    var pn = $('.panels', el), ps = $$('.panel', pn), m = /c(\d)/.exec(pn.className), cols = m ? +m[1] : 1, rows = Math.ceil(ps.length / cols), used = 32 * (rows - 1);
    for (var r = 0; r < rows; r++) used += Math.max.apply(null, ps.slice(r * cols, (r + 1) * cols).map(function (p) { return p.offsetHeight; }));
    return used / pn.clientHeight * 100;
  }
  /* 주제 사진: 카드 제목에 맞는 사진(images/pic-*.jpg). 여백이 큰 장에서 박스 옆에 붙인다 */
  var PICS = [   // [카드 제목 정규식, 파일명, 대체 설명, 사진 위치]
    [/상생협력펀드/, 'pic-fund.jpg', '상생협력펀드: 은행 대출이자 감면과 협력사 자금 지원(일러스트)', '50% 50%'],
    [/대금지급조건/, 'pic-payterm.jpg', '대금 지급 조건 개선', '50% 40%'],
    [/상생결제/, 'pic-card.jpg', '상생결제: 1·2·3차 협력사 대금 지급', '40% 45%'],
    [/계측기/, 'pic-caliper.jpg', 'PrismStack 셀·반도체 칩 계측기 교정 지원', '50% 62%'],
    [/기술분쟁/, 'pic-ipinsurance.jpg', '기술분쟁 소송보험: 배터리·반도체 칩 기술 침해·분쟁, 방패, 저울(일러스트)', '50% 50%'],
    [/스마트공장/, 'pic-smartfactory.jpg', '상생형 스마트공장: 자동화된 제조 현장(일러스트)', '50% 50%'],
    [/소통채널/, 'pic-newsletter.jpg', '협력사에 소식지를 보내는 모습(일러스트)', '50% 50%'],
    [/구매상담회/, 'purchase-meeting-2.jpg', '중소기업 판로개척: 구매 담당자와 연결', '50% 50%'],
    [/A-DAY|제품전시/, 'pic-applause.jpg', '협력사 감사 시상', '55% 40%']
  ];
  /* 일러스트(SVG): 사진 대신 쓰는 그림. 어두운 배경에서 보이도록 선 색은 밝게 */
  function illSvgs() {
    var B = '#2563eb', L = '#dbeafe', M = '#93b8f7', N = '#dbe8ff', G = '#5fb34a';
    return {
 'pic-fund.jpg': '<svg viewBox="0 0 400 220" xmlns="http://www.w3.org/2000/svg"><ellipse cx="200" cy="206" rx="176" ry="9" fill="'+L+'"/>'+
  '<path d="M24 82 L92 40 L160 82 Z" fill="'+B+'"/><rect x="30" y="86" width="124" height="10" rx="3" fill="'+M+'"/><rect x="40" y="102" width="16" height="64" rx="3" fill="#fff" stroke="'+M+'" stroke-width="3"/><rect x="68" y="102" width="16" height="64" rx="3" fill="#fff" stroke="'+M+'" stroke-width="3"/><rect x="100" y="102" width="16" height="64" rx="3" fill="#fff" stroke="'+M+'" stroke-width="3"/><rect x="128" y="102" width="16" height="64" rx="3" fill="#fff" stroke="'+M+'" stroke-width="3"/><rect x="26" y="170" width="132" height="14" rx="4" fill="'+B+'"/><circle cx="92" cy="66" r="8" fill="#fff"/>'+
  '<path d="M174 128 H236" stroke="'+M+'" stroke-width="7" stroke-linecap="round" stroke-dasharray="2 14"/><path d="M226 112 L244 128 L226 144" fill="none" stroke="'+B+'" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>'+
  '<g opacity="0"><circle r="11" fill="#ffd966" stroke="#f0b429" stroke-width="3"/><text y="5" text-anchor="middle" font-size="13" font-weight="800" fill="#c98b0a">W</text><animateMotion dur="2.6s" repeatCount="3" fill="freeze" path="M176 128 H238"/><animate attributeName="opacity" dur="2.6s" repeatCount="3" fill="freeze" values="0;1;1;0" keyTimes="0;.15;.85;1"/></g>'+
  '<rect x="262" y="96" width="114" height="88" rx="10" fill="'+B+'"/><rect x="274" y="110" width="24" height="20" rx="3" fill="#fff" opacity=".85"/><rect x="306" y="110" width="24" height="20" rx="3" fill="#fff" opacity=".85"/><rect x="338" y="110" width="24" height="20" rx="3" fill="#fff" opacity=".85"/><rect x="304" y="150" width="30" height="34" rx="4" fill="'+N+'"/>'+
  '<g><circle cx="318" cy="52" r="32" fill="#fff" stroke="'+G+'" stroke-width="6"/><text x="318" y="60" text-anchor="middle" font-size="26" font-weight="900" fill="'+G+'">%</text><path d="M356 36 V62 M346 52 L356 64 L366 52" fill="none" stroke="'+G+'" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"><animateTransform attributeName="transform" type="translate" values="0 -3;0 5;0 -3" dur="1.8s" repeatCount="3" fill="freeze"/></path><circle cx="318" cy="52" r="32" fill="none" stroke="'+G+'" stroke-width="4" opacity="0"><animate attributeName="r" values="32;48" dur="2.4s" repeatCount="3" fill="freeze"/><animate attributeName="opacity" values=".7;0" dur="2.4s" repeatCount="3" fill="freeze"/></circle></g></svg>',
 'pic-fund2.jpg': '<svg viewBox="0 0 400 220" xmlns="http://www.w3.org/2000/svg"><ellipse cx="200" cy="206" rx="176" ry="9" fill="'+L+'"/>'+
  '<rect x="70" y="20" width="170" height="176" rx="12" fill="#fff" stroke="'+B+'" stroke-width="6"/><rect x="92" y="40" width="80" height="10" rx="5" fill="'+M+'"/>'+
  '<circle cx="104" cy="82" r="13" fill="'+G+'"/><path d="M97 82 l5 6 l9 -11" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><rect x="126" y="76" width="92" height="10" rx="5" fill="'+L+'"/>'+
  '<circle cx="104" cy="124" r="13" fill="'+G+'"/><path d="M97 124 l5 6 l9 -11" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><rect x="126" y="118" width="92" height="10" rx="5" fill="'+L+'"/>'+
  '<circle cx="104" cy="166" r="13" fill="#fff" stroke="'+M+'" stroke-width="4"/><rect x="126" y="160" width="70" height="10" rx="5" fill="'+L+'"/>'+
  '<g opacity="0"><circle cx="104" cy="166" r="13" fill="'+G+'"/><path d="M97 166 l5 6 l9 -11" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><animate attributeName="opacity" values="0;0;1;1;1" keyTimes="0;.3;.45;.9;1" dur="3.2s" repeatCount="3" fill="freeze"/></g>'+
  '<circle cx="300" cy="110" r="52" fill="'+B+'"/><circle cx="300" cy="110" r="40" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="4 6" opacity=".8"/><text x="300" y="124" text-anchor="middle" font-size="42" font-weight="900" fill="#fff">\u20A9</text>'+
  '<circle cx="300" cy="110" r="52" fill="none" stroke="'+M+'" stroke-width="5" opacity="0"><animate attributeName="r" values="52;74" dur="2.6s" repeatCount="3" fill="freeze"/><animate attributeName="opacity" values=".7;0" dur="2.6s" repeatCount="3" fill="freeze"/></circle></svg>',
 'pic-share.jpg': '<svg viewBox="0 0 400 220" xmlns="http://www.w3.org/2000/svg"><ellipse cx="200" cy="206" rx="176" ry="9" fill="'+L+'"/>'+
  '<rect x="150" y="120" width="30" height="76" rx="5" fill="'+M+'"/><rect x="190" y="90" width="30" height="106" rx="5" fill="#6c9cf3"/><rect x="230" y="58" width="30" height="138" rx="5" fill="'+B+'"/>'+
  '<path d="M156 108 L204 80 L246 46" fill="none" stroke="'+G+'" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="6 10"/>'+
  '<path d="M246 14 l7 15 l16 2 l-12 11 l3 16 l-14 -8 l-14 8 l3 -16 l-12 -11 l16 -2 Z" fill="#ffd966" stroke="#f0b429" stroke-width="3" stroke-linejoin="round"/>'+
  '<rect x="22" y="112" width="76" height="84" rx="8" fill="#6c9cf3"/><rect x="34" y="124" width="16" height="14" rx="3" fill="#fff" opacity=".9"/><rect x="58" y="124" width="16" height="14" rx="3" fill="#fff" opacity=".9"/><rect x="34" y="146" width="16" height="14" rx="3" fill="#fff" opacity=".9"/><rect x="58" y="146" width="16" height="14" rx="3" fill="#fff" opacity=".9"/><rect x="44" y="170" width="22" height="26" rx="3" fill="'+N+'"/>'+
  '<rect x="302" y="96" width="76" height="100" rx="8" fill="'+B+'"/><rect x="314" y="108" width="16" height="14" rx="3" fill="#fff" opacity=".9"/><rect x="342" y="108" width="16" height="14" rx="3" fill="#fff" opacity=".9"/><rect x="314" y="130" width="16" height="14" rx="3" fill="#fff" opacity=".9"/><rect x="342" y="130" width="16" height="14" rx="3" fill="#fff" opacity=".9"/><rect x="326" y="168" width="24" height="28" rx="3" fill="'+N+'"/>'+
  '<g opacity="0"><path d="M0 -10 l3 7 l8 1 l-6 5 l2 8 l-7 -4 l-7 4 l2 -8 l-6 -5 l8 -1 Z" fill="#ffd966" stroke="#f0b429" stroke-width="2" stroke-linejoin="round"/><animateMotion dur="2.6s" repeatCount="3" fill="freeze" path="M236 40 Q120 10 60 96"/><animate attributeName="opacity" dur="2.6s" repeatCount="3" fill="freeze" values="0;1;1;0" keyTimes="0;.15;.85;1"/></g>'+
  '<g opacity="0"><path d="M0 -10 l3 7 l8 1 l-6 5 l2 8 l-7 -4 l-7 4 l2 -8 l-6 -5 l8 -1 Z" fill="#ffd966" stroke="#f0b429" stroke-width="2" stroke-linejoin="round"/><animateMotion dur="2.6s" repeatCount="3" fill="freeze" path="M270 40 Q340 10 340 82"/><animate attributeName="opacity" dur="2.6s" repeatCount="3" fill="freeze" values="0;1;1;0" keyTimes="0;.15;.85;1"/></g></svg>',
 'pic-consult.jpg': '<svg viewBox="0 0 400 220" xmlns="http://www.w3.org/2000/svg"><ellipse cx="200" cy="206" rx="176" ry="9" fill="'+L+'"/>'+
  '<rect x="30" y="30" width="190" height="150" rx="14" fill="#fff" stroke="'+B+'" stroke-width="5"/><path d="M30 44 a14 14 0 0 1 14 -14 h162 a14 14 0 0 1 14 14 v22 h-190 Z" fill="'+B+'"/><rect x="62" y="20" width="10" height="22" rx="5" fill="'+M+'"/><rect x="178" y="20" width="10" height="22" rx="5" fill="'+M+'"/>'+
  '<rect x="46" y="82" width="30" height="20" rx="4" fill="'+L+'"/><rect x="84" y="82" width="30" height="20" rx="4" fill="'+L+'"/><rect x="122" y="82" width="30" height="20" rx="4" fill="'+L+'"/><rect x="160" y="82" width="30" height="20" rx="4" fill="'+L+'"/>'+
  '<rect x="46" y="112" width="30" height="20" rx="4" fill="'+L+'"/><rect x="84" y="112" width="30" height="20" rx="4" fill="'+L+'"/><rect x="122" y="112" width="30" height="20" rx="4" fill="'+L+'"/><rect x="160" y="112" width="30" height="20" rx="4" fill="'+L+'"/>'+
  '<rect x="46" y="142" width="30" height="20" rx="4" fill="'+L+'"/><rect x="84" y="142" width="30" height="20" rx="4" fill="'+L+'"/><rect x="122" y="142" width="30" height="20" rx="4" fill="'+L+'"/><rect x="160" y="142" width="30" height="20" rx="4" fill="'+L+'"/>'+
  '<rect x="46" y="82" width="106" height="20" rx="4" fill="'+G+'" opacity="0"><animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.2;.6;1" dur="3.6s" repeatCount="3" fill="freeze"/></rect><rect x="84" y="142" width="106" height="20" rx="4" fill="'+B+'" opacity="0"><animate attributeName="opacity" values="0;0;1;1;0" keyTimes="0;.4;.6;.9;1" dur="3.6s" repeatCount="3" fill="freeze"/></rect>'+
  '<g transform="translate(310 92)"><g><circle r="30" fill="'+B+'"/><rect x="-7" y="-46" width="14" height="18" rx="3" fill="'+B+'"/><rect x="-7" y="28" width="14" height="18" rx="3" fill="'+B+'"/><rect x="-46" y="-7" width="18" height="14" rx="3" fill="'+B+'"/><rect x="28" y="-7" width="18" height="14" rx="3" fill="'+B+'"/><rect x="-7" y="-46" width="14" height="18" rx="3" fill="'+B+'" transform="rotate(45)"/><rect x="-7" y="28" width="14" height="18" rx="3" fill="'+B+'" transform="rotate(45)"/><rect x="-46" y="-7" width="18" height="14" rx="3" fill="'+B+'" transform="rotate(45)"/><rect x="28" y="-7" width="18" height="14" rx="3" fill="'+B+'" transform="rotate(45)"/><circle r="12" fill="#0d1d78"/><animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="12s" repeatCount="3" fill="freeze"/></g></g>'+
  '<g><circle cx="332" cy="140" r="28" fill="rgba(255,255,255,.18)" stroke="#fff" stroke-width="7"/><path d="M352 160 L374 184" stroke="#fff" stroke-width="9" stroke-linecap="round"/><animateTransform attributeName="transform" type="translate" values="0 0;-12 -6;0 0" dur="3s" repeatCount="3" fill="freeze"/></g></svg>',
 'pic-mgmt.jpg': '<svg viewBox="0 0 400 220" xmlns="http://www.w3.org/2000/svg"><ellipse cx="200" cy="206" rx="176" ry="9" fill="'+L+'"/>'+
  '<circle cx="110" cy="98" r="42" fill="#ffd966" stroke="#f0b429" stroke-width="5"/><rect x="92" y="126" width="36" height="22" rx="6" fill="#ffd966" stroke="#f0b429" stroke-width="5"/><path d="M96 104 l14 16 l14 -16" fill="none" stroke="#f0b429" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><rect x="90" y="150" width="40" height="12" rx="5" fill="'+B+'"/><rect x="96" y="164" width="28" height="12" rx="5" fill="'+M+'"/>'+
  '<rect x="216" y="34" width="164" height="132" rx="14" fill="#fff" stroke="'+B+'" stroke-width="5"/><rect x="238" y="116" width="26" height="34" rx="4" fill="'+M+'"/><rect x="276" y="92" width="26" height="58" rx="4" fill="#6c9cf3"/><rect x="314" y="66" width="26" height="84" rx="4" fill="'+B+'"/>'+
  '<path d="M244 104 L292 80 L330 56" fill="none" stroke="'+G+'" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="6 10"/><path d="M347 45 L336 63 L325 49 Z" fill="'+G+'" stroke="'+G+'" stroke-width="3" stroke-linejoin="round"/>'+
  '<g opacity="0" stroke="'+M+'" stroke-width="6" stroke-linecap="round"><path d="M110 40 V26"/><path d="M62 58 l-10 -9"/><path d="M158 58 l10 -9"/><path d="M50 98 h-14"/><path d="M170 98 h14"/><animate attributeName="opacity" values="0;1;.35;1;.35;1" keyTimes="0;.2;.4;.6;.8;1" dur="2.8s" repeatCount="3" fill="freeze"/></g>'+
  '<g opacity="0"><circle r="8" fill="#ffd966" stroke="#f0b429" stroke-width="3"/><animateMotion dur="2.8s" repeatCount="3" fill="freeze" path="M244 104 L292 80 L330 56"/><animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.15;.85;1" dur="2.8s" repeatCount="3" fill="freeze"/></g></svg>',
 'pic-tech.jpg': '<svg viewBox="0 0 400 220" xmlns="http://www.w3.org/2000/svg"><ellipse cx="200" cy="206" rx="176" ry="9" fill="'+L+'"/>'+
  '<rect x="30" y="40" width="104" height="130" rx="10" fill="#fff" stroke="'+B+'" stroke-width="5"/><rect x="46" y="58" width="50" height="9" rx="4.5" fill="'+B+'"/><rect x="46" y="80" width="72" height="8" rx="4" fill="'+L+'"/><rect x="46" y="98" width="72" height="8" rx="4" fill="'+L+'"/><rect x="46" y="116" width="52" height="8" rx="4" fill="'+L+'"/><rect x="46" y="138" width="40" height="14" rx="4" fill="#ffd966"/>'+
  '<path d="M146 105 H178" stroke="'+M+'" stroke-width="6" stroke-linecap="round" stroke-dasharray="4 9"/><path d="M170 93 L184 105 L170 117" fill="none" stroke="'+B+'" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>'+
  '<rect x="200" y="46" width="168" height="124" rx="16" fill="'+B+'"/><rect x="212" y="58" width="144" height="100" rx="8" fill="#0d1d78"/>'+
  '<rect x="244" y="98" width="80" height="60" rx="10" fill="#ffd966" stroke="#f0b429" stroke-width="4"/><path d="M262 98 V84 a22 22 0 0 1 44 0 V98" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round"/><circle cx="284" cy="124" r="8" fill="#0d1d78"/><rect x="280" y="126" width="8" height="16" rx="3" fill="#0d1d78"/>'+
  '<g opacity="0"><rect x="150" y="82" width="40" height="46" rx="6" fill="#fff" stroke="'+B+'" stroke-width="4"/><rect x="158" y="94" width="24" height="5" rx="2.5" fill="'+M+'"/><rect x="158" y="106" width="24" height="5" rx="2.5" fill="'+L+'"/><animateTransform attributeName="transform" type="translate" values="-20 0;80 0;80 0" keyTimes="0;.6;1" dur="3s" repeatCount="3" fill="freeze"/><animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.15;.6;.8" dur="3s" repeatCount="3" fill="freeze"/></g>'+
  '<g opacity="0"><circle cx="352" cy="46" r="22" fill="'+G+'" stroke="#fff" stroke-width="5"/><path d="M342 46 l8 9 l14 -17" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><animate attributeName="opacity" values="0;0;1;1" keyTimes="0;.6;.75;1" dur="3s" repeatCount="3" fill="freeze"/></g></svg>',
 'pic-nicewink.jpg': '<svg viewBox="0 0 400 220" xmlns="http://www.w3.org/2000/svg"><ellipse cx="200" cy="206" rx="176" ry="9" fill="'+L+'"/>'+
  '<rect x="24" y="52" width="86" height="116" rx="10" fill="#fff" stroke="'+M+'" stroke-width="5"/><rect x="38" y="68" width="40" height="8" rx="4" fill="'+B+'"/><rect x="38" y="88" width="58" height="7" rx="3.5" fill="'+L+'"/><rect x="38" y="104" width="58" height="7" rx="3.5" fill="'+L+'"/><rect x="38" y="120" width="42" height="7" rx="3.5" fill="'+L+'"/><rect x="38" y="140" width="58" height="12" rx="4" fill="#ffd966"/>'+
  '<path d="M118 110 H138" stroke="'+M+'" stroke-width="6" stroke-linecap="round"/><path d="M130 100 L140 110 L130 120" fill="none" stroke="'+B+'" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>'+
  '<rect x="148" y="34" width="190" height="124" rx="12" fill="'+B+'"/><rect x="158" y="44" width="170" height="104" rx="6" fill="#0d1d78"/><rect x="236" y="158" width="14" height="20" fill="'+M+'"/><rect x="212" y="176" width="62" height="10" rx="5" fill="'+M+'"/>'+
  '<rect x="172" y="108" width="20" height="30" rx="3" fill="'+M+'"/><rect x="200" y="92" width="20" height="46" rx="3" fill="#6c9cf3"/><rect x="228" y="76" width="20" height="62" rx="3" fill="#8fb2f7"/><rect x="256" y="60" width="20" height="78" rx="3" fill="#fff"/>'+
  '<path d="M172 100 L206 84 L240 68 L270 52" fill="none" stroke="'+G+'" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="6 8"><animate attributeName="stroke-dashoffset" values="0;-28" dur="1.6s" repeatCount="3" fill="freeze"/></path>'+
  '<g><path d="M330 82 L362 94 V122 C362 142 348 156 330 164 C312 156 298 142 298 122 V94 Z" fill="#fff" stroke="'+G+'" stroke-width="6" stroke-linejoin="round"/><path d="M316 124 l10 11 l20 -24" fill="none" stroke="'+G+'" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><animateTransform attributeName="transform" type="translate" values="0 0;0 -5;0 0" dur="2.4s" repeatCount="3" fill="freeze"/></g>'+
  '<circle cx="330" cy="124" r="34" fill="none" stroke="'+G+'" stroke-width="4" opacity="0"><animate attributeName="r" values="34;56" dur="2.4s" repeatCount="3" fill="freeze"/><animate attributeName="opacity" values=".6;0" dur="2.4s" repeatCount="3" fill="freeze"/></circle></svg>',
 'pic-payterm.jpg': '<svg viewBox="0 0 400 220" xmlns="http://www.w3.org/2000/svg"><ellipse cx="200" cy="206" rx="176" ry="9" fill="'+L+'"/>'+
  '<rect x="36" y="34" width="116" height="156" rx="10" fill="#fff" stroke="'+B+'" stroke-width="5"/><rect x="54" y="54" width="52" height="8" rx="4" fill="'+M+'"/><rect x="54" y="74" width="80" height="8" rx="4" fill="'+L+'"/><rect x="54" y="92" width="80" height="8" rx="4" fill="'+L+'"/><circle cx="94" cy="146" r="26" fill="#ffd966" stroke="#f0b429" stroke-width="5"/><path d="M78 133 L86 159 L94 141 L102 159 L110 133 M75 147 H113" fill="none" stroke="#c98b0a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>'+
  '<path d="M170 112 H236" stroke="'+B+'" stroke-width="8" stroke-linecap="round"/><path d="M222 94 L242 112 L222 130" fill="none" stroke="'+B+'" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>'+
  '<rect x="262" y="76" width="112" height="84" rx="12" fill="'+B+'"/><rect x="262" y="76" width="112" height="22" rx="12" fill="'+N+'" opacity=".5"/><circle cx="346" cy="132" r="11" fill="#ffd966"/>'+
  '<circle cx="318" cy="44" r="30" fill="#fff" stroke="'+N+'" stroke-width="6"/><path d="M318 44 L327 50" fill="none" stroke="'+B+'" stroke-width="5" stroke-linecap="round"/><circle cx="318" cy="44" r="4" fill="'+B+'"/><g opacity="0"><circle r="10" fill="#ffd966" stroke="#f0b429" stroke-width="3"/><animateMotion dur="2.4s" repeatCount="3" fill="freeze" path="M176 112 H244"/><animate attributeName="opacity" dur="2.4s" repeatCount="3" fill="freeze" values="0;1;1;0" keyTimes="0;.15;.85;1"/></g><circle cx="346" cy="132" r="11" fill="none" stroke="#ffd966" stroke-width="3"><animate attributeName="r" values="11;24" dur="2.4s" begin="1.6s" repeatCount="3" fill="freeze"/><animate attributeName="opacity" values=".9;0" dur="2.4s" begin="1.6s" repeatCount="3" fill="freeze"/></circle><line x1="318" y1="44" x2="318" y2="26" stroke="#2563eb" stroke-width="5" stroke-linecap="round"><animateTransform attributeName="transform" type="rotate" from="0 318 44" to="360 318 44" dur="6s" repeatCount="3" fill="freeze"/></line></svg>',
 'pic-card.jpg': '<svg viewBox="0 0 400 220" xmlns="http://www.w3.org/2000/svg"><ellipse cx="200" cy="206" rx="176" ry="9" fill="'+L+'"/>'+
  '<rect x="36" y="30" width="96" height="72" rx="8" fill="'+B+'"/><rect x="48" y="44" width="20" height="20" rx="3" fill="#fff" opacity=".85"/><rect x="48" y="72" width="72" height="8" rx="4" fill="#fff" opacity=".6"/>'+
  '<rect x="152" y="92" width="96" height="72" rx="8" fill="#6c9cf3"/><rect x="164" y="106" width="20" height="20" rx="3" fill="#fff" opacity=".85"/><rect x="164" y="134" width="72" height="8" rx="4" fill="#fff" opacity=".6"/>'+
  '<rect x="268" y="154" width="96" height="56" rx="8" fill="'+M+'"/><rect x="280" y="166" width="20" height="16" rx="3" fill="#fff" opacity=".9"/><rect x="280" y="190" width="72" height="7" rx="3.5" fill="#fff" opacity=".6"/>'+
  '<text x="76" y="60" font-size="20" font-weight="800" fill="#fff" style="font-family:Pretendard,Malgun Gothic,sans-serif">1차</text><text x="192" y="122" font-size="20" font-weight="800" fill="#fff" style="font-family:Pretendard,Malgun Gothic,sans-serif">2차</text><text x="308" y="179" font-size="20" font-weight="800" fill="#fff" style="font-family:Pretendard,Malgun Gothic,sans-serif">3차</text><path d="M84 110 V128 H140" fill="none" stroke="'+N+'" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="1 10"/><path d="M200 172 V188 H262" fill="none" stroke="'+N+'" stroke-width="5" stroke-linecap="round" stroke-dasharray="1 10"/>'+
  ''+
  '<path d="M312 18 L346 30 V56 Q346 82 312 94 Q278 82 278 56 V30 Z" fill="#fff" stroke="'+G+'" stroke-width="6" stroke-linejoin="round"/><path d="M297 56 l11 11 l20 -23" fill="none" stroke="'+G+'" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><g opacity="0"><circle r="9" fill="#ffd966" stroke="#f0b429" stroke-width="3"/><animateMotion dur="2.6s" repeatCount="3" fill="freeze" path="M84 110 V128 H140"/><animate attributeName="opacity" dur="2.6s" repeatCount="3" fill="freeze" values="0;1;1;0" keyTimes="0;.12;.85;1"/></g><g opacity="0"><circle r="9" fill="#ffd966" stroke="#f0b429" stroke-width="3"/><animateMotion dur="2.6s" begin="1.3s" repeatCount="3" fill="freeze" path="M200 172 V188 H262"/><animate attributeName="opacity" dur="2.6s" begin="1.3s" repeatCount="3" fill="freeze" values="0;1;1;0" keyTimes="0;.12;.85;1"/></g><path d="M312 18 L346 30 V56 Q346 82 312 94 Q278 82 278 56 V30 Z" fill="none" stroke="#5fb34a" stroke-width="6"><animate attributeName="opacity" values="0;.8;0" dur="2.6s" begin="1.8s" repeatCount="3" fill="freeze"/><animate attributeName="stroke-width" values="6;16" dur="2.6s" begin="1.8s" repeatCount="3" fill="freeze"/></path></svg>',
    'pic-applause.jpg': '<svg viewBox="0 0 400 220" xmlns="http://www.w3.org/2000/svg"><ellipse cx="200" cy="206" rx="176" ry="9" fill="#dbeafe"/><g transform="translate(36 0)"><path d="M40 190 Q40 98 76 98 Q112 98 112 190 Z" fill="#17181f" stroke="#7a8296" stroke-width="1.6"/><rect x="70" y="86" width="12" height="16" rx="4" fill="#e8b891"/><path d="M63 99 Q76 118 89 99 Q76 104 63 99 Z" fill="#e8b891" stroke="#7a8296" stroke-width="1.4" stroke-linejoin="round"/><circle cx="57" cy="72" r="3.5" fill="#e8b891"/><circle cx="95" cy="72" r="3.5" fill="#e8b891"/><circle cx="76" cy="70" r="19" fill="#f1c9a5"/><path d="M56 68 Q56 47 76 47 Q96 47 96 68 Q88 57 76 57 Q64 57 56 68 Z" fill="#f4f5f8" stroke="#c3c9d6" stroke-width="1.2" stroke-linejoin="round"/><circle cx="69" cy="72" r="2.2" fill="#2b2f3a"/><circle cx="83" cy="72" r="2.2" fill="#2b2f3a"/><path d="M69 80 Q76 87 83 80" fill="none" stroke="#b5523b" stroke-width="2.2" stroke-linecap="round"/><circle cx="64" cy="78" r="3" fill="#f0a08a" opacity=".55"/><circle cx="88" cy="78" r="3" fill="#f0a08a" opacity=".55"/><circle cx="69" cy="72" r="6" fill="none" stroke="#2b2f3a" stroke-width="1.6"/><circle cx="83" cy="72" r="6" fill="none" stroke="#2b2f3a" stroke-width="1.6"/><path d="M75 72 h2" stroke="#2b2f3a" stroke-width="1.6"/><path d="M64 81 Q66 91.5 76 91.5 Q86 91.5 88 81 Q84 88.5 76 88.5 Q68 88.5 64 81 Z" fill="#f4f5f8" stroke="#c3c9d6" stroke-width=".8" stroke-linejoin="round"/><path d="M68 79 Q72 75.5 76 77.5 Q80 75.5 84 79 Q80 81.5 76 79.8 Q72 81.5 68 79 Z" fill="#f4f5f8" stroke="#c3c9d6" stroke-width=".8" stroke-linejoin="round"/></g><g transform="translate(-36 0)"><path d="M288 190 Q288 98 324 98 Q360 98 360 190 Z" fill="#17181f" stroke="#7a8296" stroke-width="1.6"/><rect x="318" y="86" width="12" height="16" rx="4" fill="#e8b891"/><path d="M311 99 Q324 118 337 99 Q324 104 311 99 Z" fill="#e8b891" stroke="#7a8296" stroke-width="1.4" stroke-linejoin="round"/><circle cx="305" cy="72" r="3.5" fill="#e8b891"/><circle cx="343" cy="72" r="3.5" fill="#e8b891"/><circle cx="324" cy="70" r="19" fill="#f1c9a5"/><path d="M304 68 Q304 47 324 47 Q344 47 344 68 Q336 57 324 57 Q312 57 304 68 Z" fill="#6b4a32"/><circle cx="317" cy="72" r="2.2" fill="#2b2f3a"/><circle cx="331" cy="72" r="2.2" fill="#2b2f3a"/><path d="M317 80 Q324 87 331 80" fill="none" stroke="#b5523b" stroke-width="2.2" stroke-linecap="round"/><circle cx="312" cy="78" r="3" fill="#f0a08a" opacity=".55"/><circle cx="336" cy="78" r="3" fill="#f0a08a" opacity=".55"/></g><path d="M134 131 L152 133" stroke="#17181f" stroke-width="17"/><path d="M266 131 L248 133" stroke="#17181f" stroke-width="17"/><path d="M146 134 L190 142" stroke="#e8b891" stroke-width="13" stroke-linecap="round"/><path d="M254 134 L210 142" stroke="#e8b891" stroke-width="13" stroke-linecap="round"/><g><animateTransform attributeName="transform" type="translate" values="0 0;0 -3;0 0" dur="2.4s" repeatCount="3" fill="freeze"/><rect x="158" y="62" width="84" height="66" rx="7" fill="#fff" stroke="#f0b429" stroke-width="6"/><g transform="translate(200 88) scale(.85) translate(-200 -48)"><path d="M200 26 L206 42 L224 43 L210 54 L215 71 L200 61 L185 71 L190 54 L176 43 L194 42 Z" fill="#ffd966"/></g><rect x="176" y="108" width="48" height="6" rx="3" fill="#93b8f7"/></g><g transform="translate(200 142) scale(.9) translate(-200 -129)"><g><animateTransform attributeName="transform" type="translate" values="0 -2;0 2;0 -2" dur="1.2s" repeatCount="3" fill="freeze"/><rect x="186" y="120" width="28" height="18" rx="8" fill="#e8b891" stroke="#b98a63" stroke-width="1.6"/><path d="M200 121 Q195 129 200 137" fill="none" stroke="#b98a63" stroke-width="1.6" stroke-linecap="round"/><path d="M203 124.5 H210 M203 129 H211 M203 133.5 H209" stroke="#b98a63" stroke-width="1.8" stroke-linecap="round"/><path d="M189 122 Q198 114 208 121" fill="none" stroke="#e8b891" stroke-width="6" stroke-linecap="round"/></g></g><g stroke-linecap="round" stroke-width="5"><path d="M150 52 l-8 -8" stroke="#5fb34a"/><path d="M250 52 l8 -8" stroke="#2563eb"/><path d="M146 80 h-10" stroke="#f0b429"/><path d="M254 80 h10" stroke="#f0b429"/><animate attributeName="opacity" values=".15;1;.15" dur="1.8s" repeatCount="3" fill="freeze"/></g></svg>',
    'pic-caliper.jpg': '<svg viewBox="0 0 400 330" xmlns="http://www.w3.org/2000/svg"><ellipse cx="200" cy="312" rx="178" ry="8" fill="#dbeafe"/><g transform="translate(98 6) scale(.68)"><rect x="58" y="50" width="34" height="11" rx="4" fill="#aab3bc" stroke="#8a939e" stroke-width="1"/><rect x="220" y="50" width="34" height="11" rx="4" fill="#aab3bc" stroke="#8a939e" stroke-width="1"/><rect x="36" y="60" width="240" height="106" rx="3" fill="#dfe3ea"/><rect x="36" y="60" width="240" height="12" rx="3" fill="#eef0f4"/><path d="M36 72 H276" stroke="#aab0bd" stroke-width="1.5"/><ellipse cx="156" cy="66" rx="20" ry="4" fill="#c3c7d0" stroke="#9aa0ad" stroke-width="1"/><rect x="36" y="60" width="240" height="106" rx="3" fill="none" stroke="#9aa0ad" stroke-width="2"><animate attributeName="opacity" values=".45;.95;.45" dur="3.2s" repeatCount="3" fill="freeze"/></rect><text x="266" y="88" text-anchor="end" font-size="11" font-weight="900" fill="#14223f" stroke="#14223f" stroke-width=".5" stroke-linejoin="round" style="font-family:Pretendard,Malgun Gothic,sans-serif">SAMSUNG SDI</text><text x="156" y="133" text-anchor="middle" font-size="30" font-weight="700" fill="#111" style="font-family:Pretendard,Malgun Gothic,sans-serif">PrismStack</text><path d="M36 190 H276 M36 182 v16 M276 182 v16" stroke="#93b8f7" stroke-width="4" stroke-linecap="round"/><path d="M300 60 V166 M292 60 h16 M292 166 h16" stroke="#93b8f7" stroke-width="4" stroke-linecap="round"/><path d="M36 190 H276" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-dasharray="240" stroke-dashoffset="240" opacity="0"><animate attributeName="stroke-dashoffset" values="240;0;0" keyTimes="0;.3;1" dur="3.2s" repeatCount="3" fill="freeze"/><animate attributeName="opacity" values="1;1;0;0" keyTimes="0;.3;.5;1" dur="3.2s" repeatCount="3" fill="freeze"/></path><path d="M300 60 V166" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-dasharray="106" stroke-dashoffset="106" opacity="0"><animate attributeName="stroke-dashoffset" values="106;106;0;0" keyTimes="0;.15;.45;1" dur="3.2s" repeatCount="3" fill="freeze"/><animate attributeName="opacity" values="0;1;1;0;0" keyTimes="0;.15;.45;.65;1" dur="3.2s" repeatCount="3" fill="freeze"/></path><rect x="36" y="60" width="14" height="106" fill="#fff" opacity=".4"><animateTransform attributeName="transform" type="translate" values="0 0;226 0;226 0" keyTimes="0;.5;1" dur="3.2s" repeatCount="3" fill="freeze"/><animate attributeName="opacity" values=".4;.4;0;0" keyTimes="0;.49;.5;1" dur="3.2s" repeatCount="3" fill="freeze"/></rect></g><g transform="translate(0 138) scale(.9)"><path d="M214 70 V80 M228 70 V80 M242 70 V80 M256 70 V80 M214 144 V154 M228 144 V154 M242 144 V154 M256 144 V154 M194 90 H204 M194 104 H204 M194 118 H204 M194 132 H204 M266 90 H276 M266 104 H276 M266 118 H276 M266 132 H276" stroke="#aab3bc" stroke-width="5" stroke-linecap="round" fill="none"/><rect x="204" y="80" width="62" height="64" rx="6" fill="#dfe3ea" stroke="#9aa0ad" stroke-width="3"/><rect x="216" y="92" width="38" height="40" rx="4" fill="#eef0f4" stroke="#aab0bd" stroke-width="2"/><text x="235" y="117" text-anchor="middle" font-size="13" font-weight="800" fill="#111" style="font-family:Pretendard,Malgun Gothic,sans-serif">CHIP</text><rect x="204" y="80" width="62" height="64" rx="6" fill="none" stroke="#9aa0ad" stroke-width="3"><animate attributeName="opacity" values=".45;.95;.45" dur="3.2s" repeatCount="3" fill="freeze"/></rect><g opacity="0"><animate attributeName="opacity" values="1;1" dur="1s" fill="freeze"/><animateTransform attributeName="transform" type="rotate" from="0 235 112" to="360 235 112" dur="6s" repeatCount="3" fill="freeze"/><path d="M235 52 A60 60 0 0 1 295 112" fill="none" stroke="#93b8f7" stroke-width="5" stroke-linecap="round"/><path d="M286 98 L296 114 L308 100" fill="none" stroke="#93b8f7" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M235 172 A60 60 0 0 1 175 112" fill="none" stroke="#93b8f7" stroke-width="5" stroke-linecap="round"/><path d="M184 126 L174 110 L162 124" fill="none" stroke="#93b8f7" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g></g><g transform="translate(-34 126)"><circle cx="362" cy="113" r="24" fill="#5fb34a"/><path d="M352 113 l8 9 l14 -17" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="362" cy="113" r="24" fill="none" stroke="#5fb34a" stroke-width="5"><animate attributeName="r" values="24;40" dur="3.2s" begin="1.6s" repeatCount="3" fill="freeze"/><animate attributeName="opacity" values=".9;0" dur="3.2s" begin="1.6s" repeatCount="3" fill="freeze"/></circle></g></svg>',
    'purchase-meeting-2.jpg': '<svg viewBox="0 0 400 220" xmlns="http://www.w3.org/2000/svg"><path d="M114 152 Q200 40 280 42" fill="none" stroke="#dbe8ff" stroke-width="4" stroke-linecap="round" stroke-dasharray="1 10" opacity=".7"><animate attributeName="stroke-dashoffset" from="0" to="-22" dur="1.4s" repeatCount="3" fill="freeze"/></path><path d="M114 156 Q200 114 308 112" fill="none" stroke="#dbe8ff" stroke-width="4" stroke-linecap="round" stroke-dasharray="1 10" opacity=".7"><animate attributeName="stroke-dashoffset" from="0" to="-22" dur="1.4s" repeatCount="3" fill="freeze"/></path><path d="M114 162 Q200 198 280 182" fill="none" stroke="#dbe8ff" stroke-width="4" stroke-linecap="round" stroke-dasharray="1 10" opacity=".7"><animate attributeName="stroke-dashoffset" from="0" to="-22" dur="1.4s" repeatCount="3" fill="freeze"/></path><path d="M50 168 Q50 144 74 144 Q98 144 98 168 Z" fill="#2563eb"/><path d="M66 144 L74 158 L82 144 Z" fill="#dbeafe"/><circle cx="74" cy="128" r="14" fill="#f1c9a5"/><path d="M60 126 Q60 110 74 110 Q88 110 88 126 Q80 118 74 118 Q68 118 60 126 Z" fill="#3b4a6b"/><text x="74" y="166" text-anchor="middle" font-size="9" font-weight="800" fill="#fff" style="font-family:Pretendard,Malgun Gothic,sans-serif">셀러</text><g opacity=".85"><animate attributeName="opacity" values=".85;.85;1;1;.85" keyTimes="0;.78;.85;.97;1" dur="3s" begin="0s" repeatCount="3" fill="freeze"/><path d="M288 72 Q288 48 312 48 Q336 48 336 72 Z" fill="#2563eb"/><path d="M304 48 L312 62 L320 48 Z" fill="#dbeafe"/><circle cx="312" cy="32" r="14" fill="#f1c9a5"/><path d="M298 30 Q298 14 312 14 Q326 14 326 30 Q318 22 312 22 Q306 22 298 30 Z" fill="#3b4a6b"/><text x="312" y="70" text-anchor="middle" font-size="9" font-weight="800" fill="#fff" style="font-family:Pretendard,Malgun Gothic,sans-serif">바이어</text></g><g opacity=".85"><animate attributeName="opacity" values=".85;.85;1;1;.85" keyTimes="0;.78;.85;.97;1" dur="3s" begin="1s" repeatCount="3" fill="freeze"/><path d="M316 142 Q316 118 340 118 Q364 118 364 142 Z" fill="#2563eb"/><path d="M332 118 L340 132 L348 118 Z" fill="#dbeafe"/><circle cx="340" cy="102" r="14" fill="#f1c9a5"/><path d="M326 100 Q326 84 340 84 Q354 84 354 100 Q346 92 340 92 Q334 92 326 100 Z" fill="#8a5a3c"/><text x="340" y="140" text-anchor="middle" font-size="9" font-weight="800" fill="#fff" style="font-family:Pretendard,Malgun Gothic,sans-serif">바이어</text></g><g opacity=".85"><animate attributeName="opacity" values=".85;.85;1;1;.85" keyTimes="0;.78;.85;.97;1" dur="3s" begin="2s" repeatCount="3" fill="freeze"/><path d="M288 212 Q288 188 312 188 Q336 188 336 212 Z" fill="#2563eb"/><path d="M304 188 L312 202 L320 188 Z" fill="#dbeafe"/><circle cx="312" cy="172" r="14" fill="#f1c9a5"/><path d="M298 170 Q298 154 312 154 Q326 154 326 170 Q318 162 312 162 Q306 162 298 170 Z" fill="#c9a36b"/><text x="312" y="210" text-anchor="middle" font-size="9" font-weight="800" fill="#fff" style="font-family:Pretendard,Malgun Gothic,sans-serif">바이어</text></g><g opacity="0"><rect x="-10" y="-8" width="20" height="16" rx="2" fill="#e8b96a" stroke="#b9822b" stroke-width="2"/><rect x="-3" y="-8" width="6" height="16" fill="#fff" opacity=".75"/><animateMotion dur="3s" begin="0s" repeatCount="3" fill="freeze" path="M114 152 Q200 40 280 42"/><animate attributeName="opacity" dur="3s" begin="0s" repeatCount="3" fill="freeze" values="0;1;1;0" keyTimes="0;.1;.86;1"/></g><g opacity="0"><rect x="-10" y="-8" width="20" height="16" rx="2" fill="#e8b96a" stroke="#b9822b" stroke-width="2"/><rect x="-3" y="-8" width="6" height="16" fill="#fff" opacity=".75"/><animateMotion dur="3s" begin="1s" repeatCount="3" fill="freeze" path="M114 156 Q200 114 308 112"/><animate attributeName="opacity" dur="3s" begin="1s" repeatCount="3" fill="freeze" values="0;1;1;0" keyTimes="0;.1;.86;1"/></g><g opacity="0"><rect x="-10" y="-8" width="20" height="16" rx="2" fill="#e8b96a" stroke="#b9822b" stroke-width="2"/><rect x="-3" y="-8" width="6" height="16" fill="#fff" opacity=".75"/><animateMotion dur="3s" begin="2s" repeatCount="3" fill="freeze" path="M114 162 Q200 198 280 182"/><animate attributeName="opacity" dur="3s" begin="2s" repeatCount="3" fill="freeze" values="0;1;1;0" keyTimes="0;.1;.86;1"/></g><g opacity="0"><circle cx="352" cy="28" r="13" fill="#5fb34a"/><path d="M345 28 l5 6 l9 -11" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><animate attributeName="opacity" values="0;0;1;1;0" keyTimes="0;.8;.86;.97;1" dur="3s" begin="0s" repeatCount="3" fill="freeze"/></g><circle cx="280" cy="42" r="8" fill="none" stroke="#ffd966" stroke-width="3" opacity="0"><animate attributeName="r" values="8;22" dur="3s" begin="0s" repeatCount="3" fill="freeze"/><animate attributeName="opacity" values="0;0;.8;0" keyTimes="0;.78;.85;1" dur="3s" begin="0s" repeatCount="3" fill="freeze"/></circle><g opacity="0"><circle cx="380" cy="98" r="13" fill="#5fb34a"/><path d="M373 98 l5 6 l9 -11" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><animate attributeName="opacity" values="0;0;1;1;0" keyTimes="0;.8;.86;.97;1" dur="3s" begin="1s" repeatCount="3" fill="freeze"/></g><circle cx="308" cy="112" r="8" fill="none" stroke="#ffd966" stroke-width="3" opacity="0"><animate attributeName="r" values="8;22" dur="3s" begin="1s" repeatCount="3" fill="freeze"/><animate attributeName="opacity" values="0;0;.8;0" keyTimes="0;.78;.85;1" dur="3s" begin="1s" repeatCount="3" fill="freeze"/></circle><g opacity="0"><circle cx="352" cy="168" r="13" fill="#5fb34a"/><path d="M345 168 l5 6 l9 -11" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><animate attributeName="opacity" values="0;0;1;1;0" keyTimes="0;.8;.86;.97;1" dur="3s" begin="2s" repeatCount="3" fill="freeze"/></g><circle cx="280" cy="182" r="8" fill="none" stroke="#ffd966" stroke-width="3" opacity="0"><animate attributeName="r" values="8;22" dur="3s" begin="2s" repeatCount="3" fill="freeze"/><animate attributeName="opacity" values="0;0;.8;0" keyTimes="0;.78;.85;1" dur="3s" begin="2s" repeatCount="3" fill="freeze"/></circle></svg>'
,
 'pic-ipinsurance.jpg': '<svg viewBox="0 0 400 220" xmlns="http://www.w3.org/2000/svg"><ellipse cx="200" cy="208" rx="178" ry="8" fill="'+L+'" opacity=".6"/>'+
  '<rect x="37" y="58" width="20" height="10" rx="3" fill="'+B+'"/><rect x="24" y="66" width="46" height="74" rx="9" fill="#fff" stroke="'+B+'" stroke-width="5"/><rect x="33" y="76" width="28" height="12" rx="3" fill="'+M+'"/><rect x="33" y="95" width="28" height="12" rx="3" fill="'+M+'"/><rect x="33" y="114" width="28" height="12" rx="3" fill="'+L+'"/>'+
  '<path d="M84 108 V118 M98 108 V118 M112 108 V118 M84 174 V184 M98 174 V184 M112 174 V184 M60 132 H70 M60 146 H70 M60 160 H70 M126 132 H136 M126 146 H136 M126 160 H136" stroke="'+B+'" stroke-width="5" stroke-linecap="round"/><rect x="70" y="118" width="56" height="56" rx="8" fill="#fff" stroke="'+B+'" stroke-width="5"/><rect x="84" y="132" width="28" height="28" rx="4" fill="'+M+'"/><path d="M91 146 H105 M98 139 V153" stroke="#fff" stroke-width="4" stroke-linecap="round"/>'+
  '<g><animate attributeName="opacity" values="1;.55;1" dur="1.6s" repeatCount="3" fill="freeze"/><path d="M100 54 L126 100 H74 Z" fill="#ffd966" stroke="#f0b429" stroke-width="4" stroke-linejoin="round"/><path d="M100 68 V83" stroke="#14223f" stroke-width="6" stroke-linecap="round"/><circle cx="100" cy="92" r="3.6" fill="#14223f"/></g>'+
  '<path d="M200 22 L264 44 V104 Q264 152 200 180 Q136 152 136 104 V44 Z" fill="#fff" stroke="'+B+'" stroke-width="7" stroke-linejoin="round"/><path d="M170 102 l20 22 l40 -46" fill="none" stroke="'+G+'" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>'+
  '<path d="M200 22 L264 44 V104 Q264 152 200 180 Q136 152 136 104 V44 Z" fill="none" stroke="'+G+'" stroke-width="6" stroke-linejoin="round" opacity="0"><animate attributeName="opacity" values="0;.85;0" dur="2.6s" repeatCount="3" fill="freeze"/><animate attributeName="stroke-width" values="6;18" dur="2.6s" repeatCount="3" fill="freeze"/></path>'+
  '<g opacity="0"><circle r="10" fill="#ffd966" stroke="#f0b429" stroke-width="3"/><animateMotion dur="2.6s" repeatCount="3" fill="freeze" path="M70 50 Q140 16 196 104"/><animate attributeName="opacity" dur="2.6s" repeatCount="3" fill="freeze" values="0;1;1;0" keyTimes="0;.15;.8;1"/></g>'+
  '<g><animateTransform attributeName="transform" type="rotate" values="-5 340 72;5 340 72;-5 340 72" dur="3.2s" repeatCount="3" fill="freeze"/><path d="M296 72 H384" stroke="'+B+'" stroke-width="5" stroke-linecap="round"/><path d="M300 74 L286 110 M300 74 L314 110 M380 74 L366 110 M380 74 L394 110" stroke="'+M+'" stroke-width="3" stroke-linecap="round"/><path d="M282 110 H318 Q318 126 300 126 Q282 126 282 110 Z" fill="'+M+'" stroke="'+B+'" stroke-width="3"/><path d="M362 110 H398 Q398 126 380 126 Q362 126 362 110 Z" fill="'+M+'" stroke="'+B+'" stroke-width="3"/></g>'+
  '<path d="M340 62 V178" stroke="'+B+'" stroke-width="6" stroke-linecap="round"/><path d="M318 184 H362" stroke="'+B+'" stroke-width="7" stroke-linecap="round"/><circle cx="340" cy="60" r="7" fill="#ffd966" stroke="#f0b429" stroke-width="3"/>'+
  '<g stroke-linecap="round" stroke-width="5"><path d="M200 8 V0" stroke="#ffd966"/><path d="M252 22 l7 -6" stroke="#ffd966"/><path d="M148 22 l-7 -6" stroke="#ffd966"/><animate attributeName="opacity" values=".15;1;.15" dur="1.8s" repeatCount="3" fill="freeze"/></g></svg>',
 'pic-smartfactory.jpg': '<svg viewBox="0 0 400 220" xmlns="http://www.w3.org/2000/svg"><ellipse cx="200" cy="208" rx="184" ry="8" fill="'+L+'" opacity=".5"/>'+
  '<rect x="172" y="46" width="20" height="62" fill="'+M+'" stroke="'+B+'" stroke-width="4"/>'+
  '<circle cx="182" cy="40" r="7" fill="'+L+'" opacity="0"><animate attributeName="cy" values="40;6" dur="3s" repeatCount="3" fill="freeze"/><animate attributeName="r" values="6;15" dur="3s" repeatCount="3" fill="freeze"/><animate attributeName="opacity" values=".9;0" dur="3s" repeatCount="3" fill="freeze"/></circle>'+
  '<circle cx="182" cy="40" r="7" fill="'+L+'" opacity="0"><animate attributeName="cy" values="40;6" dur="3s" begin="1.5s" repeatCount="3" fill="freeze"/><animate attributeName="r" values="6;15" dur="3s" begin="1.5s" repeatCount="3" fill="freeze"/><animate attributeName="opacity" values=".9;0" dur="3s" begin="1.5s" repeatCount="3" fill="freeze"/></circle>'+
  '<rect x="40" y="112" width="156" height="84" rx="4" fill="#fff" stroke="'+B+'" stroke-width="5"/>'+
  '<path d="M40 112 V84 L80 106 V84 L120 106 V84 L160 106 V84 L196 106 V112 Z" fill="'+M+'" stroke="'+B+'" stroke-width="4" stroke-linejoin="round"/>'+
  '<rect x="54" y="126" width="26" height="22" rx="3" fill="'+L+'"/><rect x="92" y="126" width="26" height="22" rx="3" fill="'+L+'"/><rect x="130" y="126" width="26" height="22" rx="3" fill="'+L+'"/>'+
  '<rect x="54" y="126" width="26" height="22" rx="3" fill="#ffd966" opacity="0"><animate attributeName="opacity" values="0;.9;0" dur="2.4s" repeatCount="3" fill="freeze"/></rect><rect x="92" y="126" width="26" height="22" rx="3" fill="#ffd966" opacity="0"><animate attributeName="opacity" values="0;.9;0" dur="2.4s" begin=".8s" repeatCount="3" fill="freeze"/></rect><rect x="130" y="126" width="26" height="22" rx="3" fill="#ffd966" opacity="0"><animate attributeName="opacity" values="0;.9;0" dur="2.4s" begin="1.6s" repeatCount="3" fill="freeze"/></rect>'+
  '<rect x="92" y="160" width="32" height="36" rx="3" fill="'+B+'"/>'+
  '<g><circle cx="244" cy="72" r="21" fill="none" stroke="#ffd966" stroke-width="8"/><circle cx="244" cy="72" r="29" fill="none" stroke="#ffd966" stroke-width="8" stroke-dasharray="4.5 4.6"/><circle cx="244" cy="72" r="7" fill="#fff"/><animateTransform attributeName="transform" type="rotate" from="0 244 72" to="360 244 72" dur="9s" repeatCount="3" fill="freeze"/></g>'+
  '<g><circle cx="286" cy="100" r="10" fill="none" stroke="'+M+'" stroke-width="6"/><circle cx="286" cy="100" r="15" fill="none" stroke="'+M+'" stroke-width="6" stroke-dasharray="4.7 4.7"/><circle cx="286" cy="100" r="4" fill="#fff"/><animateTransform attributeName="transform" type="rotate" from="360 286 100" to="0 286 100" dur="6s" repeatCount="3" fill="freeze"/></g>'+
  '<rect x="320" y="18" width="68" height="54" rx="7" fill="#fff" stroke="'+B+'" stroke-width="4"/>'+
  '<rect x="330" y="50" width="10" height="14" rx="2" fill="'+B+'"><animate attributeName="height" values="14;30;14" dur="2.4s" repeatCount="3" fill="freeze"/><animate attributeName="y" values="50;34;50" dur="2.4s" repeatCount="3" fill="freeze"/></rect><rect x="349" y="50" width="10" height="14" rx="2" fill="#6c9cf3"><animate attributeName="height" values="26;12;26" dur="2.4s" repeatCount="3" fill="freeze"/><animate attributeName="y" values="38;52;38" dur="2.4s" repeatCount="3" fill="freeze"/></rect><rect x="368" y="50" width="10" height="14" rx="2" fill="#5fb34a"><animate attributeName="height" values="18;32;18" dur="2.4s" begin=".6s" repeatCount="3" fill="freeze"/><animate attributeName="y" values="46;32;46" dur="2.4s" begin=".6s" repeatCount="3" fill="freeze"/></rect>'+
  '<path d="M354 126 V76" fill="none" stroke="'+M+'" stroke-width="4" stroke-linecap="round" stroke-dasharray="1 10"><animate attributeName="stroke-dashoffset" from="0" to="22" dur="1.2s" repeatCount="3" fill="freeze"/></path>'+
  '<g opacity="0"><circle r="6" fill="#ffd966" stroke="#f0b429" stroke-width="2"/><animateMotion dur="2s" repeatCount="3" fill="freeze" path="M354 126 V76"/><animate attributeName="opacity" dur="2s" repeatCount="3" fill="freeze" values="0;1;1;0" keyTimes="0;.15;.8;1"/></g>'+
  '<rect x="222" y="176" width="166" height="14" rx="7" fill="'+B+'"/><circle cx="234" cy="183" r="5" fill="'+L+'"/><circle cx="260" cy="183" r="5" fill="'+L+'"/><circle cx="286" cy="183" r="5" fill="'+L+'"/><circle cx="312" cy="183" r="5" fill="'+L+'"/><circle cx="338" cy="183" r="5" fill="'+L+'"/><circle cx="364" cy="183" r="5" fill="'+L+'"/>'+
  '<g opacity="0"><rect x="226" y="154" width="22" height="22" rx="3" fill="#e8b96a" stroke="#b9822b" stroke-width="2.5"/><rect x="234" y="154" width="6" height="22" fill="#fff" opacity=".7"/><animateTransform attributeName="transform" type="translate" values="0 0;116 0" dur="3.6s" repeatCount="3" fill="freeze"/><animate attributeName="opacity" dur="3.6s" repeatCount="3" fill="freeze" values="0;1;1;0" keyTimes="0;.08;.9;1"/></g>'+
  '<g opacity="0"><rect x="226" y="154" width="22" height="22" rx="3" fill="#e8b96a" stroke="#b9822b" stroke-width="2.5"/><rect x="234" y="154" width="6" height="22" fill="#fff" opacity=".7"/><animateTransform attributeName="transform" type="translate" values="0 0;116 0" dur="3.6s" begin="1.8s" repeatCount="3" fill="freeze"/><animate attributeName="opacity" dur="3.6s" begin="1.8s" repeatCount="3" fill="freeze" values="0;1;1;0" keyTimes="0;.08;.9;1"/></g>'+
  '<rect x="294" y="168" width="28" height="9" rx="3" fill="'+M+'"/><g><line x1="308" y1="168" x2="308" y2="130" stroke="'+L+'" stroke-width="8" stroke-linecap="round"/><circle cx="308" cy="128" r="7" fill="#ffd966" stroke="#f0b429" stroke-width="2.5"/><animateTransform attributeName="transform" type="rotate" values="-20 308 168;22 308 168;-20 308 168" dur="3.6s" repeatCount="3" fill="freeze"/></g>'+
  '</svg>',
 'pic-smartfactory2.jpg': '<svg viewBox="0 0 400 220" xmlns="http://www.w3.org/2000/svg"><ellipse cx="200" cy="208" rx="184" ry="8" fill="'+L+'" opacity=".5"/>'+
  '<g><path d="M96 58 a18 18 0 0 1 8 -34 a24 24 0 0 1 44 -4 a20 20 0 0 1 24 26 a16 16 0 0 1 -6 12 Z" fill="#fff" stroke="'+B+'" stroke-width="4" stroke-linejoin="round"/><path d="M122 46 h34 M122 34 h22" stroke="'+M+'" stroke-width="5" stroke-linecap="round"/><animateTransform attributeName="transform" type="translate" values="0 0;0 -3;0 0" dur="3s" repeatCount="3" fill="freeze"/></g>'+
  '<path d="M104 66 Q96 100 90 112" fill="none" stroke="'+M+'" stroke-width="4" stroke-linecap="round" stroke-dasharray="1 10"><animate attributeName="stroke-dashoffset" from="0" to="22" dur="1.2s" repeatCount="3" fill="freeze"/></path><path d="M156 62 Q250 70 316 118" fill="none" stroke="'+M+'" stroke-width="4" stroke-linecap="round" stroke-dasharray="1 10"><animate attributeName="stroke-dashoffset" from="0" to="-22" dur="1.2s" repeatCount="3" fill="freeze"/></path>'+
  '<g opacity="0"><circle r="6" fill="#ffd966" stroke="#f0b429" stroke-width="2"/><animateMotion dur="2.4s" repeatCount="3" fill="freeze" path="M156 62 Q250 70 316 118"/><animate attributeName="opacity" dur="2.4s" repeatCount="3" fill="freeze" values="0;1;1;0" keyTimes="0;.15;.8;1"/></g><g opacity="0"><circle r="6" fill="#5fb34a" stroke="#3f8a2f" stroke-width="2"/><animateMotion dur="2.4s" begin="1.2s" repeatCount="3" fill="freeze" path="M90 112 Q96 100 104 66"/><animate attributeName="opacity" dur="2.4s" begin="1.2s" repeatCount="3" fill="freeze" values="0;1;1;0" keyTimes="0;.15;.8;1"/></g>'+
  '<rect x="30" y="112" width="132" height="82" rx="8" fill="#fff" stroke="'+B+'" stroke-width="5"/><rect x="42" y="124" width="108" height="50" rx="4" fill="'+L+'"/>'+
  '<polyline points="48,164 70,146 90,156 114,134 142,140" fill="none" stroke="'+B+'" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="130" stroke-dashoffset="130"><animate attributeName="stroke-dashoffset" values="130;0;0;130" keyTimes="0;.5;.85;1" dur="4s" repeatCount="3" fill="freeze"/></polyline><circle r="5" fill="#ffd966" stroke="#f0b429" stroke-width="2" opacity="0"><animateMotion dur="4s" repeatCount="3" fill="freeze" keyPoints="0;1;1" keyTimes="0;.5;1" calcMode="linear" path="M48 164 L70 146 L90 156 L114 134 L142 140"/><animate attributeName="opacity" values="1;1;0;0" keyTimes="0;.5;.55;1" dur="4s" repeatCount="3" fill="freeze"/></circle>'+
  '<rect x="82" y="194" width="28" height="6" fill="'+M+'"/><rect x="66" y="198" width="60" height="7" rx="3.5" fill="'+B+'"/>'+
  '<rect x="262" y="182" width="120" height="14" rx="5" fill="'+B+'"/><rect x="292" y="168" width="60" height="14" rx="4" fill="'+M+'"/>'+
  '<g><line x1="322" y1="168" x2="322" y2="118" stroke="'+L+'" stroke-width="10" stroke-linecap="round"/><circle cx="322" cy="118" r="9" fill="#ffd966" stroke="#f0b429" stroke-width="3"/><g><line x1="322" y1="118" x2="364" y2="96" stroke="'+L+'" stroke-width="9" stroke-linecap="round"/><rect x="360" y="92" width="14" height="22" rx="3" fill="#ffd966" stroke="#f0b429" stroke-width="2.5"/><animateTransform attributeName="transform" type="rotate" values="0 322 118;-26 322 118;0 322 118" dur="3.6s" repeatCount="3" fill="freeze"/></g><animateTransform attributeName="transform" type="rotate" values="-8 322 168;10 322 168;-8 322 168" dur="3.6s" repeatCount="3" fill="freeze"/></g>'+
  '<circle cx="322" cy="60" r="8" fill="none" stroke="#5fb34a" stroke-width="3" opacity="0"><animate attributeName="r" values="8;30" dur="2.4s" repeatCount="3" fill="freeze"/><animate attributeName="opacity" values=".9;0" dur="2.4s" repeatCount="3" fill="freeze"/></circle><circle cx="322" cy="60" r="8" fill="none" stroke="#5fb34a" stroke-width="3" opacity="0"><animate attributeName="r" values="8;30" dur="2.4s" begin="1.2s" repeatCount="3" fill="freeze"/><animate attributeName="opacity" values=".9;0" dur="2.4s" begin="1.2s" repeatCount="3" fill="freeze"/></circle><circle cx="322" cy="60" r="6" fill="#5fb34a"/>'+
  '</svg>',
 'pic-training.jpg': '<svg viewBox="0 0 400 220" xmlns="http://www.w3.org/2000/svg"><ellipse cx="200" cy="208" rx="184" ry="8" fill="'+L+'" opacity=".5"/>'+
  '<rect x="28" y="24" width="206" height="134" rx="12" fill="#fff" stroke="'+B+'" stroke-width="5"/><rect x="120" y="158" width="22" height="18" fill="'+M+'"/><rect x="92" y="174" width="78" height="9" rx="4" fill="'+M+'"/>'+
  '<rect x="54" y="108" width="30" height="32" rx="4" fill="'+M+'" opacity="0"><animate attributeName="opacity" values="0;1;1" keyTimes="0;.2;1" dur="3s" repeatCount="3" fill="freeze"/><animate attributeName="height" values="0;32;32" keyTimes="0;.4;1" dur="3s" repeatCount="3" fill="freeze"/><animate attributeName="y" values="140;108;108" keyTimes="0;.4;1" dur="3s" repeatCount="3" fill="freeze"/></rect>'+
  '<rect x="100" y="86" width="30" height="54" rx="4" fill="'+M+'" opacity="0"><animate attributeName="opacity" values="0;0;1;1" keyTimes="0;.2;.35;1" dur="3s" repeatCount="3" fill="freeze"/><animate attributeName="height" values="0;0;54;54" keyTimes="0;.2;.6;1" dur="3s" repeatCount="3" fill="freeze"/><animate attributeName="y" values="140;140;86;86" keyTimes="0;.2;.6;1" dur="3s" repeatCount="3" fill="freeze"/></rect>'+
  '<rect x="146" y="60" width="30" height="80" rx="4" fill="'+B+'" opacity="0"><animate attributeName="opacity" values="0;0;1;1" keyTimes="0;.4;.55;1" dur="3s" repeatCount="3" fill="freeze"/><animate attributeName="height" values="0;0;80;80" keyTimes="0;.4;.8;1" dur="3s" repeatCount="3" fill="freeze"/><animate attributeName="y" values="140;140;60;60" keyTimes="0;.4;.8;1" dur="3s" repeatCount="3" fill="freeze"/></rect>'+
  '<g opacity="0"><circle cx="204" cy="52" r="15" fill="#ffd966" stroke="#f0b429" stroke-width="3"/><path d="M197 52 l5 6 l10 -12" fill="none" stroke="'+N+'" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><animate attributeName="opacity" values="0;0;1;1" keyTimes="0;.7;.85;1" dur="3s" repeatCount="3" fill="freeze"/></g>'+
  '<rect x="262" y="182" width="116" height="16" rx="3" fill="'+M+'"/><rect x="270" y="166" width="104" height="16" rx="3" fill="'+B+'"/><rect x="258" y="150" width="112" height="16" rx="3" fill="'+G+'"/>'+
  '<g><path d="M278 96 v18 c0 12 64 12 64 0 v-18 l-32 14 Z" fill="'+B+'"/><polygon points="250,86 310,60 370,86 310,112" fill="'+N+'" stroke="'+B+'" stroke-width="4" stroke-linejoin="round"/><line x1="366" y1="87" x2="366" y2="122" stroke="#f0b429" stroke-width="4" stroke-linecap="round"/><circle cx="366" cy="126" r="6" fill="#ffd966" stroke="#f0b429" stroke-width="2"/><animateTransform attributeName="transform" type="translate" values="0 0;0 -6;0 0" dur="2.4s" repeatCount="3" fill="freeze"/></g></svg>',
 'pic-esg.jpg': '<svg viewBox="0 0 400 220" xmlns="http://www.w3.org/2000/svg"><ellipse cx="200" cy="208" rx="184" ry="8" fill="'+L+'" opacity=".5"/>'+
  '<rect x="24" y="30" width="112" height="152" rx="10" fill="#fff" stroke="'+B+'" stroke-width="5"/><rect x="56" y="22" width="48" height="16" rx="6" fill="'+M+'" stroke="'+B+'" stroke-width="3"/>'+
  '<rect x="64" y="64" width="56" height="8" rx="4" fill="'+L+'"/><rect x="64" y="100" width="56" height="8" rx="4" fill="'+L+'"/><rect x="64" y="136" width="56" height="8" rx="4" fill="'+L+'"/>'+
  '<rect x="40" y="58" width="18" height="18" rx="4" fill="none" stroke="'+M+'" stroke-width="3"/><rect x="40" y="94" width="18" height="18" rx="4" fill="none" stroke="'+M+'" stroke-width="3"/><rect x="40" y="130" width="18" height="18" rx="4" fill="none" stroke="'+M+'" stroke-width="3"/>'+
  '<path d="M43 68 l5 6 l9 -12" fill="none" stroke="#5fb34a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" opacity="0"><animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.1;.9;1" dur="4.5s" repeatCount="3" fill="freeze"/></path><path d="M43 104 l5 6 l9 -12" fill="none" stroke="#5fb34a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" opacity="0"><animate attributeName="opacity" values="0;0;1;1;0" keyTimes="0;.25;.35;.9;1" dur="4.5s" repeatCount="3" fill="freeze"/></path><path d="M43 140 l5 6 l9 -12" fill="none" stroke="#5fb34a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" opacity="0"><animate attributeName="opacity" values="0;0;1;1;0" keyTimes="0;.5;.6;.9;1" dur="4.5s" repeatCount="3" fill="freeze"/></path>'+
  '<circle cx="236" cy="100" r="64" fill="#fff" stroke="'+B+'" stroke-width="5"/><circle cx="236" cy="100" r="64" fill="none" stroke="#5fb34a" stroke-width="5" opacity="0"><animate attributeName="r" values="64;84" dur="3s" repeatCount="3" fill="freeze"/><animate attributeName="opacity" values=".7;0" dur="3s" repeatCount="3" fill="freeze"/></circle>'+
  '<path d="M200 100 Q206 62 252 56 Q274 54 278 54 Q280 98 244 120 Q220 132 200 100 Z" fill="#5fb34a" stroke="#3f8a2f" stroke-width="3" stroke-linejoin="round"/><path d="M204 118 Q232 96 266 66" fill="none" stroke="#e8f6e2" stroke-width="3.5" stroke-linecap="round"/>'+
  '<g><circle cx="236" cy="100" r="76" fill="none" stroke="'+M+'" stroke-width="3" stroke-dasharray="2 12" stroke-linecap="round"/><circle cx="236" cy="24" r="7" fill="#ffd966" stroke="#f0b429" stroke-width="2.5"/><animateTransform attributeName="transform" type="rotate" from="0 236 100" to="360 236 100" dur="10s" repeatCount="3" fill="freeze"/></g>'+
  '<g><path d="M308 140 L338 150 V170 Q338 190 308 200 Q278 190 278 170 V150 Z" fill="#fff" stroke="'+G+'" stroke-width="5" stroke-linejoin="round" transform="translate(52 -34) scale(.9)"/><path d="M296 172 l9 9 l17 -19" fill="none" stroke="'+G+'" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" transform="translate(52 -34) scale(.9)"/><animateTransform attributeName="transform" type="translate" values="0 0;0 -4;0 0" dur="2.4s" repeatCount="3" fill="freeze"/></g>'+
  '<g><path d="M326 70 Q326 40 356 40 Q386 40 386 70 Z" fill="#ffd966" stroke="#f0b429" stroke-width="4" stroke-linejoin="round"/><rect x="318" y="68" width="76" height="9" rx="4.5" fill="#f0b429"/><rect x="350" y="40" width="12" height="28" fill="#f0b429" opacity=".5"/><animateTransform attributeName="transform" type="translate" values="0 0;0 3;0 0" dur="2s" repeatCount="3" fill="freeze"/></g>'+
  '</svg>'
    };
  }
  var ILLS = illSvgs();
  function picFor(title) { for (var i = 0; i < PICS.length; i++) if (PICS[i][0].test(title)) return PICS[i]; return null; }
  // 양방향 소통채널 일러스트: 편지와 종이비행기가 협력사로 계속 날아가는 반복 애니메이션(SVG)
  var NL_PATH = 'M424 134 Q789 -18 1154 143';      // 삼성SDI → 협력사 (위쪽 곡선)
  var NL_BACK = 'M1154 164 Q789 316 424 152';      // 협력사 → 삼성SDI (아래쪽 곡선)
  function nlSvg(alt) {
    var env = function (b, path, fill, stroke) { return '<g opacity="0"><g transform="translate(-19 -13)"><rect width="38" height="26" rx="4" fill="' + fill + '"/><path d="M2 3 L19 15 L36 3" fill="none" stroke="' + stroke + '" stroke-width="2.4" stroke-linejoin="round"/></g>' +
      '<animateMotion dur="6.5s" begin="' + b + '" repeatCount="3" fill="freeze" path="' + path + '"/>' +
      '<animate attributeName="opacity" dur="6.5s" begin="' + b + '" repeatCount="3" fill="freeze" values="0;1;1;0" keyTimes="0;.1;.88;1"/></g>'; };
    var go = function (b) { return env(b, NL_PATH, '#e6f0ff', '#4a86c9'); }, back = function (b) { return env(b, NL_BACK, '#fff1dc', '#d9892b'); };
    var arrow = function (path, x, y, rot, col) { return '<polygon points="0,-9 16,0 0,9" fill="' + col + '" transform="translate(' + x + ' ' + y + ') rotate(' + rot + ')"/>'; };
    return '<svg class="nl" viewBox="0 0 1600 300" preserveAspectRatio="xMidYMid slice" role="img" aria-label="' + alt + '">' +
      '<image href="images/pic-newsletter.jpg" width="1600" height="300" style="filter:hue-rotate(190deg) saturate(1.4)"/>' +
      '<defs><filter id="nlglow" x="-30%" y="-60%" width="160%" height="220%"><feGaussianBlur stdDeviation="11"/></filter>' +
      '<linearGradient id="nlsweep" gradientUnits="userSpaceOnUse" x1="150" y1="0" x2="390" y2="0"><stop offset="0" stop-color="#eaf2ff"/><stop offset=".38" stop-color="#eaf2ff"/><stop offset=".5" stop-color="#fff3b0"/><stop offset=".62" stop-color="#eaf2ff"/><stop offset="1" stop-color="#eaf2ff"/>' +
      '<animateTransform attributeName="gradientTransform" type="translate" from="-260 0" to="260 0" dur="7s" repeatCount="3" fill="freeze"/></linearGradient></defs>' +
      '<text x="270" y="168" text-anchor="middle" font-size="58" font-weight="800" fill="#fff3b0" stroke="#fff3b0" stroke-width="9" stroke-linejoin="round" filter="url(#nlglow)" opacity=".2" style="font-family:inherit;letter-spacing:-1px">삼성SDI<animate attributeName="opacity" values=".2;1;.2" dur="7s" repeatCount="3" fill="freeze"/></text>' +
      '<text x="270" y="168" text-anchor="middle" font-size="58" font-weight="800" fill="url(#nlsweep)" style="font-family:inherit;letter-spacing:-1px">삼성SDI</text>' +
      '<path d="' + NL_PATH + '" fill="none" stroke="#4fa3ff" stroke-width="3.6" stroke-linecap="round" stroke-dasharray="1 13" opacity=".75"><animate attributeName="stroke-dashoffset" from="0" to="-28" dur="1.6s" repeatCount="3" fill="freeze"/></path>' +
      '<path d="' + NL_BACK + '" fill="none" stroke="#ffb45c" stroke-width="3.6" stroke-linecap="round" stroke-dasharray="1 13" opacity=".8"><animate attributeName="stroke-dashoffset" from="0" to="-28" dur="1.6s" repeatCount="3" fill="freeze"/></path>' +
      arrow(NL_PATH, 1154, 143, 24, '#4fa3ff') + arrow(NL_BACK, 424, 152, 204, '#ffb45c') +
      go('0s') + go('-2.2s') + go('-4.3s') + back('-1.1s') + back('-3.3s') + back('-5.4s') +
      '<g opacity="0"><polygon points="26,0 -18,-13 -8,0 -18,13" fill="#a9d4ff"/><polygon points="-8,0 -18,13 -2,7" fill="#4a86c9"/>' +
      '<animateMotion dur="6.5s" begin="-1.1s" repeatCount="3" fill="freeze" rotate="auto" path="' + NL_PATH + '"/>' +
      '<animate attributeName="opacity" dur="6.5s" begin="-1.1s" repeatCount="3" fill="freeze" values="0;1;1;0" keyTimes="0;.1;.88;1"/></g>' +
      '<g opacity="0"><polygon points="26,0 -18,-13 -8,0 -18,13" fill="#ffd9a3"/><polygon points="-8,0 -18,13 -2,7" fill="#d9892b"/>' +
      '<animateMotion dur="6.5s" begin="-4.3s" repeatCount="3" fill="freeze" rotate="auto" path="' + NL_BACK + '"/>' +
      '<animate attributeName="opacity" dur="6.5s" begin="-4.3s" repeatCount="3" fill="freeze" values="0;1;1;0" keyTimes="0;.1;.88;1"/></g>' +
      '</svg>';  }  function addAside(el, title) {
    var pic = picFor(title); if (!pic) return false;
    var pn = $('.panels', el); if (el._parts.some(function (p) { return p.t === 'raw'; })) return false;
    var oldCls = pn.className;
    pn.className = 'panels withpic';
    var fig = document.createElement('figure'); fig.className = 'aside'; if (ILLS[pic[1]]) fig.className = 'aside ill'; fig.innerHTML = pic[1] === 'pic-newsletter.jpg' ? nlSvg(pic[2]) : ILLS[pic[1]] ? ILLS[pic[1]].replace('<svg ', '<svg class="il" role="img" aria-label="' + pic[2] + '" ') : '<img src="images/' + pic[1] + '" alt="' + pic[2] + '" style="object-position:' + pic[3] + '">';
    fig.style.gridRow = '1 / span ' + $$('.panel', pn).length;   // 박스가 여러 개여도 사진이 전체 높이를 차지하도록
    pn.appendChild(fig);
    if (overflows(el) || fillOf(el) < 50) {
      fig.style.gridRow = '';
      // 옆에 못 붙이면 박스 아래에 가로로 긴 사진 띠로 붙인다(남는 높이만큼)
      pn.className = oldCls; fig.className = 'aside wide';
      var used = fillOf(el) / 100 * pn.clientHeight, room = pn.clientHeight - used - 32;
      if (room < 190) { pn.removeChild(fig); return false; }
      fig.style.height = Math.min(room, 360) + 'px'; fig.firstChild.style.objectPosition = pic[1] === 'pic-network.jpg' ? '50% 24%' : '50% 40%';
      if (overflows(el)) { pn.removeChild(fig); return false; }
    }
    return true;
  }
  function discard(el) { if (el && el.parentNode) el.parentNode.removeChild(el); }
  function splitPanel(p) {   // 목록이 너무 길면 반으로 나눈다
    if (p.steps) return null;   // 번호 단계 박스는 쪼개지 않는다
    var items = p.items;
    if (!items && p.html) {
      var d = parse(p.html), lis = $$('li', d);
      if (lis.length > 1 && d.children.length === 1 && d.children[0].tagName === 'UL') items = lis.map(function (l) { return l.innerHTML; });
    }
    if (!items || items.length < 2) return null;
    var m = Math.ceil(items.length / 2);
    return [{ t: 'box', title: p.title, items: items.slice(0, m) }, { t: 'box', title: p.title, items: items.slice(m) }];
  }

  function buildCard(card, secId, secName) {
    var h = card.head, parts = card.parts;
    var desc = parts.filter(function (p) { return p.t === 'desc'; });
    var tags = parts.filter(function (p) { return p.t === 'tags'; })[0];
    var rest = [];
    parts.forEach(function (p) {
      if (p.t !== 'box' && p.t !== 'raw') return;
      var last = rest[rest.length - 1];
      if (p.t === 'raw' && last && last.t === 'raw') last.html += p.html;   // 사진과 그 설명은 한 칸으로 합친다
      else rest.push(p.t === 'raw' ? { t: 'raw', html: p.html } : p);
    });
    var keys = h.title.split('/').map(norm).filter(Boolean);

    // 개요 장 (noOverview 카드는 건너뛴다)
    if (!card.noOverview) {
    var agenda = rest.filter(function (p) { return p.t === 'box' && p.title; }).map(function (p) { return p.title.replace(/\s*\(.*$/, ''); }).filter(function (v, i, a) { return v && a.indexOf(v) === i; }).slice(0, 4);   // 이 카드의 상세 박스 제목들
    var ov = newSlide(h.key ? '' : 'nokey', secName, h.title);
    var allTier = tags && tags.tags.length;   // "1차 · 2차" 처럼 의미가 불분명한 칩에는 "지원 대상" 라벨을 붙인다
    var tagHtml = tags ? '<div class="ptags">' + (allTier ? '<span class="ptags-l">지원 대상</span>' : '') + tags.tags.map(function (t) {
        var m = /^(.+?) \((.{12,})\)$/.exec(t.text);   // "1차 (긴 설명)" 은 태그 + 대상 설명 두 줄로 나눈다
        return m ? '<span class="tag">' + m[1] + '</span><span class="tag-d">' + fx(m[2]) + '</span>' : '<span class="tag">' + fx(t.text) + '</span>';
      }).join('') + '</div>' : '';
    var right = (h.key ? '<div class="key ' + (h.key.v.length > 14 ? 'k3' : h.key.v.length > 7 ? 'k2' : '') + '"><b>' + h.key.v + '</b><span>' + fx(h.key.l) + '</span></div>' : '') + tagHtml;
    body(ov).innerHTML = '<div class="ov"><div class="ov-l"><div class="ov-head"><div class="ov-ico">' + h.icon + '</div><div><h2>' + ttlHtml(h.title) + '</h2></div></div>' +
      (h.sub ? '<div class="ov-sub">' + h.sub + '</div>' : '') + desc.map(function (d) { return '<p class="ov-desc">' + fx(d.html) + '</p>'; }).join('') +
      '</div>' +
      '<div class="ov-r">' + right + '</div><div class="ov-wm" aria-hidden="true">' + h.icon + '</div></div>';
    push(ov, { sec: secName, secId: secId, kind: 'card', keys: keys });
    }

    // 상세 장: 박스를 차례로 담고, 넘치면 새 장으로 넘긴다
    var made = [], cur = [];
    function flush() {
      if (!cur.length) return;
      var el = buildDetail(card, secName, cur, ''); fitDetail(el);
      made.push(el); cur = [];
    }
    rest.forEach(function (p) {
      var cand = cur.concat([p]), t = trial(card, secName, cand);
      discard(t.el);
      if (t.ok) { cur = cand; return; }
      flush();
      var alone = trial(card, secName, [p]); discard(alone.el);
      if (alone.ok) { cur = [p]; return; }
      var sp = splitPanel(p);
      if (sp) { sp.forEach(function (q) { cur = [q]; flush(); }); return; }
      cur = [p]; flush();       // 더 나눌 수 없으면 그대로 두고 아래에서 표시
    });
    flush();
    // 휑한 장은 이웃 장과 합친다(합쳐서 한 장에 들어갈 때만)
    for (var guard = 0; guard < 8; guard++) {
      var did = false;
      for (var mi = 0; mi < made.length - 1; mi++) {
        if (fillOf(made[mi]) >= 62 && fillOf(made[mi + 1]) >= 62) continue;
        var tm = trial(card, secName, made[mi]._parts.concat(made[mi + 1]._parts), true);
        if (tm.ok && textLen(tm.el) <= MERGE_MAX) { discard(made[mi]); discard(made[mi + 1]); made.splice(mi, 2, tm.el); did = true; break; }
        discard(tm.el);
      }
      if (!did) break;
    }
    // onePage 카드: 모든 박스를 한 장에 담는다(윗줄 2열, 표·절차는 전체 폭). 안 들어가면 기존 나눔을 그대로 둔다
    if (card.onePage && rest.length > 1) {
      var op = buildDetail(card, secName, rest.filter(function (q) { return !isWide(q); }).concat(rest.filter(isWide)), '');
      op.classList.add('compact', 'onepage'); op._layout(2);
      $$('.panels .panel', op).forEach(function (pp) { if (pp.querySelector('table, .hflow')) pp.style.gridColumn = '1 / -1'; });
      if (!overflows(op)) { made.forEach(discard); made = [op]; } else discard(op);
    }
    // 그래도 남는 여백은 주제 사진으로 채운다
    // 상생형 스마트공장: 지원금액 박스 오른쪽 빈 공간에 일러스트(박스 높이는 그대로 → 쪽 나눔에 영향 없음)
    var FILLS = /스마트공장/.test(h.title) ? [null, ['pic-smartfactory2.jpg', '스마트공장 도입: 클라우드로 연결된 설비와 로봇(일러스트)']] : /^ESG 컨설팅$/.test(h.title) ? [null, ['pic-esg.jpg', 'ESG 컨설팅: 환경·안전 점검(일러스트)']] : null;
    if (FILLS) made.forEach(function (el) {
      $$('.panels .panel', el).forEach(function (pp, k) {
        if (!FILLS[k]) { pp.classList.add('sfbig'); return; } if (pp.querySelector('.sfill')) return;
        var f = document.createElement('figure'); f.className = 'sfill';
        f.innerHTML = ILLS[FILLS[k][0]].replace('<svg ', '<svg class="il" role="img" aria-label="' + FILLS[k][1] + '" ');
        pp.classList.add('hasfill'); pp.appendChild(f);
      });
    });
    made.forEach(function (el) {
      if (/기술분쟁/.test(h.title)) {   // 기술분쟁 소송보험: 글 박스는 왼쪽, 일러스트는 오른쪽(맨 아래 이용 절차는 전체 폭)
        var pn0 = $('.panels', el), ps0 = $$('.panel', pn0), pic0 = picFor(h.title);
        if (pic0 && ILLS[pic0[1]] && ps0.length >= 2) {
          var oc = pn0.className; pn0.className = 'panels withpic';
          var fg = document.createElement('figure'); fg.className = 'aside ill';
          fg.innerHTML = ILLS[pic0[1]].replace('<svg ', '<svg class="il" role="img" aria-label="' + pic0[2] + '" ');
          var wide0 = ps0.filter(function (p) { return p.querySelector('.hflow'); })[0];
          if (wide0) { wide0.style.gridColumn = '1 / -1'; fg.style.gridRow = '1 / span ' + (ps0.length - 1); } else fg.style.gridRow = '1 / span ' + ps0.length;
          pn0.appendChild(fg);
          if (overflows(el)) { pn0.removeChild(fg); pn0.className = oc; if (wide0) wide0.style.gridColumn = ''; }
        }
      } else if (/혁신테마/.test(h.title)) {   // 컨설팅 일정 박스의 아래 빈 공간에 일러스트
        var sp = $$('.panel', el).filter(function (q) { return /컨설팅 일정/.test(q.textContent.slice(0, 20)); })[0];
        if (sp && ILLS['pic-consult.jpg']) {
          var fc = document.createElement('figure'); fc.className = 'sfill inpanel';
          fc.innerHTML = ILLS['pic-consult.jpg'].replace('<svg ', '<svg class="il" role="img" aria-label="혁신테마 컨설팅 일정 일러스트" ');
          sp.appendChild(fc);
          if (overflows(el)) sp.removeChild(fc);
        }
      } else if (/상생협력펀드|성과공유제도|나이스윙크/.test(h.title)) {   // 상생협력펀드: 쪽마다 첫 박스는 왼쪽, 일러스트는 오른쪽, 표·절차는 아래 전체 폭
        var pn1 = $('.panels', el), ps1 = $$('.panel', pn1), key1 = /나이스윙크/.test(h.title) ? 'pic-nicewink.jpg' : /성과공유제도/.test(h.title) ? 'pic-share.jpg' : made.indexOf(el) === 0 ? 'pic-fund.jpg' : 'pic-fund2.jpg';
        if (ILLS[key1] && ps1.length >= 2 && !isWide(el._parts[0])) {
          var oc1 = pn1.className; pn1.className = 'panels withpic';
          var fg1 = document.createElement('figure'); fg1.className = 'aside ill'; fg1.style.gridRow = '1';
          fg1.innerHTML = ILLS[key1].replace('<svg ', '<svg class="il" role="img" aria-label="'+h.title+' 일러스트" ');
          ps1.slice(1).forEach(function (q) { q.style.gridColumn = '1 / -1'; });
          pn1.appendChild(fg1);
          if (overflows(el)) { pn1.removeChild(fg1); pn1.className = oc1; ps1.forEach(function (q) { q.style.gridColumn = ''; }); }
        }
      } else if (/경영테마/.test(h.title)) {   // 컨설팅 분야 박스의 아래 빈 공간에 일러스트
        var sm = $$('.panel', el).filter(function (q) { return /컨설팅 분야/.test(q.textContent.slice(0, 20)); })[0];
        if (sm && ILLS['pic-mgmt.jpg'] && !sm.querySelector('.sfill')) {
          var fm = document.createElement('figure'); fm.className = 'sfill inpanel';
          fm.innerHTML = ILLS['pic-mgmt.jpg'].replace('<svg ', '<svg class="il" role="img" aria-label="경영테마 컨설팅 일러스트" ');
          fm.style.minHeight = '150px';
          sm.appendChild(fm);
          if (overflows(el)) sm.removeChild(fm);
        }
      } else if (/기술자료 임치/.test(h.title)) {   // 지원 내용 박스의 아래 빈 공간에 일러스트
        var st = $$('.panel', el).filter(function (q) { return /지원 내용/.test(q.textContent.slice(0, 20)); })[0];
        if (st && ILLS['pic-tech.jpg'] && !st.querySelector('.sfill')) {
          var ftc = document.createElement('figure'); ftc.className = 'sfill inpanel';
          ftc.innerHTML = ILLS['pic-tech.jpg'].replace('<svg ', '<svg class="il" role="img" aria-label="기술자료 임치제도 일러스트" ');
          ftc.style.minHeight = '150px';
          st.appendChild(ftc);
          if (overflows(el)) st.removeChild(ftc);
        }
      } else if (/^A-DAY$/.test(h.title)) {   // A-DAY: 번호 단계 박스는 왼쪽, 일러스트는 오른쪽
        var pa = $('.panels', el), pica = picFor(h.title);
        if (pica && ILLS[pica[1]] && !$('.aside', el)) {
          var oca = pa.className; pa.className = 'panels withpic';
          var fa = document.createElement('figure'); fa.className = 'aside ill'; fa.style.gridRow = '1';
          fa.innerHTML = ILLS[pica[1]].replace('<svg ', '<svg class="il" role="img" aria-label="' + pica[2] + '" ');
          pa.appendChild(fa);
          if (overflows(el)) { pa.removeChild(fa); pa.className = oca; }
        }
      } else if (/협력사 교육프로그램/.test(h.title)) {   // 이용 절차 박스의 오른쪽 빈 공간에 교육 일러스트
        var tp = $$('.panel', el).filter(function (q) { return q.querySelector('.vsteps'); })[0];
        if (tp && ILLS['pic-training.jpg'] && !$('.aside.ill', el)) {   // 글 박스는 왼쪽, 일러스트는 오른쪽 별도 박스
          var pnt = $('.panels', el), oct = pnt.className; pnt.className = 'panels withpic';
          var ft = document.createElement('figure'); ft.className = 'aside ill'; ft.style.gridRow = '1';
          ft.innerHTML = ILLS['pic-training.jpg'].replace('<svg ', '<svg class="il" role="img" aria-label="교육 훈련: 성장 그래프와 학사모(일러스트)" ');
          pnt.appendChild(ft);
          if (overflows(el)) { pnt.removeChild(ft); pnt.className = oct; }
        }
      } else if (fillOf(el) < 62) addAside(el, h.title);
    });
    // 여전히 여백이 큰 장은 박스를 세로로 키우고 글자를 조금 키워 화면을 채운다(넘치면 되돌림)
    made.forEach(function (el) {
      var pn = $('.panels', el);
      if (el.classList.contains('compact') || el._parts.some(isWide) || fillOf(el) >= 78) return;
      pn.classList.add('roomy');
      if (overflows(el)) { pn.classList.remove('roomy'); return; }
      var ok = 36;
      [40, 44, 48].forEach(function (f) {   // 들어가는 만큼 글자를 키운다
        pn.style.setProperty('--rf', f + 'px');
        if (overflows(el) || !stretchedFull(pn, 0)) pn.style.setProperty('--rf', ok + 'px'); else ok = f;
      });
      pn.style.setProperty('--rf', ok + 'px');
      if ($$('.panel', pn).length > 1 && !stretchedFull(pn, .5)) { pn.classList.remove('roomy'); pn.style.removeProperty('--rf'); }   // 박스 안이 너무 비면 원래대로
    });
    /* 박스를 키우지 못한 장은 여백이 아래로 몰리지 않게, 제목+박스 묶음을 세로 가운데로 내린다(쪽 나눔이 끝난 뒤에 적용하므로 쪽 수는 그대로) */
    made.forEach(function (el) {
      var pn = $('.panels', el);
      if (!pn || pn.classList.contains('roomy') || pn.querySelector('.aside') || el._parts.some(function (p) { return p.t === 'raw' || (p.html && /tbl|<table|photo-grid|<img/.test(p.html)); })) return;
      var free = pn.clientHeight - fillOf(el) / 100 * pn.clientHeight;
      /* 2026-12-17: 제목·박스의 위치(Y)를 쪽마다 같게 고정 — 세로 가운데 내림 제거. 남는 여백은 일러스트/박스 확대로 채운다 */
    });
    /* 박스 묶음이 본문 아래 끝까지 닿도록 남는 높이를 박스에 나눠 준다(쪽 나눔이 끝난 뒤 CSS만 바꾸므로 쪽 수는 그대로) */
    made.forEach(function (el) {
      var pn = $('.panels', el);
      if (pn && !pn.classList.contains('roomy') && !el._parts.some(function (p) { return p.t === 'raw' || (p.html && /<img|photo-grid/.test(p.html)); })) pn.classList.add('fillh');
    });
    made.forEach(function (el, i) {
      var cont = made.length > 1 ? ' (' + (i + 1) + '/' + made.length + ')' : '';
      $('.sl-cont', el).textContent = h.title + cont;
      if (overflows(el)) el.setAttribute('data-overflow', '1');
      push(el, { sec: secName, secId: secId, kind: 'detail', keys: keys });
    });
  }

  C.sections.forEach(function (s) {
    var n = SEC_NAME[s.id] || s.id;
    var banner = s.blocks.filter(function (b) { return b.t === 'banner'; })[0];
    var chap = s.blocks.filter(function (b) { return b.t === 'chap'; })[0];
    if (chap) {
      var el = newSlide('s-chap', n, '');
      body(el).innerHTML = '<div class="ch-l"><div class="chnum">' + String(chap.num).replace(/^(\d)$/, '0$1') + '</div><h2>' + chTtl(chap.title) + '</h2>' +
        (banner ? '<div class="bn">' + banner.text + '</div>' : '') + '<div class="desc">' + chap.desc + '</div></div>' +
        '<div class="ch-r"><div class="ch-lab">PROGRAM</div><div class="ctags">' + chap.tags.map(function (t, i) { return '<span class="ctag"><i>' + (i + 1) + '</i><span class="ct-t">' + t + '</span></span>'; }).join('') + '</div></div>';
      push(el, { sec: n, secId: s.id, kind: 'chap' });
    }
    s.blocks.forEach(function (b) { if (b.t === 'group') b.cards.forEach(function (c) { buildCard(c, s.id, n); }); });
  });

  /* 분야 표지의 프로그램 칩 → 해당 카드 개요로 점프 */
  slides.forEach(function (sl) {
    if (sl.kind !== 'chap') return;
    $$('.ctag', sl.el).forEach(function (t) {
      var k = norm($('.ct-t', t).textContent), hit = -1;
      slides.forEach(function (o, j) {
        if (hit < 0 && o.secId === sl.secId && o.kind === 'card' && o.keys.some(function (x) { return x === k || x.indexOf(k) >= 0 || k.indexOf(x) >= 0; })) hit = j;
      });
      if (hit >= 0) t.addEventListener('click', function () { show(hit); });
    });
  });

  /* ───────── 4) 마무리 ───────── */
  (function () {
    var d = parse(S.contact);
    var el = newSlide('s-end', '마무리', '');
    var endH = $('h2', d).innerHTML.replace('여러분의 성장이', '협력사의 성장이 곧').replace(/[.。]?\s*$/, '') + '.';   // 마무리 문구: 마침표 하나로 끝낸다(지원 문구는 뺌)
    body(el).innerHTML = '<h2>' + endH + '</h2><p>' + txt($('p', d)) + '</p><div class="cbox">' + txt($('.cbox', d)) + '</div>';
    push(el, { sec: '마무리', kind: 'end' });
  })();

  /* PDF 저장·인쇄는 화면 순서가 아니라 문서(DOM) 순서로 출력되므로, 슬라이드 순서대로 DOM을 다시 맞춘다 */
  slides.forEach(function (s) { canvas.appendChild(s.el); });
  slides.forEach(function (s, i) { $('.sl-no', s.el).textContent = (i + 1) + ' / ' + slides.length; });

  /* ───────── 화면 맞춤(통째로 확대/축소) ───────── */
  function fit() {
    var w = window.innerWidth, h = window.innerHeight;
    /* 스마트폰을 세로로 든 경우: 화면을 90° 돌려 가로 모드처럼 보여 준다(가능한 기기는 아래에서 가로 고정도 시도) */
    rot = h > w && w < 820;
    document.body.classList.toggle('rot', rot);
    if (rot) {
      var kr = Math.min(h / 1920, w / 1080);
      canvas.style.transform = 'translate(-50%,-50%) rotate(90deg) scale(' + kr + ')';
    } else {
      var k = Math.min(w / 1920, h / 1080);
      canvas.style.transform = 'translate(-50%,-50%) scale(' + k + ')';
    }
  }
  var rot = false;
  window.addEventListener('resize', fit);
  document.addEventListener('fullscreenchange', function () { setTimeout(fit, 60); });
  fit();

  /* ───────── 이동 ───────── */
  var cur = -1, countEl = $('#count'), progEl = $('#progress i');
  function show(i) {
    if (i < 0 || i >= slides.length) return;
    function ttl(s) { var h = s.el.querySelector('.dt-title h2,.ov-head h2,.t-l,h1,h2'); return h ? h.textContent.replace(/\s+/g, ' ').trim() : ''; }
    var prevT = cur >= 0 ? ttl(slides[cur]) : null;   // 제목이 바뀔 때만 후광 효과
    if (cur >= 0) slides[cur].el.classList.remove('on');
    cur = i; slides[i].el.classList.add('on'); slides[i].el.classList.toggle('halo', ttl(slides[i]) !== prevT);
    /* 움직이는 일러스트는 장을 열 때마다 처음부터 3번만 움직이고 멈춘다(집중을 흐리지 않도록) */
    $$('svg', slides[i].el).forEach(function (sv) { try { if (sv.setCurrentTime) { sv.setCurrentTime(0); sv.unpauseAnimations(); } } catch (e) { } });
    countEl.textContent = (i + 1) + ' / ' + slides.length;
    progEl.style.width = ((i + 1) / slides.length * 100) + '%';
    $('#b-prev').disabled = i === 0; $('#b-next').disabled = i === slides.length - 1;
    try { history.replaceState(null, '', '#' + (i + 1)); } catch (e) { }
  }
  function go(d) { show(cur + d); }
  $('#b-prev').addEventListener('click', function () { go(-1); });
  $('#b-next').addEventListener('click', function () { go(1); });
  /* 슬라이드 왼쪽 위 내비게이션(이전·다음·목차) */
  canvas.addEventListener('click', function (e) {
    var b = e.target.closest ? e.target.closest('[data-nav]') : null;
    if (!b) return;
    var k = b.getAttribute('data-nav');
    if (k === 'prev') go(-1); else if (k === 'next') go(1); else toggleGrid();
  });
  /* 슬라이드 빈 곳을 마우스로 클릭하면 다음 쪽(링크·버튼·글자 선택 중에는 제외) */
  canvas.addEventListener('click', function (e) {
    if (e.button !== 0 || e.defaultPrevented) return;
    if (e.target.closest && e.target.closest('a,button,input,select,textarea,label,[data-nav],.dl-btn')) return;
    if (grid.classList.contains('open')) return;
    var sel = window.getSelection && window.getSelection(); if (sel && String(sel).length) return;
    go(1);
  });
  /* 마우스 오른쪽 버튼 = 이전 쪽(메뉴는 띄우지 않음. 링크·입력칸·목차 격자 위에서는 기본 동작) */
  window.addEventListener('contextmenu', function (e) {
    if (grid.classList.contains('open')) return;
    if (e.target.closest && e.target.closest('a,input,textarea,select,#hud,#menu')) return;
    e.preventDefault(); go(-1);
  });
  function toggleFull() {
    if (document.fullscreenElement) document.exitFullscreen();
    else document.documentElement.requestFullscreen && document.documentElement.requestFullscreen();
  }
  $('#b-full').addEventListener('click', toggleFull);

  window.addEventListener('keydown', function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    var k = e.key, ok = true;
    if (k === 'ArrowRight' || k === 'ArrowDown' || k === 'PageDown' || (k === ' ' && !e.shiftKey) || (k === 'Enter' && !e.shiftKey)) go(1);
    else if (k === 'ArrowLeft' || k === 'ArrowUp' || k === 'PageUp' || (k === ' ' && e.shiftKey) || (k === 'Enter' && e.shiftKey)) go(-1);
    else if (k === 'Backspace') go(-1);
    else if (k === 'Home') show(0);
    else if (k === 'End') show(slides.length - 1);
    else if (k === 'f' || k === 'F') toggleFull();
    else ok = false;
    if (ok) e.preventDefault();
  });
  var wl = 0;
  window.addEventListener('wheel', function (e) {
    e.preventDefault();
    var now = Date.now();
    if (now - wl < 450 || Math.abs(e.deltaY) < 4) return;
    wl = now; go(e.deltaY > 0 ? 1 : -1);
  }, { passive: false });
  var tx = null;
  window.addEventListener('touchstart', function (e) { tx = rot ? e.touches[0].clientY : e.touches[0].clientX; }, { passive: true });
  window.addEventListener('touchend', function (e) {
    if (tx === null) return; var dx = (rot ? e.changedTouches[0].clientY : e.changedTouches[0].clientX) - tx; tx = null;   // 돌려 보는 중에는 위로 쓸기 = 다음 장
    if (Math.abs(dx) > 60) go(dx < 0 ? 1 : -1);
  }, { passive: true });

  /* 마우스를 한동안 안 움직이면 조작부·커서 숨김 */
  var idleT;
  function wake() { document.body.classList.remove('idle', 'cursor-hide'); clearTimeout(idleT); idleT = setTimeout(function () { document.body.classList.add('idle', 'cursor-hide'); }, 3000); }
  window.addEventListener('mousemove', wake); wake();
  // 하단 메뉴바: 평소엔 숨기고 마우스를 화면 맨 아래로 내릴 때만 표시
  window.addEventListener('mousemove', function (e) {
    var on = e.clientY > window.innerHeight - 90 || (e.target.closest && e.target.closest('#hud'));
    document.body.classList.toggle('hud-on', !!on);
  });

  var start = parseInt((location.hash || '').slice(1), 10);
  show(start >= 1 && start <= slides.length ? start - 1 : 0);

  /* ───────── 2단계: G 키 썸네일 목차 ───────── */
  var grid = document.createElement('div');
  grid.id = 'grid';
  grid.innerHTML = '<div id="grid-bar"><input id="grid-q" type="search" placeholder="쪽 검색 (제목·내용, / 키)" autocomplete="off"><span id="grid-chips"></span></div><div id="grid-in"></div>';
  document.body.appendChild(grid);
  var gridBuilt = false, gridQ = $('#grid-q');
  /* 검색: 입력한 글자가 들어 있는 쪽만 남기고, 남은 쪽이 없는 분야 제목은 숨긴다 */
  function filterGrid() {
    var q = gridQ.value.replace(/\s+/g, '').toLowerCase(), any = false, cnt = 0, secEl = null, secCnt = 0;
    function endSec() { if (secEl) secEl.style.display = secCnt || !q ? '' : 'none'; }
    $$('#grid-in > *', grid).forEach(function (el) {
      if (el.classList.contains('g-sec')) { endSec(); secEl = el; secCnt = 0; return; }
      var i = +el.getAttribute('data-i'), hit = !q || slides[i].txt.indexOf(q) >= 0;
      el.style.display = hit ? '' : 'none'; if (hit) { secCnt++; cnt++; }
    });
    endSec();
    $('#grid-chips', grid).style.display = q ? 'none' : '';
    var em = $('#grid-empty', grid); if (em) em.style.display = q && !cnt ? 'block' : 'none';
  }
  gridQ.addEventListener('input', filterGrid);
  function buildGrid() {
    var g = $('#grid-in'); g.innerHTML = ''; var last = '', chips = $('#grid-chips');
    chips.innerHTML = '';
    slides.forEach(function (s) { s.txt = (s.el.textContent || '').replace(/\s+/g, '').toLowerCase(); });
    var em = document.createElement('div'); em.id = 'grid-empty'; em.textContent = '검색 결과가 없습니다'; em.style.display = 'none'; g.appendChild(em);
    slides.forEach(function (s, i) {
      if (s.sec !== last) {
        last = s.sec; var h = document.createElement('div'); h.className = 'g-sec'; h.textContent = s.sec; g.appendChild(h);
        var ch = document.createElement('button'); ch.type = 'button'; ch.className = 'g-chip'; ch.textContent = s.sec;
        ch.addEventListener('click', (function (hh) { return function () { grid.scrollTo({ top: hh.offsetTop - 70, behavior: 'smooth' }); }; })(h));
        chips.appendChild(ch);
      }
      var c = document.createElement('button'); c.type = 'button'; c.className = 'g-th'; c.setAttribute('data-i', i);
      var inner = s.el.cloneNode(true); inner.className += ' on'; inner.removeAttribute('data-overflow');
      var box = document.createElement('div'); box.className = 'g-box'; box.appendChild(inner);
      c.appendChild(box);
      var n = document.createElement('span'); n.textContent = (i + 1); c.appendChild(n);
      c.addEventListener('click', function () { toggleGrid(false); show(i); });
      g.appendChild(c);
    });
    gridBuilt = true;
  }
  function toggleGrid(on) {
    on = on === undefined ? !grid.classList.contains('open') : on;
    if (on && !gridBuilt) buildGrid();
    if (on && gridQ.value) { gridQ.value = ''; filterGrid(); }
    if (!on) gridQ.blur();
    grid.classList.toggle('open', on);
    if (on) { var t = $('.g-th[data-i="' + cur + '"]', grid); if (t) { t.classList.add('cur'); t.scrollIntoView({ block: 'center' }); } }
    $$('.g-th.cur', grid).forEach(function (x) { if (!on || +x.getAttribute('data-i') !== cur) x.classList.remove('cur'); });
  }
  window.addEventListener('keydown', function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === 'g' || e.key === 'G') { toggleGrid(); e.preventDefault(); }
    else if (e.key === 'Escape' && grid.classList.contains('open')) { toggleGrid(false); }
    else if (e.key === 'p' || e.key === 'P') { openPresenter(); e.preventDefault(); }
  });
  grid.addEventListener('wheel', function (e) { e.stopPropagation(); }, { passive: true });
  // 격자가 열려 있을 땐 슬라이드 이동 키·휠을 막는다
  window.addEventListener('keydown', function (e) {
    if (!grid.classList.contains('open')) return;
    if (e.target === gridQ) {   // 검색칸에 글자를 입력하는 중: 다른 단축키는 막고, Enter=첫 결과 열기, Esc=지우기/닫기
      e.stopImmediatePropagation();
      if (e.key === 'Enter') { var f = $$('.g-th', grid).filter(function (x) { return x.style.display !== 'none'; })[0]; if (f) { e.preventDefault(); toggleGrid(false); show(+f.getAttribute('data-i')); } }
      else if (e.key === 'Escape') { if (gridQ.value) { gridQ.value = ''; filterGrid(); } else toggleGrid(false); }
      return;
    }
    if (e.key === '/' && !e.ctrlKey && !e.metaKey && !e.altKey) { e.stopImmediatePropagation(); e.preventDefault(); gridQ.focus(); return; }
    if (e.key !== 'g' && e.key !== 'G' && e.key !== 'Escape') e.stopImmediatePropagation();
  }, true);
  window.addEventListener('wheel', function (e) { if (grid.classList.contains('open')) e.stopImmediatePropagation(); }, true);

  /* ───────── 2단계: 발표자 노트 + 발표자 창(P) ───────── */
  // notes2.js 의 window.NOTES 에 "카드 제목" 또는 "#장번호" 로 적으면 그 장의 노트가 된다. 없으면 자동 초안(설명 문구).
  function slideTitle(s) { return txt($('.ov-head h2', s.el)) || txt($('.dt-title h2', s.el)) || txt($('h2', s.el)) || txt($('.t-l', s.el)) || s.sec; }
  function noteFor(i) {
    var s = slides[i], N = window.NOTES || {};
    var n = N['#' + (i + 1)] || N[slideTitle(s)];
    if (n) return n;
    var d = $('.ov-desc', s.el); if (d) return txt(d);
    return '';
  }
  var pw = null, pStart = Date.now();
  function openPresenter() {
    if (pw && !pw.closed) { pw.focus(); return; }
    pw = window.open('', 'presenter', 'width=900,height=700');
    if (!pw) { alert('팝업이 차단되었습니다. 팝업을 허용해 주세요.'); return; }
    pStart = Date.now();
    pw.document.write('<!DOCTYPE html><meta charset="utf-8"><title>발표자 화면</title><style>' +
      'body{margin:0;font-family:Pretendard,"Malgun Gothic",sans-serif;background:#0b1226;color:#e8eefc;padding:20px}' +
      '#h{display:flex;justify-content:space-between;font-size:20px;color:#8fb0ff;font-weight:800}#t{font-size:46px;font-weight:900;color:#fff}' +
      '#ti{font-size:30px;font-weight:900;margin:14px 0 4px}#nt{font-size:30px;line-height:1.6;white-space:pre-wrap;background:#14204a;border-radius:14px;padding:20px;min-height:200px}' +
      '#nx{margin-top:16px;font-size:20px;color:#9db3e6}button{font-size:18px;padding:8px 16px;margin-right:8px;border-radius:8px;border:0;background:#2563eb;color:#fff;cursor:pointer}</style>' +
      '<div id="h"><span id="c"></span><span id="t">00:00</span></div><div id="ti"></div><div id="nt"></div><div id="nx"></div>' +
      '<p><button id="pv">‹ 이전</button><button id="nxb">다음 ›</button></p>');
    pw.document.getElementById('pv').onclick = function () { go(-1); };
    pw.document.getElementById('nxb').onclick = function () { go(1); };
    pw.document.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') go(1); else if (e.key === 'ArrowLeft' || e.key === 'PageUp') go(-1); });
    var iv = setInterval(function () {
      if (!pw || pw.closed) { clearInterval(iv); return; }
      var sec = Math.floor((Date.now() - pStart) / 1000), m = Math.floor(sec / 60), s = sec % 60;
      pw.document.getElementById('t').textContent = (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
    }, 1000);
    paintPresenter();
  }
  function paintPresenter() {
    if (!pw || pw.closed) return;
    var d = pw.document;
    d.getElementById('c').textContent = (cur + 1) + ' / ' + slides.length + ' · ' + slides[cur].sec;
    d.getElementById('ti').textContent = slideTitle(slides[cur]);
    d.getElementById('nt').textContent = noteFor(cur) || '(노트 없음 — notes2.js 에 추가하세요)';
    d.getElementById('nx').textContent = cur + 1 < slides.length ? '다음: ' + slideTitle(slides[cur + 1]) + ' (' + slides[cur + 1].sec + ')' : '마지막 장입니다';
  }
  /* ───────── 하단 바: 분야 이동 칩 / 타이머 / 자료 QR ───────── */
  var chipsEl = $('#chips'), seen = {};
  slides.forEach(function (s, i) {
    if (seen[s.sec]) return; seen[s.sec] = 1;
    var b = document.createElement('button'); b.type = 'button'; b.className = 'chip'; b.textContent = s.sec;
    b.addEventListener('click', function () { show(i); });
    chipsEl.appendChild(b);
  });
  function paintChips() {
    $$('.chip', chipsEl).forEach(function (c) {
      var on = c.textContent === slides[cur].sec; c.classList.toggle('on', on);
      if (on) c.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    });
  }
  var tSec = 0, tId = null, timeEl = $('#time'), playEl = $('#b-tplay');
  function paintTime() { var m = Math.floor(tSec / 60), s = tSec % 60; timeEl.textContent = (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s; }
  function tToggle() {
    if (tId) { clearInterval(tId); tId = null; playEl.textContent = '▶'; $('#timer').classList.remove('run'); }
    else { tId = setInterval(function () { tSec++; paintTime(); }, 1000); playEl.textContent = '❚❚'; $('#timer').classList.add('run'); }
  }
  playEl.addEventListener('click', tToggle);
  $('#b-treset').addEventListener('click', function () { if (tId) tToggle(); tSec = 0; paintTime(); });
  tToggle();   // 발표 시작과 함께 자동 시작

  var QR_URL = 'https://winwin-sdi.github.io/', qrEl = $('#qr'), qrBuilt = false;
  function toggleQR(on) {
    on = on === undefined ? !qrEl.classList.contains('open') : on;
    if (on && !qrBuilt) {
      qrBuilt = true; $('#qr-url').textContent = QR_URL;
      try { var q = window.qrcode(0, 'M'); q.addData(QR_URL); q.make(); $('#qr-img').innerHTML = q.createSvgTag({ cellSize: 8, margin: 2, scalable: true }); }
      catch (e) { $('#qr-img').innerHTML = '<p style="font-size:24px;padding:40px">QR 생성 라이브러리를 불러오지 못했습니다.<br>아래 주소를 직접 안내해 주세요.</p>'; qrBuilt = false; }
    }
    qrEl.classList.toggle('open', on);
  }
  $('#b-qr').addEventListener('click', function () { toggleQR(); });
  qrEl.addEventListener('click', function () { toggleQR(false); });
  /* 하단 바: QR·PDF는 "도구" 메뉴로 묶는다 */
  var moreEl = $('#more'), moreBtn = $('#b-more');
  function toggleMore(on) { var o = on === undefined ? !moreEl.classList.contains('open') : on; moreEl.classList.toggle('open', o); moreBtn.setAttribute('aria-expanded', o); moreBtn.textContent = o ? '도구 ▾' : '도구 ▴'; }
  moreBtn.addEventListener('click', function (e) { e.stopPropagation(); toggleMore(); });
  $('#menu').addEventListener('click', function () { toggleMore(false); });
  document.addEventListener('click', function () { toggleMore(false); });
  /* PDF 저장: 브라우저 인쇄 창을 열면 모든 장이 한 쪽씩(1920×1080) 나온다. 대상을 'PDF로 저장'으로 고르면 된다 */
  $('#b-pdf').addEventListener('click', function () {
    if (document.fullscreenElement && document.exitFullscreen) { try { document.exitFullscreen(); } catch (x) { } }
    setTimeout(function () { window.print(); }, 250);
  });
  window.addEventListener('keydown', function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === 'q' || e.key === 'Q') { toggleQR(); e.preventDefault(); }
    else if (e.key === 't' || e.key === 'T') { tToggle(); e.preventDefault(); }
    else if (e.key === 'Escape' && qrEl.classList.contains('open')) toggleQR(false);
  });
  window.addEventListener('keydown', function (e) { if (qrEl.classList.contains('open') && e.key !== 'q' && e.key !== 'Q' && e.key !== 'Escape') e.stopImmediatePropagation(); }, true);

  var _show = show;
  show = function (i) { _show(i); paintPresenter(); paintChips(); };
  paintChips();

  window.addEventListener('hashchange', function () {
    var n = parseInt((location.hash || '').slice(1), 10);
    if (n >= 1 && n <= slides.length && n - 1 !== cur) show(n - 1);
  });
  /* 시작 화면: 한 번 누르면(클릭/아무 키) 전체화면으로 들어가며 슬라이드로 부드럽게 겹쳐 넘어간다 */
  var st = document.createElement('div'); st.id = 'start';
  st.innerHTML = '<div><h1>삼성SDI 상생협력 <em>프로그램</em></h1><p class="st-line">화면을 클릭<svg class="ic-m" viewBox="0 0 40 56" aria-hidden="true"><rect x="3" y="3" width="34" height="50" rx="17" fill="none" stroke="#fff" stroke-width="3"/><path d="M20 3v20M3 23h34" stroke="#fff" stroke-width="3" fill="none"/><path d="M5 23V20a15 15 0 0 1 15-17v20z" fill="#4f8dff"/></svg>하거나 엔터키<span class="ic-k" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 5v7a3 3 0 0 1-3 3H5"/><path d="M9 11l-4 4 4 4"/></svg></span>를 눌러주세요</p></div>';
  document.body.appendChild(st);
  document.body.classList.add('ready');
  var boot = document.getElementById('boot'); boot && boot.parentNode.removeChild(boot);
  function begin(e) {
    window.removeEventListener('keydown', begin, true); st.removeEventListener('click', begin);
    if (e && e.type === 'keydown') { e.preventDefault(); e.stopImmediatePropagation(); }
    /* 전체화면으로 창 크기가 바뀌는 동안 슬라이드 크기가 뚝뚝 튀지 않고 미끄러지듯 따라가게 한다 */
    canvas.style.transition = 'transform .4s cubic-bezier(.3,.7,.2,1)';
    st.classList.add('out');   /* 같은 순간에 시작 화면이 슬라이드 위에서 서서히 걷힌다 */
    setTimeout(function () { st.parentNode && st.parentNode.removeChild(st); }, 700);
    setTimeout(function () { canvas.style.transition = ''; }, 1100);
    if (!document.fullscreenElement && document.documentElement.requestFullscreen) { try { document.documentElement.requestFullscreen().then(function () { try { screen.orientation.lock('landscape').catch(function () { }); } catch (y) { } }).catch(function () { }); } catch (x) { } }
    try { screen.orientation && screen.orientation.lock && screen.orientation.lock('landscape').catch(function () { }); } catch (z) { }
    setTimeout(fit, 120); setTimeout(fit, 500);
  }
  window.addEventListener('keydown', begin, true); st.addEventListener('click', begin);  window.SLIDES2 = slides;   // 점검용
  // 사진이 늦게 뜨면 높이가 달라질 수 있어, 로드 후 넘침을 다시 점검해 표시한다
  window.addEventListener('load', function () {
    slides.forEach(function (s) { if (s.kind === 'detail' || s.kind === 'card') { if (overflows(s.el)) s.el.setAttribute('data-overflow', '1'); else s.el.removeAttribute('data-overflow'); } });
  });
  }   // main
})();
