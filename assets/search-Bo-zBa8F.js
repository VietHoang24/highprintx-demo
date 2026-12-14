import{i as e,r as t}from"./products-Da04JB0p.js";import{t as n}from"./api-CvLsxWr8.js";import{t as r}from"./history-BpBFYiK4.js";import{O as i}from"./analytics-GzF1AJMp.js";import{i as a,r as o}from"./products-ui-BkOEmym3.js";import{t as s}from"./html-BjDTmYCW.js";var c=`hx_recent_searches`,l=8,u=320,d=1500,f=[`Áo thun Oversize`,`Áo đôi thêu`,`Ký tự yêu thương`,`Thỏ Cáo`,`Mảnh ghép`,`Sweater`,`Capybara`];function p(){try{let e=localStorage.getItem(c);if(!e)return[];let t=JSON.parse(e);return Array.isArray(t)?t.filter(e=>typeof e==`string`&&e.trim().length>=2):[]}catch{return[]}}function m(e){let t=e.trim();if(t.length<2)return;let n=p().filter(e=>e.toLowerCase()!==t.toLowerCase());n.unshift(t);try{localStorage.setItem(c,JSON.stringify(n.slice(0,l)))}catch{}}function h(e){let t=p().filter(t=>t.toLowerCase()!==e.toLowerCase().trim());try{localStorage.setItem(c,JSON.stringify(t))}catch{}}function g(){try{localStorage.removeItem(c)}catch{}}function _(e,t){return e.length?`
    <div class="search-section" id="search-recent-section">
      <div class="search-section-header">
        <span class="search-section-title">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
          Lịch sử tìm kiếm
        </span>
        <button type="button" class="search-clear-history-btn" id="btn-clear-recent-all">Xóa lịch sử</button>
      </div>
      <div class="search-chips-wrap">
        ${e.map(e=>`
            <div class="search-chip search-chip-history${e.toLowerCase()===t.toLowerCase()?` is-active`:``}" data-search-chip="${s(e)}" role="button" tabindex="0">
              <span>${s(e)}</span>
              <span class="search-chip-remove" data-remove-recent="${s(e)}" title="Xóa từ khóa này" aria-label="Xóa từ khóa ${s(e)}">✕</span>
            </div>`).join(``)}
      </div>
    </div>`:``}function v(e){return`
    <div class="search-section" id="search-popular-section">
      <div class="search-section-header">
        <span class="search-section-title">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 3.5z"/></svg>
          Gợi ý từ khóa
        </span>
      </div>
      <div class="search-chips-wrap">
        ${f.map(t=>`
            <button type="button" class="search-chip${t.toLowerCase()===e.toLowerCase()?` is-active`:``}" data-search-chip="${s(t)}">
              ${s(t)}
            </button>`).join(``)}
      </div>
    </div>`}function y(){return`
    <div class="search-skeleton-grid">
      ${Array.from({length:4}).map(()=>`
        <div class="search-skeleton-card">
          <div class="search-skeleton-img"></div>
          <div class="search-skeleton-line"></div>
          <div class="search-skeleton-line search-skeleton-line--short"></div>
        </div>
      `).join(``)}
    </div>`}function b(e){return`
    <div class="search-empty-card">
      <div class="search-empty-icon" aria-hidden="true">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/><line x1="8" y1="11" x2="14" y2="11"/></svg>
      </div>
      <h2>Không tìm thấy sản phẩm phù hợp</h2>
      <p>Rất tiếc, HighXPrint không tìm thấy sản phẩm nào khớp với "<strong>${s(e)}</strong>".</p>
      <div class="search-empty-tips">
        <b>💡 Mẹo tìm kiếm hiệu quả:</b>
        <ul>
          <li>Kiểm tra lại lỗi chính tả hoặc dấu câu của từ khóa.</li>
          <li>Thử dùng các từ khóa chung hơn như: <em>áo thun</em>, <em>áo đôi</em>, <em>hoodie</em>, <em>sweater</em>.</li>
          <li>Bấm vào các từ khóa gợi ý bên trên để xem sản phẩm theo nhóm.</li>
        </ul>
      </div>
      <a href="/cua-hang" class="search-empty-cta">Khám phá toàn bộ sản phẩm</a>
    </div>`}async function x(r,i=`✦ Gợi ý sản phẩm nổi bật`){let s=t();if(!s||!s.length)try{let t=await n.products.list();t.items?.length&&(e(t.items),s=t.items)}catch{}if(!s||!s.length)return;let c=s.filter(e=>e.is_hot||e.bestseller),l=(c.length>=4?c:s).slice(0,8),u=document.createElement(`div`);u.className=`search-suggested-area`,u.innerHTML=`
    <div class="search-suggested-heading">
      <h3>${i}</h3>
      <a href="/cua-hang">Xem tất cả ›</a>
    </div>
    <div class="store-product-grid" id="search-suggested-grid">
      ${l.map(e=>a(e)).join(``)}
    </div>`,r.appendChild(u),o(u)}async function S(e){let t=(e.get(`q`)||``).trim(),c=document.getElementById(`page-content`);if(!c)return;c.innerHTML=`
    <div class="store-page store-search-page container">
      <div class="store-page-heading search-hero-heading">
        <span class="store-eyebrow store-eyebrow-light">✦ HighXPrint Search</span>
        <h1>Tìm kiếm sản phẩm</h1>
        <p>Khám phá các thiết kế áo đôi, áo thun thêu độc quyền từ HighXPrint</p>
      </div>

      <form class="search-form-card" id="search-page-form" role="search" action="/search" method="get">
        <div class="search-input-box">
          <span class="search-icon-decor" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
          </span>
          <input
            type="search"
            class="search-main-input"
            id="search-main-input"
            name="q"
            value="${s(t)}"
            placeholder="Tìm tên áo, hoodie, thêu chữ, ký tự..."
            autocomplete="off"
            autocapitalize="off"
            spellcheck="false"
            aria-label="Tìm kiếm sản phẩm HighXPrint"
          />
          <button
            type="button"
            class="search-clear-btn"
            id="search-clear-btn"
            aria-label="Xóa từ khóa"
            style="${t?``:`display: none;`}"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
          </button>
        </div>
        <button type="submit" class="search-submit-btn" id="search-submit-btn" aria-label="Thực hiện tìm kiếm">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          <span>Tìm kiếm</span>
        </button>
      </form>

      <div class="search-meta-sections" id="search-meta-sections">
        ${_(p(),t)}
        ${v(t)}
      </div>

      <div id="search-results-area">
        ${t?y():``}
      </div>
    </div>`;let l=c.querySelector(`.store-search-page`),f=document.getElementById(`search-main-input`),S=document.getElementById(`search-clear-btn`),C=document.getElementById(`search-page-form`),w=document.getElementById(`search-meta-sections`),T=document.getElementById(`search-results-area`),E=t,D=0,O=0,k=0,A=0,j=``,M=null,N=null;function P(e){w&&w.isConnected&&(w.innerHTML=`
      ${_(p(),e)}
      ${v(e)}
    `)}function F(e){if(window.location.pathname!==`/search`)return;let t=e.trim(),n=t?`/search?q=${encodeURIComponent(t)}`:`/search`;window.location.pathname+window.location.search!==n&&r(n,null),document.title=t?`Tìm kiếm: "${t}" – HighXPrint`:`Tìm kiếm sản phẩm – HighXPrint`}function I(){document.visibilityState===`hidden`&&N&&R(N.term,N.results)}function L(){O&&=(window.clearTimeout(O),0),document.removeEventListener(`visibilitychange`,I),N=null}function R(e,t){L();let n=e.trim();if(F(n),n.length<2){P(n);return}m(n),P(E||n);let r=n.toLowerCase();j!==r&&(j=r,i(n,t.length,t))}function z(e,t,n){L();let r=e.trim();if(!r)return;if(n){R(r,t);return}if(r.length<2)return;N={term:r,results:t},document.addEventListener(`visibilitychange`,I);let i=k>0?Math.max(0,k+d-Date.now()):d;O=window.setTimeout(()=>{N&&N.term===r&&E===r&&R(r,t)},i)}function B(){D&&=(window.clearTimeout(D),0),N?R(N.term,N.results):L()}window.addEventListener(`highxprint:routechange`,B,{once:!0});async function V(e,t=!1){let r=e.trim(),i=++A;if(E=r,L(),t&&F(r),T){if(r){T.innerHTML=y();try{let e=await n.products.list({q:r}),c=e.items||[];if(i!==A||E!==r)return;if(M={term:r,results:c},z(r,c,t),!c.length){T.innerHTML=b(r),await x(T,`✦ Gợi ý sản phẩm dành cho bạn`);return}T.innerHTML=`
        <div class="search-results-toolbar">
          <div class="search-results-summary">
            ${e.match===`partial`?`Chưa có mẫu khớp hết "<em>${s(r)}</em>". Đây là <strong>${c.length}</strong> mẫu gần nhất`:`Tìm thấy <strong>${c.length}</strong> sản phẩm cho "<em>${s(r)}</em>"`}
          </div>
          <label>
            <span class="sr-only">Sắp xếp</span>
            <select class="search-sort-select" id="search-sort-select" aria-label="Sắp xếp sản phẩm">
              <option value="default">Mặc định</option>
              <option value="price-asc">Giá tăng dần</option>
              <option value="price-desc">Giá giảm dần</option>
            </select>
          </label>
        </div>
        <div class="store-product-grid" id="search-grid">
          ${c.map(e=>a(e)).join(``)}
        </div>`;let l=document.getElementById(`search-grid`);l&&o(l);let u=document.getElementById(`search-sort-select`);u?.addEventListener(`change`,()=>{let e=[...c];u.value===`price-asc`&&e.sort((e,t)=>e.price-t.price),u.value===`price-desc`&&e.sort((e,t)=>t.price-e.price),l&&(l.innerHTML=e.map(e=>a(e)).join(``),o(l))})}catch(e){if(console.error(`Lỗi tìm kiếm sản phẩm:`,e),i!==A||E!==r)return;T.innerHTML=`
        <div class="search-empty-card">
          <h2>Không thể tải kết quả tìm kiếm</h2>
          <p>Đã xảy ra sự cố kết nối tới máy chủ. Vui lòng kiểm tra lại mạng hoặc thử lại sau.</p>
          <button type="button" class="search-empty-cta" id="btn-retry-search">Thử lại</button>
        </div>`,document.getElementById(`btn-retry-search`)?.addEventListener(`click`,()=>{k=Date.now(),V(r,t)})}}else{if(M=null,!t&&k>0){let e=Math.max(0,k+d-Date.now());O=window.setTimeout(()=>{E===``&&(f?.value||``).trim()===``&&(F(``),P(``))},e)}T.innerHTML=``,await x(T,`✦ Gợi ý sản phẩm nổi bật`)}}}l?.addEventListener(`click`,e=>{let t=e.target;if(!t)return;if(t.closest(`#btn-clear-recent-all`)){e.stopPropagation(),g(),P(f?.value.trim()||``);return}let n=t.closest(`[data-remove-recent]`);if(n){e.stopPropagation();let t=n.getAttribute(`data-remove-recent`);t&&(h(t),P(f?.value.trim()||``));return}let r=t.closest(`[data-search-chip]`);if(r){let e=r.getAttribute(`data-search-chip`)||``;D&&window.clearTimeout(D),f&&(f.value=e),S&&(S.style.display=e?``:`none`),V(e,!0)}else N&&t.closest(`#search-results-area .store-product-card, #search-results-area a[href]`)&&(D&&window.clearTimeout(D),R(N.term,N.results))},{capture:!0}),l?.addEventListener(`keydown`,e=>{if(e.key!==`Enter`&&e.key!==` `)return;let t=e.target,n=t?.closest(`.search-chip-history[data-search-chip]`);if(!n||t?.closest(`[data-remove-recent]`))return;e.preventDefault();let r=n.getAttribute(`data-search-chip`)||``;D&&window.clearTimeout(D),f&&(f.value=r),S&&(S.style.display=r?``:`none`),V(r,!0)}),C?.addEventListener(`submit`,e=>{e.preventDefault(),D&&window.clearTimeout(D);let t=(f?.value||``).trim();t?M&&M.term===t&&E===t?R(t,M.results):V(t,!0):(L(),F(``),P(``),V(``,!0))}),f?.addEventListener(`input`,()=>{let e=f.value;k=Date.now(),S&&(S.style.display=e.length>0?``:`none`),D&&window.clearTimeout(D),L();let t=e.trim();t?M&&M.term===t&&E===t?z(t,M.results,!1):D=window.setTimeout(()=>{V(t,!1)},u):D=window.setTimeout(()=>{V(``,!1)},u)}),S?.addEventListener(`click`,()=>{f&&(f.value=``,f.focus()),S.style.display=`none`,D&&window.clearTimeout(D),L(),F(``),P(``),V(``,!0)}),t?V(t,!0):T&&x(T,`✦ Gợi ý sản phẩm nổi bật`)}export{S as renderSearch};