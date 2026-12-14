import{n as e,t}from"./products-Da04JB0p.js";import{i as n,r}from"./imageUrl-BZPVWY54.js";import{s as i}from"./routes-D6XG1ZF3.js";import{n as a}from"./escape-Cff9jkNl.js";import{n as o,o as s}from"./product-card-MiDTYTw-.js";var c=`
  <svg class="hot-flame-svg" width="11" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path fill-rule="evenodd" d="M12.963 2.286a.75.75 0 0 0-1.071-.136 9.742 9.742 0 0 0-3.539 6.177A7.547 7.547 0 0 1 6.6 11.037c-.989.923-1.6 2.22-1.6 3.657A7.001 7.001 0 0 0 12 21.693a7.001 7.001 0 0 0 7-7c0-1.437-.611-2.734-1.6-3.657a7.547 7.547 0 0 1-1.753-2.71 9.742 9.742 0 0 0-3.539-6.177.75.75 0 0 0-.145.137zm-2.158 8.04a5.548 5.548 0 0 0-1.071 1.604c-.456.97-.734 2.05-.734 3.193a4.5 4.5 0 0 0 9 0c0-1.143-.278-2.223-.734-3.193a5.548 5.548 0 0 0-1.071-1.604 7.464 7.464 0 0 1-2.69 2.022.75.75 0 0 1-.692-.047 7.464 7.464 0 0 1-2.008-1.975z" clip-rule="evenodd"/>
  </svg>`;function l(e){return e.bestseller?`BEST SELLER`:e.colors?`${e.colors} MÀU`:null}function u(e){let t={tees:`Áo thun`,longsleeve:`Áo thun Long Sleeve`,shirts:`Sơ mi & Polo`,hoodie:`Hoodie & Sweater`,bottom:`Quần`,accessories:`Phụ kiện`}[e.category]||e.category||`Thiết kế HighXPrint`;return e.colors?`✦ ${t} · ${e.colors} lựa chọn`:`✦ ${t}`}function d(d,f={}){try{JSON.parse(localStorage.getItem(`hx_favorite_ids`)||`[]`).includes(String(d.id))}catch{}let p=f.priority?`loading="eager" fetchpriority="high"`:`loading="lazy" fetchpriority="low"`,m=d.image||t.favicon,h=d.fallback_image||t.favicon,g=r(m,640),_=r(h,640),v=n(m,[320,480,640,800]),y=d.compareAt?s(d.compareAt):``,b=d.sale||(d.compareAt&&d.price&&d.compareAt>d.price?Math.round((1-d.price/d.compareAt)*100):null),x=b?`<span class="store-sale-badge">-${b}%</span>`:``;return`
    <article class="store-product-card" data-id="${d.id}" data-category="${d.category||`other`}">
      <div class="store-product-visual"${d.cover_video?` data-cover-video="${a(d.cover_video)}"`:``}>
        <a href="${i(d)}" aria-label="Xem ${d.name}">
          <img src="${g}" ${v?`srcset="${v}"`:``} sizes="(max-width: 899px) 46vw, (max-width: 1179px) 31vw, 280px" alt="${d.name} – áo đôi HighXPrint" ${p} decoding="async" width="360" height="400" onerror="this.onerror=null; this.src='${_}'; this.removeAttribute('srcset');">
        </a>
        <div class="store-product-badges">
          ${d.is_hot?`<span class="store-product-tag store-hot-badge">${c}<span>HOT</span></span>`:``}
          ${!d.is_hot&&l(d)?`<span class="store-product-tag">${l(d)}</span>`:``}
        </div>
      </div>
      <div class="store-product-info">
        <h3><a href="${i(d)}">${d.name}</a></h3>
        <div class="store-product-meta">${u(d)}</div>
        <div class="store-price-row">
          <div>
            <div class="store-price-line">
              <span class="store-price">${e(d.price)}</span>
              ${x}
            </div>
            ${y}
          </div>
          <button type="button" class="store-mini-cart btn-add-cart" data-id="${d.id}" aria-label="Chọn mua ${d.name}">${o}</button>
        </div>
      </div>
    </article>`}function f(e=document){let t=Array.from(e.querySelectorAll(`.store-product-card`));if(!t.length||window.matchMedia(`(prefers-reduced-motion: reduce)`).matches||!(`IntersectionObserver`in window))return;let n=new IntersectionObserver(e=>{e.forEach(e=>{e.isIntersecting&&(e.target.classList.add(`is-visible`),n.unobserve(e.target))})},{threshold:.08,rootMargin:`120px 0px`});t.forEach((e,t)=>{e.classList.add(`reveal-ready`),e.style.transitionDelay=`${Math.min(t*45,135)}ms`,n.observe(e)})}function p(e=document){e.querySelectorAll(`.btn-copy`).forEach(e=>{let t=e;t.addEventListener(`click`,async()=>{let e=t.dataset.copy;e&&(await navigator.clipboard.writeText(e),t.textContent=`Đã copy!`,setTimeout(()=>{t.textContent=`Sao chép`},1500))})})}export{d as i,p as n,f as r,c as t};