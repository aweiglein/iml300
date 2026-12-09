// Glitter room: dust that scatters and lights up around the cursor, like a UV torch. Runs on every page.
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const cv=document.createElement('canvas');cv.className='glitter';cv.setAttribute('aria-hidden','true');document.body.prepend(cv);
const g=cv.getContext('2d'),pal=['#8ff0dd','#ff7ad9','#fff0a0','#c3b5ff','#ffffff'];
let W,H,dust=[],fx=[],px=0,py=0,lx=0,ly=0,seen=-1e9,tx0=-99,ty0=-99;
const star=(x,y,r,a=0)=>{g.beginPath();for(let i=0;i<8;i++){const t=a+i*Math.PI/4,d=i%2?r*.25:r;g.lineTo(x+Math.cos(t)*d,y+Math.sin(t)*d)}g.fill()};
const fit=()=>{
  const d=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;cv.width=W*d;cv.height=H*d;g.setTransform(d,0,0,d,0,0);
  dust=Array.from({length:Math.min(1300,W*H/1500|0)},()=>{const x=Math.random()*W,y=Math.random()*H;return{x,y,hx:x,hy:y,r:Math.random()**3*2.4+.6,p:Math.random()*6.3,s:.6+Math.random()*1.6,c:pal[Math.random()*5|0]}});
};
fit();addEventListener('resize',fit);lx=innerWidth*.5;ly=innerHeight*.4;
const spawn=(x,y,n,v,up)=>{for(let i=0;i<n&&fx.length<220;i++){const a=Math.random()*6.3,s=Math.random()*v+.4;fx.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-up,r:Math.random()*6+3,a:Math.random()*3,life:1,c:pal[Math.random()*5|0]})}};
const frame=now=>{
  const idle=now-seen>3000,tx=idle?W*(.5+.38*Math.sin(now/2300)):px,ty=idle?H*(.42+.3*Math.sin(now/1700+1)):py;
  lx+=(tx-lx)*.14;ly+=(ty-ly)*.14;
  g.clearRect(0,0,W,H);g.globalCompositeOperation='lighter';
  const pool=g.createRadialGradient(lx,ly,0,lx,ly,270);pool.addColorStop(0,'rgba(143,240,221,.2)');pool.addColorStop(.5,'rgba(110,80,255,.09)');pool.addColorStop(1,'rgba(0,0,0,0)');
  g.globalAlpha=1;g.fillStyle=pool;g.fillRect(lx-270,ly-270,540,540);
  for(const s of dust){
    const dx=s.x-lx,dy=s.y-ly,d=Math.hypot(dx,dy)||1,near=Math.max(0,1-d/260);
    if(d<150){const f=(150-d)/150*2.4;s.x+=dx/d*f;s.y+=dy/d*f}
    s.x+=(s.hx-s.x)*.06;s.y+=(s.hy-s.y)*.06;
    const tw=.5+.5*Math.sin(now/1000*s.s+s.p);
    g.globalAlpha=Math.min(.12+.2*tw+near*.9*tw,1);g.fillStyle=s.c;
    near>.3&&s.r>1.3?star(s.x,s.y,s.r*2.6,s.p):g.fillRect(s.x,s.y,s.r,s.r);
  }
  fx=fx.filter(f=>f.life>0);
  for(const f of fx){f.x+=f.vx;f.y+=f.vy;f.vx*=.96;f.vy=f.vy*.96+.12;f.a+=.08;f.life-=.017;g.globalAlpha=Math.max(f.life,0);g.fillStyle=f.c;star(f.x,f.y,f.r*(.4+f.life*.6),f.a)}
  g.globalAlpha=1;g.globalCompositeOperation='source-over';
  const name=document.querySelector('.name');
  if(name){const r=name.getBoundingClientRect();if(r.bottom>0){name.style.setProperty('--rx',lx-r.left+'px');name.style.setProperty('--ry',ly-r.top+'px')}}
};
const loop=t=>{frame(t);if(!calm)requestAnimationFrame(loop)};requestAnimationFrame(loop);
if(!calm){
  addEventListener('pointermove',e=>{px=e.clientX;py=e.clientY;seen=performance.now();if(Math.hypot(px-tx0,py-ty0)>24){tx0=px;ty0=py;spawn(px,py,1,1.2,.3)}});
  addEventListener('pointerdown',e=>spawn(e.clientX,e.clientY,28,6,1.5));
}

// Paper sheen: folders and cards catch a pastel highlight that follows the cursor.
addEventListener('pointermove',e=>{const f=e.target.closest&&e.target.closest('.folder,.project-card,.gallery-card');if(!f)return;const r=f.getBoundingClientRect();f.style.setProperty('--x',e.clientX-r.left+'px');f.style.setProperty('--y',e.clientY-r.top+'px')});

// Keep only one navigation dropdown expanded at a time.
const navMenus=[...document.querySelectorAll('.top-nav details')];
navMenus.forEach(menu=>menu.addEventListener('toggle',()=>{
  if(menu.open)navMenus.forEach(other=>{if(other!==menu)other.open=false});
}));
