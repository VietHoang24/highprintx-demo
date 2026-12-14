import{i as e,r as t}from"./products-Da04JB0p.js";import{t as n}from"./api-CvLsxWr8.js";import{i as r,r as i}from"./products-ui-BkOEmym3.js";import{a,n as o,r as s,t as c}from"./shop-Z_2zOPAp.js";import{t as l}from"./html-BjDTmYCW.js";import{t as u}from"./ssrState-B_DZsZvt.js";function d(e,t=`Tất cả sản phẩm`,n=c){return`
    <div class="store-page store-shop-page" data-ssr-page="shop">
      <div class="store-page-heading">
        <span class="store-eyebrow store-eyebrow-light">Bộ sưu tập HighXPrint</span>
        <h1>${l(t)}</h1>
        <p>${l(n)}</p>
      </div>
      ${s(window.location.pathname)}
      <div class="store-shop-toolbar">
        <span>${e.length} sản phẩm</span>
        <label>
          <span class="sr-only">Sắp xếp sản phẩm</span>
          <select id="sort-select">
            <option value="default">Mặc định</option>
            <option value="price-asc">Giá tăng dần</option>
            <option value="price-desc">Giá giảm dần</option>
          </select>
        </label>
      </div>
      <div class="store-product-grid" id="shop-grid">
        ${e.length?e.map((e,t)=>r(e,{priority:t<2})).join(``):`<p class="store-empty">Chưa có sản phẩm trong danh mục này.</p>`}
      </div>
    </div>`}function f(e,t){let n=document.getElementById(`shop-grid`),a=document.getElementById(`sort-select`);a?.addEventListener(`change`,()=>{let e=[...t];a.value===`price-asc`&&e.sort((e,t)=>e.price-t.price),a.value===`price-desc`&&e.sort((e,t)=>t.price-e.price),n&&(n.innerHTML=e.map((e,t)=>r(e,{priority:t<2})).join(``),i(n))}),i(e)}async function p(r,i){let s=i?.shop,c=s?.filter,p=c?null:r.get(`cat`),m=r.get(`sale`),h=document.getElementById(`page-content`);if(!h)return;let g=window.location.pathname,_=!c&&!p&&!m,v=!!h.querySelector(`[data-ssr-page="shop"]`),y=u(`/shop`);if(v&&y?.products){_&&e(y.products),f(h,y.products);return}let b=a({category:p||void 0,sale:!!m,heading:s?.heading}),x=s?.intro||`Tìm thiết kế hợp với câu chuyện của hai bạn.`,S=e=>{let t=o(e,c);return h.innerHTML=d(t,b,x),f(h,t),t},C=t();if(!p&&!m&&C&&C.length>0){let t=S(C);n.products.list().then(n=>{n.items?.length&&(e(n.items),window.location.pathname===g&&!window.location.search.includes(`cat=`)&&!window.location.search.includes(`sale=`)&&o(n.items,c).length!==t.length&&S(n.items))}).catch(()=>{})}else{h.innerHTML=`<div class="store-home-loading"><span class="store-loading-dot"></span><p>Đang tải danh sách sản phẩm...</p></div>`;try{let t={};p&&(t.category=p),m&&(t.sale=`1`);let r=await n.products.list(t);if(window.location.pathname!==g)return;let i=r.items||[];!p&&!m&&e(i),S(i)}catch(e){console.error(`Lỗi khi tải trang cửa hàng:`,e),h.innerHTML=`
      <div class="store-state-card">
        <div class="store-state-icon">!</div>
        <h1>Không thể tải sản phẩm</h1>
        <p>${l(e.message||`Lỗi kết nối máy chủ.`)}</p>
        <button type="button" class="store-btn store-custom-cta" id="retry-shop">Tải lại</button>
      </div>`,document.getElementById(`retry-shop`)?.addEventListener(`click`,()=>location.reload())}}}export{f as attachShopInteractions,p as renderShop,d as renderShopHtml};