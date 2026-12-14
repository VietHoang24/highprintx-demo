import{t as e}from"./history-BpBFYiK4.js";import{l as t}from"./constants-FT6qEUj7.js";import"./site-Cf6v1msf.js";import{n,t as r}from"./escape-Cff9jkNl.js";import{t as i}from"./gacha-machine-BeODaMMQ.js";var a=`/voucher-gacha`,o={enabled:!0,min_shirts:1,expiry_days:14,prizes:[[3,1],[5,1],[8,1],[10,2],[12,2],[15,2]].map(([e,t])=>({label:`Giảm ${e}%`,type:`percent`,value:e,max:7e4,max_one:3e4,round:t,jackpot:e===15}))},s=e=>`${Math.round(e/1e3)}K`,c=e=>e.type===`percent`?`${e.value}%`:s(e.value),l=e=>e?.max?e.max_one?`tối đa ${s(e.max_one)} cho đơn 1 áo, ${s(e.max)} cho đơn từ 2 áo`:`tối đa ${s(e.max)}`:``;function u(e){let t=e=>e.round??(e.jackpot?2:1),n=e.prizes.filter(e=>t(e)===1),r=e.prizes.filter(e=>t(e)===2),i=e.prizes.find(e=>e.jackpot)||null,a=e.prizes.length>0&&e.prizes.every(e=>e.round),o=(a?r[0]:n[0])||e.prizes[0],s=i||e.prizes[e.prizes.length-1],u=e=>e.map(c).join(`, `),d=a&&r.length===3,f=l(e.prizes.find(e=>e.max_one));return{caps:f,conditions:f?`giảm ${f}`:`dùng cho đơn từ ${e.min_shirts} áo trở lên`,first:n,second:r,jackpot:i,rounds:a,allBoxes:d,floor:o,best:s,range:o&&s?`từ ${c(o)} đến ${c(s)}`:``,floorText:o?c(o):``,firstList:u(n),secondList:u(r),jackpotText:i?`${c(i)}${l(i)?` (${l(i)})`:``}`:``}}function d(e){return[`Bấm "Quan tâm" Zalo OA HighXPrint.`,`OA gửi cho bạn một link quay riêng. Lỡ mất link thì nhắn "gacha" cho OA để nhận lại.`,`Mở link và chơi 2 vòng: quay xổ số HighXPrint, rồi chọn 1 trong 3 hộp quà để nâng cấp voucher.`,`Nhận mã voucher (dạng DN + 6 ký tự), ${u(e).conditions}, dùng trong ${e.expiry_days} ngày.`]}function f(e){let t=u(e);return[`Mỗi tài khoản Zalo quan tâm OA HighXPrint được quay 1 lượt. Đặt áo trên highxprint.com thì mỗi số điện thoại có 1 lượt quay ngay ở bước thanh toán.`,t.rounds?`Ai quay cũng có quà. Vòng 1 quay xổ số ra ${t.firstList}. Vòng 2 có 3 hộp quà ${t.allBoxes?`luôn đủ ${t.secondList}`:t.secondList}; voucher trong hộp bạn chọn thay voucher vòng 1, nên chơi hết 2 vòng là ít nhất ${t.floorText}.`:`Ai quay cũng có quà. Vòng 2 bỏ voucher vòng 1 cùng 2 voucher bằng hoặc cao hơn vào 3 hộp, nên voucher không bao giờ thấp hơn vòng 1.`,...t.jackpot?[`Jackpot ${t.jackpotText} không ra ở vòng 1, chỉ có thể nằm trong hộp ở vòng 2.`]:[],t.caps?`Voucher ${t.conditions} (áo thun, sweater, hoodie; phụ kiện không tính), hạn ${e.expiry_days} ngày kể từ lúc quay.`:`Voucher dùng cho đơn từ ${e.min_shirts} áo trở lên (áo thun, sweater, hoodie; phụ kiện không tính), hạn ${e.expiry_days} ngày kể từ lúc quay.`,`Voucher không áp dụng cho đơn có áo custom (áo thêu tên, thiết kế riêng).`,`Mỗi mã dùng 1 lần, mỗi đơn nhập 1 mã giảm giá. Đơn bị huỷ thì mã được trả lại nếu còn hạn.`,`Dùng khi thanh toán trên highxprint.com (trang tự điền mã cho bạn) hoặc gửi mã cho HighXPrint qua Zalo khi chốt đơn.`]}function p(e){let t=u(e);return[{q:`Làm sao để có lượt quay HighXPrint Gacha?`,a:`Bấm "Quan tâm" Zalo OA HighXPrint, OA sẽ gửi cho bạn một link quay riêng. Nếu lỡ mất link, bạn nhắn "gacha" cho OA để nhận lại. Đặt áo trên highxprint.com thì bạn được quay 1 lượt ngay ở bước thanh toán.`},{q:`Quay HighXPrint Gacha có chắc chắn được voucher không?`,a:t.rounds?`Có. Ai quay cũng nhận voucher, ${t.range}. Vòng 2 luôn nâng voucher vòng 1 lên một trong ${t.secondList}${t.allBoxes?`, và lượt nào cũng có đủ 3 hộp này để bạn chọn`:``}.`:`Có. Ai quay cũng nhận voucher, ${t.range}. Vòng 2 chỉ có thể giữ nguyên hoặc nâng cấp voucher của vòng 1, không bao giờ thấp hơn.`},...t.jackpot?[{q:`Jackpot là gì?`,a:`Jackpot là voucher ${t.jackpotText}, giải cao nhất. Jackpot không ra ở vòng 1, chỉ nằm trong hộp ở vòng 2; canh kỹ lúc xáo hộp là có cơ hội chọn trúng.`}]:[],{q:`Mỗi người được quay mấy lần?`,a:`Mỗi tài khoản Zalo quan tâm OA HighXPrint được quay 1 lượt. Nhắn "gacha" sau khi đã quay thì OA gửi lại mã voucher của bạn.`},{q:`Voucher gacha dùng như thế nào?`,a:`Voucher ${t.conditions}, hạn ${e.expiry_days} ngày kể từ lúc quay; đơn có áo custom thì không áp dụng. Đặt trên highxprint.com thì trang thanh toán tự điền mã; chốt đơn qua Zalo thì gửi mã cho HighXPrint.`},{q:`Có dùng chung voucher gacha với mã giảm giá khác được không?`,a:`Mỗi đơn chỉ nhập được 1 mã giảm giá, nên voucher gacha không cộng dồn với mã khác. Đơn lớn đủ mã giảm của HighXPrint thì trang thanh toán tự chọn mã giảm nhiều hơn cho bạn.`},{q:`Đơn bị huỷ thì voucher có mất không?`,a:`Không. Đơn đặt trên highxprint.com bị huỷ thì mã được trả lại, bạn dùng tiếp được nếu mã còn hạn.`}]}function m(e){let i=u(e),a=r(t.zaloOaUrl),o=e=>e.map(e=>`<li${e.jackpot?` class="is-jackpot"`:``}>${n(e.label)}${e.jackpot?` <b>JACKPOT</b>`:``}</li>`).join(``),s=[`#ff8fb1`,`#6ec6ff`,`#f2c14e`,`#c79bff`,`#7ddc8a`,`#ffb15c`,`#ff8fb1`,`#6ec6ff`,`#f2c14e`].map((e,t)=>`<i class="gl-ball" style="--gl-tint:${e};--gl-i:${t};left:${8+t*23%66}%;top:${44+t*13%30}%"></i>`).join(``),l=(i.second.length?i.second:e.prizes).slice(0,3).map(e=>`<span class="gl-box${e.jackpot?` is-jackpot`:``}"><em>${n(c(e))}</em><i></i></span>`).join(``);return`
    <main class="gl-page" data-ssr-page="gacha">
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Press+Start+2P&family=VT323&display=swap">
      <nav class="gl-crumbs" aria-label="Breadcrumb"><a href="/">Trang chủ</a><span aria-hidden="true">›</span><span>HighXPrint Gacha</span></nav>
      <section class="gl-hero">
        <div class="gl-hero-text">
          <p class="gl-eyebrow">Ưu đãi Zalo OA HighXPrint</p>
          <h1>HighXPrint Gacha: quay voucher áo đôi, ai quay cũng có quà</h1>
          <p class="gl-lead">Quan tâm Zalo OA HighXPrint là có 1 lượt quay voucher mua áo đôi ${n(i.range)}. Vòng 1 quay xổ số HighXPrint, vòng 2 chọn 1 trong 3 hộp quà để nâng cấp${i.jackpot?`, có cơ hội trúng <strong>jackpot ${n(i.jackpotText)}</strong>`:``}.</p>
          ${e.enabled?``:`<p class="gl-paused">Chương trình đang tạm dừng. Quan tâm Zalo OA để được báo khi mở lại nha.</p>`}
          <div class="gl-actions">
            <a class="gl-btn gl-btn-main" href="${a}" target="_blank" rel="noopener">Nhận lượt quay qua Zalo OA</a>
            <a class="gl-btn" href="/cua-hang">Xem áo đôi</a>
          </div>
        </div>
        <figure class="gl-machine" role="img" aria-label="Máy HighXPrint Gacha: lồng xổ số ở vòng 1 và 3 hộp quà ở vòng 2${i.secondList?` (${r(i.secondList)})`:``}">
          <div class="gl-marquee"><span>HIGHXPRINT GACHA</span></div>
          <div class="gl-window">
            <div class="gl-round"><b>ROUND 1</b><span>Xổ số</span></div>
            <div class="gl-drum"><div class="gl-cage">${s}</div><i class="gl-stand"></i></div>
            <div class="gl-round"><b>ROUND 2</b><span>Kho hộp</span></div>
            <div class="gl-boxes">${l}</div>
          </div>
          <div class="gl-console"><i class="gl-push"></i></div>
        </figure>
      </section>

      <section class="gl-block" aria-labelledby="gl-steps">
        <h2 id="gl-steps">Cách nhận lượt quay</h2>
        <ol class="gl-steps">${d(e).map(e=>`<li>${n(e)}</li>`).join(``)}</ol>
      </section>

      <section class="gl-block" aria-labelledby="gl-prizes">
        <h2 id="gl-prizes">Giải thưởng</h2>
        <div class="gl-grid">
          <div>
            <h3>Vòng 1: xổ số HighXPrint</h3>
            <ul class="gl-prize-list">${o(i.first)}</ul>
          </div>
          <div>
            <h3>Vòng 2: kho hộp quà</h3>
            ${i.rounds?`<ul class="gl-prize-list">${o(i.second)}</ul>
            <p>${i.allBoxes?`Lượt nào cũng đủ 3 hộp ${n(i.secondList)}, x`:`X`}áo trước mắt bạn rồi cho bạn chọn 1: canh kỹ là chọn trúng hộp ngon nhất. Voucher trong hộp thay voucher vòng 1, nên chơi hết 2 vòng là ít nhất ${n(i.floorText)}.</p>`:`<p>Voucher vòng 1 cùng 2 voucher bằng hoặc cao hơn được bỏ vào 3 hộp, xáo trước mắt bạn rồi cho bạn chọn 1. Canh kỹ là có thể lên đời voucher, và không bao giờ nhận ít hơn vòng 1.</p>`}
            ${i.jackpot?`<p class="gl-jackpot"><b>JACKPOT ${n(i.jackpotText)}</b> chỉ có trong hộp ở vòng 2.</p>`:``}
          </div>
        </div>
      </section>

      <section class="gl-block" aria-labelledby="gl-rules">
        <h2 id="gl-rules">Thể lệ</h2>
        <ul class="gl-rules">${f(e).map(e=>`<li>${n(e)}</li>`).join(``)}</ul>
      </section>

      <section class="gl-block" aria-labelledby="gl-faq">
        <h2 id="gl-faq">Câu hỏi thường gặp</h2>
        <div class="gl-faqs">${p(e).map(e=>`<details class="gl-faq"><summary>${n(e.q)}</summary><p>${n(e.a)}</p></details>`).join(``)}</div>
      </section>

      <section class="gl-cta">
        <p>Có voucher rồi thì chọn áo cho hai bạn thôi.</p>
        <div class="gl-actions">
          <a class="gl-btn gl-btn-main" href="${a}" target="_blank" rel="noopener">Quan tâm Zalo OA HighXPrint</a>
          <a class="gl-btn" href="/ao-thun-doi">Áo thun đôi</a>
          <a class="gl-btn" href="/cam-nang">Cẩm nang chọn quà</a>
        </div>
      </section>
    </main>`}var h=`hx_gacha_t`,g=`hx_gacha_code`,_=(e,t)=>{try{return t===void 0?sessionStorage.getItem(e)||``:(sessionStorage.setItem(e,t),t)}catch{return``}};async function v(e,t){let n=await fetch(`/api/gacha/${e}`,{method:`POST`,headers:{"Content-Type":`application/json`},body:JSON.stringify(t)}),r=await n.json().catch(()=>({}));if(!n.ok)throw Error(r?.error||`Máy gacha đang bận, bạn thử lại sau nha.`);return r}var y=e=>({state:()=>v(`state`,{token:e}),round1:()=>v(`round1`,{token:e}),pick:t=>v(`pick`,{token:e,slot:t})});async function b(n){let r=document.getElementById(`page-content`);if(!r)return;let o=n.get(`t`)||``;o&&(_(h,o),e(a,null));let s=o||_(h);if(!s)return x(r);document.documentElement.classList.add(`gc-open`);let c=new MutationObserver(()=>{r.querySelector(`.db`)||(document.documentElement.classList.remove(`gc-open`),c.disconnect())});i(r,y(s),{shopHref:`/cua-hang`,exitHref:`/`,zaloHref:t.zaloOaUrl,codeKey:g,onLinkError:()=>{try{sessionStorage.removeItem(h)}catch{}}}),c.observe(r,{childList:!0})}async function x(e){if(e.querySelector(`[data-ssr-page="gacha"]`))return;let t=o;try{let e=await fetch(`/api/gacha/info`);e.ok&&(t=await e.json())}catch{}location.pathname===`/voucher-gacha`&&(e.innerHTML=m(t))}export{b as renderGacha};