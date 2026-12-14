import{d as e,f as t,t as n}from"./constants-FT6qEUj7.js";import{s as r}from"./routes-D6XG1ZF3.js";import{n as i,r as a}from"./escape-Cff9jkNl.js";var o=`
  <svg class="cart-icon-svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <circle cx="9" cy="21" r="1"/>
    <circle cx="20" cy="21" r="1"/>
    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
  </svg>`,s=`<span class="product-thumb-play" aria-hidden="true"><svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></span>`,c=`
  <svg class="hot-flame-svg" width="11" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path fill-rule="evenodd" d="M12.963 2.286a.75.75 0 0 0-1.071-.136 9.742 9.742 0 0 0-3.539 6.177A7.547 7.547 0 0 1 6.6 11.037c-.989.923-1.6 2.22-1.6 3.657A7.001 7.001 0 0 0 12 21.693a7.001 7.001 0 0 0 7-7c0-1.437-.611-2.734-1.6-3.657a7.547 7.547 0 0 1-1.753-2.71 9.742 9.742 0 0 0-3.539-6.177.75.75 0 0 0-.145.137zm-2.158 8.04a5.548 5.548 0 0 0-1.071 1.604c-.456.97-.734 2.05-.734 3.193a4.5 4.5 0 0 0 9 0c0-1.143-.278-2.223-.734-3.193a5.548 5.548 0 0 0-1.071-1.604 7.464 7.464 0 0 1-2.69 2.022.75.75 0 0 1-.692-.047 7.464 7.464 0 0 1-2.008-1.975z" clip-rule="evenodd"/>
  </svg>`;function l(e){return e.bestseller?`BEST SELLER`:e.colors?`${e.colors} MÀU`:null}function u(e){let t=Math.max(0,Math.round(Number(e)||0));return t>=1e3&&t<1e6&&t%1e3==0?`${t/1e3}K`:a(t)}var d=`
  <span class="store-market-icons" title="Giá trên Shopee &amp; TikTok Shop" aria-label="Shopee &amp; TikTok">
    <svg class="market-icon market-icon-shopee" viewBox="0 0 24 24" width="11" height="11" fill="currentColor" aria-hidden="true"><path d="M19.46 7.7h-2.4c-.2-3.14-2.33-5.7-5.06-5.7s-4.86 2.56-5.06 5.7H4.54C3.69 7.7 3 8.39 3 9.24l1.24 11.21c.09.82.78 1.45 1.6 1.45h12.32c.82 0 1.51-.63 1.6-1.45L21 9.24c0-.85-.69-1.54-1.54-1.54zM12 3.8c1.78 0 3.23 1.75 3.44 3.9H8.56c.21-2.15 1.66-3.9 3.44-3.9zm2.46 12.18c-.68.4-1.53.6-2.46.6-1.1 0-1.95-.36-1.95-1.07 0-.74.65-1.03 1.76-1.37 1.67-.52 2.91-1.14 2.91-2.71 0-1.74-1.44-2.82-3.26-2.82-1.22 0-2.32.41-3.05.9l.62 1.65c.61-.39 1.45-.66 2.24-.66.97 0 1.55.43 1.55.99 0 .68-.62.97-1.63 1.33-1.72.6-3.04 1.25-3.04 2.83 0 1.83 1.58 2.94 3.55 2.94 1.27 0 2.37-.42 3.09-.9l-.68-1.71z"/></svg>
    <svg class="market-icon market-icon-tiktok" viewBox="0 0 24 24" width="11" height="11" fill="currentColor" aria-hidden="true"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.298-.002.595.042.88.13V9.4a6.33 6.33 0 0 0-1-.08A6.34 6.34 0 0 0 3 15.66a6.34 6.34 0 0 0 10.82 4.5 6.3 6.3 0 0 0 1.86-4.5V9.48a8.31 8.31 0 0 0 4.91 1.6V7.63a4.85 4.85 0 0 1-1-.94z"/></svg>
  </span>`;function f(e){return`<span class="store-old-price">${d}<span class="store-old-price-num">${a(e)}</span></span>`}function p(e){let t=Number(e.compareAt||0),n=Number(e.price||0);return t>n?t-n:0}function m(s,d=!1,m={}){let h=s.image||n.favicon,g=s.fallback_image||n.favicon,_=e(h,640),v=e(g,640),y=t(h,[320,480,640,800]),b=m.priority?`loading="eager" fetchpriority="high"`:`loading="lazy" fetchpriority="low"`,x=s.compareAt?f(s.compareAt):``,S=m.showSaving?p(s):0,C=S?`<div class="store-saving">Rẻ hơn ${u(S)}</div>`:``,w=s.sale||(s.compareAt&&s.price&&s.compareAt>s.price?Math.round((1-s.price/s.compareAt)*100):null),T=w?`<span class="store-sale-badge">-${w}%</span>`:``;return`
    <article class="store-product-card" data-id="${s.id}" data-category="${i(s.category||`other`)}">
      <div class="store-product-visual"${s.cover_video?` data-cover-video="${i(s.cover_video)}"`:``}>
        <a href="${i(r(s))}" aria-label="Xem ${i(s.name)}">
          <img src="${_}" ${y?`srcset="${y}"`:``} sizes="(max-width: 899px) 46vw, (max-width: 1179px) 31vw, 280px" alt="${i(s.name)} – áo đôi HighXPrint" ${b} decoding="async" width="360" height="400" onerror="this.onerror=null; this.src='${v}'; this.removeAttribute('srcset');">
        </a>
        <div class="store-product-badges">
          ${s.is_hot?`<span class="store-product-tag store-hot-badge">${c}</span>`:``}
          ${!s.is_hot&&l(s)?`<span class="store-product-tag">${l(s)}</span>`:``}
        </div>
      </div>
      <div class="store-product-info">
        <h3><a href="${i(r(s))}">${i(s.name)}</a></h3>
        <div class="store-price-row">
          <div>
            <div class="store-price-line">
              <span class="store-price">${a(s.price)}</span>
              ${T}
            </div>
            ${x}
          </div>
          <button type="button" class="store-mini-cart btn-add-cart" data-id="${s.id}" aria-label="Chọn mua ${i(s.name)}">${o}</button>
        </div>
        ${C}
      </div>
    </article>`}function h(t,n,r,a,o){return`
    <div class="coupon-card">
      <img src="${e(o,240)}" alt="Mã giảm giá ${i(t)} của HighXPrint" loading="lazy" decoding="async" width="86" height="114">
      <div class="coupon-body">
        <p class="coupon-title">Giảm ${n}%</p>
        <p class="coupon-desc">Đơn tối thiểu ${r.toLocaleString(`vi-VN`)}<br>Tối đa ${a.toLocaleString(`vi-VN`)}</p>
        <div class="coupon-code-row">
          <span>Nhập mã <b>${i(t)}</b></span>
          <button type="button" class="btn-copy" data-copy="${i(t)}">Sao chép</button>
        </div>
      </div>
    </div>`}export{h as a,p as i,o as n,f as o,u as r,m as s,s as t};