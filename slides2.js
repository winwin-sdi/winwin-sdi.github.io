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
      c.parts.forEach(function (p) { if (p.items) p.items = p.items.map(function (t) { return /현금결제/.test(t) ? '<strong>' + t + '</strong>' : t; }); });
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
          h.key = { v: SHORT[h.sub] || h.sub, l: '<strong>' + h.key.v + '</strong> · ' + h.key.l };
          h.sub = '';
        });
      });
    });
    // A-DAY: "연례 행사" → "협력사에 대한 감사"
    (all['A-DAY / 제품전시'] || []).forEach(function (c) { if (c.head.key && c.head.key.v === '연례 행사') c.head.key.v = '협력사에 대한 감사'; });
    // 우수협력사 시상: 핵심 문구 설명과 카드 설명을 알기 쉽게 다듬는다
    (all['우수협력사 시상'] || []).forEach(function (c) {
      c.head.key.v = '경쟁력 우수 협력사 시상';
      c.head.key.l = '동반성장·혁신활동에 기여한 협력사에 감사패·시상금 수여 · 삼성SDI A-DAY에서 시상';
      c.parts.forEach(function (p) { if (p.t === 'desc') p.html = '동반성장·혁신활동에 적극 참여하고 경쟁력 향상에 기여한 협력사에 감사를 표하고, 동반성장 Partnership을 강화하여 WIN-WIN의 경영환경을 만드는 제도'; });
    });    // 구매상담회: "연 10회 이상 참여" → "중소기업 판로개척"
    (all['구매상담회'] || []).forEach(function (c) { c.head.key.v = '중소기업 판로개척'; c.head.key.l = c.head.key.l.replace('외부 기관', '대·중소 협력재단').replace('삼성관계사 · ', '삼성관계사, ').replace('주최 구매상담회', '주관 구매상담회'); });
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

  var canvas = $('#canvas');
  var SEC_NAME = { sec02: '금융지원', sec03: '역량향상', sec04: '기술지원', sec05: '준법경영', sec06: '소통', sec07: '교육채용' };
  var slides = [];            // { el, sec, cont, keys, secId, kind }

  /* ───────── 슬라이드 요소 만들기 ───────── */
  function newSlide(cls, sec, cont) {
    var el = document.createElement('section');
    el.className = 'slide ' + cls;
    el.innerHTML = '<div class="sl-top"><span class="sl-sec">' + sec + '</span><span class="sl-cont">' + (cont || '') + '</span><span class="sl-no"></span></div><div class="sl-body"></div>';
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
    var cc = $$('.cc', parse(S.cg)).map(function (c) {
      return '<div class="col"><div class="ico">' + $('.ci', c).innerHTML + '</div><h3>' + txt($('h3', c)) + '</h3><p>' + txt($('p', c)) + '</p></div>';
    }).join('');
    body(el).innerHTML = '<div class="t-l">세 가지 <em>핵심 가치</em></div><p class="t-b" style="margin-top:10px;color:var(--mute)">삼성SDI가 협력사에게 드리는 변함없는 약속입니다.</p><div class="cols3">' + cc + '</div>';
    push(el, { sec: '핵심가치', kind: 'values' });

    var axes = $$('.fwc', parse(S.fwg)).map(function (c) {
      var items = txt($('p', c)).split(' · ').map(function (t) { return '<li>' + t + '</li>'; }).join('');
      return '<div class="col"><div class="ico">' + $('.fwi', c).innerHTML + '</div><h3>' + txt($('h3', c)) + '</h3><ul>' + items + '</ul></div>';
    }).join('');
    var el2 = newSlide('', '추진체계', '');
    body(el2).innerHTML = '<div class="t-l">상생협력 <em>추진체계</em></div><p class="t-b" style="margin-top:10px;color:var(--mute)">협력사와 동반 성장하는 상생협력 생태계를 세 축으로 추진합니다.</p><div class="cols3">' + axes + '</div>';
    push(el2, { sec: '추진체계', kind: 'axes' });

    var tl = $$('.tlc', parse(S.tlg)).map(function (c) {
      var items = $$('li', c).map(function (l) { return '<li>' + txt(l) + '</li>'; }).join('');
      return '<div class="col"><div class="ph">' + txt($('.tlph', c)) + '</div><h3>' + txt($('.tlnm', c)) + '</h3><div class="pr">' + txt($('.tlpr', c)) + '</div><ul>' + items + '</ul></div>';
    }).join('');
    var el3 = newSlide('', '추진체계', '활동 경과');
    body(el3).innerHTML = '<div class="t-l">상생협력 <em>활동 경과</em></div><div class="cols3">' + tl + '</div>';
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
  function panelHtml(p) {
    if (p.t === 'raw') return '<div class="panel raw">' + p.html + '</div>';
    var inner = p.items ? '<ul class="pbl">' + p.items.map(function (li) { return '<li>' + fx(li) + '</li>'; }).join('') + '</ul>' : fx(p.html || '');
    return '<div class="panel"><h3>' + fx(p.title) + '</h3>' + inner + '</div>';
  }
  function isWide(p) { return p.t === 'raw' || (p.html && /flow-infographic|class="flow"|tbl|<table|photo-grid|<img/.test(p.html)); }

  function buildDetail(card, secName, parts, titleNote) {
    var h = card.head;
    var el = newSlide('', secName, h.title + (titleNote ? ' · ' + titleNote : ''));
    body(el).innerHTML = '<div class="dt-title"><div class="mini">' + h.icon + '</div><h2>' + h.title + '</h2></div><div class="panels"></div>';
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
  function trial(card, secName, parts) {   // 임시 슬라이드를 만들어 들어가는지 본다
    var el = buildDetail(card, secName, parts, '');
    var ok = fitDetail(el);
    return { el: el, ok: ok };
  }
  function discard(el) { if (el && el.parentNode) el.parentNode.removeChild(el); }
  function splitPanel(p) {   // 목록이 너무 길면 반으로 나눈다
    var items = p.items;
    if (!items && p.html) {
      var d = parse(p.html), lis = $$('li', d);
      if (lis.length > 1 && d.children.length === 1 && d.children[0].tagName === 'UL') items = lis.map(function (l) { return l.innerHTML; });
    }
    if (!items || items.length < 2) return null;
    var m = Math.ceil(items.length / 2);
    return [{ t: 'box', title: p.title, items: items.slice(0, m) }, { t: 'box', title: p.title + ' (계속)', items: items.slice(m) }];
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
    var ov = newSlide(h.key ? '' : 'nokey', secName, h.title);
    var tagHtml = tags ? '<div class="ptags">' + tags.tags.map(function (t) {
        var m = /^(.+?) \((.{12,})\)$/.exec(t.text);   // "1차 (긴 설명)" 은 태그 + 대상 설명 두 줄로 나눈다
        return m ? '<span class="tag">' + m[1] + '</span><span class="tag-d">' + fx(m[2]) + '</span>' : '<span class="tag">' + fx(t.text) + '</span>';
      }).join('') + '</div>' : '';
    var right = (h.key ? '<div class="key ' + (h.key.v.length > 14 ? 'k3' : h.key.v.length > 7 ? 'k2' : '') + '"><b>' + h.key.v + '</b><span>' + fx(h.key.l) + '</span></div>' : '') + tagHtml;
    body(ov).innerHTML = '<div class="ov"><div class="ov-l"><div class="ov-head"><div class="ov-ico">' + h.icon + '</div><div><h2>' + h.title + '</h2></div></div>' +
      (h.sub ? '<div class="ov-sub">' + h.sub + '</div>' : '') + desc.map(function (d) { return '<p class="ov-desc">' + fx(d.html) + '</p>'; }).join('') + '</div>' +
      '<div class="ov-r">' + right + '</div></div>';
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
      body(el).innerHTML = (banner ? '<div class="bn">' + banner.text + '</div>' : '') +
        '<div class="chnum">' + String(chap.num).replace(/^(\d)$/, '0$1') + '</div><h2>' + chap.title + '</h2><div class="desc">' + chap.desc + '</div>' +
        '<div class="ctags">' + chap.tags.map(function (t) { return '<span class="ctag">' + t + '</span>'; }).join('') + '</div>';
      push(el, { sec: n, secId: s.id, kind: 'chap' });
    }
    s.blocks.forEach(function (b) { if (b.t === 'group') b.cards.forEach(function (c) { buildCard(c, s.id, n); }); });
  });

  /* 분야 표지의 프로그램 칩 → 해당 카드 개요로 점프 */
  slides.forEach(function (sl) {
    if (sl.kind !== 'chap') return;
    $$('.ctag', sl.el).forEach(function (t) {
      var k = norm(t.textContent), hit = -1;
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
    body(el).innerHTML = '<h2>' + $('h2', d).innerHTML + '</h2><p>' + txt($('p', d)) + '</p><div class="cbox">' + txt($('.cbox', d)) + '</div>';
    push(el, { sec: '마무리', kind: 'end' });
  })();

  slides.forEach(function (s, i) { $('.sl-no', s.el).textContent = (i + 1) + ' / ' + slides.length; });

  /* ───────── 화면 맞춤(통째로 확대/축소) ───────── */
  function fit() {
    var k = Math.min(window.innerWidth / 1920, window.innerHeight / 1080);
    canvas.style.transform = 'translate(-50%,-50%) scale(' + k + ')';
  }
  window.addEventListener('resize', fit);
  document.addEventListener('fullscreenchange', function () { setTimeout(fit, 60); });
  fit();

  /* ───────── 이동 ───────── */
  var cur = -1, countEl = $('#count'), progEl = $('#progress i');
  function show(i) {
    if (i < 0 || i >= slides.length) return;
    if (cur >= 0) slides[cur].el.classList.remove('on');
    cur = i; slides[i].el.classList.add('on');
    countEl.textContent = (i + 1) + ' / ' + slides.length;
    progEl.style.width = ((i + 1) / slides.length * 100) + '%';
    $('#b-prev').disabled = i === 0; $('#b-next').disabled = i === slides.length - 1;
    try { history.replaceState(null, '', '#' + (i + 1)); } catch (e) { }
  }
  function go(d) { show(cur + d); }
  $('#b-prev').addEventListener('click', function () { go(-1); });
  $('#b-next').addEventListener('click', function () { go(1); });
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
  window.addEventListener('touchstart', function (e) { tx = e.touches[0].clientX; }, { passive: true });
  window.addEventListener('touchend', function (e) {
    if (tx === null) return; var dx = e.changedTouches[0].clientX - tx; tx = null;
    if (Math.abs(dx) > 60) go(dx < 0 ? 1 : -1);
  }, { passive: true });

  /* 마우스를 한동안 안 움직이면 조작부·커서 숨김 */
  var idleT;
  function wake() { document.body.classList.remove('idle', 'cursor-hide'); clearTimeout(idleT); idleT = setTimeout(function () { document.body.classList.add('idle', 'cursor-hide'); }, 3000); }
  window.addEventListener('mousemove', wake); wake();

  var start = parseInt((location.hash || '').slice(1), 10);
  show(start >= 1 && start <= slides.length ? start - 1 : 0);

  /* ───────── 2단계: G 키 썸네일 목차 ───────── */
  var grid = document.createElement('div');
  grid.id = 'grid';
  grid.innerHTML = '<div id="grid-in"></div>';
  document.body.appendChild(grid);
  var gridBuilt = false;
  function buildGrid() {
    var g = $('#grid-in'); g.innerHTML = ''; var last = '';
    slides.forEach(function (s, i) {
      if (s.sec !== last) { last = s.sec; var h = document.createElement('div'); h.className = 'g-sec'; h.textContent = s.sec; g.appendChild(h); }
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
  window.addEventListener('keydown', function (e) { if (grid.classList.contains('open') && e.key !== 'g' && e.key !== 'G' && e.key !== 'Escape') e.stopImmediatePropagation(); }, true);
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
  /* 실행 시 전체화면: 브라우저는 사용자 동작 없이 전체화면을 켤 수 없어, 시작 화면을 한 번 누르면(아무 키도 가능) 전체화면으로 들어간다 */
  var st = document.createElement('div'); st.id = 'start';
  st.innerHTML = '<div><h1>삼성SDI 상생협력 프로그램</h1><p class="st-line">화면을 클릭<svg class="ic-m" viewBox="0 0 40 56" aria-hidden="true"><rect x="3" y="3" width="34" height="50" rx="17" fill="none" stroke="#fff" stroke-width="3"/><path d="M20 3v20M3 23h34" stroke="#fff" stroke-width="3" fill="none"/><path d="M5 23V20a15 15 0 0 1 15-17v20z" fill="#4f8dff"/></svg>하거나 엔터키<span class="ic-k" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 5v7a3 3 0 0 1-3 3H5"/><path d="M9 11l-4 4 4 4"/></svg></span>를 눌러주세요</p></div>';
  document.body.appendChild(st);
  function begin(e) {
    window.removeEventListener('keydown', begin, true); st.removeEventListener('click', begin);
    st.parentNode && st.parentNode.removeChild(st);
    if (!document.fullscreenElement && document.documentElement.requestFullscreen) { try { document.documentElement.requestFullscreen().catch(function () { }); } catch (x) { } }
    if (e && e.type === 'keydown') { e.preventDefault(); e.stopImmediatePropagation(); }
    setTimeout(fit, 120); setTimeout(fit, 500);
  }
  window.addEventListener('keydown', begin, true); st.addEventListener('click', begin);
  window.SLIDES2 = slides;   // 점검용
  // 사진이 늦게 뜨면 높이가 달라질 수 있어, 로드 후 넘침을 다시 점검해 표시한다
  window.addEventListener('load', function () {
    slides.forEach(function (s) { if (s.kind === 'detail' || s.kind === 'card') { if (overflows(s.el)) s.el.setAttribute('data-overflow', '1'); else s.el.removeAttribute('data-overflow'); } });
  });
  }   // main
})();
