/* 데스크셋업 30 — analytics.js
 * 의존성 없음. 쿠팡 파트너스 링크(link.coupang.com) 클릭을 GA4 이벤트로 보냅니다.
 *   event: coupang_click
 *   params: item_id, item_name, category
 * 값은 링크 자신 또는 그를 감싼 카드의 data-item-id / data-item-name / data-category 에서 읽습니다.
 * gtag.js 가 없거나 차단된 환경에서는 아무 것도 하지 않습니다.
 */
(function () {
  'use strict';

  function pick(el, name) {
    return (el && el.getAttribute && el.getAttribute(name)) || '';
  }

  document.addEventListener('click', function (e) {
    var target = e.target;
    if (!target || !target.closest) return;
    var a = target.closest('a[href*="link.coupang.com"]');
    if (!a) return;
    if (typeof window.gtag !== 'function') return;

    var card = a.closest('[data-item-id]') || a.closest('[data-card]');
    var itemId = pick(a, 'data-item-id') || pick(card, 'data-item-id') || pick(card, 'data-card');
    var itemName = pick(a, 'data-item-name') || pick(card, 'data-item-name');
    var category = pick(a, 'data-category') || pick(card, 'data-category');

    var ev = {
      item_id: itemId,
      item_name: itemName,
      category: category
    };
    /* v2: 상품 id와 유입 경로를 함께 보낸다(상품별 클릭 구분) */
    var pid = pick(a, 'data-product-id') || pick(card, 'data-product-id');
    if (pid) ev.product_id = pid;
    var u = window.__utm || {};
    if (u.utm_source) ev.utm_source = u.utm_source;
    if (u.utm_medium) ev.utm_medium = u.utm_medium;
    if (u.utm_campaign) ev.utm_campaign = u.utm_campaign;
    if (u.utm_content) ev.utm_content = u.utm_content;
    window.gtag('event', 'coupang_click', ev);
  }, true);

  /* 비교표·질문 카드 선택 (guide_pick) — data-jump 버튼과 질문 카드 열기 */
  document.addEventListener('click', function (e) {
    var t = e.target;
    if (!t || !t.closest) return;
    var q = t.closest('details.dec > summary');
    if (q && typeof window.gtag === 'function') {
      var d = q.parentNode;
      if (!d.getAttribute('data-seen')) {
        d.setAttribute('data-seen', '1');
        window.gtag('event', 'guide_pick', { source: 'question', target_cat: '' });
      }
      return;
    }
    var b = t.closest('[data-jump]');
    if (b && typeof window.gtag === 'function') {
      window.gtag('event', 'guide_pick', { source: b.getAttribute('data-from') || 'front', target_cat: b.getAttribute('data-jump') || '' });
    }
  }, true);
})();
/* === v2 enhancements (2026-12-13b) === */
(function () {
  'use strict';

  /* 1) utm 파라미터: 들어온 경로를 세션 동안 유지한다. */
  var KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'];
  var utm = {};
  var search = window.location.search || '';
  if (search) {
    var q = search.replace(/^\?/, '').split('&');
    for (var i = 0; i < q.length; i++) {
      var kv = q[i].split('=');
      var k = decodeURIComponent(kv[0] || '');
      if (KEYS.indexOf(k) !== -1 && kv[1]) utm[k] = decodeURIComponent(kv[1]);
    }
  }
  try {
    if (Object.keys(utm).length) sessionStorage.setItem('pickle_utm', JSON.stringify(utm));
    else {
      var saved = sessionStorage.getItem('pickle_utm');
      if (saved) utm = JSON.parse(saved) || {};
    }
  } catch (e) {}
  window.__utm = utm;

  function withUtm(href) {
    var keys = Object.keys(utm);
    if (!keys.length || !href || href.charAt(0) === '#') return href;
    var add = keys.map(function (k) { return encodeURIComponent(k) + '=' + encodeURIComponent(utm[k]); }).join('&');
    return href + (href.indexOf('?') === -1 ? '?' : '&') + add;
  }

  /* 가이드 등 같은 사이트 .html 이동에도 utm 을 붙인다(한 번만). */
  function tagInternal() {
    var links = document.querySelectorAll('a[href$=".html"], a[href*=".html?"]');
    for (var i = 0; i < links.length; i++) {
      var a = links[i];
      if (a.getAttribute('data-utm') === '1') continue;
      var href = a.getAttribute('href') || '';
      if (/^https?:/i.test(href) && a.host !== window.location.host) continue;
      a.setAttribute('href', withUtm(href));
      a.setAttribute('data-utm', '1');
    }
  }

  /* 2) 쿠팡 링크에 상품 id 표시(href 는 그대로). */
  var byHref = {};
  function indexProducts() {
    var list = (window.PRODUCTS || []);
    for (var i = 0; i < list.length; i++) {
      var p = list[i];
      var url = p.affiliateUrl || p.coupangUrl || '';
      if (url) byHref[url] = p;
    }
  }

  function tagCoupang() {
    var links = document.querySelectorAll('a[href*="link.coupang.com"]');
    for (var i = 0; i < links.length; i++) {
      var a = links[i];
      if (a.getAttribute('data-product-id')) continue;
      var href = a.getAttribute('href') || '';
      var p = byHref[href] || byHref[href.split('?')[0]];
      if (p) {
        a.setAttribute('data-product-id', p.id);
        if (!a.getAttribute('data-item-id')) {
          a.setAttribute('data-item-id', p.id);
          a.setAttribute('data-item-name', p.short || p.name || '');
          a.setAttribute('data-category', p.cat || '');
        }
      }
    }
  }

  /* 3) 상품 상세(모달)가 열려 있으면 화면 하단에 '쿠팡에서 보기' 고정 */
  var bar = null;

  function ensureBar() {
    if (bar) return bar;
    bar = document.createElement('div');
    bar.className = 'v2-buybar';
    bar.setAttribute('role', 'region');
    bar.setAttribute('aria-label', '쿠팡에서 보기');
    bar.innerHTML = '<span class="v2-buybar-t"></span><a class="v2-buybar-a" target="_blank" rel="sponsored noopener noreferrer" data-v2-share="1">쿠팡에서 보기</a>';
    document.body.appendChild(bar);
    return bar;
  }

  function setIf(el, name, val) {
    if (val === null || val === undefined) return;
    if (el.getAttribute(name) !== String(val)) el.setAttribute(name, String(val));
  }

  function syncBar() {
    var modal = document.getElementById('modal');
    var link = modal && !modal.hasAttribute('hidden') ? modal.querySelector('a[href*="link.coupang.com"]') : null;
    if (!link) {
      if (bar && bar.className.indexOf(' on') !== -1) bar.className = 'v2-buybar';
      return;
    }
    var b = ensureBar();
    var a = b.querySelector('.v2-buybar-a');
    var href = link.getAttribute('href') || '';
    if (a.getAttribute('href') !== href) a.setAttribute('href', href);
    var pid = link.getAttribute('data-product-id') || link.getAttribute('data-item-id') || '';
    setIf(a, 'data-product-id', pid);
    setIf(a, 'data-item-id', link.getAttribute('data-item-id'));
    setIf(a, 'data-item-name', link.getAttribute('data-item-name'));
    setIf(a, 'data-category', link.getAttribute('data-category'));
    var title = modal.querySelector('.pm-title, .modal-title, h3');
    var t = title ? title.textContent.trim().slice(0, 18) : '';
    var tEl = b.querySelector('.v2-buybar-t');
    if (tEl.textContent !== t) tEl.textContent = t;
    if (b.className.indexOf(' on') === -1) b.className = 'v2-buybar on';
  }

  /* DOM 변화는 rAF 로 한 번만 처리한다(속성 변경은 감시하지 않아 루프가 없다). */
  var scheduled = false;
  function schedule() {
    if (scheduled) return;
    scheduled = true;
    var run = function () { scheduled = false; tagCoupang(); syncBar(); };
    if (window.requestAnimationFrame) window.requestAnimationFrame(run);
    else window.setTimeout(run, 16);
  }

  function boot() {
    indexProducts();
    tagCoupang();
    tagInternal();
    syncBar();
    var modal = document.getElementById('modal');
    if (window.MutationObserver) {
      var mo = new MutationObserver(schedule);
      mo.observe(document.body, { childList: true, subtree: true });
      if (modal) mo.observe(modal, { attributes: true, attributeFilter: ['hidden', 'class'] });
    }
    window.addEventListener('hashchange', schedule);
    document.addEventListener('click', function () { window.setTimeout(schedule, 60); }, true);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
