(function () {
 // Lucide-style outline icons (ISC license), drawn in a 24x24 grid.
  // The widget scales and shifts the mask, so the viewBox adds padding around the icon.
  function wrap(inner) {
    return "<svg xmlns='http://www.w3.org/2000/svg' viewBox='-6 -6 36 36' " +
      "fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'>" +
      inner + "</svg>";
  }

  // One icon per benefit item, in the same order as the list in the widget
  var ICONS = [
    // 1. Save 15% (percent)
    wrap("<line x1='19' x2='5' y1='5' y2='19'/><circle cx='6.5' cy='6.5' r='2.5'/><circle cx='17.5' cy='17.5' r='2.5'/>"),

    // 2. Free shipping (truck)
    wrap("<path d='M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2'/><path d='M15 18H9'/><path d='M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14'/><circle cx='17' cy='18' r='2'/><circle cx='7' cy='18' r='2'/>"),

    // 3. No commitment, cancel anytime (shield with check)
    wrap("<path d='M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z'/><path d='m9 12 2 2 4-4'/>")
  ];

  var ICON_URLS = ICONS.map(function (svg) {
    return 'url("data:image/svg+xml,' + encodeURIComponent(svg) + '")';
  });
  var observed = new WeakSet();
  var timer;

  function applyIcons(root) {
    root.querySelectorAll('[part~="rc-benefits__list"]').forEach(function (list) {
      list.querySelectorAll('li').forEach(function (li, i) {
        if (ICON_URLS[i]) {
          li.style.setProperty('--rc-widget-bullet-icon-image', ICON_URLS[i]);
        }
      });
    });
  }

  function scan(root) {
    applyIcons(root);
    root.querySelectorAll('*').forEach(function (el) {
      if (el.shadowRoot) {
        // Re-apply icons when the widget re-renders (e.g. plan change)
        if (!observed.has(el.shadowRoot)) {
          observed.add(el.shadowRoot);
          new MutationObserver(schedule).observe(el.shadowRoot, { childList: true, subtree: true });
        }
        scan(el.shadowRoot);
      }
    });
  }

  function schedule() {
    clearTimeout(timer);
    timer = setTimeout(function () { scan(document); }, 150);
  }

  new MutationObserver(schedule).observe(document.body, { childList: true, subtree: true });
  schedule();
})();