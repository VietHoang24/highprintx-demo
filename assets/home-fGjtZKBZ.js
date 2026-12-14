/* empty css                     */import{i as e,r as t}from"./products-Da04JB0p.js";import{t as n}from"./api-CvLsxWr8.js";import{a as r,d as i,f as a,o,t as s}from"./constants-FT6qEUj7.js";import{i as c}from"./layout-B_KkCq-O.js";import{s as l}from"./routes-D6XG1ZF3.js";import{i as u,n as d,r as f}from"./escape-Cff9jkNl.js";import{a as p,i as ee,n as te,o as m,r as h,s as ne}from"./product-card-MiDTYTw-.js";import{n as re,r as ie}from"./products-ui-BkOEmym3.js";import{a as ae,r as oe,t as se}from"./custom-shirt-Cg-1yC3K.js";import{t as ce}from"./ssrState-B_DZsZvt.js";var g=`
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="m9 18 6-6-6-6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`,le=`<svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-6 1-9Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,ue=`<svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,de=`<svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m5 12 5 5 9-10" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`,fe=10;function pe(e){let t=new Map;return e.forEach(e=>{if(String(e.id)===`homepage_layout`)return;let n=t.get(e.section_name)||[];n.push(e),t.set(e.section_name,n)}),t.forEach(e=>e.sort((e,t)=>Number(e.sort_order||0)-Number(t.sort_order||0))),t}function me(e){let t=e.length?e:[{id:`fallback_banner`,section_name:`banner`,image_url:s.slider,link_url:`/cua-hang?sale=1`,sort_order:1,page_name:`home`}],n=u(t[0].link_url,`/cua-hang`);return`
    <section class="store-hero store-hero-clean store-hero-slider" data-home-slider>
      <div class="store-hero-slides">
        ${t.map((e,t)=>{let n=i(e.image_url||s.slider,1440),r=a(e.image_url||s.slider,[480,768,960,1200,1440]);return`<a class="store-hero-slide ${t===0?`is-active`:``}" href="${u(e.link_url,`/cua-hang`)}" data-slide-index="${t}">
            <img class="store-hero-cover" src="${d(n)}" ${r?`srcset="${r}"`:``} sizes="(max-width: 899px) 100vw, 1200px" alt="Banner Slider" ${t===0?`fetchpriority="high"`:`loading="lazy"`} decoding="async" width="1200" height="630">
          </a>`}).join(``)}
      </div>
      <h1 class="store-sr-only">HighXPrint – Áo đôi, áo cặp đôi &amp; quà tặng tình yêu</h1>
      ${t.length>1?`<div class="store-hero-dots" aria-label="Chọn banner">${t.map((e,t)=>`<button type="button" class="${t===0?`is-active`:``}" data-slider-dot="${t}" aria-label="Banner ${t+1}"></button>`).join(``)}</div>`:``}
      <div class="store-hero-actions store-hero-actions-corner">
        <a class="store-btn store-btn-primary" data-hero-primary href="${n}">Xem mẫu mới ${g}</a>
        <a class="store-btn store-btn-ghost" href="/ao-doi-thiet-ke-rieng">Tạo quà riêng</a>
      </div>
    </section>`}function he(e){try{let t=JSON.parse(e.link_url||`{}`);return{code:String(t.code||`HIGHXPRINT`),percent:Number(t.percent||0),minSpend:Number(t.minSpend||0),targetSpend:Number(t.targetSpend||0)}}catch{return{code:`HIGHXPRINT`,percent:0,minSpend:0,targetSpend:0}}}function ge(e){let t=e.filter(e=>{try{return JSON.parse(e.link_url||`{}`).isActive!==!1}catch{return!0}});return t.length?`
    <section class="store-section store-coupon-section" data-layout-section="coupon">
      <div class="store-section-head"><div><h2>Mã giảm thêm cho đơn web</h2><p>Lưu mã để dùng khi đặt hàng cùng HighXPrint.</p></div></div>
      <div class="coupon-grid">
        ${t.map(e=>{let t=he(e);return p(t.code,t.percent,t.minSpend,t.targetSpend,e.image_url)}).join(``)}
      </div>
    </section>`:``}function _e(e){let t=e[0],n=t?.image_url||s.about,r=t?.link_url||`HighXPrint thiết kế áo đôi, áo cặp đôi và áo thun unisex dành cho những buổi hẹn, chuyến đi và ngày kỷ niệm.`;return`
    <section class="store-section store-about-section" data-layout-section="about">
      <div class="store-about-media"><img src="${d(i(n,960))}" alt="Về chúng tôi" loading="lazy" decoding="async" width="960" height="720"></div>
      <div class="store-about-copy">
        <span class="store-about-eyebrow">HIGHXPRINT®</span>
        <h2>Về chúng tôi</h2>
        <p>${d(r)}</p>
        <a class="store-more" href="/ve-chung-toi">Khám phá câu chuyện HighXPrint ${g}</a>
      </div>
    </section>`}function ve(e){return e.length?`
    <section class="store-section store-instagram-section" data-layout-section="instagram">
      <div class="store-section-head"><div><h2>Instagram Feed</h2><p>Theo dõi những câu chuyện mới nhất từ @highxprint.</p></div></div>
      <div class="store-instagram-grid">
        ${e.map(e=>`<a href="${u(e.link_url,`https://www.instagram.com/highxprint/`)}" target="_blank" rel="noopener noreferrer"><img src="${d(i(e.image_url,640))}" alt="HighXPrint trên Instagram" loading="lazy" decoding="async" width="640" height="640"></a>`).join(``)}
      </div>
    </section>`:``}function ye(e){let t=e.filter(e=>e.section_name===`intro_video`).sort((e,t)=>Number(e.sort_order||0)-Number(t.sort_order||0)).flatMap((e,t)=>{let n=String(e.image_url||``).trim();if(!n)return[];let r=`Video giới thiệu ${t+1}`;try{let t=JSON.parse(e.link_url||`{}`);t.title?.trim()&&(r=t.title.trim())}catch{}return[{id:e.id||String(t),title:r,url:n}]});if(!t.length)return``;let n=`intro-video-title-home`;return`<section class="store-section intro-video-section intro-video-section--home" data-intro-video-section aria-labelledby="${n}">
    <h2 class="intro-video-title" id="${n}">Khoảnh khắc cùng HighXPrint</h2>
    <div class="intro-video-track" data-intro-video-track role="list" tabindex="0" aria-label="Danh sách video giới thiệu">
      ${t.map((e,t)=>`<article class="intro-video-card${t===0?` is-active`:``}" data-intro-video-card role="listitem">
        <div class="intro-video-frame">
          <video data-intro-video data-src="${d(e.url)}" muted playsinline controls preload="${t===0?`metadata`:`none`}" aria-label="${d(e.title)}"></video>
        </div>
      </article>`).join(``)}
    </div>
    <div class="intro-video-dots" aria-label="Chọn video">${t.map((e,t)=>`<button type="button" data-intro-video-dot="${t}" aria-label="Xem ${d(e.title)}"${t===0?` aria-current="true"`:``}></button>`).join(``)}</div>
  </section>`}var be=e=>e.category===`accessories`;function _(e,t,n=fe){let r=e.filter(e=>!t.has(String(e.id))),i=e.filter(e=>t.has(String(e.id))),a=[...r,...i].slice(0,n);return a.forEach(e=>t.add(String(e.id))),a}function v(e,t){if(!e.products.length)return``;let n=`home-rail-${e.id}`;return`
    <section class="store-section home-rail${e.className?` ${e.className}`:``}" data-home-rail="${d(e.id)}" aria-labelledby="${n}">
      <div class="store-section-head">
        <div><h2 id="${n}">${e.icon?`<span class="home-rail-icon">${e.icon}</span>`:``}${d(e.title)}</h2><p>${d(e.subtitle)}</p></div>
        <a href="${d(e.href)}" class="store-more">Xem tất cả</a>
      </div>
      <div class="home-rail-track${e.lead?` has-lead`:``}">
        ${e.lead||``}
        ${e.products.map(e=>ne(e,!!t?.has(String(e.id)),{showSaving:!0})).join(``)}
      </div>
    </section>`}function y(e){return e.reduce((e,t)=>Math.min(e,Number(t.price)||e),1/0)}function b(e){return e.find(e=>e.image)?.image||``}function xe(e,t=[]){let n=t.length>0,r=``;if(n)r=t.map(e=>{let t=``;try{t=JSON.parse(e.link_url||`{}`).title||``}catch{t=e.link_url||``}t||=`Story`;let n=i(e.image_url,160);return`
        <button type="button" class="home-story-item" data-story-group-id="${d(String(e.id))}" aria-label="${d(t)}">
          <span class="home-story-ring">
            <img class="home-story-avatar" src="${d(n)}" alt="${d(t)}" loading="lazy" decoding="async" width="56" height="56">
          </span>
          <span class="home-story-label">${d(t)}</span>
        </button>`}).join(``);else{let t=t=>e.filter(e=>e.category===t),n=b(e.filter(e=>e.name&&(e.name.toLowerCase().includes(`thêu`)||e.name.toLowerCase().includes(`custom`))))||b(t(`tees`))||s.about,a=b(t(`tees`))||s.slider,o=b(t(`hoodie`))||s.slider,c=b(t(`longsleeve`))||a,l=s.about;r=[{id:`cat-tees`,label:`Áo thun`,href:`/ao-thun-doi`,img:a},{id:`cat-longsleeve`,label:`Long Sleeve`,href:`/ao-thun-long-sleeve-doi`,img:c},{id:`cat-hoodie`,label:`Sweater`,href:`/sweater-hoodie-doi`,img:o},{id:`cat-custom`,label:`Thêu tên`,href:`/ao-doi-thiet-ke-rieng`,img:n},{id:`cat-size`,label:`Tư vấn size`,href:`/tu-van-size`,img:l}].map(e=>`
      <button type="button" class="home-story-item" data-story-group-id="${e.id}" data-fallback-href="${e.href}" aria-label="${d(e.label)}">
        <span class="home-story-ring">
          <img class="home-story-avatar" src="${d(i(e.img,160))}" alt="${d(e.label)}" loading="lazy" decoding="async" width="56" height="56">
        </span>
        <span class="home-story-label">${d(e.label)}</span>
      </button>`).join(``)}return`
    <nav class="home-shortcuts" aria-label="Stories nổi bật">
      ${r}
    </nav>`}function Se(){return`
    <ul class="home-promise" aria-label="Quyền lợi khi mua tại highxprint.com">
      <li><b class="is-saving">Rẻ hơn sàn</b><span>chất vẫn sang</span></li>
      <li><b>${r.exchangeDays} ngày</b><span>đổi size áo có sẵn</span></li>
      <li><b>100%</b><span>lỗi là đổi mới</span></li>
      <li class="home-promise-extra"><b>Freeship từ 2 áo</b><span>SPX giao ${o.deliveryDays.min}–${o.deliveryDays.max} ngày, đồng kiểm</span></li>
    </ul>`}function Ce(e){return e.length?`
    <section class="store-section home-addons" aria-labelledby="home-rail-addons">
      <div class="store-section-head">
        <div><h2 id="home-rail-addons">Mua kèm quà nhỏ</h2><p>Đơn từ 2 áo được miễn phí giao hàng. Quà nhỏ từ ${h(y(e))}.</p></div>
        <a href="/phu-kien" class="store-more">Xem tất cả</a>
      </div>
      <div class="home-addon-list">
        ${e.map(e=>`
        <article class="home-addon" data-id="${d(e.id)}">
          <a class="home-addon-media" href="${d(l(e))}" aria-label="Xem ${d(e.name)}"><img src="${d(i(e.image||s.favicon,240))}" alt="${d(e.name)}" loading="lazy" decoding="async" width="96" height="96"></a>
          <div class="home-addon-copy">
            <h3><a href="${d(l(e))}">${d(e.name)}</a></h3>
            <div><span class="store-price">${f(e.price)}</span>${e.compareAt?m(e.compareAt):``}</div>
          </div>
          <button type="button" class="store-mini-cart btn-add-cart" data-id="${d(e.id)}" aria-label="Chọn mua ${d(e.name)}">${te}</button>
        </article>`).join(``)}
      </div>
    </section>`:``}function we(){return`
    <section class="store-section home-perks" aria-labelledby="home-perks-title">
      <h2 id="home-perks-title">Mua tại highxprint.com, bạn được</h2>
      <ul>
        ${[[`Áo có sẵn đổi size, đổi mẫu tận nhà trong ${r.exchangeDays} ngày`,`Shipper mang áo mới đến và nhận áo cũ cùng lúc, bạn không cần ra bưu cục.`],[`Áo custom không đổi size`,`Áo làm riêng cho bạn nên HighXPrint chỉ đổi trả khi áo lỗi.`],[`Lỗi sản xuất, giao sai: đổi mới 100%`,`Miễn phí hoàn toàn.`],[`Thất lạc, hư hỏng khi giao`,`Gửi ngay áo thay thế hoặc hoàn 100% trong 24 giờ làm việc.`],[`Hoàn tiền không mất phí`,`HighXPrint chịu toàn bộ phí chuyển khoản hoàn tiền.`]].map(([e,t])=>`<li><span class="home-perk-check">${de}</span><div><b>${e}</b><span>${t}</span></div></li>`).join(``)}
      </ul>
      <a class="store-more" href="/chinh-sach-doi-tra">Xem chính sách đổi trả &amp; bảo hành ${g}</a>
    </section>`}function Te(e,t){return e.length?`
    <aside class="home-top-picks" aria-labelledby="home-top-picks-title">
      <div class="home-top-picks-head">
        <h2 id="home-top-picks-title">${le}${d(t)}</h2>
        <a href="/cua-hang" class="store-more">Xem tất cả</a>
      </div>
      <div class="home-top-picks-grid">
        ${e.map(e=>{let t=ee(e);return`
        <a class="home-top-pick" href="${d(l(e))}">
          <span class="home-top-pick-media"><img src="${d(i(e.image||s.favicon,480))}" alt="${d(e.name)}" loading="lazy" decoding="async" width="240" height="240"></span>
          <span class="home-top-pick-name">${d(e.name)}</span>
          <span class="home-top-pick-price"><b>${f(e.price)}</b>${e.compareAt?m(Number(e.compareAt)):``}</span>
          ${t?`<span class="store-saving">Tiết kiệm ${h(t)}</span>`:``}
        </a>`}).join(``)}
      </div>
      <a class="home-top-picks-cta" href="/ao-doi-thiet-ke-rieng">${ue}<span>Thêu tên riêng của hai bạn</span>${g}</a>
    </aside>`:``}function Ee(e,t){let n=new Set,r=e.filter(e=>!be(e)),i=r.filter(e=>e.is_hot),a=i.length?{id:`hot`,title:`Đang hot tuần này`,href:`/cua-hang`,icon:le,products:_(i,n)}:{id:`hot`,title:`Mẫu mới trên web`,href:`/cua-hang`,products:_(r,n)},o=a.products.length>=4?a.products.slice(0,2):[];o.length&&(a.className=`has-top-picks`);let s=r.filter(e=>e.category===`hoodie`),c=y(s),l={id:`sweater`,title:`Sweater & Hoodie đôi`,subtitle:`${s.length} mẫu${Number.isFinite(c)?` · từ ${h(c)}`:``}`,href:`/sweater-hoodie-doi`,products:_(s,n)},u=r.filter(e=>e.category===`longsleeve`),d=y(u),f={id:`longsleeve`,title:`Áo thun Long Sleeve đôi`,subtitle:`${u.length} mẫu${Number.isFinite(d)?` · từ ${h(d)}`:``}`,href:`/ao-thun-long-sleeve-doi`,products:_(u,n)},p=r.filter(e=>Number(e.price)>0&&Number(e.price)<2e5),ee={id:`under-200k`,title:`Áo đôi dưới 200K`,subtitle:`${p.length} mẫu · một đôi chưa tới 400K`,href:`/cua-hang`,products:_(p,n)},te=e.filter(be).sort((e,t)=>Number(e.price)-Number(t.price)).slice(0,4);return{topPicks:Te(o,a.title),hot:v(a,t),longSleeves:v(f,t),sweaters:v(l,t),budget:v(ee,t),addons:Ce(te)}}function De(){return`
    <a class="home-rail-lead" href="/ao-doi-thiet-ke-rieng">
      <span class="home-rail-lead-icon">${ue}</span>
      <strong>Thêu tên riêng của hai bạn</strong>
      <span class="home-rail-lead-copy">Chữ cái, ngày kỷ niệm, lời nhắn. HighXPrint tư vấn và báo giá trước khi làm.</span>
      <span class="home-rail-lead-cta">Thêu tên đôi ${g}</span>
    </a>`}function Oe(e,t=[],n){if(t.length){let e=t.map(e=>Number(e.price)).filter(e=>Number.isFinite(e)&&e>0);return v({id:`custom-shirt`,className:`home-rail-custom-shirt`,title:`Áo thêu riêng cho bạn`,subtitle:`${t.length} mẫu${e.length?` · từ ${h(Math.min(...e))}`:``} · thêu tên, ngày theo yêu cầu`,href:`/ao-doi-thiet-ke-rieng`,lead:De(),products:t.slice(0,12)},n)}let r=se(e),i=`home-rail-custom-shirt`;return`
    <section class="store-section home-rail home-rail-custom-shirt" data-home-rail="custom-shirt" aria-labelledby="${i}">
      <div class="store-section-head">
        <div><h2 id="${i}">Áo thêu riêng cho bạn</h2></div>
        <a href="/ao-doi-thiet-ke-rieng" class="store-more">Xem tất cả</a>
      </div>
      <div class="home-rail-track has-lead">
        ${De()}
        ${r.map((e,t)=>`
          <article class="custom-shirt-sample custom-shirt-sample--${e.style}">
            <div class="custom-shirt-sample-visual">
              <span class="custom-shirt-sample-index">${String(t+1).padStart(2,`0`)}</span>
              ${oe(e)}
              <button type="button" class="custom-shirt-sample-action" data-custom-interest="${d(e.title)}" aria-label="Quan tâm mẫu ${d(e.title)}">+</button>
            </div>
            <div class="custom-shirt-sample-copy">
              <h3><a href="/ao-doi-thiet-ke-rieng">${d(e.title)}</a></h3>
              <p>${d(e.meta)}</p>
            </div>
          </article>`).join(``)}
      </div>
    </section>`}function ke(e=[],t=[],n=[],r={}){let i=pe(t),a=Ee(e,r.favoriteIds),o=e.length?`<div class="home-all-products"><a class="store-btn home-outline-btn" href="/cua-hang">Xem tất cả ${e.length} mẫu ${g}</a></div>`:``;return`
    <div class="store-home" data-ssr-page="home">
      <div class="home-top${a.topPicks?` has-top-picks`:``}">
        ${me(i.get(`banner`)||[])}
        ${a.topPicks}
      </div>
      ${xe(e,i.get(`story`)||[])}
      ${Se()}
      ${a.hot}
      ${Oe(n,r.customProducts,r.favoriteIds)}
      ${a.longSleeves}
      ${a.sweaters}
      ${a.addons}
      ${a.budget}
      ${o}
      ${ge(i.get(`coupon`)||[])}
      ${we()}
      ${ye(n)}
      ${_e(i.get(`about`)||[])}
      ${ve(i.get(`instagram`)||[])}
    </div>`}var Ae=`hx_seen_stories`,je=5e3;function x(){try{let e=localStorage.getItem(Ae);return new Set(e?JSON.parse(e):[])}catch{return new Set}}function Me(e){try{let t=x();t.add(e),localStorage.setItem(Ae,JSON.stringify(Array.from(t)))}catch{}}function Ne(e){return!e||Number.isNaN(e)?``:e.toLocaleString(`vi-VN`)+`đ`}function Pe(e,t){let n=e.music;if(!n)return{kind:`none`};let r=Number(n.start),i=Number(n.duration);if(!Number.isFinite(r)||r<0||!Number.isFinite(i)||i<=0||i>60)return{kind:`none`};if(n.source===`video`)return t?{kind:`video`,start:r,durationMs:i*1e3}:{kind:`none`};let a=String(n.clip_url||``).trim();return/^(https?:\/\/|\/)/i.test(a)?{kind:`audio`,url:a,durationMs:i*1e3,title:String(n.title||``).trim()}:{kind:`none`}}function Fe(e){return e.cta_text&&e.cta_text.trim()?e.cta_text.trim():`Mua ngay kẻo lỡ`}var S=[],C=0,w=0,T=!1,E=!1,D=0,O=je,k=0,A=null,j=!1,M=null,N=null,P=null,F=null,I=null,L=null,R=null,z=null,B=null,V=null,H=null,U=null,W=`none`;function Ie(){if(M&&document.body.contains(M))return;let e=document.createElement(`div`);e.id=`hx-story-viewer`,e.className=`hx-story-viewer`,e.setAttribute(`role`,`dialog`),e.setAttribute(`aria-modal`,`true`),e.setAttribute(`aria-label`,`Trình xem Story HighXPrint`),e.innerHTML=`
    <div class="story-viewer-backdrop" data-story-action="close"></div>
    <div class="story-viewer-stage">
      <button type="button" class="story-nav-btn is-prev" data-story-action="prev-slide" aria-label="Ảnh trước">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M15 18l-6-6 6-6" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </button>

      <div class="story-card" id="story-active-card">
        <div class="story-progress-container" id="story-progress-bars"></div>

        <div class="story-card-header">
          <div class="story-header-author">
            <img class="story-header-avatar" id="story-header-avatar" src="" alt="">
            <div class="story-header-meta">
              <span class="story-header-title" id="story-header-title"></span>
              <span class="story-header-index" id="story-header-index"></span>
              <span class="story-header-music" id="story-header-music" hidden></span>
            </div>
          </div>

          <div class="story-header-actions">
            <button type="button" class="story-btn-icon is-sound is-muted" id="story-sound-toggle" aria-label="Bật/Tắt âm thanh" style="display: none;">
              <svg class="sound-on" width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M11 5L6 9H2v6h4l5 4V5zM15.54 8.46a5 5 0 0 1 0 7.07M19.07 4.93a10 10 0 0 1 0 14.14" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
              <svg class="sound-off" width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M11 5L6 9H2v6h4l5 4V5zM23 9l-6 6M17 9l6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
            </button>
            <button type="button" class="story-btn-icon is-close" data-story-action="close" aria-label="Đóng story">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M18 6L6 18M6 6l12 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
            </button>
          </div>
        </div>

        <div class="story-media-overlay-top"></div>

        <div class="story-media-wrapper" id="story-media-container"></div>

        <div class="story-media-overlay-bottom"></div>

        <div class="story-bottom-content">
          <div class="story-caption" id="story-caption"></div>
          <div class="story-product-pill-wrap" id="story-product-pill-wrap"></div>
        </div>
      </div>

      <button type="button" class="story-nav-btn is-next" data-story-action="next-slide" aria-label="Ảnh tiếp theo">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M9 18l6-6-6-6" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </button>
    </div>
  `,document.body.appendChild(e),M=e,N=e.querySelector(`#story-progress-bars`),P=e.querySelector(`#story-header-avatar`),F=e.querySelector(`#story-header-title`),I=e.querySelector(`#story-header-index`),L=e.querySelector(`#story-media-container`),R=e.querySelector(`#story-caption`),z=e.querySelector(`#story-product-pill-wrap`),B=e.querySelector(`#story-sound-toggle`),H=e.querySelector(`#story-header-music`),B?.classList.toggle(`is-muted`,E),U=document.createElement(`audio`),U.preload=`auto`,U.setAttribute(`playsinline`,``),e.appendChild(U),e.querySelectorAll(`[data-story-action]`).forEach(e=>{e.addEventListener(`click`,t=>{t.preventDefault(),t.stopPropagation();let n=e.dataset.storyAction;n===`close`?Z():n===`prev-slide`?X():n===`next-slide`&&Y()})}),B?.addEventListener(`click`,e=>{e.stopPropagation(),Le(!E),!E&&!T&&(W===`audio`&&U?.paused&&U.play().catch(()=>{}),V?.paused&&V.play().catch(()=>{}))});let t=e.querySelector(`#story-active-card`);if(t){let e=!1,n=0,r=0,i=0;t.addEventListener(`pointerdown`,t=>{t.target.closest(`.story-card-header, .story-bottom-content, .story-btn-icon, .story-nav-btn`)||(e=!0,n=Date.now(),r=t.clientX,i=t.clientY,Ve())}),t.addEventListener(`pointerup`,a=>{if(!e)return;e=!1;let o=Date.now()-n,s=Math.abs(a.clientX-r),c=Math.abs(a.clientY-i);if(K(),a.target.closest(`.story-card-header, .story-bottom-content, .story-btn-icon, .story-nav-btn`)||o>=260||s>15||c>15)return;let l=t.getBoundingClientRect();(a.clientX-l.left)/l.width<.35?X():Y()}),t.addEventListener(`pointercancel`,()=>{e&&(e=!1,K())})}window.addEventListener(`keydown`,e=>{j&&(e.key===`Escape`?Z():e.key===`ArrowRight`?Y():e.key===`ArrowLeft`?X():(e.key===` `||e.code===`Space`)&&(e.preventDefault(),T?K():Ve()))})}function Le(e){E=e,U&&(U.muted=E),V&&(V.muted=W===`audio`||E),B?.classList.toggle(`is-muted`,E)}function Re(e){e.play().catch(()=>{!e.muted&&j&&(Le(!0),e.play().catch(()=>{}))})}function ze(){W=`none`,U?.pause()}function Be(e){if(U){U.muted=E,U.getAttribute(`src`)!==e&&(U.src=e);try{U.currentTime=0}catch{}Re(U)}}function G(){if(T||!j)return;let e=Date.now()-D+k,t=Math.min(1,e/O),n=N?.children[w]?.querySelector(`.story-progress-fill`);n&&(n.style.width=`${t*100}%`),t>=1?Y():A=requestAnimationFrame(G)}function Ve(){T||(T=!0,A&&cancelAnimationFrame(A),k+=Date.now()-D,V&&!V.paused&&V.pause(),W===`audio`&&U&&!U.paused&&U.pause(),document.getElementById(`story-active-card`)?.classList.add(`is-paused`))}function K(){T&&(T=!1,D=Date.now(),V&&V.paused&&V.play().catch(()=>{}),W===`audio`&&U?.paused&&U.play().catch(()=>{}),document.getElementById(`story-active-card`)?.classList.remove(`is-paused`),A=requestAnimationFrame(G))}function q(){let e=S[C];if(!e||!e.items.length){Z();return}let t=e.items[w];if(t){if(A&&cancelAnimationFrame(A),k=0,T=!1,document.getElementById(`story-active-card`)?.classList.remove(`is-paused`),P&&(P.src=e.image_url||t.media_url),F&&(F.textContent=e.title),I&&(I.textContent=`${w+1}/${e.items.length}`),N&&(N.innerHTML=e.items.map((e,t)=>{let n=`0%`;return t<w&&(n=`100%`),`<div class="story-progress-segment"><div class="story-progress-fill" style="width: ${n};"></div></div>`}).join(``)),L){L.innerHTML=``,V=null,ze();let n=t.media_type===`video`||t.media_url.endsWith(`.mp4`)||t.media_url.endsWith(`.webm`),r=Pe(t,n);if(W=r.kind,B&&(B.style.display=n||r.kind===`audio`?`grid`:`none`),H){let e=r.kind===`audio`&&r.title?`♪ ${r.title}`:``;H.textContent=e,H.hidden=!e}if(n){let e=document.createElement(`video`);e.className=`story-media-item`,e.src=r.kind===`video`&&r.start>0?`${t.media_url}#t=${r.start}`:t.media_url,e.playsInline=!0,e.autoplay=!0,e.muted=r.kind===`audio`||E,e.loop=r.kind===`audio`,e.preload=`auto`,e.addEventListener(`loadedmetadata`,()=>{e.duration&&Number.isFinite(e.duration)&&(r.kind===`video`?(Math.abs(e.currentTime-r.start)>.5&&(e.currentTime=Math.min(r.start,e.duration)),O=Math.max(2e3,Math.min(r.durationMs,(e.duration-r.start)*1e3))):r.kind===`none`&&(O=Math.max(2e3,e.duration*1e3)))}),e.addEventListener(`ended`,()=>{r.kind!==`audio`&&Y()}),L.appendChild(e),V=e,r.kind===`audio`?(e.play().catch(()=>{}),O=r.durationMs,Be(r.url)):(Re(e),O=r.kind===`video`?r.durationMs:6e3)}else{let n=document.createElement(`img`);n.className=`story-media-item`,n.src=t.media_url,n.alt=t.title||e.title,n.loading=`eager`,L.appendChild(n),r.kind===`audio`?(O=r.durationMs,Be(r.url)):O=je}}if(R&&(t.title&&!t.product_name?(R.textContent=t.title,R.style.display=`-webkit-box`):(R.textContent=``,R.style.display=`none`)),z){let e=Fe(t),n=t.product_link||`/cua-hang`,r=`
      <a href="${n}" class="story-cta-message" id="story-active-cta-btn">
        <span class="story-cta-text">${e}</span>
        <svg class="story-cta-arrow" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>
      </a>
    `;if(t.product_name){let e=Ne(t.product_price),i=t.product_image||t.media_url;r+=`
        <a href="${n}" class="story-product-pill" id="story-active-product-pill">
          <div class="story-product-icon">
            ${i?`<img src="${i}" alt="">`:`<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" stroke="currentColor" stroke-width="2"/><line x1="3" y1="6" x2="21" y2="6" stroke="currentColor" stroke-width="2"/><path d="M16 10a4 4 0 0 1-8 0" stroke="currentColor" stroke-width="2"/></svg>`}
          </div>
          <div class="story-product-info">
            <span class="story-product-title">${t.product_name}</span>
            ${e?`<span class="story-product-price">${e}</span>`:``}
          </div>
          <span class="story-product-cta">Xem ngay</span>
        </a>
      `}z.innerHTML=r,z.querySelectorAll(`a`).forEach(e=>{e.addEventListener(`click`,e=>{e.stopPropagation()})})}Me(t.id),He(e),D=Date.now(),A=requestAnimationFrame(G)}}function He(e){let t=x();e.items.every(e=>t.has(e.id))&&(Me(e.id),document.querySelector(`[data-story-group-id="${e.id}"]`)?.classList.add(`is-seen`))}var J=0,Ue=250;function Y(){let e=Date.now();if(e-J<Ue)return;J=e;let t=S[C];t&&(w+1<t.items.length?(w++,q()):C+1<S.length?(C++,w=0,q()):Z())}function X(){let e=Date.now();if(!(e-J<Ue)){if(J=e,w>0)w--,q();else if(C>0){C--;let e=S[C];w=Math.max(0,(e?.items?.length||1)-1),q()}}}function We(e,t){if(!t.length)return;S=t;let n=t.findIndex(t=>String(t.id)===String(e));C=n>=0?n:0,w=0,Ie(),M&&(M.classList.add(`is-active`),j=!0,document.body.style.overflow=`hidden`,q())}function Z(){M&&(M.classList.remove(`is-active`),j=!1,document.body.style.overflow=``,A&&cancelAnimationFrame(A),V&&=(V.pause(),null),ze())}function Ge(e=[],t=[]){let n=e.filter(e=>e.section_name===`story`);if(n.length>0){let e=new Map(t.map(e=>[String(e.id),e])),r=t=>{let n=/^\/product\?id=(\d+)$/.exec(String(t.product_link||``).trim())?.[1],r=n?e.get(n):void 0;return r?{...t,product_name:r.name||t.product_name,product_price:Number(r.price)>0?Number(r.price):t.product_price,product_image:r.image||t.product_image}:t};return n.sort((e,t)=>Number(e.sort_order||0)-Number(t.sort_order||0)).map(e=>{let t=``,n=[];try{let i=JSON.parse(e.link_url||`{}`);t=i.title||``,n=Array.isArray(i.items)?i.items.map(r):[]}catch{t=e.link_url||`Story`}return n.length||(n=[{id:`slide_${e.id}_default`,media_url:e.image_url,media_type:`image`,title:t||`Bộ sưu tập HighXPrint`,product_name:t||`Bộ sưu tập HighXPrint`,product_link:`/cua-hang`}]),{id:String(e.id),title:t||`Story`,image_url:e.image_url,items:n}})}let r=t.filter(e=>e.category===`tees`),i=t.filter(e=>e.category===`hoodie`),a=t.filter(e=>e.category===`longsleeve`);return[{id:`cat-tees`,title:`Áo thun`,image_url:r[0]?.image||`/assets/category/tees.webp`,items:r.slice(0,4).map((e,t)=>({id:`slide_tee_${e.id||t}`,media_url:e.image,media_type:`image`,title:e.name,product_name:e.name,product_price:e.price,product_link:`/product?id=${e.id}`,product_image:e.image}))},{id:`cat-longsleeve`,title:`Long Sleeve`,image_url:a[0]?.image||r[0]?.image||`/assets/category/tees.webp`,items:a.slice(0,4).map((e,t)=>({id:`slide_longsleeve_${e.id||t}`,media_url:e.image,media_type:`image`,title:e.name,product_name:e.name,product_price:e.price,product_link:`/product?id=${e.id}`,product_image:e.image}))},{id:`cat-hoodie`,title:`Sweater`,image_url:i[0]?.image||`/assets/category/hoodie.webp`,items:i.slice(0,4).map((e,t)=>({id:`slide_hoodie_${e.id||t}`,media_url:e.image,media_type:`image`,title:e.name,product_name:e.name,product_price:e.price,product_link:`/product?id=${e.id}`,product_image:e.image}))},{id:`cat-custom`,title:`Thêu tên`,image_url:r[1]?.image||`/assets/category/shirt.webp`,items:[{id:`slide_custom_1`,media_url:r[1]?.image||`/assets/category/shirt.webp`,media_type:`image`,title:`Áo thêu riêng cho bạn - Chữ ký & Kỷ niệm`,product_name:`Áo thêu chữ ký theo yêu cầu`,product_price:195e3,product_link:`/ao-doi-thiet-ke-rieng`}]},{id:`cat-size`,title:`Tư vấn size`,image_url:`/assets/category/size.webp`,items:[{id:`slide_size_1`,media_url:`/assets/category/size.webp`,media_type:`image`,title:`Bảng size chuẩn HighXPrint - áo có sẵn đổi size tận nơi 15 ngày`,product_name:`Trợ lý chọn size tự động`,product_link:`/tu-van-size`}]}]}function Q(e,t=[],n=[]){let r=Ge(t,n),i=x();r.forEach(t=>{t.items.length>0&&t.items.every(e=>i.has(e.id))&&e.querySelector(`[data-story-group-id="${t.id}"]`)?.classList.add(`is-seen`)}),e.querySelectorAll(`[data-story-group-id]`).forEach(e=>{e.addEventListener(`click`,t=>{t.preventDefault(),We(e.dataset.storyGroupId||``,r)})})}function Ke(){try{return new Set(JSON.parse(localStorage.getItem(`hx_favorite_ids`)||`[]`).map(String))}catch{return new Set}}function qe(e,t,n,r=[]){return ke(e,t,n,{favoriteIds:Ke(),customProducts:r})}function Je(e){e.querySelectorAll(`[data-home-slider]`).forEach(e=>{let t=Array.from(e.querySelectorAll(`.store-hero-slide`)),n=Array.from(e.querySelectorAll(`[data-slider-dot]`)),r=e.querySelector(`[data-hero-primary]`);if(t.length<2)return;let i=0,a=e=>{i=(e+t.length)%t.length,t.forEach((e,t)=>e.classList.toggle(`is-active`,t===i)),n.forEach((e,t)=>e.classList.toggle(`is-active`,t===i)),r&&(r.href=t[i].href)};n.forEach((e,t)=>e.addEventListener(`click`,()=>a(t)));let o=window.setInterval(()=>{if(!e.isConnected)return window.clearInterval(o);document.hidden||a(i+1)},5500)})}function $(e,n=[],r=[]){ie(e),re(e),Je(e),ae(e);let i=n||[],a=r&&r.length?r:t();i&&i.length>0?Q(e,i,a):fetch(`/api/decorations?page_name=home`).then(async e=>e.ok?e.json():{items:[]}).then(t=>Q(e,t.items||[],a)).catch(()=>Q(e,[],a)),e.querySelectorAll(`[data-custom-interest]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.dataset.customInterest||``;c(`Xin chào HighXPrint, mình đang quan tâm mẫu áo "${t}". Tư vấn mẫu và báo giá giúp mình nhé!`,!1)})})}async function Ye(){let t=document.getElementById(`page-content`);if(!t)return;let r=ce(`/`);if(t.querySelector(`[data-ssr-page="home"]`))$(t,r?.decorations||[],r?.products||[]);else if(r?.products&&r.decorations){let n=r.products;e(n),t.innerHTML=qe(n,r.decorations,r.customShirtDecorations||r.customVideoDecorations||[],r.customProducts||[]),$(t,r.decorations,n)}else{t.innerHTML=`
    <div class="store-home-loading" aria-live="polite">
      <span class="store-loading-dot"></span>
      <p>Đang chuẩn bị những thiết kế mới nhất...</p>
    </div>`;try{let[r,i,a,o]=await Promise.all([n.products.list(),fetch(`/api/decorations?page_name=home`).then(async e=>e.ok?e.json():{items:[]}).catch(()=>({items:[]})),fetch(`/api/decorations?page_name=custom_shirt`).then(async e=>e.ok?e.json():{items:[]}).catch(()=>({items:[]})),n.products.list({custom:`1`}).catch(()=>({items:[]}))]);if(window.location.pathname!==`/`&&window.location.pathname!==``)return;let s=r.items||[];e(s),t.innerHTML=qe(s,i.items||[],a.items||[],o.items||[]),$(t,i.items||[],s)}catch(e){console.error(`Lỗi tải sản phẩm trang chủ:`,e),t.innerHTML=`<div class="store-state-card"><div class="store-state-icon">!</div><h1>Chưa thể tải cửa hàng</h1><p>Vui lòng kiểm tra lại kết nối đến máy chủ rồi thử lại.</p><button type="button" class="store-btn store-custom-cta" id="retry-home">Tải lại</button></div>`,document.getElementById(`retry-home`)?.addEventListener(`click`,()=>location.reload())}}}export{Ye as renderHome};