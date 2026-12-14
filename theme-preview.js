/* Xem thử màu trang chủ: thêm ?mau=1, ?mau=2, ?mau=3 vào URL (hoặc bấm nút góc trái dưới).
   ?mau=0 trở về màu gốc. Chỉ dùng để xem thử trên máy, không sửa file CSS gốc. */
(function () {
  var THEMES = {
    1: { name: 'Hồng phấn', hue: 345, strongSat: 0.5, strongL: function (l) { return Math.min(l * 1.25, 0.55); }, weakSat: 0.8 },
    2: { name: 'Tím oải hương', hue: 268, strongSat: 0.36, strongL: function (l) { return Math.min(l * 1.3, 0.55); }, weakSat: 0.8 },
    3: { name: 'Hồng tím mauve', hue: 322, strongSat: 0.27, strongL: function (l) { return Math.min(l * 1.2, 0.5); }, weakSat: 0.7 },
    4: { name: 'Xanh mint', hue: 165, strongSat: 0.38, strongL: function (l) { return Math.min(l * 0.95, 0.45); }, weakSat: 0.8 },
    5: { name: 'Kem – Xanh rêu', hue: 130, strongSat: 0.13, strongL: function (l) { return Math.min(l * 0.9, 0.4); }, weakHue: 42, weakSat: 0.55 }
  };

  var params = new URLSearchParams(location.search);
  if (params.has('mau')) sessionStorage.setItem('mau', params.get('mau'));
  var key = sessionStorage.getItem('mau') || '0';
  var theme = THEMES[key];

  function toHsl(r, g, b) {
    r /= 255; g /= 255; b /= 255;
    var max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2, h = 0, s = 0;
    if (max !== min) {
      var d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      if (max === r) h = (g - b) / d + (g < b ? 6 : 0);
      else if (max === g) h = (b - r) / d + 2;
      else h = (r - g) / d + 4;
      h *= 60;
    }
    return [h, s, l];
  }
  function toRgb(h, s, l) {
    function f(n) {
      var k = (n + h / 30) % 12, a = s * Math.min(l, 1 - l);
      return Math.round(255 * (l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1))));
    }
    return [f(0), f(8), f(4)];
  }
  function remap(r, g, b) {
    var hsl = toHsl(r, g, b), h = hsl[0], s = hsl[1], l = hsl[2];
    var warm = (h >= 320 || h <= 40) && s >= 0.03 && l > 0.03 && l < 0.995;
    if (!warm) return null;
    if (s > 0.35 && l < 0.6) { s = theme.strongSat; l = theme.strongL(l); }
    else { s = s * theme.weakSat; return toRgb(theme.weakHue != null ? theme.weakHue : theme.hue, s, l); }
    return toRgb(theme.hue, s, l);
  }
  var produced = new Set();
  function hex2(n) { return ('0' + n.toString(16)).slice(-2); }

  function recolor(text) {
    if (!text) return text;
    text = text.replace(/#([0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{4}|[0-9a-fA-F]{3})\b/g, function (m, hx) {
      if (produced.has(m.toLowerCase())) return m;
      if (hx.length <= 4) hx = hx.split('').map(function (ch) { return ch + ch; }).join('');
      var alpha = hx.length === 8 ? hx.slice(6) : '';
      var c = remap(parseInt(hx.slice(0, 2), 16), parseInt(hx.slice(2, 4), 16), parseInt(hx.slice(4, 6), 16));
      if (!c) return m;
      var out = '#' + hex2(c[0]) + hex2(c[1]) + hex2(c[2]) + alpha;
      produced.add(out); return out;
    });
    return text.replace(/rgba?\(\s*(\d+)[\s,]+(\d+)[\s,]+(\d+)\s*([,\/]\s*[\d.]+%?)?\s*\)/g, function (m, r, g, b, a) {
      if (produced.has(r + ',' + g + ',' + b)) return m;
      var c = remap(+r, +g, +b);
      if (!c) return m;
      produced.add(c.join(','));
      return a ? 'rgba(' + c.join(',') + ',' + a.replace(/[,\/]\s*/, '') + ')' : 'rgb(' + c.join(',') + ')';
    });
  }

  var done = new WeakSet();
  function themeLink(link) {
    if (done.has(link) || !link.href || link.href.indexOf(location.origin) !== 0) return;
    done.add(link);
    fetch(link.href).then(function (r) { return r.text(); }).then(function (css) {
      var style = document.createElement('style');
      style.setAttribute('data-theme-copy', link.getAttribute('href'));
      style.textContent = recolor(css).replace(/url\((['"]?)(?!data:|https?:|\/)/g, 'url($1' + link.href.replace(/[^/]*$/, ''));
      link.after(style);
      link.media = 'not all';
    });
  }
  function themeInline(el) {
    if (el.nodeType !== 1) return;
    var st = el.getAttribute('style');
    if (st) { var n = recolor(st); if (n !== st) el.setAttribute('style', n); }
    ['fill', 'stroke', 'stop-color'].forEach(function (a) {
      var v = el.getAttribute(a);
      if (v) { var nv = recolor(v); if (nv !== v) el.setAttribute(a, nv); }
    });
  }
  function sweep(root) {
    if (root.nodeType !== 1) return;
    if (root.matches('link[rel="stylesheet"]')) themeLink(root);
    if (root.tagName === 'STYLE' && !root.hasAttribute('data-theme-copy')) {
      var t = recolor(root.textContent); if (t !== root.textContent) root.textContent = t;
    }
    themeInline(root);
    root.querySelectorAll('link[rel="stylesheet"], style:not([data-theme-copy]), [style], [fill], [stroke], [stop-color]').forEach(function (el) {
      if (el.matches('link')) themeLink(el);
      else if (el.tagName === 'STYLE') { var t = recolor(el.textContent); if (t !== el.textContent) el.textContent = t; }
      else themeInline(el);
    });
  }

  window.__hxThemeState = {
    key: key,
    themes: THEMES,
    setTheme: function (id) {
      var u = new URL(location.href);
      u.searchParams.set('mau', id);
      location.href = u.toString();
    }
  };

  if (theme) {
    sweep(document.documentElement);
    new MutationObserver(function (muts) {
      muts.forEach(function (m) {
        if (m.type === 'attributes') themeInline(m.target);
        else m.addedNodes.forEach(sweep);
      });
    }).observe(document.documentElement, { subtree: true, childList: true, attributes: true, attributeFilter: ['style', 'fill', 'stroke'] });
  }
})();
