import{r as e}from"./rolldown-runtime-XKyaHtl9.js";import{n as t,t as n}from"./jsx-runtime-C3cWAN_r.js";import{o as r}from"./chunk-OB3PAWPO-D-GhAAH0.js";import{r as i,t as a}from"./dist-CDTTUfah.js";import{r as o}from"./ecardImageService-DFhZgRpK.js";import{n as s,t as c}from"./useEcards-BgQL0X8F.js";var l=e(t(),1),u=n(),d=()=>{let{uuid:e}=r(),t=(0,l.useRef)(null),n=(0,l.useRef)(null),i=(0,l.useRef)(null),a=(0,l.useRef)(null),[o,c]=(0,l.useState)([{text:`HELLO BABY`,duration:3e3},{text:`HAPPY ANNIVERSARY`,duration:3e3},{text:`01.07.2024`,duration:3e3},{text:`ANH PHONG ❤️ THAO NGUYEN NHIU NHIU NHIU NHIU NHIU NHIU`,duration:3e3}]),[d,f]=(0,l.useState)([`MÃI MÃI BÊN NHAU`,`ANH YÊU EM`]);return(0,l.useEffect)(()=>{(async()=>{if(e)try{let t=await s(e);if(t&&t.love_letters){let e=t.love_letters.split(`
`).map(e=>e.trim()),n=e.slice(0,4).map(e=>({text:e,duration:3e3}));c(n);let r=e.slice(4,6);f(r)}}catch(e){console.error(`Failed to fetch ecard data for HeartText:`,e)}})()},[e]),(0,l.useEffect)(()=>{let e=`#fabbed`,r=.55;document.documentElement.style.setProperty(`--heart-scale`,`0.55`),document.documentElement.style.setProperty(`--heart-beat-scale`,`0.44000000000000006`);let s=t.current,c=s?.getContext(`2d`),l=i.current,u=l?.getContext(`2d`),d=n.current;if(!s||!c||!l||!u||!d)return;let f,p=-1;s.width=window.innerWidth,s.height=window.innerHeight,l.width=window.innerWidth,l.height=window.innerHeight;let m=Math.floor(s.width/16),h=[];for(let e=0;e<m;e++)h[e]=1-Math.floor(Math.random()*100);let g,_=!1,v=(function(){function e(e,t){this.x=e===void 0?0:e,this.y=t===void 0?0:t}return e.prototype.clone=function(){return new e(this.x,this.y)},e.prototype.length=function(e){return e===void 0?Math.sqrt(this.x*this.x+this.y*this.y):(this.normalize(),this.x*=e,this.y*=e,this)},e.prototype.normalize=function(){let e=this.length();return this.x/=e,this.y/=e,this},e})();function y(e){let t={x1:160,y1:130,y2:50,y3:20,y4:10,yOffset:25};return new v(t.x1*r*Math.sin(e)**3,t.y1*r*Math.cos(e)-t.y2*r*Math.cos(2*e)-t.y3*r*Math.cos(3*e)-t.y4*r*Math.cos(4*e)+t.yOffset)}function b(e){let t=e.canvas.width/2,n=e.canvas.height/2;e.beginPath();let r=-Math.PI,i=y(r);for(e.moveTo(t+i.x,n-i.y);r<Math.PI;)r+=.01,i=y(r),e.lineTo(t+i.x,n-i.y);e.closePath()}function x(){if(c){c.fillStyle=`rgba(0, 0, 0, 0.05)`,c.fillRect(0,0,s.width,s.height),c.font=`16px monospace`,_&&b(c);for(let e=0;e<m;e++){let t=`miss you so much`.charAt(Math.floor(Math.random()*16)),n=e*16,r=h[e]*16;_&&c.isPointInPath(n,r)?c.fillStyle=`#000000`:c.fillStyle=`#aba6aa`,c.fillText(t,n,r),h[e]*16>s.height&&Math.random()>.975&&(h[e]=1-Math.floor(Math.random()*100)),h[e]++}}}let S=function(e,t,n,r){this.targetX=e,this.targetY=t,r?(this.x=Math.random()*l.width,this.y=Math.random()*l.height):(this.x=l.width/2,this.y=l.height/2),this.vx=0,this.vy=0,this.color=n,this.radius=.5,this.friction=.55,this.ease=.03};S.prototype.update=function(){let e=this.targetX-this.x,t=this.targetY-this.y;Math.sqrt(e*e+t*t)<.1?(this.x=this.targetX,this.y=this.targetY,this.vx=0,this.vy=0):(this.vx+=e*this.ease,this.vy+=t*this.ease,this.vx*=this.friction,this.vy*=this.friction,this.x+=this.vx,this.y+=this.vy)},S.prototype.draw=function(e){e.fillStyle=this.color,e.fillRect(Math.round(this.x),Math.round(this.y),1,1)};let C=[],w;function T(){if(u){u.clearRect(0,0,l.width,l.height);for(let e=0;e<C.length;e++)C[e].update(),C[e].draw(u);w=requestAnimationFrame(T)}}function E(t,n=!1){if(!u)return;u.clearRect(0,0,l.width,l.height);let r=Math.min(l.width/17,40);u.font=`bold ${r}px Geologica`,u.fillStyle=e,u.textAlign=`center`,u.textBaseline=`middle`;let i=l.width*.9,a=t.split(` `),o=[],s=a[0]||``;if(a.length>1)for(let e=1;e<a.length;e++){let t=s+` `+a[e];u.measureText(t).width>i&&e>0?(o.push(s),s=a[e]):s=t}o.push(s);let c=r*1.1,d=(o.length-1)*c,f=l.height/2-d/2;for(let e=0;e<o.length;e++)u.fillText(o[e],l.width/2,f+e*c);let p=u.getImageData(0,0,l.width,l.height);u.clearRect(0,0,l.width,l.height);let m=[];for(let t=0;t<p.height;t+=1)for(let n=0;n<p.width;n+=1)p.data[(t*p.width+n)*4+3]>128&&m.push({x:n,y:t,color:e});for(let e=m.length-1;e>0;e--){let t=Math.floor(Math.random()*(e+1));[m[e],m[t]]=[m[t],m[e]]}let h=Math.max(C.length,m.length);for(let e=0;e<h;e++){let t=m[e],r=C[e];t?r?(r.targetX=t.x,r.targetY=t.y):(r=new S(t.x,t.y,t.color,n),C.push(r)):r&&(r.targetY=l.height+20)}}function D(){w&&cancelAnimationFrame(w),T();let e=500,t=0;return o.forEach(({text:t,duration:n},r)=>{setTimeout(()=>{p=r,E(t,r===0)},e),e+=n}),t=e,setTimeout(()=>{for(let e of C)e.targetY=l.height+20},t),setTimeout(()=>{w&&cancelAnimationFrame(w),u.clearRect(0,0,l.width,l.height)},t+2e3),t}function O(){g=setInterval(x,33)}function k(){let e=a.current,r=n.current,i=t.current;e&&r&&i&&(clearInterval(g),i.style.opacity=`0.3`,i.style.transition=`opacity 2s ease-out`,_=!0,x(),r.style.display=`block`,M(r),e.style.display=`flex`,setTimeout(()=>{e&&(e.style.opacity=`1`)},500),e.querySelectorAll(`.wish`).forEach((e,t)=>{setTimeout(()=>{e.style.opacity=`1`},1500*(t+1))}))}let A=()=>{s.width=window.innerWidth,s.height=window.innerHeight,l.width=window.innerWidth,l.height=window.innerHeight,clearTimeout(f),f=setTimeout(()=>{if(p>-1&&p<o.length){let e=o[p].text;E(e,!1)}},250)};window.addEventListener(`resize`,A),O();let j=D();setTimeout(k,j);function M(e){var t={particles:{length:1500,duration:2,velocity:135,effect:-.35,size:14}};(function(){for(var e=0,t=[`ms`,`moz`,`webkit`,`o`],n=0;n<t.length&&!window.requestAnimationFrame;++n)window.requestAnimationFrame=window[t[n]+`RequestAnimationFrame`],window.cancelAnimationFrame=window[t[n]+`CancelAnimationFrame`]||window[t[n]+`CancelRequestAnimationFrame`];window.requestAnimationFrame||(window.requestAnimationFrame=function(t){var n=new Date().getTime(),r=Math.max(0,16-(n-e)),i=window.setTimeout(function(){t(n+r)},r);return e=n+r,i}),window.cancelAnimationFrame||(window.cancelAnimationFrame=function(e){clearTimeout(e)})})();var n=(function(){function e(){this.position=new v,this.velocity=new v,this.acceleration=new v,this.age=0}return e.prototype.initialize=function(e,n,r,i){this.position.x=e,this.position.y=n,this.velocity.x=r,this.velocity.y=i,this.acceleration.x=r*t.particles.effect,this.acceleration.y=i*t.particles.effect,this.age=0},e.prototype.update=function(e){this.position.x+=this.velocity.x*e,this.position.y+=this.velocity.y*e,this.velocity.x+=this.acceleration.x*e,this.velocity.y+=this.acceleration.y*e,this.age+=e},e.prototype.draw=function(e,n){function r(e){return--e*e*e+1}var i=n.width*r(this.age/t.particles.duration);e.globalAlpha=1-this.age/t.particles.duration,e.drawImage(n,this.position.x-i/2,this.position.y-i/2,i,i)},e})(),i=(function(){var e,r=0,i=0,a=t.particles.duration;function o(t){e=Array(t);for(var r=0;r<e.length;r++)e[r]=new n}return o.prototype.add=function(t,n,a,o){e[i].initialize(t,n,a,o),i++,i==e.length&&(i=0),r==i&&r++,r==e.length&&(r=0)},o.prototype.update=function(t){var n;if(r<i)for(n=r;n<i;n++)e[n].update(t);if(i<r){for(n=r;n<e.length;n++)e[n].update(t);for(n=0;n<i;n++)e[n].update(t)}for(;e[r].age>=a&&r!=i;)r++,r==e.length&&(r=0)},o.prototype.draw=function(t,n){var a;if(r<i)for(a=r;a<i;a++)e[a].draw(t,n);if(i<r){for(a=r;a<e.length;a++)e[a].draw(t,n);for(a=0;a<i;a++)e[a].draw(t,n)}},o})();(function(e){var n=e.getContext(`2d`),a=new i(t.particles.length),o=t.particles.length/t.particles.duration,s,c=(function(){var e=document.createElement(`canvas`),n=e.getContext(`2d`);if(!n)return new Image;e.width=t.particles.size,e.height=t.particles.size;function i(e){var n=y(e);return n.x=t.particles.size/3+n.x*t.particles.size/(550*r),n.y=t.particles.size/3-n.y*t.particles.size/(550*r),n}n.beginPath();var a=-Math.PI,o=i(a);for(n.moveTo(o.x,o.y);a<Math.PI;)a+=.01,o=i(a),n.lineTo(o.x,o.y);n.closePath(),n.fillStyle=`#ea80b0`,n.fill();var s=new Image;return s.src=e.toDataURL(),s})();function l(){requestAnimationFrame(l);var r=new Date().getTime()/1e3,i=r-(s||r);if(s=r,n){n.clearRect(0,0,e.width,e.height);for(var u=o*i,d=0;d<u;d++){var f=y(Math.PI-2*Math.PI*Math.random()),p=f.clone().length(t.particles.velocity);a.add(e.width/2+f.x,e.height/2-f.y,p.x,-p.y)}a.update(i),a.draw(n,c)}}function u(){n&&(e.width=e.clientWidth,e.height=e.clientHeight)}window.addEventListener(`resize`,u),setTimeout(function(){u(),l()},10)})(e)}return()=>{window.removeEventListener(`resize`,A),clearInterval(g),w&&cancelAnimationFrame(w)}},[o]),(0,u.jsxs)(u.Fragment,{children:[(0,u.jsx)(`style`,{children:`
        body, html {
          margin: 0;
          padding: 0;
          height: 100%;
          overflow: hidden;
          background: #000;
          font-family: 'Courier New', Courier, monospace;
        }
        #matrix-canvas {
          display: block;
          position: absolute;
          top: 0;
          left: 0;
          z-index: 1;
          transition: opacity 2s ease-out;
        }
        .content {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          z-index: 3;
          color: #f0f0f0;
          text-align: center;
          display: none;
          flex-direction: column;
          align-items: center;
          opacity: 0;
          transition: opacity 2s ease-in;
        }
        .heart {
          font-size: 100px;
          animation: pulse 1.5s infinite;
        }
        @keyframes pulse {
          0% { transform: scale(1); }
          50% { transform: scale(1.1); }
          100% { transform: scale(1); }
        }
        .wishes {
          margin-top: 20px;
          font-size: 24px;
          color: #f0f0f0;
        }
        .wish {
          opacity: 0;
          transition: opacity 1s ease-in-out;
        }
        #text-particle-canvas {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          z-index: 4;
          pointer-events: none;
          image-rendering: -moz-crisp-edges;
          image-rendering: -webkit-crisp-edges;
          image-rendering: pixelated;
          image-rendering: crisp-edges;
        }
        #pinkboard {
          position: absolute;
          width: 150%;
          height: 150%;
          top: -25%;
          left: -25%;
          z-index: 2;
          display: none;
          animation: heart-anim 1.5s ease infinite;
        }
        @keyframes heart-anim {
          0% { transform: scale(var(--heart-scale, 0.7)); }
          30% { transform: scale(var(--heart-beat-scale, 0.56)); }
          100% { transform: scale(var(--heart-scale, 0.7)); }
        }
      `}),(0,u.jsx)(`canvas`,{ref:t,id:`matrix-canvas`}),(0,u.jsx)(`canvas`,{ref:n,id:`pinkboard`}),(0,u.jsx)(`canvas`,{ref:i,id:`text-particle-canvas`}),(0,u.jsx)(`div`,{ref:a,className:`content`,id:`content`,children:(0,u.jsx)(`div`,{className:`wishes`,children:d.map((e,t)=>(0,u.jsx)(`p`,{className:`wish`,style:{fontSize:t===0?`15px`:`12px`,fontFamily:`Geologica`},children:e},t))})})]})},f=({messages:e=[]})=>{let{uuid:t}=r(),{fetchEcardPreloadData:n}=c(),[s,f]=(0,l.useState)(!1),[p,m]=(0,l.useState)(``),[h,g]=(0,l.useState)(!1),[_,v]=(0,l.useState)(!1),[y,b]=(0,l.useState)(null),[x,S]=(0,l.useState)(e),{verifyPin:C}=o();(0,l.useEffect)(()=>{(async()=>{t&&/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(t)?(b(!0),g(!1)):(i.error(`URL không hợp lệ.`),b(!1),g(!1))})()},[t]);let w=async()=>{if(!(x.length>0||!t))try{let e=await n(t);if(!e?.data)return;let{data:r}=e,i=r.letterData?.love_letters,a=(Array.isArray(i)?i.join(`
`):typeof i==`string`?i:``).split(`
`).map(e=>e.trim()).filter(e=>e.length>0),o=(r.albumData||[]).map(e=>e.image_url?.trim()).filter(e=>!!e&&e.length>0),s=[...a,...o];S(s)}catch(e){console.error(`Error fetching messages:`,e)}},T=async()=>{if(!p||p.length!==4)i.error(`Vui lòng nhập đầy đủ 4 chữ số PIN.`);else if(!t)i.error(`URL không hợp lệ.`);else{v(!0);try{await C(t,p)?(i.success(`Xác thực thành công!`),f(!0),w()):(i.error(`Mã PIN không đúng. Vui lòng thử lại.`),m(``))}catch(e){console.error(`Pin verification error:`,e),i.error(`Đã xảy ra lỗi khi xác thực. Vui lòng thử lại.`)}finally{v(!1)}}},E=e=>{/^\d{0,4}$/.test(e)&&m(e)};return y===!1?(0,u.jsx)(`div`,{className:`min-h-screen flex items-center justify-center bg-[#FFF9F5] px-4`,children:(0,u.jsxs)(`div`,{className:`w-full max-w-md bg-white rounded-xl shadow-lg p-8 text-center`,children:[(0,u.jsx)(`h1`,{className:`text-2xl font-bold text-red-600 mb-4`,children:`Lỗi`}),(0,u.jsx)(`p`,{className:`text-gray-600 mb-6`,children:`URL không hợp lệ hoặc e-card không tồn tại.`}),(0,u.jsx)(`button`,{onClick:()=>window.history.back(),className:`bg-gray-500 text-white font-bold py-2 px-4 rounded-md hover:bg-gray-600 transition`,children:`Quay lại`})]})}):y===null||h?(0,u.jsx)(`div`,{className:`min-h-screen flex items-center justify-center bg-[#FFF9F5] px-4`,children:(0,u.jsx)(`div`,{className:`animate-spin rounded-full h-12 w-12 border-b-2 border-[#A33149]`})}):s?(0,u.jsx)(d,{}):(0,u.jsxs)(u.Fragment,{children:[(0,u.jsx)(a,{position:`top-center`}),(0,u.jsx)(`div`,{className:`min-h-screen flex items-center justify-center bg-[#FFF9F5] px-4`,children:(0,u.jsxs)(`div`,{className:`w-full max-w-md bg-white rounded-xl shadow-lg p-8`,children:[(0,u.jsx)(`h1`,{className:`text-2xl font-bold text-center text-[#A33149] mb-6`,children:`Nhập mã PIN`}),(0,u.jsx)(`p`,{className:`text-center text-gray-600 mb-6`,children:`Vui lòng nhập mã PIN để xem nội dung đặc biệt này.`}),(0,u.jsx)(`div`,{className:`mb-6`,children:(0,u.jsx)(`input`,{type:`password`,value:p,onChange:e=>E(e.target.value),className:`w-full border border-gray-300 rounded-md px-4 py-3 text-center text-2xl tracking-widest focus:outline-none focus:ring-2 focus:ring-[#A33149]`,placeholder:`0000`,maxLength:4,disabled:_,autoComplete:`off`})}),(0,u.jsx)(`button`,{onClick:T,disabled:_||p.length!==4,className:`w-full font-bold py-3 rounded-md transition ${_||p.length!==4?`bg-gray-400 text-gray-600 cursor-not-allowed`:`bg-[#A33149] text-white hover:bg-[#8c263b]`}`,children:_?`Đang xác thực...`:`Xác thực`}),(0,u.jsx)(`div`,{className:`mt-4 text-center`,children:(0,u.jsx)(`p`,{className:`text-sm text-gray-500`,children:`Nhập 4 chữ số PIN để tiếp tục`})})]})})]})};export{f as default};