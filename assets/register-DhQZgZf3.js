import{t as e}from"./api-CvLsxWr8.js";import{i as t,k as n}from"./analytics-GzF1AJMp.js";import{t as r}from"./policy-modal-CD2sgzrA.js";function i(){let i=document.getElementById(`page-content`);if(!i)return;let a=!1;document.title=`Đăng ký tài khoản – HighXPrint`,i.innerHTML=`
    <div class="auth-page container">
      <h1>Đăng ký</h1>
      <form id="register-form">
        <div class="form-group">
          <label for="name">Họ tên</label>
          <input type="text" id="name" name="name" placeholder="Nguyễn Văn A" required autocomplete="name">
        </div>
        <div class="form-group">
          <label for="email">Email</label>
          <input type="email" id="email" name="email" placeholder="example@email.com" required autocomplete="email">
        </div>
        <div class="form-group">
          <label for="phone">Số điện thoại</label>
          <input type="tel" id="phone" name="phone" placeholder="0901234567" required autocomplete="tel">
        </div>
        <div class="form-group">
          <label for="password">Mật khẩu</label>
          <input type="password" id="password" name="password" placeholder="Tối thiểu 6 ký tự" minlength="6" required autocomplete="new-password">
        </div>

        <div class="auth-consent-list">
          <div class="auth-consent-group" id="consent-terms-group">
            <label class="auth-consent-item" for="agree_terms" id="label-agree-terms">
              <input type="checkbox" id="agree_terms" name="agree_terms" class="auth-checkbox" required>
              <span class="auth-consent-text">
                Tôi đã đọc và đồng ý với <a href="/dieu-khoan-giao-dich" class="auth-legal-link" id="link-open-terms">Điều khoản sử dụng</a> và <a href="/chinh-sach-bao-mat" class="auth-legal-link" id="link-open-privacy">Chính sách bảo mật</a> của HIGHXPRINT. <span class="auth-required-mark" title="Bắt buộc">*</span>
              </span>
            </label>
            <div class="auth-consent-footnote" id="terms-read-footnote" style="font-size:11.5px;color:#c9715a;padding-left:28px">
              (Bắt buộc mở đọc hết nội dung để kích hoạt đồng ý)
            </div>
          </div>

          <div class="auth-consent-group">
            <label class="auth-consent-item" for="agree_marketing">
              <input type="checkbox" id="agree_marketing" name="agree_marketing" class="auth-checkbox">
              <span class="auth-consent-text">
                Tôi đồng ý nhận thông tin ưu đãi và chương trình marketing từ HIGHXPRINT.
              </span>
            </label>
            <div class="auth-consent-footnote">Không bắt buộc. Quý khách có thể hủy nhận tin marketing bất kỳ lúc nào.</div>
          </div>
        </div>

        <p class="auth-status" id="register-status" role="status" aria-live="polite"></p>
        <button type="submit" class="btn-primary" style="width: 100%;">Đăng ký</button>
      </form>
      <p class="auth-link">Đã có tài khoản? <a href="/login">Đăng nhập</a></p>
    </div>`;let o=document.getElementById(`agree_terms`),s=document.getElementById(`label-agree-terms`),c=document.getElementById(`terms-read-footnote`),l=(e=`terms`)=>{r({type:e,targetCheckbox:o,onAgree:()=>{a=!0,o&&(o.checked=!0,o.dispatchEvent(new Event(`change`,{bubbles:!0}))),c&&(c.style.color=`#16a34a`,c.textContent=`✓ Đã xác nhận đọc và đồng ý nội dung.`);let e=document.getElementById(`register-status`);e&&e.textContent?.includes(`Điều khoản sử dụng`)&&(e.textContent=``)}})};o?.addEventListener(`click`,e=>{a||(e.preventDefault(),e.stopPropagation(),l(`terms`))}),s?.addEventListener(`click`,e=>{e.target.tagName.toLowerCase()!==`a`&&(a||(e.preventDefault(),e.stopPropagation(),l(`terms`)))}),o?.addEventListener(`change`,()=>{!o.checked&&c&&a?(c.style.color=`#c9715a`,c.textContent=`(Nhấp vào để tích chọn lại)`):o?.checked&&c&&a&&(c.style.color=`#16a34a`,c.textContent=`✓ Đã xác nhận đọc và đồng ý nội dung.`)}),document.getElementById(`link-open-terms`)?.addEventListener(`click`,e=>{e.preventDefault(),e.stopPropagation(),l(`terms`)}),document.getElementById(`link-open-privacy`)?.addEventListener(`click`,e=>{e.preventDefault(),e.stopPropagation(),l(`privacy`)}),document.getElementById(`register-form`)?.addEventListener(`submit`,async r=>{r.preventDefault();let i=r.currentTarget,o=document.getElementById(`register-status`),s=i.querySelector(`#agree_terms`),c=i.querySelector(`#agree_marketing`),u=i.querySelector(`button[type="submit"]`);if(o&&(o.textContent=``),!s||!s.checked){o&&(o.textContent=`Vui lòng đọc và tích chọn đồng ý với Điều khoản sử dụng và Chính sách bảo mật của HIGHXPRINT để tiếp tục.`),a?s?.focus():l(`terms`);return}let d=new FormData(i),f=!!c?.checked;u&&(u.disabled=!0,u.textContent=`Đang tạo tài khoản…`);try{let r=await e.auth.register({name:d.get(`name`),email:d.get(`email`),phone:d.get(`phone`),password:d.get(`password`),marketing_consent:f});try{localStorage.setItem(`hx_marketing_consent`,f?`true`:`false`)}catch{}localStorage.setItem(`hx_customer_token`,r.token),localStorage.setItem(`hx_customer_user`,JSON.stringify(r.user)),await t({email:String(d.get(`email`)||``),phone:String(d.get(`phone`)||``)}),n(`email`),history.pushState(null,``,`/membership`),window.dispatchEvent(new PopStateEvent(`popstate`))}catch(e){o&&(o.textContent=e.message||`Đăng ký không thành công`)}finally{u&&(u.disabled=!1,u.textContent=`Đăng ký`)}})}export{i as renderRegister};