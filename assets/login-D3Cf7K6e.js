import{t as e}from"./api-CvLsxWr8.js";import{i as t,w as n}from"./analytics-GzF1AJMp.js";function r(){return`
    <div class="auth-page container">
      <h1>Đăng nhập</h1>
      <form id="login-form">
        <div class="form-group">
          <label for="email">Email</label>
          <input type="email" id="email" name="email" required placeholder="email@example.com">
        </div>
        <div class="form-group">
          <label for="password">Mật khẩu</label>
          <input type="password" id="password" name="password" required>
        </div>
        <p class="auth-status" id="login-status" role="status" aria-live="polite"></p>
        <button type="submit" class="btn-primary">Đăng nhập</button>
      </form>
      <p class="auth-link">Chưa có tài khoản? <a href="/register">Đăng ký</a></p>
    </div>`}function i(){let i=document.getElementById(`page-content`);i&&(i.innerHTML=r()),document.getElementById(`login-form`)?.addEventListener(`submit`,async r=>{r.preventDefault();let i=r.currentTarget,a=i.querySelector(`button[type="submit"]`),o=document.getElementById(`login-status`),s=new FormData(i);a&&(a.disabled=!0,a.textContent=`Đang đăng nhập…`),o&&(o.textContent=``);try{let r=await e.auth.login({email:s.get(`email`),password:s.get(`password`)});localStorage.setItem(`hx_customer_token`,r.token),localStorage.setItem(`hx_customer_user`,JSON.stringify(r.user)),t({email:String(s.get(`email`)||``)}),n(`email`);let i=new URLSearchParams(location.search).get(`redirect`)||`/membership`,a=i.startsWith(`/`)&&!i.startsWith(`//`)?i:`/membership`;history.pushState(null,``,a),window.dispatchEvent(new PopStateEvent(`popstate`))}catch(e){o&&(o.textContent=e.message||`Đăng nhập không thành công`)}finally{a&&(a.disabled=!1,a.textContent=`Đăng nhập`)}})}export{i as renderLogin,r as renderLoginHtml};