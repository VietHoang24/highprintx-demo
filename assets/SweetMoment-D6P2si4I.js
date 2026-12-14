import{r as e}from"./rolldown-runtime-XKyaHtl9.js";/* empty css               */import{n as t,t as n}from"./jsx-runtime-C3cWAN_r.js";import{o as r}from"./chunk-OB3PAWPO-D-GhAAH0.js";import{t as i}from"./dist-CDTTUfah.js";import{r as a,t as o}from"./ecardImageService-DFhZgRpK.js";import{t as s}from"./uploadService-DKIGHTdS.js";import{t as c}from"./PinInput-r_6VyQUV.js";import{n as l,t as u}from"./effect-cards-C8oJpgeK.js";import{t as d}from"./modules-DXzZVwTY.js";var f=e(t(),1),p=n(),m=[`-rotate-[4deg]`,`rotate-[4deg]`,`-rotate-[2deg]`],h=new Audio(`/sounds/flipping_sound.mp3`),g=()=>{let[e,t]=(0,f.useState)(0),[n,g]=(0,f.useState)(`loading`),[_,v]=(0,f.useState)([]),y=r().uuid,{hasPin:b}=a();(0,f.useEffect)(()=>{(async()=>{if(!y)g(`main`);else try{let e=await o(y);v(e),await b(y)?g(`pin`):g(`main`)}catch(e){console.error(`Error fetching data:`,e),g(`main`)}})()},[y,b]);let x=()=>{g(`main`)};return(0,p.jsx)(p.Fragment,{children:(()=>{switch(n){case`loading`:return(0,p.jsx)(`div`,{className:`min-h-screen flex items-center justify-center bg-pink-100 `,children:(0,p.jsx)(`div`,{className:`animate-spin rounded-full h-12 w-12 border-b-2 border-pink-600`})});case`pin`:return(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(i,{position:`top-center`,reverseOrder:!1}),(0,p.jsx)(c,{ecardId:y||``,onSuccess:x})]});case`main`:return(0,p.jsxs)(`div`,{className:`min-h-screen bg-pink-100 flex flex-col items-center justify-center p-4 pt-10`,children:[(0,p.jsx)(`h1`,{className:`text-3xl font-bold text-pink-600 mb-6`,children:`Nhìn lại kỉ niệm...`}),_.length===0?(0,p.jsx)(`div`,{className:`text-center text-gray-500 mt-10`,children:(0,p.jsx)(`p`,{children:`Chưa có ảnh nào được thêm vào`})}):(0,p.jsxs)(`div`,{className:`w-[340px] h-[520px] sm:h-[580px] mx-auto mt-10`,children:[(0,p.jsx)(u,{effect:`cards`,grabCursor:!0,modules:[d],className:`mySwiper rounded-2xl overflow-visible`,onSlideChange:e=>{t(e.activeIndex);try{h.currentTime=0,h.play()}catch(e){console.warn(`Không phát được âm thanh:`,e)}},children:_.map((e,t)=>(0,p.jsx)(l,{className:`relative ${m[(t%m.length+Math.floor(Math.random()*3))%m.length]}`,children:(0,p.jsxs)(`div`,{className:`bg-white w-[300px] h-[400px] rounded-md shadow-md flex flex-col items-center justify-start p-3`,children:[(0,p.jsx)(`div`,{className:`w-full h-[90%] rounded-sm overflow-hidden bg-gray-200`,children:(0,p.jsx)(`img`,{src:s(e.image_url),alt:`photo-${t}`,className:`w-full h-full object-cover`})}),(0,p.jsx)(`div`,{className:`h-[15%] w-full flex items-center justify-end`,children:(0,p.jsx)(`p`,{className:`text-sm sm:text-base text-gray-700 italic text-right w-full`,style:{fontFamily:`Pacifico`,fontStyle:`normal`},title:e.caption,children:e.caption||`Kỷ niệm đẹp`})})]})},e.id))}),(0,p.jsx)(`style`,{jsx:!0,children:`
                  .swiper-slide {
                    border-radius: 16px !important;
                    background-color: transparent !important;
                    overflow: visible !important;
                    box-shadow: none !important;
                    filter: none !important;
                  }

                  .swiper-slide::before {
                    content: none !important;
                  }

                  /* Xoá hoàn toàn bóng đổ Swiper tự thêm */
                  .swiper-slide-shadow,
                  .swiper-slide-shadow-left,
                  .swiper-slide-shadow-right,
                  .swiper-slide-shadow-top,
                  .swiper-slide-shadow-bottom {
                    display: none !important;
                  }
                `})]})]})}})()})};export{g as default};