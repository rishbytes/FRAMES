const themes=[
 {id:'garden',name:'Garden',bg:'#e8f2d8',ink:'#47633c',accent:'#87a75b',motif:'✿',label:'GARDEN CLUB'},
 {id:'football',name:'Football',bg:'#e4f1df',ink:'#315e42',accent:'#52966b',motif:'⚽',label:'GAME ON'},
 {id:'sunshine',name:'Sunshine',bg:'#fff1c9',ink:'#765b25',accent:'#e6ae3d',motif:'☼',label:'GOOD DAYS'},
 {id:'ocean',name:'Ocean',bg:'#dceef2',ink:'#31586a',accent:'#69aabd',motif:'≈',label:'GO WITH FLOW'},
 {id:'groovy',name:'Groovy',bg:'#f4e0ed',ink:'#744460',accent:'#ca7da8',motif:'✳',label:'GOOD VIBES'},
 {id:'terra',name:'Terracotta',bg:'#f4e2d8',ink:'#784738',accent:'#c77d5c',motif:'◒',label:'SLOW LIVING'},
 {id:'midnight',name:'Midnight',bg:'#24293c',ink:'#f1e9cb',accent:'#c0ab72',motif:'☾',label:'AFTER HOURS'},
 {id:'citrus',name:'Citrus',bg:'#eef1d0',ink:'#5b632d',accent:'#a7b843',motif:'✳',label:'FRESH PICK'},
 {id:'lavender',name:'Lavender',bg:'#e9e3f4',ink:'#5b4d76',accent:'#9b86c4',motif:'✿',label:'DREAM A LITTLE'},
 {id:'mono',name:'Mono',bg:'#ecece8',ink:'#30322e',accent:'#70736b',motif:'✦',label:'KEEP IT SIMPLE'}
];
const form=document.querySelector('#url-form'),input=document.querySelector('#url-input'),clearBtn=document.querySelector('#clear-btn'),error=document.querySelector('#url-error'),themesEl=document.querySelector('#themes'),preview=document.querySelector('#preview'),ctx=preview.getContext('2d'),empty=document.querySelector('#empty-state'),download=document.querySelector('#download-btn'),caption=document.querySelector('#theme-caption'),holder=document.querySelector('#qr-holder');let selected=themes[0],validUrl='',qrReady=false;
function themeButton(t,i){const b=document.createElement('button');b.type='button';b.className='theme';b.setAttribute('role','radio');b.setAttribute('aria-checked',String(i===0));b.setAttribute('aria-label',t.name+' theme');b.innerHTML=`<span class="swatch" style="background:${t.bg};color:${t.ink}">${t.motif}</span><span class="theme-name">${t.name}</span>`;b.addEventListener('click',()=>{selected=t;document.querySelectorAll('.theme').forEach(x=>x.setAttribute('aria-checked','false'));b.setAttribute('aria-checked','true');if(validUrl)render();else caption.textContent=`${t.name} frame selected`});return b}
themes.forEach((t,i)=>themesEl.append(themeButton(t,i)));
function parseUrl(raw){const s=raw.trim();if(!s)return null;let value=s;if(!/^https?:\/\//i.test(value))value='https://'+value;try{const u=new URL(value);if(!['http:','https:'].includes(u.protocol)||!u.hostname.includes('.')||u.hostname.startsWith('.')||u.hostname.endsWith('.'))return null;return u.href}catch{return null}}
function roundRect(c,x,y,w,h,r){c.beginPath();c.roundRect(x,y,w,h,r)}
function drawFrame(qrImage){const c=ctx,s=800,t=selected;c.clearRect(0,0,s,s);c.fillStyle='#fbfbf8';c.fillRect(0,0,s,s);
// Soft, colorful card frame. QR sits in an untouched white scan zone.
c.fillStyle=t.bg;roundRect(c,34,34,732,732,62);c.fill();
c.save();c.globalAlpha=.28;c.fillStyle=t.accent;c.beginPath();c.arc(710,105,105,0,Math.PI*2);c.fill();c.beginPath();c.arc(83,710,100,0,Math.PI*2);c.fill();c.restore();
c.fillStyle=t.ink;c.font='600 23px "DM Sans", sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(t.label,400,104);
c.fillStyle=t.accent;c.font='54px "DM Sans", sans-serif';c.fillText(t.motif,400,163);
// A generous white quiet zone protects the code from decorative elements.
c.fillStyle='#fff';roundRect(c,112,202,576,500,22);c.fill();
c.fillStyle='#111';c.imageSmoothingEnabled=false;c.drawImage(qrImage,190,237,420,420);
c.fillStyle=t.ink;c.font='500 17px "DM Sans", sans-serif';c.fillText('SCAN TO VISIT',400,679);
c.strokeStyle=t.accent;c.lineWidth=3;c.setLineDash([4,8]);c.beginPath();c.moveTo(252,718);c.lineTo(548,718);c.stroke();c.setLineDash([]);
}
function render(){if(!validUrl||!window.QRCode)return;holder.innerHTML='';new QRCode(holder,{text:validUrl,width:600,height:600,colorDark:'#111111',colorLight:'#ffffff',correctLevel:QRCode.CorrectLevel.H});const qrCanvas=holder.querySelector('canvas');const qrImg=holder.querySelector('img');const source=qrCanvas||qrImg;if(!source){setTimeout(()=>{const el=holder.querySelector('canvas')||holder.querySelector('img');if(el)finishRender(el)},100);return}if(source.tagName==='IMG'&&!source.complete){source.onload=()=>finishRender(source);return}finishRender(source)}
function finishRender(source){drawFrame(source);qrReady=true;empty.hidden=true;download.disabled=false;caption.textContent=`${selected.name} frame · ${new URL(validUrl).hostname}`}
form.addEventListener('submit',e=>{e.preventDefault();const parsed=parseUrl(input.value);if(!parsed){error.textContent='Enter a valid website link to continue.';input.setAttribute('aria-invalid','true');validUrl='';qrReady=false;download.disabled=true;empty.hidden=false;return}error.textContent='';input.removeAttribute('aria-invalid');validUrl=parsed;if(window.QRCode)render();else{error.textContent='QR generator is loading. Try again in a moment.'}});
input.addEventListener('input',()=>{clearBtn.hidden=!input.value;error.textContent='';input.removeAttribute('aria-invalid')});clearBtn.addEventListener('click',()=>{input.value='';input.focus();clearBtn.hidden=true;validUrl='';qrReady=false;download.disabled=true;ctx.clearRect(0,0,800,800);empty.hidden=false;caption.textContent='Pick a frame to make it yours'});
download.addEventListener('click',()=>{if(!qrReady)return;const a=document.createElement('a');a.download=`frame-${selected.id}.png`;a.href=preview.toDataURL('image/png');a.click()});

