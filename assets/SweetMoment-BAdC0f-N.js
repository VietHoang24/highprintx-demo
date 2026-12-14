import{r as e}from"./rolldown-runtime-XKyaHtl9.js";/* empty css               */import{n as t,t as n}from"./jsx-runtime-C3cWAN_r.js";import{t as r}from"./dist-CDTTUfah.js";import{r as i,t as a}from"./ecardImageService-DFhZgRpK.js";import{t as o}from"./uploadService-DKIGHTdS.js";import{t as s}from"./PinInput-r_6VyQUV.js";import{n as c,t as l}from"./effect-cards-C8oJpgeK.js";import{t as u}from"./modules-DXzZVwTY.js";var d=e(t(),1),f=n(),p=[`-rotate-[4deg]`,`rotate-[4deg]`,`-rotate-[2deg]`],m=new Audio(`/sounds/flipping_sound.mp3`),h=()=>{let[e,t]=(0,d.useState)(0),[n,h]=(0,d.useState)(`loading`),[g,_]=(0,d.useState)(null),[v,y]=(0,d.useState)([]),b=`ef05414d-6f12-4300-93e7-4eb995ac3b5f`,{getDecryptedPin:x,hasPin:S}=i();(0,d.useEffect)(()=>{(async()=>{try{let e=await a(b);if(y(e),await S(b)){let e=await x(b);_(e),h(`pin`)}else h(`main`)}catch(e){console.error(`Error fetching data:`,e),h(`main`)}})()},[b,S,x]);let C=()=>{h(`main`)};return(0,f.jsx)(f.Fragment,{children:(()=>{switch(n){case`loading`:return(0,f.jsx)(`div`,{className:`min-h-screen flex items-center justify-center bg-pink-100 `,children:(0,f.jsx)(`div`,{className:`animate-spin rounded-full h-12 w-12 border-b-2 border-pink-600`})});case`pin`:return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(r,{position:`top-center`,reverseOrder:!1}),(0,f.jsx)(s,{ecardId:b,onSuccess:C,correctPin:g})]});case`main`:return(0,f.jsxs)(`div`,{className:`min-h-screen bg-pink-100 flex flex-col items-center justify-center p-4 pt-10`,children:[(0,f.jsx)(`h1`,{className:`text-3xl font-bold text-pink-600 mb-6`,children:`Nhìn lại kỉ niệm...`}),v.length===0?(0,f.jsx)(`div`,{className:`text-center text-gray-500 mt-10`,children:(0,f.jsx)(`p`,{children:`Chưa có ảnh nào được thêm vào`})}):(0,f.jsxs)(`div`,{className:`w-[340px] h-[520px] sm:h-[580px] mx-auto mt-10`,children:[(0,f.jsx)(l,{effect:`cards`,grabCursor:!0,modules:[u],className:`mySwiper rounded-2xl overflow-visible`,onSlideChange:e=>{t(e.activeIndex);try{m.currentTime=0,m.play()}catch(e){console.warn(`Không phát được âm thanh:`,e)}},children:v.map((e,t)=>(0,f.jsx)(c,{className:`relative ${p[(t%p.length+Math.floor(Math.random()*3))%p.length]}`,children:(0,f.jsxs)(`div`,{className:`bg-white w-[300px] h-[400px] rounded-md shadow-md flex flex-col items-center justify-start p-3`,children:[(0,f.jsx)(`div`,{className:`w-full h-[90%] rounded-sm overflow-hidden bg-gray-200`,children:(0,f.jsx)(`img`,{src:o(e.image_url),alt:`photo-${t}`,className:`w-full h-full object-cover`})}),(0,f.jsx)(`div`,{className:`h-[15%] w-full flex items-center justify-end`,children:(0,f.jsx)(`p`,{className:`text-sm sm:text-base text-gray-700 italic text-right w-full`,style:{fontFamily:`Pacifico`,fontStyle:`normal`},title:e.caption,children:e.caption||`Kỷ niệm đẹp`})})]})},e.id))}),(0,f.jsx)(`style`,{jsx:!0,children:`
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
                `})]})]})}})()})};export{h as default};