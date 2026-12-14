import{a as e}from"./routes-D6XG1ZF3.js";import{n as t}from"./escape-Cff9jkNl.js";import{s as n}from"./product-card-MiDTYTw-.js";import{t as r}from"./category-D16ce7nU.js";var i=[[`Tất cả`,`shop`],[`Áo thun`,`cat-tees`],[`Long Sleeve`,`cat-longsleeve`],[`Sweater & Hoodie`,`cat-hoodie`],[`Áo thêu`,`cat-embroidered`],[`Phụ kiện`,`cat-accessories`]];function a(n=``){return`<nav class="store-chips store-shop-categories" aria-label="Danh mục sản phẩm">${i.map(([r,i])=>{let a=e(i),o=a===n;return`<a class="store-chip${o?` active`:``}" href="${t(a)}"${o?` aria-current="page"`:``}>${t(r)}</a>`}).join(``)}</nav>`}var o=`Tìm thiết kế hợp với câu chuyện của hai bạn.`;function s(e,t){return t?e.filter(e=>!(t.category&&e.category!==t.category||t.categories&&!t.categories.includes(e.category)||t.nameIncludes&&!e.name.toLowerCase().includes(t.nameIncludes))):e}function c(e){return e.sale?`Sản phẩm đang ưu đãi`:e.category?r[e.category]||`Sản phẩm`:e.heading||`Tất cả sản phẩm`}function l(e=[],r={}){let i=c(r),o=r.intro||`Tìm thiết kế hợp với câu chuyện của hai bạn.`,s=r.sort||`default`;return`
    <div class="store-page store-shop-page" data-ssr-page="shop">
      <div class="store-page-heading">
        <span class="store-eyebrow store-eyebrow-light">Bộ sưu tập HighXPrint</span>
        <h1>${t(i)}</h1>
        <p>${t(o)}</p>
      </div>
      ${a(r.path)}
      <div class="store-shop-toolbar">
        <span>${e.length} sản phẩm</span>
        <label>
          <span class="sr-only">Sắp xếp sản phẩm</span>
          <select id="sort-select">
            <option value="default"${s==="default"?` selected`:``}>Mặc định</option>
            <option value="price-asc"${s===`price-asc`?` selected`:``}>Giá tăng dần</option>
            <option value="price-desc"${s===`price-desc`?` selected`:``}>Giá giảm dần</option>
          </select>
        </label>
      </div>
      <div class="store-product-grid" id="shop-grid">
        ${e.length?e.map((e,t)=>n(e,!1,{priority:t<2})).join(``):`<p class="store-empty">Chưa có sản phẩm trong danh mục này.</p>`}
      </div>
    </div>`}export{c as a,l as i,s as n,a as r,o as t};