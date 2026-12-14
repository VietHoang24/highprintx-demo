/* empty css                */import{a as e,i as t,n,r,t as i}from"./policies-5hVe7KxR.js";import"./privacy-UhKam9Fn.js";import"./terms-BVj1qxZA.js";import"./shipping-CK_aJzog.js";import"./payment-CbPC0QwF.js";import"./complaints-xvkv09Nm.js";function a(a){let{type:o,targetCheckbox:s,onAgree:c}=a,l=document.getElementById(`policy-modal-overlay`);l&&l.remove();let u={terms:`Điều khoản và điều kiện giao dịch HighXPrint`,privacy:`Chính sách bảo mật & Bảo vệ dữ liệu cá nhân`,shipping:`Chính sách giao hàng & Vận chuyển SPX Express`,payment:`Chính sách thanh toán & Hoàn tiền HighXPrint`,complaints:`Quy trình tiếp nhận & Giải quyết khiếu nại HighXPrint`},d={terms:`Điều khoản giao dịch theo NĐ 248/2026`,privacy:`Bảo mật theo NĐ 248/2026`,shipping:`Vận chuyển theo NĐ 248/2026`,payment:`Thanh toán theo NĐ 248/2026`,complaints:`Xử lý khiếu nại theo NĐ 248/2026`},f={terms:e,privacy:r,shipping:t,payment:n,complaints:i},p=u[o]||u.terms,m=d[o]||d.terms,h=(f[o]||f.terms)(),g=document.createElement(`div`);g.id=`policy-modal-overlay`,g.className=`policy-modal-overlay`,g.setAttribute(`role`,`dialog`),g.setAttribute(`aria-modal`,`true`),g.setAttribute(`aria-labelledby`,`policy-modal-title`),g.innerHTML=`
    <div class="policy-modal-container">
      <!-- Header -->
      <div class="policy-modal-header">
        <div class="policy-modal-header-info">
          <span class="policy-modal-badge">${m}</span>
          <h2 id="policy-modal-title" class="policy-modal-title">${p}</h2>
        </div>
        <button type="button" class="policy-modal-close" aria-label="Đóng popup">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
        </button>
      </div>

      <!-- Reading Progress Bar -->
      <div class="policy-modal-progress-track">
        <div class="policy-modal-progress-bar" id="policy-progress-bar"></div>
      </div>

      <!-- Scrollable Body -->
      <div class="policy-modal-body" id="policy-modal-body">
        <div class="policy-modal-content">
          ${h}
        </div>
        <!-- Sentinel at bottom to verify user scrolled to the end -->
        <div class="policy-modal-bottom-sentinel" id="policy-bottom-sentinel">
          <div class="policy-modal-read-complete">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
            <span>Quý khách đã xem hết toàn bộ nội dung. Bạn có thể bấm <strong>"Tôi đã đọc và đồng ý"</strong> bên dưới để hoàn tất.</span>
          </div>
        </div>
      </div>

      <!-- Footer -->
      <div class="policy-modal-footer">
        <div class="policy-modal-footer-status">
          <span class="policy-status-indicator"></span>
          <span class="policy-status-text" id="policy-status-text">Vui lòng đọc hết đồng ý (0%)</span>
        </div>
        <div class="policy-modal-actions">
          <button type="button" class="policy-btn-secondary" id="policy-btn-close">Đóng</button>
          <button type="button" class="policy-btn-agree" id="policy-btn-agree" disabled>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>
            <span>Tôi đã đọc và đồng ý</span>
          </button>
        </div>
      </div>
    </div>
  `,document.body.appendChild(g),document.body.style.overflow=`hidden`,requestAnimationFrame(()=>{g.classList.add(`is-open`)});let _=g.querySelector(`#policy-modal-body`),v=g.querySelector(`#policy-progress-bar`),y=g.querySelector(`#policy-status-text`),b=g.querySelector(`.policy-status-indicator`),x=g.querySelector(`#policy-btn-agree`),S=g.querySelector(`#policy-btn-close`),C=g.querySelector(`.policy-modal-close`),w=g.querySelector(`#policy-bottom-sentinel`),T=!1;function E(){T||(T=!0,x&&(x.disabled=!1,x.classList.add(`is-ready`)),v&&(v.style.width=`100%`,v.classList.add(`is-completed`)),b&&b.classList.add(`is-completed`),y&&(y.innerHTML=`✓ Đã đọc hết nội dung. Bạn có thể bấm <strong>Đồng ý</strong>.`))}setTimeout(()=>{_&&_.scrollHeight<=_.clientHeight+30&&E()},150),_&&_.addEventListener(`scroll`,()=>{let e=_.scrollTop,t=_.scrollHeight,n=_.clientHeight,r=t-n;if(r<=20){E();return}let i=Math.min(100,Math.max(0,Math.round(e/r*100)));T||(v&&(v.style.width=`${i}%`),y&&(y.textContent=`Vui lòng đọc hết để đồng ý (${i}%)`)),(t-e-n<=35||i>=97)&&E()},{passive:!0});let D=null;`IntersectionObserver`in window&&w&&_&&(D=new IntersectionObserver(e=>{e.forEach(e=>{e.isIntersecting&&E()})},{root:_,threshold:.1}),D.observe(w));function O(){D&&D.disconnect(),window.removeEventListener(`keydown`,k),g.classList.remove(`is-open`),document.body.style.overflow=``,setTimeout(()=>{g.remove()},250)}function k(e){e.key===`Escape`&&O()}window.addEventListener(`keydown`,k),C?.addEventListener(`click`,O),S?.addEventListener(`click`,O),g.addEventListener(`click`,e=>{e.target===g&&O()}),x?.addEventListener(`click`,()=>{if(T){if(s){s.checked=!0,s.dispatchEvent(new Event(`change`,{bubbles:!0}));let e=s.closest(`.auth-consent-group`);e&&(e.classList.add(`just-agreed`),setTimeout(()=>e.classList.remove(`just-agreed`),1600))}c&&c(),O()}})}export{a as t};