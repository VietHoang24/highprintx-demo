import{n as e}from"./products-Da04JB0p.js";import{t}from"./html-BjDTmYCW.js";function n(e){let n=r(e);return n?`<p class="order-payment-deadline">Chuyển trước <b>${t(n)}</b>, quá giờ đơn tự hủy nha.</p>`:``}function r(e){let t=typeof e==`string`||e instanceof Date?new Date(e):null;if(!t||Number.isNaN(t.getTime()))return``;let n=Object.fromEntries(new Intl.DateTimeFormat(`en-GB`,{hour:`2-digit`,minute:`2-digit`,day:`2-digit`,month:`2-digit`,hourCycle:`h23`,timeZone:`Asia/Ho_Chi_Minh`}).formatToParts(t).map(e=>[e.type,e.value]));return`${n.hour}:${n.minute} ngày ${n.day}/${n.month}`}function i(i,a=!1){if(i.payment_method!==`vietqr`)return`<div class="order-payment-simple"><p>Phương thức: <b>Thanh toán khi nhận hàng (COD)</b></p></div>`;let o=i.payment,s=Number(i.paid_amount||0),c=[`cancelled`,`expired`].includes(i.confirmation_status),l=Number(i.total),u=o?.plan===`deposit`,d=Number(o?.amount_due??i.amount_due??l),f=Math.max(0,d-s);if(c)return s?`<div class="order-payment-simple"><p>HighXPrint đã nhận <strong>${e(s)}</strong> sau khi đơn hết hạn. Đơn đang được mở lại và xác nhận, trang tự cập nhật trong ít phút, hoặc bạn xem lại trong Đơn hàng của tôi. Lâu chưa thấy thì nhắn Zalo HighXPrint kèm mã đơn nha.</p></div>`:`<div class="order-payment-simple"><p>Đơn đã hủy/hết hạn. Không chuyển thêm tiền.</p></div>`;if(!f&&u&&s<l)return`<div class="order-payment-simple is-paid"><p>✓ Đã nhận cọc <strong>${e(s)}</strong>. Còn <strong>${e(l-s)}</strong> thanh toán khi nhận hàng.</p></div>`;if(!f)return`<div class="order-payment-simple is-paid"><p>✓ Đã nhận đủ tiền chuyển khoản: <strong>${e(s)}</strong>.</p></div>`;if(!o)return`<div class="order-payment-simple"><p>Chuyển khoản ngân hàng — đang chờ thông tin thanh toán.</p></div>`;let p=``;try{let e=new URL(o.qr_url);e.origin===`https://img.vietqr.io`?(e.searchParams.set(`amount`,String(f)),p=e.href):p=o.qr_url}catch{p=o.qr_url||``}if(a){let n=r(i.confirmation_expires_at);return`<section class="order-payment is-compact">
    <h3 class="order-payment-title">${u?`Cọc 50% qua VietQR`:`Chuyển khoản VietQR`}</h3>
    ${p?`<div class="order-qr-wrapper"><img src="${t(p)}" alt="Mã VietQR thanh toán đơn hàng" width="220" height="220" loading="lazy"></div>`:``}
    <div class="order-payment-details">
      <p class="order-payment-amount">
        ${u?`Cọc trước`:`Thanh toán`}: <strong>${e(f)}</strong>
        ${u?`<br><small>Còn ${e(l-d)} trả khi nhận hàng</small>`:``}
      </p>
      <p class="order-payment-scan">Quét mã bằng app ngân hàng, <b>giữ nguyên</b> số tiền và nội dung.</p>
      <p class="order-payment-warning" role="note">⚠️ Không chọn <b>Thanh toán hóa đơn</b> hay <b>Mua sắm</b> trong app ngân hàng.</p>
      ${n?`<p class="order-payment-deadline">Chuyển trước <b>${t(n)}</b>, quá giờ đơn tự hủy.</p>`:``}
      <p class="order-payment-bank">Người nhận: <span class="order-payment-holder">${t(o.account_name)}</span> · ${t(o.bank_name)}</p>
      <div class="order-payment-status-checker" data-order-code="${t(i.order_code||``)}">
        <span class="status-indicator">Đang chờ tiền về…</span>
        <button type="button" class="btn-refresh-payment" onclick="window.location.reload()">Kiểm tra lại</button>
      </div>
    </div>
  </section>`}return`<section class="order-payment">
    <h3 class="order-payment-title">${u?`Cọc 50% qua VietQR`:`Chuyển khoản VietQR`}</h3>
    ${p?`<div class="order-qr-wrapper"><img src="${t(p)}" alt="Mã VietQR thanh toán đơn hàng" width="220" height="220" loading="lazy"></div>`:``}
    <div class="order-payment-details">
      <p class="order-payment-scan">Quét mã bằng app ngân hàng. Số tiền và nội dung đã có sẵn trong mã, bạn <b>giữ nguyên, không sửa</b> nha.</p>
      <p class="order-payment-tip">Đặt bằng điện thoại: chụp màn hình mã QR, mở app ngân hàng, chọn Quét QR rồi chọn ảnh vừa chụp.</p>
      <p class="order-payment-warning" role="note">⚠️ Không chọn hay gắn thẻ <b>Thanh toán hóa đơn, Mua sắm</b>… trong app ngân hàng. App sẽ đổi nội dung chuyển khoản và HighXPrint không tự xác nhận được đơn.</p>
      <p class="order-payment-amount">
        ${u?`Cọc trước`:`Thanh toán`}: <strong>${e(f)}</strong>
        ${s?` <small>(Đã nhận: ${e(s)})</small>`:``}
        ${u?`<br><small>Còn ${e(l-d)} thanh toán khi nhận hàng.</small>`:``}
      </p>
      ${n(i.confirmation_expires_at)}
      <p class="order-payment-bank">Người nhận: <span class="order-payment-holder">${t(o.account_name)}</span> · ${t(o.bank_name)}<br>Nội dung trong mã: <strong>${t(o.transfer_content)}</strong></p>
      <p class="order-payment-note">Đơn tự xác nhận và vào sản xuất khi HighXPrint nhận được tiền. Kết quả cập nhật sau khi ngân hàng báo Có.</p>
      <div class="order-payment-status-checker" data-order-code="${t(i.order_code||``)}">
        <span class="status-indicator">Đang chờ hệ thống ngân hàng ghi nhận tiền...</span>
        <button type="button" class="btn-refresh-payment" onclick="window.location.reload()">Kiểm tra lại</button>
      </div>
    </div>
  </section>`}typeof window<`u`&&!window.__hx_copy_listener_attached&&(window.__hx_copy_listener_attached=!0,document.addEventListener(`click`,e=>{let t=e.target?.closest(`.btn-copy-payment`);if(t){e.preventDefault(),e.stopPropagation();let n=t.dataset.copyText||``;if(n){let e=()=>{let e=t.textContent;t.textContent=`✓ Đã chép`,t.classList.add(`copied`),setTimeout(()=>{t.textContent=e,t.classList.remove(`copied`)},2e3)};if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(n).then(e).catch(()=>{let t=document.createElement(`textarea`);t.value=n,document.body.appendChild(t),t.select(),document.execCommand(`copy`),document.body.removeChild(t),e()});else{let t=document.createElement(`textarea`);t.value=n,document.body.appendChild(t),t.select(),document.execCommand(`copy`),document.body.removeChild(t),e()}}}}));export{r as n,i as t};