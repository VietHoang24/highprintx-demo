import{n as e}from"./products-Da04JB0p.js";import{t}from"./api-CvLsxWr8.js";import{A as n,o as r}from"./analytics-GzF1AJMp.js";import{t as i}from"./cart-store-CYY0128z.js";import{r as a}from"./imageUrl-BZPVWY54.js";import{c as o,s}from"./layout-B_KkCq-O.js";import{n as c,t as l}from"./size-Bou9eYDS.js";import{t as u}from"./html-BjDTmYCW.js";import{n as d,t as f}from"./fitSizes-D4GXUwzB.js";import{n as p}from"./chat-draft-CdewJog3.js";function m(e){return Array.from(new Set(e.filter(Boolean)))}function h(e){let t=String(e.sku_inventory_name||``).split(`,`).map(e=>e.trim()),n=t.pop()||``,r=t.pop()||String(e.name||``).trim(),i=r.lastIndexOf(`-`);return{sku:e,variation:r,model:i>0?r.slice(0,i).trim():r,color:i>0?r.slice(i+1).trim():``,size:n}}var g=null,_=null,v=[],y=!1,b=``,x=``,S=``,C=1,w=[],T=null;function E(){if(g&&document.body.contains(g))return g;let e=document.createElement(`div`);return e.className=`quick-buy-sheet-backdrop`,e.id=`quick-buy-sheet-backdrop`,e.setAttribute(`role`,`dialog`),e.setAttribute(`aria-modal`,`true`),e.setAttribute(`aria-label`,`Mua nhanh sản phẩm`),e.innerHTML=`
    <div class="quick-buy-sheet-container" id="quick-buy-sheet-container">
      <!-- Loading or content rendered dynamically -->
    </div>
  `,e.addEventListener(`click`,t=>{t.target===e&&D()}),document.addEventListener(`keydown`,e=>{e.key===`Escape`&&g?.classList.contains(`open`)&&D()}),document.body.appendChild(e),g=e,e}function D(){g&&g.classList.remove(`open`),document.body.classList.remove(`quick-buy-open`)}async function O(e,n={}){T=n.onAdded?{onAdded:n.onAdded}:null;let r=E(),i=r.querySelector(`#quick-buy-sheet-container`);if(i){i.innerHTML=`
    <div class="quick-buy-header">
      <div class="quick-buy-thumb" style="background: #f0ebe9; display: grid; place-items: center;">
        <span style="font-size: 20px;">🛍️</span>
      </div>
      <div class="quick-buy-header-info">
        <div class="quick-buy-price" style="font-size: 16px; color: #888;">Đang tải thông tin...</div>
      </div>
      <button type="button" class="quick-buy-close" id="qb-close-btn" aria-label="Đóng">✕</button>
    </div>
    <div class="quick-buy-body" style="display: flex; align-items: center; justify-content: center; min-height: 200px;">
      <p style="color: var(--store-muted, #756b68);">Đang lấy phân loại sản phẩm...</p>
    </div>
  `,i.querySelector(`#qb-close-btn`)?.addEventListener(`click`,D),r.classList.add(`open`),document.body.classList.add(`quick-buy-open`);try{let n=await t.products.get(e);if(!n){o(`Không tìm thấy sản phẩm.`),D();return}if(Array.isArray(n.personalization?.fields)&&n.personalization.fields.length){if(D(),T){o(`Mẫu thêu cần điền thông tin ở trang sản phẩm`);return}window.location.href=`/product?id=${encodeURIComponent(String(n.id))}#pz-block`;return}_=n,C=1,v=(n.skus||[]).map(h);let r=[`tees`,`longsleeve`,`shirts`,`hoodie`].includes(String(n.category||``));y=r&&v.length>0&&v.every(e=>e.model&&e.color);let i=y?m(v.map(e=>e.model)):[],a=m(v.map(e=>y?e.color:e.variation)),s=m(v.map(e=>e.size));s.length||(s=[`S`,`M`,`L`,`XL`]);let c=v.find(e=>Number(e.sku.stock)>0)||v[0];b=y&&(c?.model||i[0])||``,x=y?c?.color||a[0]||``:c?.variation||a[0]||``,w=((r?d(p(String(n.name||``))):null)?.people||[]).flatMap(e=>{let t=s.find(t=>f(t,e.size));return t?[{...e,option:t}]:[]}),S=w[0]?.option||c?.size||s[0]||`M`,A(i,a,s)}catch(e){console.error(`Lỗi tải sản phẩm cho mua nhanh:`,e),o(`Không thể tải thông tin sản phẩm`),D()}}}function k(){return v.find(e=>{let t=!y||e.model===b,n=y?e.color:e.variation;return t&&n===x&&e.size===S})||null}function A(t,n,r){let i=g?.querySelector(`#quick-buy-sheet-container`);if(!i||!_)return;let o=k(),s=o?.sku||null,c=s?s.price:_.price,l=s?.compareAt||_.compareAt,d=s?Number(s.stock):v.length?0:99,f=d<=0,p=s?.image||_.image||``,m=a(p,200),h=o?y?`${o.model} · ${o.color} · ${o.size}`:`${o.variation} · ${o.size}`:y?`${b} · ${x} · ${S}`:`${x} · ${S}`,E=y&&t.length>0?`
      <div class="quick-buy-section">
        <span class="quick-buy-section-title">MẪU ÁO</span>
        <div class="quick-buy-options" id="qb-models-container">
          ${t.map(e=>`<button type="button" class="quick-buy-option-btn${e===b?` active`:``}" data-model="${u(e)}">${u(e)}</button>`).join(``)}
        </div>
      </div>
    `:``,D=n.length>0?`
      <div class="quick-buy-section">
        <span class="quick-buy-section-title">${y?`MÀU ÁO`:u(_.tier1_name||`MÀU SẮC`)}</span>
        <div class="quick-buy-options" id="qb-colors-container">
          ${n.map(e=>`<button type="button" class="quick-buy-option-btn${e===x?` active`:``}" data-color="${u(e)}">${u(e)}</button>`).join(``)}
        </div>
      </div>
    `:``,O=`
    <div class="quick-buy-section">
      <div class="quick-buy-size-header">
        <span class="quick-buy-section-title" style="margin-bottom: 0;">${u(_.tier2_name||`SIZE`)}</span>
        <button type="button" class="quick-buy-size-guide-btn" id="qb-size-guide-btn">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21.3 8.7 8.7 21.3a2.12 2.12 0 0 1-3 0L2.7 18.3a2.12 2.12 0 0 1 0-3L15.3 2.7a2.12 2.12 0 0 1 3 0l3 3a2.12 2.12 0 0 1 0 3Z"/><path d="m14.5 5.5-2.5 2.5"/><path d="m11.5 8.5-2.5 2.5"/><path d="m8.5 11.5-2.5 2.5"/></svg>
          <span>Tư vấn size</span>
        </button>
      </div>
      <div class="quick-buy-options" id="qb-sizes-container">
        ${r.map(e=>`<button type="button" class="quick-buy-option-btn${e===S?` active`:``}" data-size="${u(e)}">${u(e)}</button>`).join(``)}
      </div>
      ${w.length?`
      <div class="quick-buy-fit-sizes">
        <span>Size đã tư vấn</span>
        ${w.map(e=>`<button type="button" class="quick-buy-fit-size${e.option===S?` active`:``}" data-fit-size="${u(e.option)}">${u(e.label)} · <b>${u(e.size)}</b></button>`).join(``)}
      </div>`:``}
    </div>
  `,A=w.length===2?w.map(e=>e.size).join(` + `):``;i.innerHTML=`
    <!-- Header -->
    <div class="quick-buy-header">
      <div class="quick-buy-thumb">
        <img id="qb-thumb-img" src="${m}" alt="Ảnh phân loại">
      </div>
      <div class="quick-buy-header-info">
        <div class="quick-buy-price-row">
          <span class="quick-buy-price" id="qb-price">${e(c)}</span>
          ${l?`<span class="quick-buy-compare-price" id="qb-compare-price">${e(l)}</span>`:``}
        </div>
        <div class="quick-buy-stock" id="qb-stock">
          ${f?`<span style="color: #e54345; font-weight: 600;">Đã hết hàng</span>`:`Kho: ${d}`}
        </div>
        <div class="quick-buy-variant-text" id="qb-variant-text">
          Đã chọn: ${u(h)}
        </div>
      </div>
      <button type="button" class="quick-buy-close" id="qb-close-btn" aria-label="Đóng">✕</button>
    </div>

    <!-- Body -->
    <div class="quick-buy-body">
      ${E}
      ${D}
      ${O}

      <!-- Quantity Row -->
      <div class="quick-buy-qty-row">
        <span class="quick-buy-section-title" style="margin-bottom: 0;">SỐ LƯỢNG</span>
        <div class="quick-buy-qty-control">
          <button type="button" id="qb-qty-minus" aria-label="Giảm">−</button>
          <input type="number" id="qb-qty" value="${C}" min="1" max="${Math.max(1,d)}" readonly>
          <button type="button" id="qb-qty-plus" aria-label="Tăng">+</button>
        </div>
      </div>
    </div>

    <!-- Footer -->
    <div class="quick-buy-footer">
      ${A&&!f?`<button type="button" class="quick-buy-pair-btn" id="qb-pair-btn">Thêm cả 2 áo · ${u(A)} vào giỏ</button>`:``}
      <div class="quick-buy-footer-actions">
        ${T?`<button type="button" class="quick-buy-action-btn quick-buy-buy-btn" id="qb-add-cart-btn"${f?` disabled`:``}>${f?`Hết hàng`:`Thêm vào đơn`}</button>`:`<button type="button" class="quick-buy-action-btn quick-buy-cart-btn" id="qb-add-cart-btn"${f?` disabled`:``}>
          ${f?`Hết hàng`:`Thêm vào giỏ hàng`}
        </button>
        <button type="button" class="quick-buy-action-btn quick-buy-buy-btn" id="qb-buy-now-btn"${f?` disabled`:``}>
          ${f?`Đã hết hàng`:`Mua hàng`}
        </button>`}
      </div>
    </div>
  `,j(t,n,r)}function j(e,t,n){let r=g?.querySelector(`#quick-buy-sheet-container`);if(!r)return;r.querySelector(`#qb-close-btn`)?.addEventListener(`click`,D),r.querySelectorAll(`#qb-models-container button[data-model]`).forEach(r=>{r.addEventListener(`click`,()=>{b=r.dataset.model||``;let i=v.filter(e=>e.model===b&&e.color===x&&e.size===S),a=v.filter(e=>e.model===b&&e.color===x),o=i.length?i:a.length?a:v.filter(e=>e.model===b),s=o.find(e=>Number(e.sku.stock)>0)||o[0];s&&(x=s.color,S=s.size||S),A(e,t,n)})}),r.querySelectorAll(`#qb-colors-container button[data-color]`).forEach(r=>{r.addEventListener(`click`,()=>{x=r.dataset.color||``;let i=v.filter(e=>{let t=y?e.color:e.variation;return(!y||e.model===b)&&t===x&&e.size===S}),a=v.filter(e=>{let t=y?e.color:e.variation;return(!y||e.model===b)&&t===x}),o=i.length?i[0]:a.find(e=>Number(e.sku.stock)>0)||a[0];o&&(S=o.size||S),A(e,t,n)})}),r.querySelectorAll(`#qb-sizes-container button[data-size]`).forEach(r=>{r.addEventListener(`click`,()=>{S=r.dataset.size||`M`,A(e,t,n)})}),r.querySelectorAll(`.quick-buy-fit-size`).forEach(r=>{r.addEventListener(`click`,()=>{S=r.dataset.fitSize||S,A(e,t,n)})}),r.querySelector(`#qb-pair-btn`)?.addEventListener(`click`,M);let i=r.querySelector(`#qb-qty`),a=k(),o=a?Number(a.sku.stock):99;r.querySelector(`#qb-qty-minus`)?.addEventListener(`click`,()=>{C>1&&(C--,i&&(i.value=String(C)))}),r.querySelector(`#qb-qty-plus`)?.addEventListener(`click`,()=>{C<o&&(C++,i&&(i.value=String(C)))}),r.querySelector(`#qb-size-guide-btn`)?.addEventListener(`click`,()=>{P(n)}),r.querySelector(`#qb-add-cart-btn`)?.addEventListener(`click`,()=>{N(!1)}),r.querySelector(`#qb-buy-now-btn`)?.addEventListener(`click`,()=>{N(!0)})}function M(){if(!_||w.length!==2)return;let e=w.map(e=>({entry:e,parsed:v.find(t=>{let n=y?t.color:t.variation;return(!y||t.model===b)&&n===x&&t.size===e.option})||null})),t=e.find(e=>v.length&&(!e.parsed||Number(e.parsed.sku.stock)<=0));if(t){o(`Màu này đang hết size ${t.entry.size}, bạn chọn màu khác nha`);return}for(let{entry:t,parsed:n}of e){let e=n?y?`${n.model} - ${n.color} / ${n.size}`:`${n.variation} / ${n.size}`:y?`${b} - ${x} / ${t.option}`:`${x} / ${t.option}`;i({id:_.id,name:_.name,price:n?n.sku.price:_.price,image:n?.sku.image||_.image||``,category:_.category},1,e,n?.sku.id||null)}let r=w.map(e=>e.size).join(`+`);n(`apply`,{item_id:_.id,garment:p(String(_.name||``)),source:`size_page_saved`,target:`quick_buy_pair`,sizes:r}),T?(D(),T.onAdded(String(_.name||``))):(s(),setTimeout(()=>D(),600))}function N(e=!1){if(!_)return;let t=k(),n=t?.sku||null,a=n?Number(n.stock):v.length?0:99;if(a<=0){o(`Phân loại đã hết hàng, vui lòng chọn mẫu khác`);return}let c=t?y?`${t.model} - ${t.color} / ${t.size}`:`${t.variation} / ${t.size}`:y?`${b} - ${x} / ${S}`:`${x} / ${S}`,l={id:_.id,name:_.name,price:n?n.price:_.price,image:n&&n.image?n.image:_.image||``,category:_.category};if(i(l,Math.max(1,Math.min(a,C)),c,n?.id||null),T)D(),T.onAdded(String(_.name||``));else if(e)D(),r(`quick_buy`),window.location.href=`/checkout`;else{let e=g?.querySelector(`#qb-add-cart-btn`);e&&(e.textContent=`✓ Đã thêm vào giỏ!`,e.disabled=!0),s(),setTimeout(()=>{D()},600)}}function P(e){let t=document.getElementById(`quick-size-consult-overlay`);if(t||=(document.body.insertAdjacentHTML(`beforeend`,`
      <div class="size-consult-overlay" id="quick-size-consult-overlay" style="z-index: 3000;">
        <div class="size-consult-backdrop" id="qsc-backdrop"></div>
        <div class="size-consult-modal" role="dialog" aria-modal="true" aria-label="Tư vấn size HighXPrint">
          <div class="size-consult-header">
            <div class="size-consult-title-wrap">
              <span class="size-consult-icon" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M21.3 8.7 8.7 21.3a2.12 2.12 0 0 1-3 0L2.7 18.3a2.12 2.12 0 0 1 0-3L15.3 2.7a2.12 2.12 0 0 1 3 0l3 3a2.12 2.12 0 0 1 0 3Z"/>
                  <path d="m14.5 5.5-2.5 2.5"/><path d="m11.5 8.5-2.5 2.5"/><path d="m8.5 11.5-2.5 2.5"/>
                </svg>
              </span>
              <div>
                <h3 class="size-consult-title">Tư vấn size HighXPrint</h3>
                <p class="size-consult-subtitle">Nhập chiều cao, cân nặng để tìm size vừa vặn nhất</p>
              </div>
            </div>
            <button type="button" class="size-consult-close" id="qsc-close-btn" aria-label="Đóng">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
          </div>
          <div class="size-consult-body">
            <div class="size-consult-row">
              <div class="size-consult-field">
                <label for="qsc-height">Chiều cao</label>
                <div class="size-consult-input-wrap">
                  <input id="qsc-height" type="number" min="130" max="215" placeholder="165" inputmode="numeric" />
                  <span>cm</span>
                </div>
              </div>
              <div class="size-consult-field">
                <label for="qsc-weight">Cân nặng</label>
                <div class="size-consult-input-wrap">
                  <input id="qsc-weight" type="number" min="30" max="160" step="0.5" placeholder="55" inputmode="numeric" />
                  <span>kg</span>
                </div>
              </div>
            </div>
            <div class="size-consult-field">
              <label for="qsc-garment">Loại áo / Form dáng</label>
              <select id="qsc-garment">
                <option value="oversize" selected>Áo thun Oversize (Cotton 250GSM)</option>
                <option value="sweater">Áo Sweater / Nỉ (Cotton 410GSM)</option>
              </select>
            </div>
            <button type="button" class="size-consult-calc-btn" id="qsc-calc-btn">Xem gợi ý size</button>
            <div class="size-consult-result" id="qsc-result-box" hidden>
              <div class="size-consult-result-header">
                <div class="size-consult-size-tag">
                  <small>Size gợi ý</small>
                  <strong id="qsc-res-size">L</strong>
                </div>
                <div class="size-consult-conf-badge" id="qsc-res-conf">95% phù hợp</div>
              </div>
              <div class="size-consult-result-text">
                <p class="sc-res-headline" id="qsc-res-note"></p>
                <p class="sc-res-desc" id="qsc-res-desc"></p>
              </div>
              <button type="button" class="size-consult-apply-btn" id="qsc-apply-btn">
                <span>Áp dụng size này (<span id="qsc-apply-btn-size">L</span>)</span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    `),document.getElementById(`quick-size-consult-overlay`)),!t)return;t.hidden=!1,t.classList.add(`is-open`);let n=()=>{t&&(t.classList.remove(`is-open`),t.hidden=!0)};t.querySelector(`#qsc-close-btn`)?.addEventListener(`click`,n),t.querySelector(`#qsc-backdrop`)?.addEventListener(`click`,n);let r=t.querySelector(`#qsc-calc-btn`),i=t.querySelector(`#qsc-height`),a=t.querySelector(`#qsc-weight`),o=t.querySelector(`#qsc-garment`),s=t.querySelector(`#qsc-result-box`),u=t.querySelector(`#qsc-res-size`),d=t.querySelector(`#qsc-res-conf`),f=t.querySelector(`#qsc-res-note`),p=t.querySelector(`#qsc-res-desc`),m=t.querySelector(`#qsc-apply-btn`),h=t.querySelector(`#qsc-apply-btn-size`);r?.addEventListener(`click`,()=>{let t=Number(i?.value||0),n=Number(a?.value||0),r=o?.value||`oversize`;if(!t||t<100)return i?.focus();if(!n||n<25)return a?.focus();let m=c({height:t,weight:n,garment:r}),g=l[r].sizes[m.primaryIndex]?.name||`M`,_=e.find(e=>{let t=e.toUpperCase(),n=g.toUpperCase();return t===n||t.startsWith(n+` `)||t.startsWith(n+`(`)||t.startsWith(n+`-`)})||g;u&&(u.textContent=_),d&&(d.textContent=`${m.confidence}% phù hợp`),f&&(f.textContent=`Size ${_} là lựa chọn chuẩn nhất`),p&&(p.textContent=`Dựa trên chiều cao ${t}cm, cân nặng ${n}kg.`),h&&(h.textContent=_),s&&(s.hidden=!1)}),m?.addEventListener(`click`,()=>{let e=h?.textContent?.trim()||``;if(e){S=e;let t=g?.querySelector(`#qb-sizes-container button[data-size="${e}"]`);t&&t.click()}n()})}export{O as n,D as t};