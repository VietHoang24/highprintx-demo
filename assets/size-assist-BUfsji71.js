const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/viewer-MKdFb7tZ.js","assets/rolldown-runtime-XKyaHtl9.js","assets/three.module-BN6nmLdm.js","assets/data-BgCz_Xn9.js"])))=>i.map(i=>d[i]);
import{t as e}from"./api-CvLsxWr8.js";import{A as t,j as n}from"./analytics-GzF1AJMp.js";import{a as r,l as i}from"./constants-FT6qEUj7.js";import"./site-Cf6v1msf.js";import{i as a}from"./layout-B_KkCq-O.js";import{a as o}from"./routes-D6XG1ZF3.js";import{t as s}from"./preload-helper-BLdHbfdN.js";import{s as c}from"./product-card-MiDTYTw-.js";import{n as l,t as u}from"./size-Bou9eYDS.js";import{r as d}from"./fitSizes-D4GXUwzB.js";import{n as f}from"./data-BgCz_Xn9.js";var p=[{key:`ban`,label:`Bạn`,initial:`B`,ga:`ban`,required:!0,placeholder:{height:160,weight:50}},{key:`nguoi-ay`,label:`Người ấy`,initial:`N`,ga:`nguoi_ay`,required:!1,placeholder:{height:172,weight:65}}];function m(){return`
      <section class="fit-chart-section" aria-labelledby="fit-chart-title">
        <div class="fit-how-intro">
          <span class="fit-section-number">03</span>
          <p>BẢNG SIZE CHUẨN</p>
          <h2 id="fit-chart-title">Bảng size áo thun và sweater HighXPrint</h2>
        </div>
        <p class="fit-chart-note">Số đo áo trải phẳng, sai số 1–2 cm. Chiều cao và cân nặng rơi vào hai size khác nhau (lệch size): chọn theo cân nặng.</p>
        <div class="fit-chart-grid">${Object.keys(u).map(e=>{let t=u[e],n=t.sizes.map(e=>`
              <tr><th scope="row">${e.name}</th><td>≤ ${e.maxHeight} cm</td><td>≤ ${e.maxWeight} kg</td><td>${e.length} cm</td><td>${e.halfChest} cm</td><td>${e.sleeve} cm</td></tr>`).join(``);return`
        <figure class="fit-chart">
          <figcaption><strong>Bảng size ${t.label.toLowerCase()}</strong><span>${t.material}</span></figcaption>
          <div class="fit-chart-scroll">
            <table>
              <thead><tr><th scope="col">Size</th><th scope="col">Chiều cao</th><th scope="col">Cân nặng</th><th scope="col">Dài áo</th><th scope="col">Ngang ngực</th><th scope="col">Dài tay</th></tr></thead>
              <tbody>${n}
              </tbody>
            </table>
          </div>
        </figure>`}).join(``)}
        </div>
      </section>
`}var h=[{value:`slim`,label:`Thon gọn`,hint:`Vai & eo nhỏ`},{value:`balanced`,label:`Cân đối`,hint:`Tỷ lệ hài hoà`},{value:`full`,label:`Đầy đặn`,hint:`Ngực & hông rộng`}];function g(e){let t=t=>`fit-${e.key}-${t}`,n=h.map(e=>`
                  <label class="fit-mini-choice">
                    <input type="radio" name="${t(`shape`)}" value="${e.value}"${e.value===`balanced`?` checked`:``}>
                    <strong>${e.label}</strong>
                    <small>${e.hint}</small>
                  </label>`).join(``);return`
            <fieldset class="fit-person" data-person="${e.key}">
              <legend class="fit-person-head">
                <span class="fit-person-avatar" aria-hidden="true">${e.initial}</span>
                <strong>${e.label}</strong>
                <small>${e.required?`Bắt buộc`:`Để trống nếu chọn cho một người`}</small>
              </legend>
              <div class="fit-number-grid">
                <label class="fit-field">
                  <span>Chiều cao</span>
                  <div><input id="${t(`height`)}" type="number" inputmode="numeric" enterkeyhint="next" min="130" max="210" placeholder="${e.placeholder.height}"${e.required?` required`:``}><b>cm</b></div>
                  <small>Trong khoảng 130–210 cm</small>
                </label>
                <label class="fit-field">
                  <span>Cân nặng</span>
                  <div><input id="${t(`weight`)}" type="number" inputmode="decimal" enterkeyhint="next" min="30" max="160" placeholder="${e.placeholder.weight}"${e.required?` required`:``}><b>kg</b></div>
                  <small>Trong khoảng 30–160 kg</small>
                </label>
              </div>
              <details class="fit-person-more">
                <summary><span>Thêm dáng người, vòng ngực <small>· tuỳ chọn</small></span></summary>
                <div class="fit-person-shape" role="radiogroup" aria-label="Dáng người của ${e.label.toLowerCase()}">
                  <span class="fit-person-label">Dáng người</span>
                  <div class="fit-body-grid">${n}
                  </div>
                </div>
                <label class="fit-field fit-person-chest">
                  <span>Vòng ngực cơ thể</span>
                  <div><input id="${t(`chest`)}" type="number" inputmode="decimal" enterkeyhint="next" min="60" max="150" placeholder="${e.key===`ban`?86:94}"><b>cm</b></div>
                </label>
                <p class="fit-person-tip">Vòng ngực là số đo cơ thể, không phải ngang áo: quấn thước quanh chỗ rộng nhất, không siết.</p>
              </details>
            </fieldset>`}var _=[{key:`ban`,label:`Bạn`,sex:`f`,height:160,weight:52},{key:`nguoi-ay`,label:`Người ấy`,sex:`m`,height:172,weight:65}],v={height:[145,190],weight:[38,110]};function y(e,t){return u.oversize.sizes[l({height:e,weight:t,garment:`oversize`}).primaryIndex].name}function b(){let e=_[0],t=y(e.height,e.weight),n=u.oversize.sizes.map(e=>`<button type="button" data-studio-size="${e.name}" aria-pressed="${e.name===t}"${e.name===t?` class="is-pick"`:``}>${e.name}</button>`).join(``),r=(e,t,n,r)=>`
            <label class="fit-studio-range">
              <span>${t}</span>
              <input type="range" data-studio-${e} min="${v[e][0]}" max="${v[e][1]}" step="1" value="${r}" aria-label="${t} (${n})">
              <output data-studio-${e}-out>${r} ${n}</output>
            </label>`;return`
      <section class="fit-studio" id="fit-studio" aria-labelledby="fit-studio-title">
        <div class="fit-studio-stage" data-studio-stage>
          <canvas class="fit-studio-gl" aria-label="Ma-nơ-canh mặc áo thun oversize 3D, kéo ngang để xoay" role="img"></canvas>
          <div class="fit-studio-loading" data-studio-loading>Đang mở phòng thử…</div>
          <button type="button" class="fit-studio-open" data-studio-open hidden>Mở phòng thử 3D</button>
          <div class="fit-studio-who" data-studio-who></div>
          <div class="fit-studio-views" role="group" aria-label="Góc nhìn">
            <button type="button" data-studio-view="front" aria-pressed="true">Trước</button>
            <button type="button" data-studio-view="side" aria-pressed="false">Nghiêng</button>
            <button type="button" data-studio-view="back" aria-pressed="false">Sau</button>
          </div>
          <p class="fit-studio-hint">Kéo ngang để xoay · chụm hai ngón để phóng to</p>
        </div>
        <div class="fit-studio-panel">
          <div class="fit-eyebrow"><span></span>Phòng thử size 3D · HIGHXPRINT</div>
          <h1 id="fit-studio-title">Chọn size đúng. <em>Cho cả hai người.</em></h1>
          <p class="fit-studio-lead">Kéo chiều cao, cân nặng: ma-nơ-canh đổi dáng theo từng người, mặc áo oversize đúng size HighXPrint gợi ý. Đổi size, đổi màu để thấy áo dài, rộng ra sao.</p>
          <div class="fit-studio-people" role="group" aria-label="Người mặc">${_.map((e,t)=>`
            <button type="button" data-studio-person="${t}" aria-pressed="${t===0}">${e.label}<small data-studio-person-size="${t}">size ${y(e.height,e.weight)}</small></button>`).join(``)}
          </div>
          <div class="fit-studio-row">
            <span class="fit-studio-label">Dáng người</span>
            <div class="fit-studio-seg" role="group" aria-label="Dáng người">
              <button type="button" data-studio-sex="f" aria-pressed="${e.sex===`f`}">Nữ</button>
              <button type="button" data-studio-sex="m" aria-pressed="${e.sex!==`f`}">Nam</button>
            </div>
          </div>${r(`height`,`Chiều cao`,`cm`,e.height)}${r(`weight`,`Cân nặng`,`kg`,e.weight)}
          <div class="fit-studio-advice" data-studio-advice aria-live="polite">
            <p><b>HighXPrint gợi ý size <em>${t}</em></b></p>
          </div>
          <div class="fit-studio-row">
            <span class="fit-studio-label">Size áo đang mặc</span>
            <div class="fit-studio-sizes" role="group" aria-label="Size áo">${n}</div>
          </div>
          <div class="fit-studio-row">
            <span class="fit-studio-label">Màu áo <b data-studio-fabric-name></b></span>
            <div class="fit-studio-colors" data-studio-colors role="group" aria-label="Màu áo"></div>
          </div>
          <ul class="fit-studio-notes" data-studio-notes aria-live="polite"></ul>
          <div class="fit-studio-cta">
            <a class="fit-primary-button" data-studio-buy href="/ao-thun-doi">Mua áo đôi <span aria-hidden="true">→</span></a>
            <button class="fit-next-chat" type="button" data-studio-chat><span aria-hidden="true">💬</span> Nhờ CSKH chọn mẫu</button>
          </div>
          <a class="fit-studio-more" href="#fit-tool">Ngoài ${v.height[0]}–${v.height[1]} cm, ${v.weight[0]}–${v.weight[1]} kg, chọn sweater hay thêm vòng ngực? Tư vấn chi tiết ↓</a>
        </div>
      </section>
`}function x(){return`
    <main class="fit-page" data-ssr-page="size-assist">
${b()}

      <section class="fit-tool-section" id="fit-tool">
        <div class="fit-tool-heading">
          <span class="fit-section-number">01</span>
          <div>
            <p>HIGHXPRINT SIZE ASSIST</p>
            <h2>Size áo đôi cho hai bạn</h2>
          </div>
          <div class="fit-progress-copy"><span>30 GIÂY</span> · KHÔNG CẦN ĐĂNG NHẬP</div>
        </div>

        <div class="fit-form-card" id="fit-form-panel">
          <form id="size-assist-form" novalidate>
            <div class="fit-question fit-question-wide">
              <div class="fit-question-head">
                <span aria-label="Bước 1 trên 3">1/3</span>
                <div>
                  <h3>Hai bạn đang chọn áo nào?</h3>
                  <p>Shop hiện có hai form với bảng size riêng.</p>
                </div>
              </div>
              <div class="fit-choice-grid fit-garment-grid">
                <label class="fit-choice-card">
                  <input type="radio" name="garment" value="oversize" checked>
                  <span class="fit-choice-icon">O</span>
                  <strong>Áo oversize</strong>
                  <small>form rộng & dài · 250GSM</small>
                </label>
                <label class="fit-choice-card">
                  <input type="radio" name="garment" value="sweater">
                  <span class="fit-choice-icon">S</span>
                  <strong>Áo sweater</strong>
                  <small>form rộng, tay dài · 410GSM</small>
                </label>
              </div>
            </div>

            <div class="fit-form-divider"></div>

            <div class="fit-question fit-question-wide">
              <div class="fit-question-head">
                <span aria-label="Bước 2 trên 3">2/3</span>
                <div>
                  <h3>Số đo của từng người</h3>
                  <p>Chiều cao và cân nặng là đủ; thêm dáng người, vòng ngực nếu muốn chính xác hơn.</p>
                </div>
              </div>
              <div class="fit-couple-grid">${p.map(g).join(``)}
              </div>
            </div>

            <div class="fit-form-divider"></div>

            <div class="fit-question fit-question-wide">
              <div class="fit-question-head">
                <span aria-label="Bước 3 trên 3">3/3</span>
                <div>
                  <h3>Hai bạn thích mặc như thế nào?</h3>
                  <p>Chúng mình sẽ tinh chỉnh size theo sở thích.</p>
                </div>
              </div>
              <div class="fit-style-options">
                <label>
                  <input type="radio" name="fit-style" value="fitted">
                  <span><b>Ôm gọn</b><small>Gần cơ thể, tôn dáng</small></span>
                </label>
                <label>
                  <input type="radio" name="fit-style" value="regular" checked>
                  <span><b>Vừa vặn</b><small>Cân bằng, dễ mặc</small></span>
                </label>
                <label>
                  <input type="radio" name="fit-style" value="relaxed">
                  <span><b>Thoải mái</b><small>Rộng rãi, có độ rơi</small></span>
                </label>
              </div>
            </div>

            <div class="fit-submit-row">
              <div class="fit-privacy"><span>✓</span> Số đo chỉ được xử lý trên thiết bị của bạn, không cần ảnh cơ thể.</div>
              <button class="fit-primary-button" type="submit">Xem size của hai bạn <span>→</span></button>
            </div>
          </form>
        </div>

        <div class="fit-result-panel" id="fit-result" hidden></div>
        <div class="fit-sticky" id="fit-sticky" hidden></div>
      </section>

      <section class="fit-how-section">
        <div class="fit-how-intro">
          <span class="fit-section-number">02</span>
          <p>PHÍA SAU KẾT QUẢ</p>
          <h2>Một công thức.<br>Hai trục cơ thể.</h2>
        </div>
        <div class="fit-how-grid">
          <article>
            <span>01</span>
            <div class="fit-how-icon">↕</div>
            <h3>Trục chiều dọc</h3>
            <p>Chiều cao được đối chiếu với dài áo và dài tay trong bảng Oversize hoặc Sweater.</p>
          </article>
          <article>
            <span>02</span>
            <div class="fit-how-icon">◒</div>
            <h3>Trục chiều ngang</h3>
            <p>Cân nặng, vòng ngực và dáng người được đối chiếu với ngang ngực thực tế của áo.</p>
          </article>
          <article>
            <span>03</span>
            <div class="fit-how-icon">≈</div>
            <h3>Lệch size? Theo cân nặng</h3>
            <p>Nếu chiều cao và cân nặng rơi vào hai size, HIGHXPRINT chọn theo cân nặng và nói rõ size còn lại dài hơn hay ngắn hơn bao nhiêu.</p>
          </article>
        </div>
      </section>
${m()}
    </main>
`}var S=`size_page`,C={opened:!1,resultShown:!1,abandonSent:!1,lastField:``,filled:new Set};function w(){if(!C.opened||C.resultShown||C.abandonSent)return;C.abandonSent=!0;let e={source:S,garment:k(`garment`)||`oversize`,field:C.lastField||`none`,filled_count:C.filled.size};t(`abandon`,e),n(`abandon`,e)}var T=!1;function E(){T||(T=!0,window.addEventListener(`pagehide`,w),document.addEventListener(`visibilitychange`,()=>{document.visibilityState===`hidden`&&w()}))}function D(e,t){return document.getElementById(`fit-${e.key}-${t}`)}function O(e){if(!e||!e.value)return null;let t=Number(e.value);return Number.isFinite(t)?t:null}function k(e){return document.querySelector(`input[name="${e}"]:checked`)?.value||``}function A(e,t,n){let r=Number(e?.value),i=!!e?.value&&Number.isFinite(r)&&r>=t&&r<=n;return e?.closest(`.fit-field`)?.classList.toggle(`has-error`,!i),i}function j(){let e=k(`garment`)||`oversize`,t=k(`fit-style`)||`regular`,n=[],r=!0;for(let i of p){let a=D(i,`height`),o=D(i,`weight`),s=D(i,`chest`),c=!!(a?.value||o?.value);if(!i.required&&!c){[a,o,s].forEach(e=>e?.closest(`.fit-field`)?.classList.remove(`has-error`));continue}let u=A(a,130,210),d=A(o,30,160),f=!s?.value||A(s,60,150);if(!u||!d||!f){r=!1;continue}let p=O(a),m=O(o),h=O(s),g=k(`fit-${i.key}-shape`)||`balanced`;n.push({person:i,height:p,weight:m,chest:h,shape:g,result:l({height:p,weight:m,chest:h,garment:e,shape:g,fit:t})})}return r?n:null}function M(e,t){return e.outsideChart?`Cần HighXPrint kiểm tra form`:e.underChart?`Size nhỏ nhất, form dài`:t?`Lệch size · chọn theo cân nặng`:`Một size vừa nhất`}function N({person:e,height:t,weight:n,chest:r,result:i},a){let o=u[a],s=o.sizes[i.primaryIndex],c=i.secondaryIndex===null?null:o.sizes[i.secondaryIndex],l=c&&i.secondaryIndex>i.primaryIndex?`Muốn áo dài hơn`:`Muốn áo ngắn, gọn hơn`;return`
      <article class="fit-person-result${i.outsideChart?` is-outside`:``}" data-person="${e.key}">
        <header class="fit-person-head">
          <span class="fit-person-avatar" aria-hidden="true">${e.initial}</span>
          <strong>${e.label}</strong>
          <small>${t} cm · ${n} kg${r?` · ngực ${r} cm`:``}</small>
        </header>
        <div class="fit-person-verdict">
          <div class="fit-person-size" aria-label="Size đề xuất cho ${e.label.toLowerCase()}: ${s.name}">
            <span>${i.outsideChart?`Size lớn nhất`:`Size gợi ý`}</span>
            <strong>${s.name}</strong>
          </div>
          <div>
            <span class="fit-person-kicker">${M(i,c?.name??null)}</span>
            <div class="fit-match-pill"><span></span>${i.confidence}% phù hợp</div>
            <p class="fit-person-note">${i.note}</p>
          </div>
        </div>
        <p class="fit-person-copy">${i.primaryCopy}</p>
        ${c&&i.secondaryCopy?`
        <div class="fit-person-alt">
          <div><span>${l}</span><strong>${c.name}</strong></div>
          <p>${i.secondaryCopy}</p>
        </div>`:``}
        <ul class="fit-person-specs" aria-label="Thông số áo size ${s.name}">
          <li><b>${s.length}</b><span>cm dài áo</span></li>
          <li><b>${s.halfChest}</b><span>cm ngang ngực</span></li>
          <li><b>${s.sleeve}</b><span>cm dài tay</span></li>
        </ul>
        <div class="fit-size-scale" aria-hidden="true">
          ${o.sizes.map((e,t)=>`<span class="${t===i.primaryIndex?`active`:t===i.secondaryIndex?`secondary`:``}">${e.name}</span>`).join(``)}
        </div>
        <details class="fit-person-why">
          <summary>Vì sao HIGHXPRINT chọn ${s.name}?</summary>
          <ul>${i.reasons.map(e=>`<li>${e}</li>`).join(``)}</ul>
        </details>
      </article>`}var P={people:[],active:0,size:``,fabric:`navy`,view:`front`,ctrl:null,loading:!1,tracked:new Set},F=e=>document.querySelector(`#fit-studio ${e}`);function I(e){let t=l({height:e.height,weight:e.weight,garment:`oversize`});return{size:e.pick??u.oversize.sizes[t.primaryIndex].name,rec:t}}function L(e){P.tracked.has(e)||(P.tracked.add(e),t(`tryon`,{garment:`oversize`,source:S,target:e}))}function R(){let e=P.people[P.active];if(!e)return;let{size:t,rec:n}=I(e),r=u.oversize,i=f[P.fabric],a=P.people.map(e=>I(e).size);document.querySelectorAll(`#fit-studio [data-studio-person]`).forEach(e=>e.setAttribute(`aria-pressed`,String(Number(e.dataset.studioPerson)===P.active))),document.querySelectorAll(`#fit-studio [data-studio-person-size]`).forEach(e=>{e.textContent=`size ${a[Number(e.dataset.studioPersonSize)]}`}),document.querySelectorAll(`#fit-studio [data-studio-sex]`).forEach(t=>t.setAttribute(`aria-pressed`,String(t.dataset.studioSex===e.sex))),document.querySelectorAll(`#fit-studio [data-studio-size]`).forEach(e=>{e.setAttribute(`aria-pressed`,String(e.dataset.studioSize===P.size)),e.classList.toggle(`is-pick`,e.dataset.studioSize===t)}),document.querySelectorAll(`#fit-studio [data-studio-fabric]`).forEach(e=>e.setAttribute(`aria-pressed`,String(e.dataset.studioFabric===P.fabric))),document.querySelectorAll(`#fit-studio [data-studio-view]`).forEach(e=>e.setAttribute(`aria-pressed`,String(e.dataset.studioView===P.view)));let o=F(`[data-studio-height]`),s=F(`[data-studio-weight]`);o&&Number(o.value)!==e.height&&(o.value=String(e.height)),s&&Number(s.value)!==e.weight&&(s.value=String(e.weight)),F(`[data-studio-height-out]`).textContent=`${e.height} cm`,F(`[data-studio-weight-out]`).textContent=`${e.weight} kg`,F(`[data-studio-fabric-name]`).textContent=i.label;let c=e.pick===null&&n.secondaryIndex!==null?r.sizes[n.secondaryIndex].name:null,l=n.secondaryIndex!==null&&n.secondaryIndex>n.primaryIndex;F(`[data-studio-advice]`).innerHTML=`
    <p><b>HighXPrint gợi ý ${e.label.toLowerCase()} size <em>${t}</em></b></p>
    <p>${e.pick===null?n.outsideChart?`Số đo vượt bảng size, nhắn HighXPrint kiểm tra form trước khi đặt nha.`:`Chọn theo cân nặng như bảng size áo oversize trên web.`:`Size từ phần tư vấn chi tiết (có tính dáng người, vòng ngực, kiểu mặc).`}
    ${c?` Muốn áo ${l?`dài hơn`:`ngắn, gọn hơn`}? <button type="button" data-studio-size="${c}">Thử size ${c}</button>`:``}
    ${P.size===t?``:` <button type="button" data-studio-size="${t}">Quay lại size ${t}</button>`}</p>
    ${e.outside?`<p>Số đo thật ${e.outside}; ma-nơ-canh dựng trong khoảng ${v.height[0]}–${v.height[1]} cm, ${v.weight[0]}–${v.weight[1]} kg nên đang hiện ở mép khoảng.</p>`:``}`,F(`[data-studio-who]`).innerHTML=`<span><i style="--c:${i.hex}"></i>${i.label} · size ${P.size}</span><span>${e.label} · ${e.sex===`m`?`Nam`:`Nữ`} · ${e.height} cm · ${e.weight} kg</span>`;let d=F(`[data-studio-buy]`);d&&(d.innerHTML=`Mua áo đôi · ${a.join(` + `)} <span aria-hidden="true">→</span>`)}function z(){let e=P.people[P.active];e&&P.ctrl?.show({height:e.height,weight:e.weight,sex:e.sex},P.size)}function B(){P.size=I(P.people[P.active]).size,R(),z()}async function V(){let e=F(`[data-studio-stage]`);if(!e||P.ctrl||P.loading)return;P.loading=!0;let t=F(`[data-studio-loading]`),n=F(`[data-studio-open]`);n&&(n.hidden=!0),t&&(t.hidden=!1,t.textContent=`Đang mở phòng thử…`);try{let{createStudio:t}=await s(async()=>{let{createStudio:e}=await import(`./viewer-MKdFb7tZ.js`);return{createStudio:e}},__vite__mapDeps([0,1,2,3]));if(!e.isConnected)return;P.ctrl=t(e,e=>{let t=P.people[P.active],n=F(`[data-studio-notes]`);n&&(n.innerHTML=`<li>Size <b>${P.size}</b> trên ${t.label.toLowerCase()} ${t.height} cm, ${t.weight} kg:</li>${e.map(e=>`<li>${e}</li>`).join(``)}`)},{character:!0}),P.ctrl.setFabric(P.fabric),P.ctrl.setView(P.view),z()}catch(e){console.error(e),t&&(t.textContent=`Trình duyệt này chưa mở được phòng thử 3D. Bạn vẫn chọn size được ở cột bên cạnh.`)}finally{P.loading=!1}}function H(){P.ctrl?.destroy(),P.ctrl=null}function U(){return P.people.map((e,t)=>({person:p[t].ga,label:e.label,size:I(e).size}))}function W(){let e=document.getElementById(`fit-studio`);if(!e)return;P.people=_.map(e=>({label:e.label,sex:e.sex,height:e.height,weight:e.weight,pick:null,outside:null})),Object.assign(P,{active:0,fabric:`navy`,view:`front`,tracked:new Set}),P.size=I(P.people[0]).size,F(`[data-studio-colors]`).innerHTML=Object.keys(f).map(e=>{let t=f[e];return`<button type="button" data-studio-fabric="${String(e)}" aria-label="${t.label}" title="${t.label}"><span class="${t.heather?`is-heather`:``}" style="--c:${t.hex}"></span></button>`}).join(``);let n=F(`[data-studio-buy]`);n&&(n.href=o(`cat-tees`));let r=document.querySelector(`.store-topbar`);r&&e.style.setProperty(`--fit-studio-top`,`${Math.round(r.getBoundingClientRect().height)}px`),e.addEventListener(`click`,e=>{let t=e.target.closest(`[data-studio-person],[data-studio-sex],[data-studio-size],[data-studio-fabric],[data-studio-view],[data-studio-open]`);if(!t)return;let n=P.people[P.active];if(t.dataset.studioPerson!==void 0){let e=Number(t.dataset.studioPerson);if(e===P.active)return;P.active=e,L(`person`),B()}else if(t.dataset.studioSex){if(t.dataset.studioSex===n.sex)return;n.sex=t.dataset.studioSex,L(`sex`),B()}else t.dataset.studioSize?(P.size=t.dataset.studioSize,L(`size`),R(),z()):t.dataset.studioFabric?(P.fabric=t.dataset.studioFabric,L(`color`),P.ctrl?.setFabric(P.fabric),R()):t.dataset.studioView?(P.view=t.dataset.studioView,L(`view`),P.ctrl?.setView(P.view),R()):t.dataset.studioOpen!==void 0&&(L(`open`),V())});for(let e of[`height`,`weight`])F(`[data-studio-${e}]`)?.addEventListener(`input`,t=>{let n=P.people[P.active];n[e]=Number(t.target.value),n.pick=null,n.outside=null,L(e),B()});if(F(`[data-studio-buy]`)?.addEventListener(`click`,()=>{d(`oversize`,U()),t(`apply`,{garment:`oversize`,source:S,people:P.people.length,target:`studio_buy`})}),F(`[data-studio-chat]`)?.addEventListener(`click`,()=>{let e=U();d(`oversize`,e),t(`contact`,{garment:`oversize`,source:S,people:e.length,sizes:e.map(e=>e.size).join(`+`),target:`chat_studio`}),K(`Mình vừa thử size áo oversize trên web: ${e.map(e=>`${e.label} size ${e.size}`).join(`, `)}. Nhờ HighXPrint chọn mẫu áo đôi giúp mình nha!`)}),R(),document.documentElement.classList.contains(`performance-lite`)){let e=F(`[data-studio-loading]`),t=F(`[data-studio-open]`);e&&(e.hidden=!0),t&&(t.hidden=!1)}else V()}function G(e){if(!P.people.length)return;let t=(e,[t,n])=>Math.min(n,Math.max(t,Math.round(e)));e.forEach((e,n)=>{let r=P.people[n];r&&(r.height=t(e.height,v.height),r.weight=t(e.weight,v.weight),r.pick=e.size,r.outside=r.height!==Math.round(e.height)||r.weight!==Math.round(e.weight)?`${e.height} cm, ${e.weight} kg`:null)}),P.active=0,B(),P.ctrl||V(),document.getElementById(`fit-studio`)?.scrollIntoView({behavior:`smooth`,block:`start`})}function K(e){a(e,!0)}var q={mode:`form`,formInView:!1,submitInView:!1,resultInView:!1,nextInView:!1,observer:null},J=typeof window<`u`?window.matchMedia(`(max-width: 760px)`):null;function Y(){let e=document.getElementById(`fit-sticky`);if(!e)return;let t=!!J?.matches&&(q.mode===`form`?C.opened&&q.formInView&&!q.submitInView:q.resultInView&&!q.nextInView);if(t){let t=document.querySelector(`.store-bottom-nav`),n=t&&getComputedStyle(t).display!==`none`?t.getBoundingClientRect().height:0;e.style.setProperty(`--fit-nav-h`,`${Math.round(n)}px`),e.toggleAttribute(`data-no-nav`,n===0)}e.hidden=!t,document.body.classList.toggle(`fit-sticky-on`,t)}function X(e,t){e&&q.observer&&(e.dataset.fitSticky=t,q.observer.observe(e))}function Z(){let e=document.getElementById(`fit-sticky`);e&&(q.mode=`form`,e.innerHTML=`<button class="fit-sticky-submit" type="button" data-fit-submit>Xem size của hai bạn <span aria-hidden="true">→</span></button>`,Y())}async function Q(n,r,i){try{let a=await e.products.list(),o=document.getElementById(`fit-picks`);if(!o)return;let s=(Array.isArray(a)?a:a?.items||[]).filter(e=>n===`sweater`?/sweater/i.test(e.name):e.category===`tees`&&!/sweater|hoodie/i.test(e.name)),l=[...s.filter(e=>e.is_hot),...s.filter(e=>!e.is_hot)].slice(0,4);if(!l.length)return;o.innerHTML=`
      <div class="fit-picks-head">
        <h3>Mẫu ${n===`sweater`?`sweater`:`áo`} đôi bán chạy</h3>
        <p>Bấm giỏ hàng trên thẻ để mua nhanh, size ${i} đã có sẵn để chọn.</p>
      </div>
      <div class="store-product-grid fit-picks-grid">${l.map(e=>c(e)).join(``)}</div>
      <a class="fit-picks-more" href="${r}">Xem tất cả mẫu ${n===`sweater`?`sweater`:`áo thun`} đôi →</a>`,o.hidden=!1,o.querySelector(`.fit-picks-more`)?.addEventListener(`click`,()=>{t(`apply`,{garment:n,source:S,target:`picks_more`})})}catch{}}function ee(e){let a=k(`garment`)||`oversize`,s=u[a],c=document.getElementById(`fit-result`),l=document.getElementById(`fit-form-panel`);if(!c||!l)return;let f=e=>s.sizes[e.result.primaryIndex].name,m=e.map(e=>`${e.person.label} size <strong>${f(e)}</strong>`).join(` · `),h=o(a===`sweater`?`cat-hoodie`:`cat-tees`),g=e.some(e=>e.result.outsideChart),_=e.map(f).join(`+`),v=e.length===2,y=a===`sweater`?`sweater`:`áo`,b=v?`Mua ${y} đôi · ${e.map(f).join(` + `)}`:`Mua ${y} size ${f(e[0])}`,x=g?`Nhờ CSKH kiểm tra form`:`Nhờ CSKH chọn mẫu`,w=`Mình vừa tư vấn size ${s.label.toLowerCase()} trên web: ${e.map(e=>`${e.person.label} size ${f(e)}`).join(`, `)}. `+(g?`Có số đo vượt bảng size, nhờ HighXPrint kiểm tra form và chọn mẫu giúp mình nha!`:`Nhờ HighXPrint chọn mẫu ${v?`áo đôi `:``}giúp mình nha!`);d(a,e.map(e=>({person:e.person.ga,label:e.person.label,size:f(e)}))),c.innerHTML=`
    <div class="fit-result-top">
      <button class="fit-back-button" type="button" id="fit-back" aria-label="Quay lại chỉnh số đo">
        <span aria-hidden="true">←</span> Chỉnh thông tin
      </button>
      <span class="fit-result-kicker">${s.label} · ${v?`size của hai bạn`:`size của bạn`}</span>
    </div>
    <h2 class="fit-couple-title">${m}</h2>
    <div class="fit-next${g?` is-check`:``}" id="fit-next">
      <a class="fit-primary-button fit-next-buy" data-fit-buy href="${h}">${b}<span aria-hidden="true">→</span></a>
      <button class="fit-next-chat" type="button" data-fit-chat><span aria-hidden="true">💬</span> ${x}</button>
      <p class="fit-next-note">Áo có sẵn mặc chưa vừa vẫn được đổi size trong ${r.exchangeDays} ngày, áo custom không đổi size nên bạn chốt kỹ nha. Quen nhắn Zalo? <a href="${i.zaloUrl}" target="_blank" rel="noopener noreferrer" data-fit-zalo>Nhắn Zalo HighXPrint</a></p>
    </div>
    ${a===`oversize`?`
    <button class="fit-studio-jump" type="button" data-studio-jump>
      <b aria-hidden="true">3D</b>
      <span><strong>Xem ${v?`hai bạn`:`bạn`} mặc size ${e.map(f).join(` + `)} trên ma-nơ-canh</strong><small>Mở phòng thử 3D đầu trang với số đo vừa nhập</small></span>
    </button>`:``}
    ${g?``:`<section class="fit-picks" id="fit-picks" aria-label="Mẫu gợi ý" hidden></section>`}
    <h3 class="fit-details-title">Vì sao HIGHXPRINT chọn size này</h3>
    <div class="fit-couple-results${v?``:` is-single`}">${e.map(e=>N(e,a)).join(``)}
    </div>
    ${v?``:`<p class="fit-couple-hint">Mua áo đôi? Quay lại và điền số đo của người ấy để có size cho cả hai.</p>`}
    ${g?`<p class="fit-couple-hint">Có số đo vượt bảng size: nhắn HighXPrint để được kiểm tra form trước khi đặt.</p>`:``}
    <div class="fit-result-actions">
      <a class="fit-text-button" href="${o(`shop`)}">Tất cả sản phẩm</a>
      <button class="fit-text-button" type="button" id="fit-save">Lưu cả số đo trên thiết bị này</button>
    </div>
    <p class="fit-disclaimer">Đề xuất dựa trên bảng size Oversize/Sweater do HIGHXPRINT cung cấp. Khi chiều cao và cân nặng lệch size, HIGHXPRINT chọn theo cân nặng. Sản phẩm cắt may thủ công có thể dao động ±1–2 cm.</p>
  `,c.querySelector(`[data-studio-jump]`)?.addEventListener(`click`,()=>{t(`tryon`,{garment:a,source:S,people:e.length,target:`from_result`}),G(e.map(e=>({height:e.height,weight:e.weight,size:f(e)})))}),g||Q(a,h,v?e.map(f).join(` + `):f(e[0]));let T=document.getElementById(`fit-sticky`);T&&(q.mode=`result`,T.innerHTML=`
      <div class="fit-sticky-sizes">${e.map(e=>`<span>${e.person.label} <b>${f(e)}</b></span>`).join(``)}</div>
      <button class="fit-sticky-chat" type="button" data-fit-chat aria-label="${x}"><span aria-hidden="true">💬</span> CSKH</button>
      <a class="fit-sticky-buy" data-fit-buy href="${h}">${v?`Mua ${y} đôi`:`Mua ngay`} <span aria-hidden="true">→</span></a>`),q.nextInView=!0,X(document.getElementById(`fit-next`),`nextInView`),l.hidden=!0,c.hidden=!1,c.scrollIntoView({behavior:`smooth`,block:`start`}),Y(),C.resultShown=!0;for(let n of e){let r=n.result.secondaryIndex===null?void 0:s.sizes[n.result.secondaryIndex].name;t(`result`,{size:f(n),garment:a,source:S,person:n.person.ga,people:e.length,outside_chart:n.result.outsideChart,alt_size:r,confidence:n.result.confidence})}let E={};for(let t of e)E[`size_${t.person.ga}`]=f(t);n(`result`,{source:S,garment:a,people:e.length,...E});let D={source:S,garment:a,people:e.length,...E};document.getElementById(`fit-back`)?.addEventListener(`click`,()=>{t(`edit`,{garment:a,source:S,people:e.length}),n(`edit`,{source:S,garment:a}),c.hidden=!0,l.hidden=!1,Z(),l.scrollIntoView({behavior:`smooth`,block:`start`})});let O=e=>e.closest(`#fit-sticky`)?`sticky`:`result`;document.querySelectorAll(`[data-fit-buy]`).forEach(r=>r.addEventListener(`click`,()=>{for(let n of e)t(`apply`,{size:f(n),garment:a,source:S,person:n.person.ga,target:`category_${O(r)}`});n(`apply`,{...D,target:`category`})})),document.querySelectorAll(`[data-fit-chat]`).forEach(n=>n.addEventListener(`click`,()=>{t(`contact`,{garment:a,source:S,people:e.length,sizes:_,target:`chat_${O(n)}`}),K(w)})),c.querySelector(`[data-fit-zalo]`)?.addEventListener(`click`,()=>{t(`contact`,{garment:a,source:S,people:e.length,sizes:_,target:`zalo`})}),c.querySelector(`.fit-result-actions a[href="${o(`shop`)}"]`)?.addEventListener(`click`,()=>{t(`apply`,{garment:a,source:S,people:e.length,target:`all_products`}),n(`apply`,{...D,target:`all_products`})}),c.querySelectorAll(`.fit-person-why`).forEach(e=>{e.addEventListener(`toggle`,()=>{if(!e.open||e.dataset.tracked)return;e.dataset.tracked=`1`;let n=p.find(t=>t.key===e.closest(`[data-person]`)?.dataset.person);t(`why`,{garment:a,source:S,...n?{person:n.ga}:{}})})}),document.getElementById(`fit-save`)?.addEventListener(`click`,r=>{let i=r.currentTarget,o=k(`fit-style`),c=e.map(e=>({person:e.person.ga,height:e.height,weight:e.weight,chest:e.chest,shape:e.shape,size:f(e),alternativeSize:e.result.secondaryIndex===null?null:s.sizes[e.result.secondaryIndex].name}));try{localStorage.setItem(`hx-fit-profile`,JSON.stringify({...c[0],garment:a,fit:o,people:c})),t(`save`,{garment:a,source:S,people:e.length}),n(`save`,{source:S,garment:a}),i.textContent=`✓ Đã lưu trên thiết bị này`,i.classList.add(`is-saved`)}catch{i.textContent=`Trình duyệt không cho lưu`}})}var $=new WeakSet;function te(){let e=document.getElementById(`page-content`);if(!e)return;e.querySelector(`[data-ssr-page="size-assist"]`)||(e.innerHTML=x());let r=document.getElementById(`size-assist-form`);if(!r||$.has(r))return;$.add(r),Object.assign(C,{opened:!1,resultShown:!1,abandonSent:!1,lastField:``}),C.filled.clear();let i=()=>{if(C.opened)return;C.opened=!0;let e=k(`garment`)||`oversize`;t(`open`,{garment:e,source:S}),n(`open`,{source:S,garment:e}),Y()};r.addEventListener(`focusin`,e=>{i();let t=e.target?.id;t?.startsWith(`fit-`)&&(C.lastField=t.slice(4))}),r.addEventListener(`change`,i),r.querySelectorAll(`.fit-field input[id^="fit-"]`).forEach(e=>{e.addEventListener(`change`,()=>{let n=e.id.slice(4);if(C.lastField=n,!e.value){C.filled.delete(n);return}let r=[...C.filled].some(e=>e.startsWith(`nguoi-ay`));C.filled.add(n),n.startsWith(`nguoi-ay`)&&!r&&t(`partner_start`,{source:S})})}),W(),E(),window.addEventListener(`highxprint:routechange`,function e(){window.removeEventListener(`highxprint:routechange`,e),H(),w()});let a=document.getElementById(`fit-chart-title`)?.closest(`section`);if(a&&`IntersectionObserver`in window){let e=new IntersectionObserver(n=>{n.some(e=>e.isIntersecting)&&(e.disconnect(),t(`chart_view`,{source:S}))},{threshold:.4});e.observe(a)}r.querySelectorAll(`.fit-field input`).forEach(e=>{e.addEventListener(`input`,()=>e.closest(`.fit-field`)?.classList.remove(`has-error`))}),r.addEventListener(`keydown`,e=>{if(e.key!==`Enter`||!(e.target instanceof HTMLInputElement)||e.target.type!==`number`)return;let t=Array.from(r.querySelectorAll(`.fit-number-grid input`)),n=t.indexOf(e.target),i=n<0?void 0:t.slice(n+1).find(e=>!e.value);i&&(e.preventDefault(),i.focus())}),q.observer?.disconnect(),Object.assign(q,{formInView:!1,submitInView:!1,resultInView:!1,nextInView:!1}),q.observer=`IntersectionObserver`in window?new IntersectionObserver(e=>{for(let t of e){let e=t.target.dataset.fitSticky;e&&(q[e]=t.isIntersecting)}Y()},{rootMargin:`-80px 0px -80px 0px`}):null,X(document.getElementById(`fit-form-panel`),`formInView`),X(r.querySelector(`.fit-submit-row`),`submitInView`),X(document.getElementById(`fit-result`),`resultInView`);let o=document.getElementById(`fit-sticky`);o&&document.body.appendChild(o),Z(),o?.addEventListener(`click`,e=>{e.target.closest(`[data-fit-submit]`)&&r.requestSubmit()}),J?.addEventListener(`change`,Y),window.addEventListener(`highxprint:routechange`,function e(){window.removeEventListener(`highxprint:routechange`,e),J?.removeEventListener(`change`,Y),q.observer?.disconnect(),o?.remove(),document.body.classList.remove(`fit-sticky-on`)}),r.addEventListener(`submit`,e=>{e.preventDefault(),i();let a=j();if(a)ee(a);else{let e=r.querySelector(`.fit-field.has-error`),i=e?.querySelector(`input[id^="fit-"]`)?.id.slice(4)||`unknown`;t(`invalid`,{source:S,field:i}),n(`invalid`,{source:S,field:i}),e?.closest(`details`)?.setAttribute(`open`,``),e?.scrollIntoView({behavior:`smooth`,block:`center`})}})}export{te as renderSizeAssist};