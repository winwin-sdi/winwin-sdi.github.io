/* 삼성SDI 상생협력 프로그램 — 콘텐츠 렌더러
   content.js 의 window.CONTENT 를 읽어 <section data-render> 안에 카드 화면을 그린다.
   (content.js 의 값은 신뢰할 수 있는 내부 HTML 이므로 이스케이프하지 않는다.) */
(function () {
  'use strict';

  // 선 아이콘(SVG) — 요약 배너에서 이름(icon: "dollar" 등)으로 불러 쓴다. 색은 currentColor.
  var ICONS = {
    dollar:  '<circle cx="12" cy="12" r="10"/><path d="M7 8.5l2.2 7 2.8-7 2.8 7 2.2-7"/><path d="M6.5 11.2h11M6.5 13.8h11"/>',   // 원화(₩) 동전
    trend:   '<polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/>',
    lock:    '<rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    scale:   '<path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/>',
    message: '<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>',
    cap:     '<path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>'
  };
  function icon(name, size) {
    var body = ICONS[name]; if (!body) return '';
    return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
      'stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + body + '</svg>';
  }

  var BANNER_STYLE = 'display:inline-flex;align-items:center;gap:.6rem;background:rgba(37,99,235,.08);' +
    'border:1.5px solid rgba(37,99,235,.2);border-left:4px solid {C};padding:.65rem 1.2rem;border-radius:10px;' +
    'font-size:.9rem;font-weight:700;color:#1a2f5c;margin-bottom:1.5rem;';

  // 줄바꿈 보정: "(…)" 괄호 안은 nowrap 덩어리(span.nb)로 묶어, 괄호 중간에서 줄이 바뀌지 않게 한다.
  // 태그는 건드리지 않고 글자 부분만 처리하며, 긴 괄호(21자 초과)는 10자 안팎 덩어리로 나눠 덩어리 사이에서만 줄이 바뀐다.
  function fx(html) {
    if (!html) return html;
    return String(html).split(/(<[^>]*>)/).map(function (seg) {
      if (seg.charAt(0) === '<') return seg;
      return seg.replace(/\(([^()]{1,80})\)/g, function (m, inner) {
        if (inner.length <= 21) return '<span class="nb">(' + inner + ')</span>';
        // 긴 괄호는 단어 단위로 10자 안팎의 덩어리로 묶어, 덩어리 사이에서만 줄이 바뀌게 한다
        var chunks = [], cur = '';
        inner.split(' ').forEach(function (w) {
          if (cur && (cur + ' ' + w).length > 10) { chunks.push(cur); cur = w; }
          else cur = cur ? cur + ' ' + w : w;
        });
        if (cur) chunks.push(cur);
        chunks[0] = '(' + chunks[0]; chunks[chunks.length - 1] += ')';
        return chunks.map(function (c) { return '<span class="nb">' + c + '</span>'; }).join(' ');
      });
    }).join('');
  }
  function attr(name, value) { return value ? ' ' + name + '="' + value + '"' : ''; }

  var block = {
    banner: function (b) {
      return '<div class="summary-banner"' + attr('style', BANNER_STYLE.replace('{C}', b.accent)) + '>' +
        '<span class="bicon" style="display:inline-flex;color:' + b.accent + '">' + icon(b.icon, 20) + '</span> ' + b.text + '</div>';
    },
    label: function (b) { return '<div class="slabel">' + b.text + '</div>'; },
    chap: function (b) {
      return '<div class="chap rev"' + attr('style', b.style) + '>' +
        '<div class="chnum' + (b.numClass ? ' ' + b.numClass : '') + '"' + attr('style', b.numStyle) + '>' + b.num + '</div>' +
        '<div class="chtxt"><h2>' + b.title + '</h2><p>' + b.desc + '</p>' +
        '<div class="ctags">' + b.tags.map(function (t) { return '<span class="ctag">' + t + '</span>'; }).join('') + '</div>' +
        '</div></div>';
    },
    group: function (b, allOpen) {
      return '<div class="' + b.cls + '">' + b.cards.map(function (c) { return card(c, allOpen); }).join('') + '</div>';
    }
  };

  // 박스(지원 내용·이용 절차 등)는 기본으로 모두 펼쳐 두고, 제목을 누르면 접고 펼 수 있다.
  // (allOpen === false 로 부르면 모두 접힌 상태로 그린다.)
  var part = {
    desc: function (p) { return '<p class="pd">' + fx(p.html) + '</p>'; },
    box: function (p, open) {
      var body = p.items
        ? '<ul class="pbl">' + p.items.map(function (li) { return '<li>' + fx(li) + '</li>'; }).join('') + '</ul>'
        : fx(p.html || '');
      return '<details class="pbox"' + (open ? ' open' : '') + attr('style', p.style) + '>' +
        '<summary class="pbt">' + p.title + '</summary>' + body + '</details>';
    },
    tags: function (p) {
      return '<div class="ptags">' + p.tags.map(function (t) {
        return '<span class="tag' + (t.cls ? ' ' + t.cls : '') + '">' + t.text + '</span>';
      }).join('') + '</div>';
    },
    raw: function (p) { return p.html; }
  };

  function card(c, allOpen) {
    var h = c.head;
    return '<div class="pc rev"><div class="pct"><div class="pem">' + h.icon + '</div>' +
      '<div class="ph"><h4>' + h.title + '</h4><div class="ps">' + fx(h.sub) + '</div></div></div>' +
      (h.key ? '<div class="pkey"><b>' + h.key.v + '</b><span>' + fx(h.key.l) + '</span></div>' : '') +
      c.parts.map(function (p) {
        return p.t === 'box' ? part.box(p, allOpen !== false) : part[p.t](p);
      }).join('') + '</div>';
  }

  // 발표 모드(present.js)가 같은 모양의 카드를 슬라이드로 재사용한다
  window.SDIRender = { block: block, card: card, icon: icon };

  var data = window.CONTENT;
  if (!data || !data.sections) { console.error('CONTENT 데이터를 찾을 수 없습니다 (content.js).'); return; }

  data.sections.forEach(function (s) {
    var el = document.getElementById(s.id);
    if (!el) { console.warn('섹션 자리표시자 없음:', s.id); return; }
    el.innerHTML = '<div class="wrap">' + s.blocks.map(function (b) { return block[b.t](b); }).join('') + '</div>';
  });
})();
