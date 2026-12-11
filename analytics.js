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

    window.gtag('event', 'coupang_click', {
      item_id: itemId,
      item_name: itemName,
      category: category
    });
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
