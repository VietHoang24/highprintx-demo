/* empty css                     */import{r as e}from"./imageUrl-BZPVWY54.js";import{i as t,n}from"./layout-B_KkCq-O.js";import{a as r,i,n as a}from"./custom-shirt-Cg-1yC3K.js";import{t as o}from"./ssrState-B_DZsZvt.js";function s(e){return String(e??``).replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`).replace(/'/g,`&#039;`)}function c(e){return`<div class="custom-shirt-image-placeholder" aria-label="${s(e)} chưa có ảnh">
    <span aria-hidden="true">＋</span><b>${s(e)}</b><small>Thay ảnh tại trang quản trị</small>
  </div>`}var l=[{style:`love`,title:`Couple Story`,meta:`Tên riêng · ngày kỷ niệm`},{style:`minimal`,title:`Minimal Type`,meta:`Typography · logo cá nhân`},{style:`team`,title:`Team & Event`,meta:`Nhóm · sự kiện · workshop`},{style:`gift`,title:`Gift Edition`,meta:`Quà tặng · sinh nhật`}];function u(e){if(!e?.link_url)return{};try{return JSON.parse(e.link_url)}catch{return{}}}var d=[`love`,`minimal`,`team`,`gift`];function f(e){let t=e.filter(e=>e.section_name===`sample`||e.section_name.startsWith(`sample`)).sort((e,t)=>Number(e.sort_order||0)-Number(t.sort_order||0));return t.length>0?t.map((e,t)=>{let n=u(e),r=l[t];return{style:d[t%d.length],title:String(n.title||r?.title||`Mẫu custom ${t+1}`),meta:String(n.meta||r?.meta||`Thiết kế theo yêu cầu`),imageUrl:e.image_url||void 0}}):l}function p(t,n){return t?.image_url?`<img class="custom-shirt-config-image" src="${s(e(t.image_url,720))}" alt="${s(n)}" decoding="async">`:c(n)}function m(t){return t.imageUrl?`<img class="custom-shirt-sample-image" src="${s(e(t.imageUrl,720))}" alt="${s(t.title)}" loading="lazy" decoding="async" width="720" height="900">`:c(t.title)}function h(e){r(e);let i=e=>{e?t(e,!1):n(!0)};document.getElementById(`custom-shirt-open-cskh`)?.addEventListener(`click`,()=>{i(`Xin chào HighXPrint, mình muốn tư vấn đặt áo theo yêu cầu (Custom Shirt).`)}),document.querySelectorAll(`[data-custom-interest]`).forEach(e=>e.addEventListener(`click`,()=>{let t=e.dataset.customInterest||``;i(`Xin chào HighXPrint, mình đang quan tâm mẫu áo "${t}". Tư vấn mẫu và báo giá giúp mình nhé!`)}))}function g(e=[]){let t=new Map(e.map(e=>[e.section_name,e])),n=f(e);return`<div class="custom-shirt-page" data-ssr-page="custom-shirt">
    <section class="custom-shirt-hero" aria-labelledby="custom-shirt-title">
      <div class="custom-shirt-hero-copy">
        <span class="custom-shirt-eyebrow"><i></i> HighXPrint Custom Studio</span>
        <h1 id="custom-shirt-title"><span>Chiếc áo của bạn.</span><em>Câu chuyện của riêng bạn.</em></h1>
        <div class="custom-shirt-actions">
          <a class="custom-shirt-btn custom-shirt-btn--primary" href="#custom-quote">Nhận tư vấn & báo giá <span>↗</span></a>
          <a class="custom-shirt-btn custom-shirt-btn--ghost" href="#custom-gallery">Xem mẫu custom</a>
        </div>
        <div class="custom-shirt-promises"><span><b>01</b>Demo mẫu thêu thật</span><span><b>02</b>Nhận mọi bộ ảnh</span><span><b>03</b>Hỗ trợ lên ý tưởng</span></div>
      </div>
      <div class="custom-shirt-hero-visual" aria-label="Minh họa áo custom HighXPrint">
        <span class="custom-shirt-sticker custom-shirt-sticker--top">Made for you ✦</span>
        <div class="custom-shirt-hero-shirt custom-shirt-hero-shirt--back">${p(t.get(`hero_back`),`Ảnh áo phụ`)}</div>
        <div class="custom-shirt-hero-shirt custom-shirt-hero-shirt--front">${p(t.get(`hero_front`),`Ảnh áo chính`)}</div>
        <span class="custom-shirt-sticker custom-shirt-sticker--bottom">Your idea<br><b>Our craft</b></span>
      </div>
    </section>

    <section class="custom-shirt-section" id="custom-gallery">
      <div class="custom-shirt-section-head"><div><span class="custom-shirt-kicker">Một vài gợi ý để bắt đầu</span><h2>Mẫu custom nổi bật</h2></div><p>Khám phá các phong cách nổi bật và chọn mẫu với ý tưởng của bạn.</p></div>
      <div class="custom-shirt-gallery">${n.map((e,t)=>`<article class="custom-shirt-sample custom-shirt-sample--${e.style}">
        <div class="custom-shirt-sample-visual"><span class="custom-shirt-sample-index">${String(t+1).padStart(2,`0`)}</span>${m(e)}<button type="button" class="custom-shirt-sample-action" data-custom-interest="${s(e.title)}" aria-label="Quan tâm mẫu ${s(e.title)}">+</button></div>
        <div class="custom-shirt-sample-copy"><h3>${s(e.title)}</h3><p>${s(e.meta)}</p></div>
      </article>`).join(``)}</div>
    </section>

    ${i(e,`custom-shirt`)}

    <section class="custom-shirt-process custom-shirt-section" aria-labelledby="custom-process-title">
      <div class="custom-shirt-section-head custom-shirt-section-head--process"><div><span class="custom-shirt-kicker">Từ ý tưởng đến chiếc áo hoàn chỉnh</span><h2 id="custom-process-title">Quy trình đơn giản</h2></div></div>
      <ol class="custom-shirt-steps">
        <li><b>01</b><span><strong>Gửi ý tưởng</strong>Mô tả nội dung, màu áo, số lượng và thời gian bạn cần.</span></li>
        <li><b>02</b><span><strong>Tư vấn & báo giá</strong>HighXPrint gợi ý phương án phù hợp với nhu cầu và ngân sách.</span></li>
        <li><b>03</b><span><strong>Duyệt thiết kế</strong>Bạn xem bản phối trên áo và điều chỉnh trước khi sản xuất.</span></li>
        <li><b>04</b><span><strong>Hoàn thiện</strong>Sản phẩm được kiểm tra, đóng gói và gửi đến bạn.</span></li>
      </ol>
    </section>

    ${a(e)}

    <section class="custom-shirt-quote custom-shirt-section" id="custom-quote" aria-labelledby="custom-quote-title">
      <div class="custom-shirt-quote-intro"><span class="custom-shirt-kicker">Tư vấn & Thiết kế</span><h2 id="custom-quote-title">Đặt áo theo yêu cầu cùng HighXPrint</h2><p>Liên hệ trực tiếp với đội ngũ chăm sóc khách hàng HighXPrint để được tư vấn mẫu, lên bản vẽ thiết kế demo, chọn chất liệu vải và nhận báo giá ưu đãi nhanh nhất.</p></div>
      <div class="custom-shirt-channels-grid">
        <button type="button" class="custom-shirt-channel-card custom-shirt-channel-card--chat" id="custom-shirt-open-cskh">
          <span class="custom-shirt-channel-badge">Phản hồi ngay</span>
          <div class="custom-shirt-channel-head">
            <span class="custom-shirt-channel-icon" aria-hidden="true">💬</span>
            <div>
              <h3>Chat trực tiếp CSKH</h3>
              <p>Tư vấn 24/7 trực tiếp trên Website HighXPrint</p>
            </div>
          </div>
          <span class="custom-shirt-channel-cta">Bắt đầu trò chuyện <span>→</span></span>
        </button>
        <a class="custom-shirt-channel-card" href="https://ig.me/m/highxprint" target="_blank" rel="noopener noreferrer">
          <div class="custom-shirt-channel-head">
            <span class="custom-shirt-channel-icon" aria-hidden="true">📸</span>
            <div>
              <h3>Nhắn qua Instagram</h3>
              <p>@highxprint · Nhắn tin Direct trực tiếp</p>
            </div>
          </div>
          <span class="custom-shirt-channel-cta">Mở Instagram <span>→</span></span>
        </a>
        <a class="custom-shirt-channel-card" href="https://www.messenger.com/t/110906638388509" target="_blank" rel="noopener noreferrer">
          <div class="custom-shirt-channel-head">
            <span class="custom-shirt-channel-icon" aria-hidden="true">🌐</span>
            <div>
              <h3>Nhắn qua Facebook</h3>
              <p>HighXPrint Couple · Fanpage chính thức</p>
            </div>
          </div>
          <span class="custom-shirt-channel-cta">Mở Facebook <span>→</span></span>
        </a>
      </div>
    </section>
  </div>`}function _(e,t){e.innerHTML=g(t),h(e)}function v(){let e=document.getElementById(`page-content`);if(!e)return;if(e.querySelector(`[data-ssr-page="custom-shirt"]`)){h(e);return}let t=o(`/custom-shirt`);t?.decorations?_(e,t.decorations):(e.innerHTML=`<div class="store-home-loading" aria-live="polite"><span class="store-loading-dot"></span><p>Đang tải mẫu Áo custom...</p></div>`,fetch(`/api/decorations?page_name=custom_shirt`).then(async e=>e.ok?e.json():{items:[]}).catch(()=>({items:[]})).then(t=>{location.pathname===`/ao-doi-thiet-ke-rieng`&&_(e,t.items||[])}))}export{g as buildCustomShirtHtml,v as renderCustomeShirt};