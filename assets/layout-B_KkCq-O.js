const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/storefront-chat-BLZXW6om.js","assets/storefront-chat-C44KJQw2.js","assets/api-CvLsxWr8.js","assets/analytics-GzF1AJMp.js","assets/browserDetection-tx0dBNE5.js","assets/history-BpBFYiK4.js","assets/constants-FT6qEUj7.js","assets/cart-store-CYY0128z.js","assets/shipping-4X1upBcr.js","assets/imageUrl-BZPVWY54.js","assets/site-Cf6v1msf.js","assets/size-Bou9eYDS.js","assets/personalization-SvyZiai7.js","assets/personalization-BYG-ECav.js","assets/embroidery-date-CpfWhTy7.js","assets/date-entry-1SknYpe9.js","assets/personalization-xIk1iu0H.css","assets/orderPayment-DC9zS0kt.js","assets/products-Da04JB0p.js","assets/html-BjDTmYCW.js","assets/spxProvinces-CMPKT_Jm.js","assets/chat-draft-CdewJog3.js","assets/order-otp-D9gobnJz.js","assets/cart-share-DuBrUsWh.js","assets/order-otp-Cuje8SNU.css","assets/storefront-chat-454IEGBQ.css","assets/storefront-chat-trigger-BvmPHXQ9.css"])))=>i.map(i=>d[i]);
/* empty css                                */import{n as e,t}from"./products-Da04JB0p.js";import{S as n,o as r}from"./analytics-GzF1AJMp.js";import{i,l as a,o,r as s}from"./constants-FT6qEUj7.js";import{n as c,o as l}from"./shipping-4X1upBcr.js";import{a as u,n as d,r as f}from"./cart-store-CYY0128z.js";import{r as p}from"./imageUrl-BZPVWY54.js";import"./site-Cf6v1msf.js";import{n as m}from"./socialHandoff-GrbetUzq.js";import{n as h}from"./routes-D6XG1ZF3.js";import{t as g}from"./preload-helper-BLdHbfdN.js";var _=[{code:`vi`,googleCode:`vi`,flag:`🇻🇳`,label:`Tiếng Việt`,short:`VI`},{code:`en`,googleCode:`en`,flag:`🇬🇧`,label:`English`,short:`EN`},{code:`zh`,googleCode:`zh-CN`,flag:`🇨🇳`,label:`中文 (简体)`,short:`CN`},{code:`th`,googleCode:`th`,flag:`🇹🇭`,label:`ภาษาไทย`,short:`TH`},{code:`km`,googleCode:`km`,flag:`🇰🇭`,label:`ភាសាខ្មែរ`,short:`KH`},{code:`ko`,googleCode:`ko`,flag:`🇰🇷`,label:`한국어`,short:`KO`},{code:`ja`,googleCode:`ja`,flag:`🇯🇵`,label:`日本語`,short:`JA`}],v=`hx_site_lang`,y=`hx_chat_lang`;function b(e){let t=document.cookie.match(RegExp(`(^|;\\s*)(`+e+`)=([^;]*)`));return t?decodeURIComponent(t[3]):null}function x(){let e=b(`googtrans`);if(e){let t=e.split(`/`),n=t[t.length-1]?.toLowerCase();if(n){let e=_.find(e=>e.googleCode.toLowerCase()===n||e.code.toLowerCase()===n);if(e)return e}}try{let e=localStorage.getItem(v);if(e){let t=_.find(t=>t.code===e||t.googleCode===e);if(t)return t}}catch{}return _[0]}function S(e){let t=window.location.hostname,n=e===`vi`,r=n?``:`/vi/${e}`,i=n?`max-age=0`:`max-age=31536000`,a=n?`expires=Thu, 01 Jan 1970 00:00:00 UTC;`:`expires=Fri, 31 Dec 9999 23:59:59 GMT;`;if(document.cookie=`googtrans=${r}; path=/; ${i}; ${a}`,document.cookie=`googtrans=${r}; path=/; domain=${t}; ${i}; ${a}`,t.includes(`.`)){let e=t.split(`.`).slice(-2).join(`.`);document.cookie=`googtrans=${r}; path=/; domain=.${e}; ${i}; ${a}`}}function C(e){let t=e.code===`en`?document.querySelector(`link[rel="alternate"][hreflang="en"]`):null;if(t?.href){S(`vi`),window.location.href=t.href;return}try{localStorage.setItem(v,e.code),[`vi`,`en`,`zh`,`th`,`km`].includes(e.code)&&localStorage.setItem(y,e.code)}catch{}S(e.googleCode);let n=document.querySelector(`.goog-te-combo`);n&&(n.value=e.googleCode===`vi`?``:e.googleCode,n.dispatchEvent(new Event(`change`))),window.location.reload()}function w(){let e=x(),t=_.map(t=>`
    <li>
      <button type="button" class="store-lang-item${t.code===e.code?` is-active`:``}" data-site-lang="${t.code}">
        <span>${t.flag}</span>
        ${t.label}
      </button>
    </li>
  `).join(``);return`
    <div class="store-lang-picker" data-store-lang-picker>
      <button type="button" class="store-lang-btn" data-store-lang-toggle aria-label="Chọn ngôn ngữ website" aria-expanded="false">
        <span class="store-lang-flag" data-store-current-flag>${e.flag}</span>
        <span class="store-lang-code" data-store-current-code>${e.short}</span>
        <svg class="store-lang-arrow" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
      </button>
      <ul class="store-lang-menu" data-store-lang-menu>
        ${t}
      </ul>
    </div>
  `}function T(){let e=document.querySelector(`[data-store-lang-picker]`);if(!e||e.dataset.initialized)return;e.dataset.initialized=`true`;let t=e.querySelector(`[data-store-lang-toggle]`),n=e.querySelectorAll(`[data-site-lang]`);t?.addEventListener(`click`,n=>{n.stopPropagation();let r=e.classList.toggle(`is-open`);t.setAttribute(`aria-expanded`,String(r))}),document.addEventListener(`click`,n=>{e.contains(n.target)||(e.classList.remove(`is-open`),t?.setAttribute(`aria-expanded`,`false`))}),n.forEach(n=>{n.addEventListener(`click`,r=>{r.stopPropagation();let i=n.dataset.siteLang,a=_.find(e=>e.code===i);a&&(e.classList.remove(`is-open`),t?.setAttribute(`aria-expanded`,`false`),C(a))})})}var E=a.zaloUrl,D=a.instagramProfileUrl,O=a.messengerUrl;function k(e,t,n){return`<a class="hx-chat-channel" href="${t}" target="_blank" rel="noopener noreferrer" aria-label="Liên hệ CSKH qua ${e}"><img src="${n}" alt="" loading="lazy" decoding="async" width="44" height="44"></a>`}function A(){return`<div class="hx-chat" data-hx-chat>
    <div class="hx-chat-channels" aria-label="Kênh liên hệ chăm sóc khách hàng">
      ${k(`Zalo`,E,`/icons/customer-support/zalo.svg`)}
      ${k(`Instagram`,D,`/icons/customer-support/instagram.svg`)}
      ${k(`Facebook`,O,`/icons/customer-support/facebook.svg`)}
    </div>
    <button class="hx-chat-trigger" type="button" aria-label="Mở CSKH HighXPrint 24/7" aria-expanded="false" aria-controls="hx-chat-panel">
      <span class="hx-chat-avatar" aria-hidden="true"><img src="/CSKH-HIGHXPRINT.webp" alt="" loading="lazy" decoding="async" width="44" height="44"></span><span class="hx-chat-trigger-copy"><b><span class="hx-chat-label-prefix">CSKH </span>HX</b><small>24/7</small></span>
    </button>
    <section class="hx-chat-panel" id="hx-chat-panel" aria-label="CSKH HighXPrint 24/7" hidden>
      <header>
        <div class="hx-chat-brand">
          <span class="hx-chat-avatar" aria-hidden="true"><img src="/CSKH-HIGHXPRINT.webp" alt="" loading="lazy" decoding="async" width="38" height="38"></span>
          <p><b data-chat-title>CSKH HighXPrint 24/7</b><small data-chat-subtitle>Hỗ trợ mua sắm cùng HighXPrint</small></p>
        </div>
        <div class="hx-chat-header-actions">
          <div class="hx-chat-lang-picker" data-hx-lang-picker>
            <button type="button" class="hx-chat-lang-btn" data-lang-toggle aria-label="Chọn ngôn ngữ tư vấn" aria-expanded="false">
              <span class="hx-chat-lang-flag" data-lang-current-flag>🇻🇳</span>
              <span class="hx-chat-lang-code" data-lang-current-code>VI</span>
              <svg class="hx-chat-lang-arrow" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m6 9 6 6 6-6"/></svg>
            </button>
            <ul class="hx-chat-lang-menu" data-lang-menu>
              <li><button type="button" data-lang="vi" class="is-active"><span>🇻🇳</span> Tiếng Việt</button></li>
              <li><button type="button" data-lang="en"><span>🇬🇧</span> English</button></li>
              <li><button type="button" data-lang="zh"><span>🇨🇳</span> 中文</button></li>
              <li><button type="button" data-lang="th"><span>🇹🇭</span> ภาษาไทย</button></li>
              <li><button type="button" data-lang="km"><span>🇰🇭</span> ភាសាខ្មែរ</button></li>
            </ul>
          </div>
          <button type="button" data-chat-close aria-label="Đóng CSKH HighXPrint 24/7">×</button>
        </div>
      </header>
      <div class="hx-chat-messages" data-chat-messages aria-live="polite"></div>
      <div class="hx-chat-suggestions" data-chat-suggestions>
        <button type="button" data-suggestion="couple" data-question="Mình muốn tìm áo đôi đang bán">Tìm áo đôi</button>
        <button type="button" data-suggestion="size" data-action="quick-size">Tư vấn size</button>
        <button type="button" data-suggestion="shipping" data-question="Phí ship và thời gian giao hàng là bao lâu?">Phí & giao hàng</button>
        <button type="button" data-suggestion="custom" data-question="Mình muốn đặt áo custom">Đặt áo custom</button>
        <button type="button" data-suggestion="order" data-question="Mình muốn tra cứu đơn hàng">Tra cứu đơn</button>
      </div>
      <div class="hx-chat-size-modal" data-chat-size-modal hidden>
        <div class="hx-chat-size-modal-header">
          <span data-size-modal-title>📏 Tư vấn chọn size</span>
          <button type="button" data-close-size-modal aria-label="Đóng">✕</button>
        </div>
        <div class="hx-chat-size-modal-body">
          <div class="hx-chat-size-row">
            <div class="hx-chat-size-field">
              <label for="hx-size-height" data-size-height-label>Chiều cao</label>
              <div class="hx-chat-input-unit">
                <input id="hx-size-height" type="number" min="130" max="210" placeholder="165" inputmode="numeric" />
                <span>cm</span>
              </div>
            </div>
            <div class="hx-chat-size-field">
              <label for="hx-size-weight" data-size-weight-label>Cân nặng</label>
              <div class="hx-chat-input-unit">
                <input id="hx-size-weight" type="number" min="30" max="160" step="0.1" placeholder="55" inputmode="numeric" />
                <span>kg</span>
              </div>
            </div>
          </div>
          <div class="hx-chat-size-field">
            <label for="hx-size-garment" data-size-garment-label>Loại áo</label>
            <select id="hx-size-garment">
              <option value="áo thun oversize" data-opt="oversize" selected>Áo thun Oversize</option>
              <option value="áo sweater" data-opt="sweater">Áo Sweater</option>
            </select>
          </div>
          <button type="button" class="hx-chat-size-submit" data-submit-size>Xem gợi ý size</button>
        </div>
      </div>
      <form data-chat-form><label class="store-sr-only" for="hx-chat-input" data-chat-input-label>Nhập câu hỏi</label><textarea id="hx-chat-input" maxlength="800" rows="1" placeholder="Bạn muốn tìm sản phẩm nào?"></textarea><button type="submit" aria-label="Gửi câu hỏi" data-chat-submit-btn>Gửi</button></form>
      <small class="hx-chat-note" data-chat-disclaimer>Chỉ nhập OTP trong ô xác minh bảo mật. Không gửi OTP, mật khẩu hoặc thông tin ngân hàng dưới dạng tin nhắn.</small>
    </section>
  </div>`}var j=`<svg width="21" height="21" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M3.7 5h2l1.6 9.1a2 2 0 0 0 2 1.7h7.8a2 2 0 0 0 2-1.6L20.3 8H6.2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="9.4" cy="19" r="1.2" fill="currentColor"/><circle cx="17.2" cy="19" r="1.2" fill="currentColor"/></svg>`,M=`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="11" cy="11" r="7" stroke="currentColor" stroke-width="1.8"/><path d="m16.5 16.5 4 4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,N=`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="12" cy="8" r="4" stroke="currentColor" stroke-width="1.8"/><path d="M4.5 20c1.2-4.2 3.8-6 7.5-6s6.3 1.8 7.5 6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,P=[{label:`Trang chủ`,href:`/`,match:e=>e===`/`,icon:`<path d="m4 10 8-6 8 6v9H4v-9Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M9 19v-5h6v5" stroke="currentColor" stroke-width="1.8"/>`},{label:`Danh mục`,href:`/cua-hang`,match:e=>[`/shop`,`/product`].includes(h(e)),icon:`<path d="M4 6h16M7 12h10M10 18h4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>`},{label:`Custom`,href:`/ao-doi-thiet-ke-rieng`,match:e=>e===`/ao-doi-thiet-ke-rieng`,icon:`<path d="M12 3 14 9l6 2-6 2-2 6-2-6-6-2 6-2 2-6Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>`},{label:`Tư vấn size`,href:`/tu-van-size`,match:e=>e===`/tu-van-size`,icon:`<path d="M7 4h10l3 3-10 10-5-5L15 2" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="m12 5 2 2M9.5 7.5l2 2M7 10l2 2" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>`},{label:`Tài khoản`,href:`/login`,match:e=>[`/login`,`/register`,`/membership`].includes(e),icon:`<circle cx="12" cy="8" r="4" stroke="currentColor" stroke-width="1.8"/><path d="M4.5 20c1.2-4.2 3.8-6 7.5-6s6.3 1.8 7.5 6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>`}],F=[{label:`Trang chủ`,href:`/`,match:e=>e===`/`},{label:`Sản phẩm`,href:`/cua-hang`,match:e=>[`/shop`,`/product`].includes(h(e))},{label:`Áo custom`,href:`/ao-doi-thiet-ke-rieng`,match:e=>e===`/ao-doi-thiet-ke-rieng`},{label:`Tư vấn size`,href:`/tu-van-size`,match:e=>e===`/tu-van-size`},{label:`Membership`,href:`/membership`,match:e=>e===`/membership`}];function I(){let e=location.pathname;return P.map(t=>`<a class="store-nav-item${t.match(e)?` active`:``}" href="${t.href}" data-store-nav><svg viewBox="0 0 24 24" fill="none" aria-hidden="true">${t.icon}</svg><span>${t.label}</span></a>`).join(``)}function L(){let e=location.pathname;return F.map(t=>`<a class="store-desktop-nav-link${t.match(e)?` active`:``}" href="${t.href}" data-desktop-nav>${t.label}</a>`).join(``)}function R(){return`
    <div class="store-top-announcement" style="background:#8d2a2c;color:#fff;font-size:10px;padding:6px 14px;text-align:center;display:flex;align-items:center;justify-content:center;gap:8px;font-weight:500;line-height:1.4">
      <span><b>FREESHIP</b> toàn quốc cho <strong>${o.freeshipLabel}</strong></span>
      <a href="/chinh-sach-doi-tra" style="color:#ffe4e6;text-decoration:underline;font-weight:700;margin-left:4px">Chính sách bảo hành</a>
    </div>
    <header class="store-topbar">
      <a class="store-brand" href="/" aria-label="Về trang chủ HighXPrint">
        <span class="store-brand-mark"><img src="${p(t.logo,160)}" alt="HighXPrint – ÁO ĐÔI · ÁO IN TÊN" decoding="async" width="138" height="54" onerror="this.style.display='none'"></span>
        <span class="store-brand-copy"><b>HighXPrint</b><span>ÁO ĐÔI · ÁO IN TÊN</span></span>
      </a>
      <nav class="store-desktop-nav" aria-label="Điều hướng desktop">${L()}</nav>
      <div class="store-header-actions">
        ${w()}
        <a class="store-icon-btn" href="/search" aria-label="Tìm kiếm">${M}</a>
        <a class="store-icon-btn store-desktop-action" href="/login" aria-label="Tài khoản">${N}</a>
        <a class="store-icon-btn" href="/cart" aria-label="Giỏ hàng">${j}<span class="store-cart-count cart-count">${d()}</span></a>
      </div>
    </header>`}function z(){return`
    <footer class="store-desktop-footer">
      <div class="store-desktop-footer-inner">
        <div class="store-footer-brand">
          <img src="${p(t.logoFt,320)}" alt="Logo HighXPrint – ÁO ĐÔI · ÁO IN TÊN" loading="lazy" decoding="async" width="143" height="56" onerror="this.src='${p(t.logo,320)}'">
          <p>Áo đôi, áo thun cặp đôi và những món quà giúp bạn nói lời yêu theo cách riêng.</p>
        </div>
        <div class="store-footer-column"><b>Mua sắm & Chính sách</b><a href="/cua-hang">Tất cả sản phẩm</a><a href="/ao-thun-doi">Áo thun đôi</a><a href="/ao-thun-long-sleeve-doi">Áo thun Long Sleeve</a><a href="/sweater-hoodie-doi">Hoodie & Sweater</a><a href="/ao-doi-thiet-ke-rieng">Áo custom theo yêu cầu</a><a href="/tu-van-size">Tư vấn size</a><a href="/dieu-khoan-giao-dich">Điều khoản giao dịch</a><a href="/chinh-sach-thanh-toan">Chính sách thanh toán</a><a href="/chinh-sach-giao-hang">Chính sách giao hàng</a><a href="/chinh-sach-doi-tra">Chính sách đổi trả</a><a href="/chinh-sach-bao-mat">Chính sách bảo mật</a><a href="/giai-quyet-khieu-nai">Giải quyết khiếu nại & yêu cầu hỗ trợ</a></div>
        <div class="store-footer-column"><b>Khám phá</b><a href="/cam-nang">Cẩm nang</a><a href="/voucher-gacha">Voucher gacha: quay là có quà</a><a href="/thiep-dien-tu">Quà tặng e-card</a><a href="/membership">Membership</a><a href="/ve-chung-toi">Về HighXPrint</a></div>
        <div class="store-footer-column store-footer-contact">
          <b>${s.legalName}</b>
          <span>Mã số doanh nghiệp/MST: ${s.taxId}</span>
          ${s.representative?`<span>Người đại diện theo pháp luật: ${s.representative}</span>\n          `:``}<span>${s.license}</span>
          <span>Trụ sở chính: ${s.headquarters}</span>
          <span>Chi nhánh TP.HCM: ${s.branchHcm}</span>
          <div class="store-footer-contact-links">
            <a href="${i.hotlineTel}">Điện thoại: ${i.hotline}</a>
            <a href="${i.emailMailto}">Email: ${i.email}</a>
            <a href="/giai-quyet-khieu-nai">Giải quyết khiếu nại & yêu cầu hỗ trợ</a>
          </div>
        </div>
      </div>
      <div class="store-desktop-footer-bottom">
        <div class="store-desktop-footer-bottom-copy">
          <span>© ${new Date().getFullYear()} HighXPrint®. All rights reserved.</span>
          <div class="store-footer-legal-links">
            <a href="/dieu-khoan-giao-dich">Điều khoản giao dịch</a>
            <span aria-hidden="true">·</span>
            <a href="/chinh-sach-thanh-toan">Chính sách thanh toán</a>
            <span aria-hidden="true">·</span>
            <a href="/chinh-sach-giao-hang">Chính sách giao hàng</a>
            <span aria-hidden="true">·</span>
            <a href="/chinh-sach-doi-tra">Chính sách đổi trả</a>
            <span aria-hidden="true">·</span>
            <a href="/chinh-sach-bao-mat">Chính sách bảo vệ dữ liệu</a>
            <span aria-hidden="true">·</span>
            <a href="/giai-quyet-khieu-nai">Giải quyết khiếu nại & yêu cầu hỗ trợ</a>
          </div>
        </div>
        <a href="${a.bctGovUrl}" target="_blank" rel="noopener noreferrer">
          <img src="${p(t.bct,240)}" alt="HighXPrint đã thông báo Bộ Công Thương" loading="lazy" decoding="async" width="160" height="60">
        </a>
      </div>
    </footer>
    <nav class="store-bottom-nav" aria-label="Điều hướng chính">${I()}</nav>
    ${A()}
    <div class="store-toast" id="store-toast" role="status" aria-live="polite"></div>`}function B(){document.querySelectorAll(`.cart-count`).forEach(e=>{e.textContent=String(d())}),document.querySelectorAll(`[data-store-nav]`).forEach((e,t)=>e.classList.toggle(`active`,!!P[t]?.match(location.pathname))),document.querySelectorAll(`[data-desktop-nav]`).forEach((e,t)=>e.classList.toggle(`active`,!!F[t]?.match(location.pathname)))}function V(e){let t=document.getElementById(`store-toast`);t&&(t.textContent=e,t.classList.add(`show`),window.setTimeout(()=>t.classList.remove(`show`),1800))}var H=0;function U(){let t=document.getElementById(`store-cart-prompt`);t||(t=document.createElement(`div`),t.id=`store-cart-prompt`,t.className=`store-cart-prompt`,t.setAttribute(`role`,`status`),document.body.append(t),t.addEventListener(`click`,e=>{let t=e.target?.closest(`[data-cart-prompt]`)?.dataset.cartPrompt;t&&(n(`cart_added_prompt`,{hint_action:t}),t===`checkout`&&r(`cart`),W())}));let i=f(),a=l(c(u()));t.innerHTML=`<div class="store-cart-prompt-text"><b>✓ Đã thêm vào giỏ</b><span>${d()} sản phẩm · ${e(i)}</span>${a>0?`<small>Thêm ${a} áo để được freeship</small>`:`<small>Đơn đã được freeship</small>`}</div>
    <a class="store-cart-prompt-cart" href="/cart" data-cart-prompt="cart">Xem giỏ</a>
    <a class="store-cart-prompt-pay" href="/checkout" data-cart-prompt="checkout">Thanh toán</a>
    <button type="button" class="store-cart-prompt-close" data-cart-prompt="dismiss" aria-label="Đóng">×</button>`,t.classList.add(`show`),n(`cart_added_prompt`,{hint_action:`shown`}),window.clearTimeout(H),H=window.setTimeout(W,8e3)}function W(){window.clearTimeout(H),document.getElementById(`store-cart-prompt`)?.classList.remove(`show`)}var G=!1,K=null,q=!1;function J(){try{if(localStorage.getItem(`hx_customer_token`)||sessionStorage.getItem(`hx_chat_pos_v1`)||sessionStorage.getItem(`hx_storefront_chat_v2_session`)||sessionStorage.getItem(`hx_chat_order_access`))return!0;let e=sessionStorage.getItem(`hx_storefront_chat_v2`);if(!e||e===`[]`)return!1;let t=JSON.parse(e);return Array.isArray(t)&&t.length>0}catch{return!1}}async function Y(e=!1){e&&(q=!0);let t=document.querySelector(`[data-hx-chat]`);if(t?.dataset.ready===`true`){if(q){q=!1;let e=t.querySelector(`.hx-chat-panel`),n=t.querySelector(`.hx-chat-trigger`);e?.hidden&&n&&n.click()}}else{K||=g(async()=>{let{initStorefrontChat:e}=await import(`./storefront-chat-BLZXW6om.js`);return{initStorefrontChat:e}},__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26])).then(({initStorefrontChat:e})=>{document.querySelector(`[data-hx-chat]`)||document.body.insertAdjacentHTML(`beforeend`,A()),e()}).catch(e=>{throw K=null,console.error(`[Chat] Không thể tải khung chat CSKH (JS/CSS):`,e),e});try{await K}catch(t){e?(q=!1,V(`Kết nối mạng đang chập chờn, chưa mở được khung chat. Bạn thử bấm lại nhé!`)):console.warn(`[Chat] Tải ngầm khung chat thất bại:`,t);return}if(q){q=!1;let e=document.querySelector(`[data-hx-chat]`),t=e?.querySelector(`.hx-chat-panel`),n=e?.querySelector(`.hx-chat-trigger`);t?.hidden&&n&&n.click()}}}async function X(e,t=!1){await Y(!0);let n=document.getElementById(`hx-chat-input`);n&&(n.value=e,n.dispatchEvent(new Event(`input`,{bubbles:!0})),n.focus(),t&&n.closest(`form`)?.requestSubmit())}function Z(){if(G)return;G=!0,window.addEventListener(`cart-updated`,B),document.addEventListener(`click`,e=>{if(!(e.target instanceof Element))return;let t=e.target.closest(`.hx-chat-trigger`);if(!t)return;let n=t.closest(`[data-hx-chat]`);n&&n.dataset.ready!==`true`&&(e.preventDefault(),e.stopImmediatePropagation(),Y(!0))},!0);let e=e=>{if(!(e.target instanceof Element))return;let t=e.target.closest(`.hx-chat-trigger`);if(!t)return;let n=t.closest(`[data-hx-chat]`);n&&n.dataset.ready!==`true`&&Y(!1)};if(document.addEventListener(`pointerenter`,e,!0),document.addEventListener(`pointerdown`,e,!0),document.addEventListener(`focusin`,e,!0),J()){let e=window.requestIdleCallback;e?e(()=>{Y(!1)},{timeout:2e3}):window.setTimeout(()=>{Y(!1)},1200)}T(),m(V)}function Q(){let e=document.getElementById(`app-shell`);e&&(document.querySelector(`.store-topbar`)||(e.insertAdjacentHTML(`afterbegin`,R()),e.insertAdjacentHTML(`beforeend`,z())),Z(),B())}export{z as a,V as c,X as i,Y as n,R as o,Q as r,U as s,Z as t};