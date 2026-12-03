(function () {
  // One icon per benefit item, in the same order as the list in the widget
  var ICONS = [
    // 1. Save 15% (tag)
    "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 26 26'><path fill-rule='evenodd' d='M5 5h8l8 8-8 8-8-8zM9 8.5a1.5 1.5 0 1 0 .01 0z'/></svg>",
    // 2. Free shipping (truck)
    "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 26 26'><path d='M3 7h12v9H3zM15 10h4l3 3v3h-7zM7 18a2 2 0 1 0 .01 0zM17 18a2 2 0 1 0 .01 0z'/></svg>",
    // 3. No commitment (heart)
    "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 26 26'><path d='M13 21c-6-4-9-7.5-9-11a4.5 4.5 0 0 1 9-1 4.5 4.5 0 0 1 9 1c0 3.5-3 7-9 11z'/></svg>"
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