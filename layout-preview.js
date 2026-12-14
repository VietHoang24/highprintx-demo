/* Xem thử layout trang chủ: thêm ?layout=1 hoặc ?layout=2 vào URL (hoặc bấm thanh Layout góc trái dưới).
   ?layout=0 trở về bố cục gốc. Chỉ dùng để xem thử trên máy, không sửa file CSS/JS gốc. */
(function () {
  var LAYOUTS = [
    { id: "0", label: "Gốc", title: "Bố cục gốc hiện tại" },
    { id: "1", label: "Lookbook", title: "Lookbook Tạp chí (Editorial)" },
    { id: "2", label: "Boutique", title: "Boutique Sidebar Trái" }
  ];

  var THEME_OPTS = [
    { id: "0", label: "Gốc" },
    { id: "1", label: "Hồng phấn" },
    { id: "2", label: "Oải hương" },
    { id: "3", label: "Mauve" },
    { id: "4", label: "Xanh mint" },
    { id: "5", label: "Xanh rêu" }
  ];

  var VALID_IDS = { "0": 1, "1": 1, "2": 1 };
  var STORAGE_KEY = "hx_layout";
  var OPEN_KEY = "hx_preview_open";
  var STYLE_ID = "hx-layout-preview-style";
  var SWITCHER_ID = "hx-layout-switcher";

  function normalizeLayoutId(val) {
    if (val === "4") return "2";
    if (val === "3") return "0";
    return VALID_IDS[val] ? val : "0";
  }

  var params = new URLSearchParams(location.search);
  var rawUrlLayout = params.get("layout");
  var currentLayout = "0";

  try {
    var stored = sessionStorage.getItem(STORAGE_KEY);
    if (stored !== null) currentLayout = normalizeLayoutId(stored);
  } catch (e) {}

  if (rawUrlLayout !== null) {
    currentLayout = normalizeLayoutId(rawUrlLayout);
    try {
      sessionStorage.setItem(STORAGE_KEY, currentLayout);
    } catch (e) {}
  }

  var scheduledRaf = 0;
  var observer = null;

  var CSS_TEXT = [
    "@font-face{font-family:'HxEditorialSerif';src:url('/assets/noto-serif-display-vi-DFbxIfOw.woff2') format('woff2');font-style:normal;font-weight:400 700;font-stretch:62.5% 100%;font-display:swap;}",
    "@font-face{font-family:'HxEditorialSerif';src:url('/assets/noto-serif-display-vi-italic-CgCXsjnN.woff2') format('woff2');font-style:italic;font-weight:400 700;font-stretch:62.5% 100%;font-display:swap;}",

    /* Safe overflow so sticky & sections never break */
    "html[data-hx-home-active='1']:not([data-hx-layout='0']) body,html[data-hx-home-active='1']:not([data-hx-layout='0']) #app-shell{overflow-x:clip!important;}",

    /* Shared fix for custom-shirt lead banner (clean light Atelier card, 4 children on 3-col grid) */
    "html[data-hx-home-active='1']:not([data-hx-layout='0']) [data-home-rail='custom-shirt'] .home-rail-track>.home-rail-lead{grid-column:1 / -1;display:grid!important;grid-template-columns:1fr;gap:8px;padding:16px;border-radius:16px;background:var(--store-white)!important;color:var(--store-ink)!important;border:1px solid var(--store-line);box-shadow:none!important;align-self:auto;flex:initial!important;width:auto!important;}",
    "html[data-hx-home-active='1']:not([data-hx-layout='0']) [data-home-rail='custom-shirt'] .home-rail-lead-icon{width:42px;height:42px;border-radius:12px;background:var(--store-primary-soft);color:var(--store-primary);display:grid;place-items:center;justify-self:start;}",
    "html[data-hx-home-active='1']:not([data-hx-layout='0']) [data-home-rail='custom-shirt'] .home-rail-lead strong{font-size:17px;line-height:1.25;color:var(--store-ink)!important;margin:0;}",
    "html[data-hx-home-active='1']:not([data-hx-layout='0']) [data-home-rail='custom-shirt'] .home-rail-lead-copy{color:var(--store-muted)!important;flex-grow:0!important;font-size:13px;line-height:1.45;}",
    "html[data-hx-home-active='1']:not([data-hx-layout='0']) [data-home-rail='custom-shirt'] .home-rail-lead-cta{background:var(--store-primary);color:#fff;border-radius:999px;padding:0 18px;min-height:40px;font-size:13px;font-weight:750;justify-self:start;margin-top:4px;transition:background .16s,color .16s,transform .16s;}",
    "@media (min-width:768px){",
    "  html[data-hx-home-active='1']:not([data-hx-layout='0']) [data-home-rail='custom-shirt'] .home-rail-track>.home-rail-lead{grid-template-columns:auto minmax(0,1fr) auto;column-gap:16px;row-gap:2px;padding:16px 20px;align-items:center;}",
    "  html[data-hx-home-active='1']:not([data-hx-layout='0']) [data-home-rail='custom-shirt'] .home-rail-lead-icon{grid-column:1;grid-row:1 / span 2;align-self:center;}",
    "  html[data-hx-home-active='1']:not([data-hx-layout='0']) [data-home-rail='custom-shirt'] .home-rail-lead strong{grid-column:2;grid-row:1;align-self:end;}",
    "  html[data-hx-home-active='1']:not([data-hx-layout='0']) [data-home-rail='custom-shirt'] .home-rail-lead-copy{grid-column:2;grid-row:2;align-self:start;}",
    "  html[data-hx-home-active='1']:not([data-hx-layout='0']) [data-home-rail='custom-shirt'] .home-rail-lead-cta{grid-column:3;grid-row:1 / span 2;align-self:center;margin-top:0;white-space:nowrap;}",
    "}",

    /* Shared fix for product cards & aligned price/cart row across rails */
    "html[data-hx-home-active='1']:not([data-hx-layout='0']) [data-home-rail='custom-shirt'] .home-rail-track>.store-product-card{display:flex!important;flex-direction:column!important;flex:initial!important;width:auto!important;min-width:0!important;}",
    "html[data-hx-home-active='1']:not([data-hx-layout='0']) [data-home-rail='custom-shirt'] .home-rail-track>.store-product-card .store-product-visual{width:100%;}",
    "html[data-hx-home-active='1']:not([data-hx-layout='0']) .home-rail .store-product-info{flex:1;display:flex;flex-direction:column;justify-content:space-between;}",

    /* Shared fix for single-item add-ons, 5-item perks & centered intro video */
    "html[data-hx-home-active='1']:not([data-hx-layout='0']) .home-addon-list{grid-template-columns:minmax(0,560px)!important;}",
    "html[data-hx-home-active='1']:not([data-hx-layout='0']) .intro-video-section--home{background:#1b1515;color:#fff;border-radius:26px;padding:34px 20px;margin-top:36px;}",
    "html[data-hx-home-active='1']:not([data-hx-layout='0']) .intro-video-section--home .intro-video-title{color:#fff;}",
    "html[data-hx-home-active='1']:not([data-hx-layout='0']) .intro-video-section--home .intro-video-track{justify-content:center;padding:4px 0 12px!important;}",
    "html[data-hx-home-active='1']:not([data-hx-layout='0']) .intro-video-section--home .intro-video-card{background:rgba(255,255,255,0.08);border-color:rgba(255,255,255,0.16);}",

    /* =====================================================================
       LAYOUT 1: LOOKBOOK TAP CHI (EDITORIAL - CLEAN, NON-BROKEN)
       ===================================================================== */
    "html[data-hx-layout='1'][data-hx-home-active='1'] .store-home{display:flex;flex-direction:column;gap:0;}",
    "html[data-hx-layout='1'][data-hx-home-active='1'] .store-home>.home-top{order:1;}",
    "html[data-hx-layout='1'][data-hx-home-active='1'] .store-home>.home-shortcuts{order:2;}",
    "html[data-hx-layout='1'][data-hx-home-active='1'] .store-home>.home-promise{order:3;}",
    "html[data-hx-layout='1'][data-hx-home-active='1'] .store-home>[data-home-rail='custom-shirt']{order:4;}",
    "html[data-hx-layout='1'][data-hx-home-active='1'] .store-home>[data-home-rail='hot']{order:5;}",
    "html[data-hx-layout='1'][data-hx-home-active='1'] .store-home>.store-about-section{order:6;}",
    "html[data-hx-layout='1'][data-hx-home-active='1'] .store-home>[data-home-rail='sweater']{order:7;}",
    "html[data-hx-layout='1'][data-hx-home-active='1'] .store-home>[data-home-rail='longsleeve']{order:8;}",
    "html[data-hx-layout='1'][data-hx-home-active='1'] .store-home>[data-home-rail='under-200k']{order:9;}",
    "html[data-hx-layout='1'][data-hx-home-active='1'] .store-home>.home-all-products{order:10;}",
    "html[data-hx-layout='1'][data-hx-home-active='1'] .store-home>.home-addons{order:11;}",
    "html[data-hx-layout='1'][data-hx-home-active='1'] .store-home>.store-coupon-section{order:12;}",
    "html[data-hx-layout='1'][data-hx-home-active='1'] .store-home>.intro-video-section{order:13;}",
    "html[data-hx-layout='1'][data-hx-home-active='1'] .store-home>.store-instagram-section{order:14;}",
    "html[data-hx-layout='1'][data-hx-home-active='1'] .store-home>.home-perks{order:15;}",

    /* Editorial Masthead above clean banner (no text overlaid on ad banner) */
    "html[data-hx-layout='1'][data-hx-home-active='1'] .lp1-masthead{display:grid;gap:14px;padding:6px 2px 18px;border-bottom:1px solid var(--store-line);margin-bottom:18px;}",
    "html[data-hx-layout='1'][data-hx-home-active='1'] .lp1-masthead-eyebrow{display:inline-block;font-size:10.5px;font-weight:800;letter-spacing:0.2em;text-transform:uppercase;color:var(--store-primary);margin-bottom:6px;}",
    "html[data-hx-layout='1'][data-hx-home-active='1'] .lp1-masthead-title{font-family:'HxEditorialSerif',Georgia,serif;font-size:clamp(28px,4.8vw,48px);font-weight:600;line-height:1.06;letter-spacing:-0.015em;margin:0;color:var(--store-ink);}",
    "html[data-hx-layout='1'][data-hx-home-active='1'] .lp1-masthead-right{display:flex;flex-direction:column;gap:12px;justify-content:center;}",
    "html[data-hx-layout='1'][data-hx-home-active='1'] .lp1-masthead-desc{margin:0;font-size:13.5px;line-height:1.6;color:var(--store-muted);max-width:460px;}",
    "html[data-hx-layout='1'][data-hx-home-active='1'] .lp1-masthead-ctas{display:flex;flex-wrap:wrap;gap:10px;}",
    "html[data-hx-layout='1'][data-hx-home-active='1'] .lp1-masthead-ctas a{display:inline-flex;align-items:center;justify-content:center;min-height:42px;padding:0 18px;border-radius:999px;font-size:13px;font-weight:750;text-decoration:none;transition:transform .16s;}",
    "html[data-hx-layout='1'][data-hx-home-active='1'] .lp1-masthead-ctas a.is-main{background:var(--store-primary);color:#fff;}",
    "html[data-hx-layout='1'][data-hx-home-active='1'] .lp1-masthead-ctas a.is-ghost{background:var(--store-white);color:var(--store-ink);border:1px solid var(--store-line);}",
    "html[data-hx-layout='1'][data-hx-home-active='1'] .lp1-masthead-ctas a:hover{transform:translateY(-1px);}",
    "html[data-hx-layout='1'][data-hx-home-active='1'] .store-hero-actions-corner{display:none!important;}",
    "html[data-hx-layout='1'][data-hx-home-active='1'] .store-hero{width:100%;aspect-ratio:1200/630;height:auto!important;border-radius:20px;}",

    /* Headings & Editorial typography */
    "html[data-hx-layout='1'][data-hx-home-active='1'] .store-section-head{border-bottom:1px solid var(--store-line);padding-bottom:12px;margin-bottom:18px;}",
    "html[data-hx-layout='1'][data-hx-home-active='1'] .store-section-head h2,html[data-hx-layout='1'][data-hx-home-active='1'] .store-about-copy h2,html[data-hx-layout='1'][data-hx-home-active='1'] .home-perks h2,html[data-hx-layout='1'][data-hx-home-active='1'] .intro-video-section--home .intro-video-title{font-family:'HxEditorialSerif',Georgia,serif;font-weight:500;letter-spacing:-0.01em;}",

    /* Stories -> Editorial Pills */
    "html[data-hx-layout='1'][data-hx-home-active='1'] .home-shortcuts{gap:10px;padding:12px 0 4px;}",
    "html[data-hx-layout='1'][data-hx-home-active='1'] .home-story-item{flex-direction:row;min-width:auto;background:var(--store-white);border:1px solid var(--store-line);border-radius:999px;padding:5px 14px 5px 5px;gap:10px;box-shadow:none;}",
    "html[data-hx-layout='1'][data-hx-home-active='1'] .home-story-ring{width:38px;height:38px;padding:2px;box-shadow:none;}",
    "html[data-hx-layout='1'][data-hx-home-active='1'] .home-story-label{max-width:none;font-size:12.5px;font-weight:700;}",

    /* Promise -> Hairline Editorial Strip */
    "html[data-hx-layout='1'][data-hx-home-active='1'] .home-promise{background:transparent;border:0;border-top:1px solid var(--store-line);border-bottom:1px solid var(--store-line);border-radius:0;margin-top:18px;}",
    "html[data-hx-layout='1'][data-hx-home-active='1'] .home-promise li{padding:14px 12px;}",
    "html[data-hx-layout='1'][data-hx-home-active='1'] .home-promise b{font-family:'HxEditorialSerif',Georgia,serif;font-weight:600;}",

    /* Custom-shirt Editorial Lead Accent (clean, borderless 4:5 gallery matching rest of Lookbook) */
    "html[data-hx-layout='1'][data-hx-home-active='1'] [data-home-rail='custom-shirt'] .home-rail-track>.home-rail-lead{border-left:3px solid var(--store-primary);}",
    "html[data-hx-layout='1'][data-hx-home-active='1'] [data-home-rail='custom-shirt'] .home-rail-lead strong{font-family:'HxEditorialSerif',Georgia,serif;font-size:20px;font-weight:600;}",

    /* Borderless 4:5 Lookbook Cards for all rails (including custom-shirt) */
    "html[data-hx-layout='1'][data-hx-home-active='1'] .home-rail .store-product-card{background:transparent;border:0;border-radius:0;box-shadow:none;display:flex!important;flex-direction:column!important;flex:initial!important;width:auto!important;min-width:0!important;}",
    "html[data-hx-layout='1'][data-hx-home-active='1'] .home-rail .store-product-card:hover{transform:translateY(-3px);box-shadow:none;}",
    "html[data-hx-layout='1'][data-hx-home-active='1'] .home-rail .store-product-visual{aspect-ratio:4/5;border-radius:14px;background:var(--store-primary-soft);width:100%;}",
    "html[data-hx-layout='1'][data-hx-home-active='1'] .home-rail .store-product-info{padding:10px 2px 4px;}",
    "html[data-hx-layout='1'][data-hx-home-active='1'] .home-rail .store-product-info h3{font-weight:600;min-height:36px;}",

    /* Mobile & Tablet clean 2-col product grids (4 items each, no horizontal overflow) */
    "html[data-hx-layout='1'][data-hx-home-active='1'] .home-rail .home-rail-track{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:12px!important;margin-inline:0!important;padding:0!important;overflow:visible!important;}",
    "html[data-hx-layout='1'][data-hx-home-active='1'] [data-home-rail='custom-shirt'] .home-rail-track>.store-product-card:nth-child(n+6){display:none!important;}",
    "html[data-hx-layout='1'][data-hx-home-active='1'] .home-rail:not([data-home-rail='custom-shirt']) .home-rail-track>:nth-child(n+5){display:none!important;}",
    "html[data-hx-layout='1'][data-hx-home-active='1'] .store-instagram-grid>:nth-child(n+5){display:none!important;}",

    /* About -> Soft Tinted Editorial Story */
    "html[data-hx-layout='1'][data-hx-home-active='1'] .store-about-section{background:var(--store-primary-soft);border:0;border-radius:24px;box-shadow:none;}",
    "html[data-hx-layout='1'][data-hx-home-active='1'] .store-about-copy h2{font-size:clamp(26px,4vw,38px);}",

    "@media (min-width:960px){",
    "  html[data-hx-layout='1'][data-hx-home-active='1'] .lp1-masthead{grid-template-columns:minmax(0,1.25fr) minmax(0,0.9fr);align-items:end;gap:28px;padding:8px 0 22px;margin-bottom:22px;}",
    "  html[data-hx-layout='1'][data-hx-home-active='1'] .home-top.has-top-picks{display:block!important;}",
    "  html[data-hx-layout='1'][data-hx-home-active='1'] .home-top.has-top-picks>.store-hero{width:100%!important;max-width:none!important;border-radius:24px!important;}",
    "  html[data-hx-layout='1'][data-hx-home-active='1'] .home-top-picks{display:flex!important;flex-direction:row;align-items:center;gap:18px;margin-top:16px;border-radius:20px;padding:16px 20px;}",
    "  html[data-hx-layout='1'][data-hx-home-active='1'] .home-top-picks-head{flex-direction:column;align-items:flex-start;min-width:160px;gap:4px;}",
    "  html[data-hx-layout='1'][data-hx-home-active='1'] .home-top-picks-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;flex:1;min-width:0;}",
    "  html[data-hx-layout='1'][data-hx-home-active='1'] .home-top-pick{display:grid!important;grid-template-columns:64px minmax(0,1fr);column-gap:12px;row-gap:3px;align-items:center;background:var(--store-paper);padding:10px 12px;border-radius:14px;min-width:0;}",
    "  html[data-hx-layout='1'][data-hx-home-active='1'] .home-top-pick-media{grid-column:1;grid-row:1 / span 3;width:64px;height:64px;border-radius:10px;}",
    "  html[data-hx-layout='1'][data-hx-home-active='1'] .home-top-pick-name{grid-column:2;grid-row:1;font-size:13px;}",
    "  html[data-hx-layout='1'][data-hx-home-active='1'] .home-top-pick-price{grid-column:2;grid-row:2;}",
    "  html[data-hx-layout='1'][data-hx-home-active='1'] .home-top-pick .store-saving{grid-column:2;grid-row:3;justify-self:start;margin-top:2px;}",
    "  html[data-hx-layout='1'][data-hx-home-active='1'] .home-top-picks-cta{flex:0 0 auto;padding:0 18px;white-space:nowrap;}",
    "  html[data-hx-layout='1'][data-hx-home-active='1'] [data-home-rail='custom-shirt'] .home-rail-track>.home-rail-lead{padding:16px 22px;}",
    "  html[data-hx-layout='1'][data-hx-home-active='1'] .home-rail .home-rail-track{grid-template-columns:repeat(4,minmax(0,1fr))!important;gap:20px!important;}",
    "  html[data-hx-layout='1'][data-hx-home-active='1'] .home-rail.has-top-picks .home-rail-track>:nth-child(-n+4){display:flex!important;}",
    "  html[data-hx-layout='1'][data-hx-home-active='1'] .store-instagram-grid{grid-template-columns:repeat(4,minmax(0,1fr));gap:14px;}",
    "  html[data-hx-layout='1'][data-hx-home-active='1'] .store-instagram-grid a:first-child{grid-column:span 2;grid-row:span 2;}",
    "  html[data-hx-layout='1'][data-hx-home-active='1'] .store-instagram-grid>:nth-child(5){display:block!important;}",
    "  html[data-hx-layout='1'][data-hx-home-active='1'] .store-instagram-grid>:nth-child(n+6){display:none!important;}",
    "  html[data-hx-layout='1'][data-hx-home-active='1'] .home-perks ul{grid-template-columns:repeat(2,minmax(0,1fr));}",
    "}",

    /* =====================================================================
       LAYOUT 2: BOUTIQUE SIDEBAR TRAI + VOUCHER UU TIEN
       ===================================================================== */
    "html[data-hx-layout='2'][data-hx-home-active='1'] .lp2-sidebar{background:var(--store-white);border:1px solid var(--store-line);border-radius:22px;padding:14px;box-shadow:var(--store-shadow-soft);margin-bottom:14px;}",
    "html[data-hx-layout='2'][data-hx-home-active='1'] .lp2-side-title{font-size:11px;font-weight:800;letter-spacing:0.12em;text-transform:uppercase;color:var(--store-muted);margin:0 0 10px;padding:0 4px;}",
    "html[data-hx-layout='2'][data-hx-home-active='1'] .lp2-nav{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;margin:0;padding:0;list-style:none;}",
    "html[data-hx-layout='2'][data-hx-home-active='1'] .lp2-nav::-webkit-scrollbar{display:none;}",
    "html[data-hx-layout='2'][data-hx-home-active='1'] .lp2-nav a{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 12px;border-radius:12px;background:var(--store-paper);color:var(--store-ink);font-size:12.5px;font-weight:700;white-space:nowrap;text-decoration:none;border:1px solid transparent;transition:all .16s;}",
    "html[data-hx-layout='2'][data-hx-home-active='1'] .lp2-nav a:hover,html[data-hx-layout='2'][data-hx-home-active='1'] .lp2-nav a.is-active{background:var(--store-primary-soft);color:var(--store-primary);border-color:rgba(141,42,44,0.18);}",
    "html[data-hx-layout='2'][data-hx-home-active='1'] .lp2-nav em{font-style:normal;font-size:11px;font-weight:800;opacity:0.75;}",
    "html[data-hx-layout='2'][data-hx-home-active='1'] .lp2-side-cta,html[data-hx-layout='2'][data-hx-home-active='1'] .lp2-side-trust{display:none;}",

    /* Compact custom-shirt Atelier strip + soft pill CTA for Boutique */
    "html[data-hx-layout='2'][data-hx-home-active='1'] [data-home-rail='custom-shirt'] .home-rail-track>.home-rail-lead{padding:13px 18px;}",
    "html[data-hx-layout='2'][data-hx-home-active='1'] [data-home-rail='custom-shirt'] .home-rail-lead-icon{width:38px;height:38px;border-radius:10px;}",
    "html[data-hx-layout='2'][data-hx-home-active='1'] [data-home-rail='custom-shirt'] .home-rail-lead strong{font-size:15.5px;}",
    "html[data-hx-layout='2'][data-hx-home-active='1'] [data-home-rail='custom-shirt'] .home-rail-lead-cta{background:var(--store-primary-soft);color:var(--store-primary);min-height:36px;padding:0 15px;font-size:12.5px;}",
    "html[data-hx-layout='2'][data-hx-home-active='1'] [data-home-rail='custom-shirt'] .home-rail-track>.home-rail-lead:hover .home-rail-lead-cta{background:var(--store-primary);color:#fff;}",

    /* Mobile clean 2-col for custom-shirt in Boutique */
    "html[data-hx-layout='2'][data-hx-home-active='1'] [data-home-rail='custom-shirt'] .home-rail-track{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:12px!important;margin-inline:0!important;padding:0!important;overflow:visible!important;}",
    "html[data-hx-layout='2'][data-hx-home-active='1'] [data-home-rail='custom-shirt'] .home-rail-track>.store-product-card:nth-child(n+6){display:none!important;}",

    "@media (min-width:1024px){",
    "  html[data-hx-layout='2'][data-hx-home-active='1'] .store-home{width:min(100% - 48px,1340px)!important;display:grid;grid-template-columns:264px minmax(0,1fr);gap:28px;align-items:start;}",
    "  html[data-hx-layout='2'][data-hx-home-active='1'] .store-home>*:not(.lp2-sidebar){grid-column:2;min-width:0;margin-top:0!important;}",
    "  html[data-hx-layout='2'][data-hx-home-active='1'] .store-home>.lp2-sidebar{grid-column:1;grid-row:1 / span 24;position:sticky;top:92px;align-self:start;padding:18px;margin-bottom:0;display:flex;flex-direction:column;gap:16px;}",
    "  html[data-hx-layout='2'][data-hx-home-active='1'] .lp2-nav{flex-direction:column;overflow:visible;gap:4px;}",
    "  html[data-hx-layout='2'][data-hx-home-active='1'] .lp2-nav a{background:transparent;padding:9px 12px;}",
    "  html[data-hx-layout='2'][data-hx-home-active='1'] .lp2-side-cta{display:flex;flex-direction:column;gap:8px;background:var(--store-primary);color:#fff;border-radius:18px;padding:16px;text-decoration:none;}",
    "  html[data-hx-layout='2'][data-hx-home-active='1'] .lp2-side-cta b{font-size:15px;line-height:1.25;}",
    "  html[data-hx-layout='2'][data-hx-home-active='1'] .lp2-side-cta span{font-size:12px;color:rgba(255,255,255,0.84);line-height:1.45;}",
    "  html[data-hx-layout='2'][data-hx-home-active='1'] .lp2-side-cta strong{display:inline-flex;align-items:center;justify-content:center;background:#fff;color:var(--store-primary);border-radius:10px;min-height:36px;font-size:12.5px;margin-top:4px;}",
    "  html[data-hx-layout='2'][data-hx-home-active='1'] .lp2-side-trust{display:grid;gap:8px;padding-top:12px;border-top:1px solid var(--store-line);font-size:12px;color:var(--store-muted);}",
    "  html[data-hx-layout='2'][data-hx-home-active='1'] .lp2-side-trust div{display:flex;flex-direction:column;gap:1px;}",
    "  html[data-hx-layout='2'][data-hx-home-active='1'] .lp2-side-trust b{color:var(--store-ink);font-size:12.5px;}",

    /* Right column conversion-first ordering */
    "  html[data-hx-layout='2'][data-hx-home-active='1'] .store-home>.home-promise{display:none!important;}",
    "  html[data-hx-layout='2'][data-hx-home-active='1'] .store-home>.home-top{order:1;display:block!important;}",
    "  html[data-hx-layout='2'][data-hx-home-active='1'] .store-home>.home-top>.store-hero{width:100%!important;aspect-ratio:1200/560!important;height:auto!important;border-radius:26px;}",
    "  html[data-hx-layout='2'][data-hx-home-active='1'] .store-home>.home-top>.home-top-picks{display:flex!important;margin-top:16px;flex-direction:row;align-items:center;border-radius:20px;padding:14px 18px;gap:16px;}",
    "  html[data-hx-layout='2'][data-hx-home-active='1'] .store-home>.home-top>.home-top-picks .home-top-picks-head{flex-direction:column;align-items:flex-start;min-width:155px;gap:4px;}",
    "  html[data-hx-layout='2'][data-hx-home-active='1'] .store-home>.home-top>.home-top-picks .home-top-picks-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;flex:1;min-width:0;}",
    "  html[data-hx-layout='2'][data-hx-home-active='1'] .store-home>.home-top>.home-top-picks .home-top-pick{display:grid!important;grid-template-columns:58px minmax(0,1fr);column-gap:10px;row-gap:2px;align-items:center;background:var(--store-paper);padding:9px 12px;border-radius:14px;min-width:0;}",
    "  html[data-hx-layout='2'][data-hx-home-active='1'] .store-home>.home-top>.home-top-picks .home-top-pick-media{grid-column:1;grid-row:1 / span 3;width:58px;height:58px;border-radius:10px;}",
    "  html[data-hx-layout='2'][data-hx-home-active='1'] .store-home>.home-top>.home-top-picks .home-top-pick-name{grid-column:2;grid-row:1;font-size:13px;}",
    "  html[data-hx-layout='2'][data-hx-home-active='1'] .store-home>.home-top>.home-top-picks .home-top-pick-price{grid-column:2;grid-row:2;}",
    "  html[data-hx-layout='2'][data-hx-home-active='1'] .store-home>.home-top>.home-top-picks .home-top-pick .store-saving{grid-column:2;grid-row:3;justify-self:start;margin-top:2px;}",
    "  html[data-hx-layout='2'][data-hx-home-active='1'] .store-home>.home-top>.home-top-picks .home-top-picks-cta{white-space:nowrap;padding:0 16px;}",
    "  html[data-hx-layout='2'][data-hx-home-active='1'] .store-home>.store-coupon-section{order:2;}",
    "  html[data-hx-layout='2'][data-hx-home-active='1'] .store-home>.home-shortcuts{order:3;justify-content:flex-start!important;margin:4px 0!important;padding:4px 0!important;}",
    "  html[data-hx-layout='2'][data-hx-home-active='1'] .store-home>[data-home-rail='custom-shirt']{order:4;}",
    "  html[data-hx-layout='2'][data-hx-home-active='1'] .store-home>[data-home-rail='hot']{order:5;}",
    "  html[data-hx-layout='2'][data-hx-home-active='1'] .store-home>[data-home-rail='longsleeve']{order:6;}",
    "  html[data-hx-layout='2'][data-hx-home-active='1'] .store-home>[data-home-rail='sweater']{order:7;}",
    "  html[data-hx-layout='2'][data-hx-home-active='1'] .store-home>[data-home-rail='under-200k']{order:8;}",
    "  html[data-hx-layout='2'][data-hx-home-active='1'] .store-home>.home-addons{order:9;}",
    "  html[data-hx-layout='2'][data-hx-home-active='1'] .store-home>.home-all-products{order:10;}",
    "  html[data-hx-layout='2'][data-hx-home-active='1'] .store-home>.intro-video-section{order:11;}",
    "  html[data-hx-layout='2'][data-hx-home-active='1'] .store-home>.store-about-section{order:12;}",
    "  html[data-hx-layout='2'][data-hx-home-active='1'] .store-home>.store-instagram-section{order:13;}",
    "  html[data-hx-layout='2'][data-hx-home-active='1'] .store-home>.home-perks{order:14;}",

    /* Spacious 3-col rails: custom-shirt = banner + 6 cards (2..7); longsleeve = 3 cards; others = 6 cards */
    "  html[data-hx-layout='2'][data-hx-home-active='1'] .home-rail .home-rail-track{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:18px;margin-inline:0!important;padding:0!important;overflow:visible!important;}",
    "  html[data-hx-layout='2'][data-hx-home-active='1'] .home-rail .home-rail-track>.store-product-card{display:flex!important;flex-direction:column!important;flex:initial!important;width:auto!important;min-width:0!important;}",
    "  html[data-hx-layout='2'][data-hx-home-active='1'] .home-rail.has-top-picks .home-rail-track>:nth-child(-n+6){display:flex!important;}",
    "  html[data-hx-layout='2'][data-hx-home-active='1'] [data-home-rail='custom-shirt'] .home-rail-track>.store-product-card:nth-child(n+2):nth-child(-n+7){display:flex!important;}",
    "  html[data-hx-layout='2'][data-hx-home-active='1'] [data-home-rail='custom-shirt'] .home-rail-track>.store-product-card:nth-child(n+8){display:none!important;}",
    "  html[data-hx-layout='2'][data-hx-home-active='1'] [data-home-rail='longsleeve'] .home-rail-track>:nth-child(n+4){display:none!important;}",
    "  html[data-hx-layout='2'][data-hx-home-active='1'] .home-rail:not([data-home-rail='custom-shirt']):not([data-home-rail='longsleeve']) .home-rail-track>:nth-child(n+7){display:none!important;}",
    "  html[data-hx-layout='2'][data-hx-home-active='1'] .store-instagram-grid{grid-template-columns:repeat(4,minmax(0,1fr));gap:14px;}",
    "  html[data-hx-layout='2'][data-hx-home-active='1'] .store-instagram-grid>:nth-child(n+5){display:none!important;}",
    "  html[data-hx-layout='2'][data-hx-home-active='1'] .home-perks ul{grid-template-columns:repeat(2,minmax(0,1fr));}",
    "}",

    /* Unified compact preview pill + popover */
    "#" + SWITCHER_ID + "{position:fixed;left:12px;bottom:12px;z-index:2147483647;font:600 12px system-ui,-apple-system,sans-serif;}",
    ".hx-pv-pill{display:inline-flex;align-items:center;gap:8px;height:36px;padding:0 12px;border:1px solid rgba(255,255,255,0.14);border-radius:999px;background:rgba(22,20,20,0.92);color:#fff;backdrop-filter:blur(12px);cursor:pointer;box-shadow:0 8px 24px rgba(0,0,0,0.28);font:inherit;white-space:nowrap;transition:transform .16s,background .16s;}",
    ".hx-pv-pill:hover{transform:translateY(-1px);background:rgba(22,20,20,0.98);}",
    ".hx-pv-dot{width:9px;height:9px;border-radius:50%;flex:none;box-shadow:0 0 0 1.5px rgba(255,255,255,0.55);}",
    ".hx-pv-caret{font-size:10px;opacity:0.75;transition:transform .18s;}",
    "#" + SWITCHER_ID + ".is-open .hx-pv-caret{transform:rotate(180deg);}",
    ".hx-pv-pop{display:none;position:absolute;left:0;bottom:44px;width:264px;max-width:calc(100vw - 24px);padding:12px;border-radius:14px;background:rgba(22,20,20,0.94);color:#fff;border:1px solid rgba(255,255,255,0.12);backdrop-filter:blur(14px);box-shadow:0 16px 40px rgba(0,0,0,0.38);}",
    "#" + SWITCHER_ID + ".is-open .hx-pv-pop{display:grid;gap:10px;}",
    ".hx-pv-head{display:flex;align-items:center;justify-content:space-between;font-size:11px;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;color:#d6d3d1;}",
    ".hx-pv-close{width:22px;height:22px;border:0;border-radius:999px;background:rgba(255,255,255,0.1);color:#fff;cursor:pointer;display:grid;place-items:center;font:700 14px/1 system-ui,sans-serif;padding:0;}",
    ".hx-pv-close:hover{background:rgba(255,255,255,0.2);}",
    ".hx-pv-sec{display:grid;gap:6px;}",
    ".hx-pv-lbl{font-size:10.5px;font-weight:700;color:#a8a29e;letter-spacing:0.04em;text-transform:uppercase;}",
    ".hx-pv-layouts{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px;}",
    ".hx-pv-themes{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px;}",
    ".hx-pv-btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;border:1px solid rgba(255,255,255,0.1);background:rgba(255,255,255,0.06);color:#f5f5f4;border-radius:8px;padding:7px 8px;font:600 11.5px/1.2 system-ui,-apple-system,sans-serif;cursor:pointer;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;transition:background .14s,color .14s,border-color .14s;}",
    ".hx-pv-themes .hx-pv-btn{justify-content:flex-start;}",
    ".hx-pv-btn:hover{background:rgba(255,255,255,0.14);}",
    ".hx-pv-btn.is-active{background:#fff;color:#111;border-color:#fff;}",
    ".hx-sw-0{background:#8d2a2c;}",
    ".hx-sw-1{background:#c55470;}",
    ".hx-sw-2{background:#8463b8;}",
    ".hx-sw-3{background:#a25d88;}",
    ".hx-sw-4{background:#459e88;}",
    ".hx-sw-5{background:#59735d;}",
    "@media (max-width:640px){",
    "  #" + SWITCHER_ID + "{bottom:76px;left:10px;}",
    "}"
  ].join("\n");

  function injectStyles() {
    var existing = document.getElementById(STYLE_ID);
    if (!existing) {
      existing = document.createElement("style");
      existing.id = STYLE_ID;
      existing.setAttribute("data-theme-copy", "layout-preview");
      existing.textContent = CSS_TEXT;
    }
    var head = document.head || document.documentElement;
    if (existing.parentNode !== head || head.lastElementChild !== existing) {
      head.appendChild(existing);
    }
  }

  function clearInjectedDom(home) {
    document.querySelectorAll('[data-lp-injected="1"]').forEach(function (el) {
      el.remove();
    });
    if (home) {
      home.removeAttribute("data-lp-enhanced");
    }
  }

  function makeEl(tag, className, html) {
    var el = document.createElement(tag);
    el.setAttribute("data-lp-injected", "1");
    if (className) el.className = className;
    if (html !== undefined) el.innerHTML = html;
    return el;
  }

  function revealCardsInSection(section) {
    if (!section) return;
    section.querySelectorAll(".store-product-card.reveal-ready").forEach(function (card) {
      card.classList.add("is-visible");
    });
  }

  function enhanceLayout1(home) {
    var homeTop = home.querySelector(".home-top");
    if (homeTop && !homeTop.querySelector(".lp1-masthead")) {
      var masthead = makeEl(
        "div",
        "lp1-masthead",
        [
          "<div>",
          '  <span class="lp1-masthead-eyebrow">LOOKBOOK 2026 · HIGHXPRINT</span>',
          '  <h2 class="lp1-masthead-title">Mặc chung một câu chuyện</h2>',
          "</div>",
          '<div class="lp1-masthead-right">',
          '  <p class="lp1-masthead-desc">Áo đôi cotton 250–410GSM &amp; bộ sưu tập thêu tên kỷ niệm dành riêng cho hai bạn.</p>',
          '  <div class="lp1-masthead-ctas">',
          '    <a class="is-main" href="/cua-hang">Khám phá BST mới</a>',
          '    <a class="is-ghost" href="/ao-doi-thiet-ke-rieng">Thêu tên riêng</a>',
          "  </div>",
          "</div>"
        ].join("")
      );
      homeTop.insertBefore(masthead, homeTop.firstChild);
    }
    home.querySelectorAll(".home-rail").forEach(revealCardsInSection);
  }

  function enhanceLayout2(home) {
    var sections = [
      { sel: '[data-home-rail="custom-shirt"]', label: "Áo thêu riêng", id: "lp2-sec-custom", countSel: ".store-product-card, .custom-shirt-sample" },
      { sel: '[data-home-rail="hot"]', label: "Đang hot", id: "lp2-sec-hot", countSel: ".store-product-card" },
      { sel: '[data-home-rail="longsleeve"]', label: "Áo tay dài", id: "lp2-sec-longsleeve", countSel: ".store-product-card" },
      { sel: '[data-home-rail="sweater"]', label: "Sweater & Hoodie", id: "lp2-sec-sweater", countSel: ".store-product-card" },
      { sel: '[data-home-rail="under-200k"]', label: "Dưới 200K", id: "lp2-sec-under200k", countSel: ".store-product-card" },
      { sel: ".home-addons", label: "Mua kèm quà nhỏ", id: "lp2-sec-addons", countSel: ".home-addon" },
      { sel: ".store-coupon-section", label: "Mã giảm giá", id: "lp2-sec-coupon", countSel: ".coupon-card" },
      { sel: ".intro-video-section", label: "Khoảnh khắc video", id: "lp2-sec-video", countSel: ".intro-video-card" },
      { sel: ".store-about-section", label: "Về HighXPrint", id: "lp2-sec-about", countSel: "" }
    ];

    var navItems = [];
    sections.forEach(function (sec) {
      var node = home.querySelector(sec.sel);
      if (!node) return;
      if (!node.id) node.id = sec.id;
      var count = sec.countSel ? node.querySelectorAll(sec.countSel).length : 0;
      navItems.push({ id: node.id, label: sec.label, count: count });
    });

    var navHtml = navItems
      .map(function (item, idx) {
        return (
          '<li><a href="#' +
          item.id +
          '" class="' +
          (idx === 0 ? "is-active" : "") +
          '"><span>' +
          item.label +
          "</span>" +
          (item.count > 0 ? "<em>" + item.count + "</em>" : "") +
          "</a></li>"
        );
      })
      .join("");

    var sidebar = makeEl(
      "aside",
      "lp2-sidebar",
      [
        '<div><p class="lp2-side-title">Khám phá nhanh</p><ul class="lp2-nav">' + navHtml + "</ul></div>",
        '<a class="lp2-side-cta" href="/ao-doi-thiet-ke-rieng">',
        "  <b>Thêu tên riêng của hai bạn</b>",
        "  <span>Xem trước chữ thêu, ngày kỷ niệm và màu áo ngay trên web.</span>",
        "  <strong>Thử thiết kế ngay →</strong>",
        "</a>",
        '<div class="lp2-side-trust">',
        "  <div><b>Rẻ hơn sàn</b><span>Chất cotton 250–410GSM dày dặn</span></div>",
        "  <div><b>Đổi size 15 ngày</b><span>Shipper đổi tận nhà với áo có sẵn</span></div>",
        "  <div><b>Freeship từ 2 áo</b><span>Giao toàn quốc 2–5 ngày, đồng kiểm</span></div>",
        "</div>"
      ].join("")
    );

    sidebar.querySelectorAll(".lp2-nav a").forEach(function (link) {
      link.addEventListener("click", function () {
        sidebar.querySelectorAll(".lp2-nav a").forEach(function (a) {
          a.classList.remove("is-active");
        });
        link.classList.add("is-active");
      });
    });

    home.insertBefore(sidebar, home.firstChild);
    home.querySelectorAll(".home-rail").forEach(revealCardsInSection);
  }

  function removeLegacyThemeBar() {
    if (!document.body) return;
    Array.prototype.slice.call(document.body.children).forEach(function (el) {
      if (el.tagName !== "DIV" || el.id === SWITCHER_ID) return;
      var st = el.getAttribute("style") || "";
      var txt = el.textContent || "";
      if (
        st.indexOf("2147483647") !== -1 &&
        (txt.indexOf("Hồng phấn") !== -1 || txt.indexOf("Tím oải hương") !== -1)
      ) {
        el.remove();
      }
    });
  }

  function syncHomeState() {
    injectStyles();
    removeLegacyThemeBar();
    var home = document.querySelector("#page-content .store-home") || document.querySelector(".store-home");
    var isHome = Boolean(home);
    document.documentElement.dataset.hxHomeActive = isHome ? "1" : "0";
    document.documentElement.dataset.hxLayout = currentLayout;

    if (!isHome) return;

    if (currentLayout === "0") {
      clearInjectedDom(home);
      return;
    }

    var enhancedFor = home.getAttribute("data-lp-enhanced");
    if (enhancedFor === currentLayout) return;

    clearInjectedDom(home);
    if (currentLayout === "1") enhanceLayout1(home);
    else if (currentLayout === "2") enhanceLayout2(home);

    home.setAttribute("data-lp-enhanced", currentLayout);
  }

  function scheduleSync() {
    if (scheduledRaf) return;
    scheduledRaf = requestAnimationFrame(function () {
      scheduledRaf = 0;
      syncHomeState();
    });
  }

  function setLayout(nextId) {
    nextId = normalizeLayoutId(nextId);
    currentLayout = nextId;
    try {
      sessionStorage.setItem(STORAGE_KEY, nextId);
    } catch (e) {}

    try {
      var u = new URL(location.href);
      u.searchParams.set("layout", nextId);
      history.replaceState(null, "", u.toString());
    } catch (e) {}

    var home = document.querySelector("#page-content .store-home") || document.querySelector(".store-home");
    clearInjectedDom(home);
    syncHomeState();
    updateSwitcherUi();

    if (window.scrollY > 120) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function getActiveThemeKey() {
    if (window.__hxThemeState && window.__hxThemeState.key) {
      return String(window.__hxThemeState.key);
    }
    try {
      return sessionStorage.getItem("mau") || "0";
    } catch (e) {
      return "0";
    }
  }

  function findLabel(list, id) {
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === id) return list[i].label;
    }
    return list[0].label;
  }

  function updateSwitcherUi() {
    var box = document.getElementById(SWITCHER_ID);
    if (!box) return;
    var themeKey = getActiveThemeKey();
    box.querySelectorAll("[data-lp-choice]").forEach(function (btn) {
      btn.classList.toggle("is-active", btn.getAttribute("data-lp-choice") === currentLayout);
    });
    box.querySelectorAll("[data-hx-theme-choice]").forEach(function (btn) {
      btn.classList.toggle("is-active", btn.getAttribute("data-hx-theme-choice") === themeKey);
    });
    var dot = box.querySelector(".hx-pv-pill .hx-pv-dot");
    if (dot) dot.className = "hx-pv-dot hx-sw-" + themeKey;
    var textEl = box.querySelector(".hx-pv-pill-text");
    if (textEl) {
      textEl.textContent = findLabel(LAYOUTS, currentLayout) + " · " + findLabel(THEME_OPTS, themeKey);
    }
  }

  function addSwitcher() {
    removeLegacyThemeBar();
    if (!document.body || document.getElementById(SWITCHER_ID)) return;

    var isOpen = false;
    try {
      isOpen = sessionStorage.getItem(OPEN_KEY) === "1";
    } catch (e) {}

    var box = document.createElement("div");
    box.id = SWITCHER_ID;
    box.setAttribute("data-lp-ui", "1");
    if (isOpen) box.className = "is-open";

    function setOpen(next) {
      isOpen = Boolean(next);
      box.classList.toggle("is-open", isOpen);
      pill.setAttribute("aria-expanded", isOpen ? "true" : "false");
      try {
        sessionStorage.setItem(OPEN_KEY, isOpen ? "1" : "0");
      } catch (e) {}
    }

    var pill = document.createElement("button");
    pill.type = "button";
    pill.className = "hx-pv-pill";
    pill.setAttribute("aria-expanded", isOpen ? "true" : "false");
    pill.setAttribute("aria-label", "Chọn layout và màu giao diện");
    pill.innerHTML =
      '<span class="hx-pv-dot hx-sw-0" aria-hidden="true"></span>' +
      '<span class="hx-pv-pill-text"></span>' +
      '<span class="hx-pv-caret" aria-hidden="true">&#9652;</span>';
    pill.addEventListener("click", function (e) {
      e.stopPropagation();
      setOpen(!isOpen);
    });

    var pop = document.createElement("div");
    pop.className = "hx-pv-pop";
    pop.setAttribute("role", "dialog");
    pop.setAttribute("aria-label", "Tuỳ chọn xem trước");

    var head = document.createElement("div");
    head.className = "hx-pv-head";
    head.innerHTML = "<span>Xem trước</span>";
    var closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.className = "hx-pv-close";
    closeBtn.setAttribute("aria-label", "Đóng");
    closeBtn.innerHTML = "&times;";
    closeBtn.addEventListener("click", function () {
      setOpen(false);
    });
    head.appendChild(closeBtn);
    pop.appendChild(head);

    var layoutSec = document.createElement("div");
    layoutSec.className = "hx-pv-sec";
    layoutSec.innerHTML = '<span class="hx-pv-lbl">Layout</span>';
    var layoutGrid = document.createElement("div");
    layoutGrid.className = "hx-pv-layouts";
    LAYOUTS.forEach(function (opt) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "hx-pv-btn";
      b.title = opt.title;
      b.textContent = opt.label;
      b.setAttribute("data-lp-choice", opt.id);
      b.addEventListener("click", function () {
        setLayout(opt.id);
      });
      layoutGrid.appendChild(b);
    });
    layoutSec.appendChild(layoutGrid);
    pop.appendChild(layoutSec);

    var themeSec = document.createElement("div");
    themeSec.className = "hx-pv-sec";
    themeSec.innerHTML = '<span class="hx-pv-lbl">Màu sắc</span>';
    var themeGrid = document.createElement("div");
    themeGrid.className = "hx-pv-themes";
    THEME_OPTS.forEach(function (opt) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "hx-pv-btn";
      b.setAttribute("data-hx-theme-choice", opt.id);
      b.innerHTML =
        '<span class="hx-pv-dot hx-sw-' +
        opt.id +
        '" aria-hidden="true"></span><span>' +
        opt.label +
        "</span>";
      b.addEventListener("click", function () {
        if (window.__hxThemeState && typeof window.__hxThemeState.setTheme === "function") {
          window.__hxThemeState.setTheme(opt.id);
        } else {
          var u = new URL(location.href);
          u.searchParams.set("mau", opt.id);
          location.href = u.toString();
        }
      });
      themeGrid.appendChild(b);
    });
    themeSec.appendChild(themeGrid);
    pop.appendChild(themeSec);

    pop.addEventListener("click", function (e) {
      e.stopPropagation();
    });
    document.addEventListener("click", function (e) {
      if (isOpen && !box.contains(e.target)) {
        setOpen(false);
      }
    });

    box.appendChild(pop);
    box.appendChild(pill);
    document.body.appendChild(box);
    updateSwitcherUi();
  }

  function startObserver() {
    if (observer) return;
    var root = document.getElementById("page-content") || document.body || document.documentElement;
    if (!root) return;

    observer = new MutationObserver(function (mutations) {
      for (var i = 0; i < mutations.length; i++) {
        var t = mutations[i].target;
        if (
          t &&
          t.nodeType === 1 &&
          (t.id === SWITCHER_ID ||
            t.id === STYLE_ID ||
            t.closest("#" + SWITCHER_ID) ||
            t.closest('[data-lp-injected="1"]'))
        ) {
          continue;
        }
        scheduleSync();
        break;
      }
    });
    observer.observe(root, { childList: true, subtree: true });
  }

  document.documentElement.dataset.hxLayout = currentLayout;
  injectStyles();

  function onReady() {
    addSwitcher();
    syncHomeState();
    startObserver();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", onReady);
  } else {
    onReady();
  }

  window.addEventListener("popstate", function () {
    var p = new URLSearchParams(location.search).get("layout");
    if (p !== null) {
      var normalized = normalizeLayoutId(p);
      if (normalized !== currentLayout) {
        currentLayout = normalized;
        updateSwitcherUi();
      }
    }
    scheduleSync();
  });
})();
