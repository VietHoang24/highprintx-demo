import{d as e,f as t,i as n,r,t as i}from"./constants-FT6qEUj7.js";import{i as a,n as o}from"./escape-Cff9jkNl.js";function s(){let s=e(i.about,1200),c=t(i.about,[480,768,960,1200]);return`
    <article class="content-page container" data-ssr-page="about">
      <h1>Về HighXPrint</h1>
      <img src="${s}" ${c?`srcset="${c}"`:``} sizes="(max-width: 899px) 100vw, 800px" alt="HighXPrint – thương hiệu áo đôi và áo thun cặp đôi tại Cần Thơ" loading="eager" decoding="async" fetchpriority="high" width="1200" height="630" style="margin-bottom:24px;width:100%;max-height:460px;object-fit:cover;border-radius:22px" onerror="this.style.display='none'">

      <p><strong>HighXPrint</strong> là thương hiệu áo đôi, áo thun cặp đôi và quà tặng tình yêu dành cho những người muốn lưu giữ câu chuyện theo cách riêng. Chúng tôi tập trung vào thiết kế dễ mặc, form unisex và trải nghiệm mua sắm thuận tiện trên cả điện thoại lẫn máy tính.</p>
      <p>Mỗi sản phẩm HighXPrint hướng đến sự đồng điệu vừa đủ: hai bạn có thể mặc cùng nhau nhưng vẫn giữ được cá tính riêng.</p>

      <h2 style="margin-top:32px">Thông tin doanh nghiệp</h2>
      <div class="company-details">
        <div><strong>Tên công ty:</strong><br>${o(r.legalName)}</div>
        <div><strong>Mã số doanh nghiệp/MST:</strong><br>${o(r.taxId)}</div>
        ${r.representative?`<div><strong>Người đại diện theo pháp luật:</strong><br>${o(r.representative)}</div>`:``}
        <div><strong>Giấy phép kinh doanh:</strong><br>${o(r.license)}</div>
        <div><strong>Điện thoại:</strong><br><a href="${a(n.hotlineTel)}">${o(n.hotline)}</a></div>
        <div><strong>Email:</strong><br><a href="${a(n.emailMailto)}">${o(n.email)}</a></div>
        <div style="grid-column:1/-1"><strong>Địa chỉ trụ sở chính:</strong><br>${o(r.headquarters)}</div>
        <div style="grid-column:1/-1"><strong>Chi nhánh TP.HCM:</strong><br>${o(r.branchHcm)}</div>
      </div>

      <p>Bạn có thể liên hệ HighXPrint để được tư vấn về sản phẩm, kích cỡ áo, đơn hàng và các chương trình dành cho thành viên.</p>
    </article>`}function c(){let e=document.getElementById(`page-content`);e&&(e.querySelector(`[data-ssr-page="about"]`)||(e.innerHTML=s()))}export{c as renderAbout};