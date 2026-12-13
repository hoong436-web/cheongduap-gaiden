'use strict';(()=>{const c=document.getElementById('water'),ctx=c.getContext('2d'),open=document.getElementById('opening');document.querySelectorAll('.brush-title path').forEach((p,i)=>p.style.setProperty('--i',i));if(!ctx)return;let w=0,h=0;const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;function resize(){w=Math.min(1050,Math.max(320,c.clientWidth));h=Math.max(400,Math.round(c.clientHeight*w/Math.max(c.clientWidth,1)));c.width=w;c.height=h}resize();window.addEventListener('resize',resize);function paint(t){if(!open.hidden){const time=t*.00024,top=h*.58;ctx.clearRect(0,0,w,h);const g=ctx.createLinearGradient(0,top,0,h);g.addColorStop(0,'rgba(77,71,81,.12)');g.addColorStop(.35,'rgba(26,24,30,.18)');g.addColorStop(1,'rgba(9,9,11,.55)');ctx.fillStyle=g;ctx.fillRect(0,top,w,h-top);for(let i=0;i<103;i++){const p=i/103,y=top+(h-top)*p*p,amp=1+p*9;for(let j=0;j<12;j++){const r=Math.sin(i*13.73+j*7.21)*.5+.5,x=(j/12)*w+Math.sin(i*1.37+j)*w*.06,span=w*(.025+p*.09)*(.5+r);const wave=Math.sin(i*.4+j*1.2+time*5)*amp*.45;const shine=Math.max(0,1-Math.abs(x-w*.56)/(w*.51));ctx.strokeStyle=`rgba(174,169,182,${(.018+r*.08)*shine*(.65+.35*Math.sin(time*3+i+j))})`;ctx.lineWidth=.35+p*1.15;ctx.beginPath();ctx.moveTo(x-span/2,y+wave);ctx.quadraticCurveTo(x,y+wave+Math.sin(j+i+time)*amp,x+span/2,y+wave*.7);ctx.stroke()}}}if(!reduced)requestAnimationFrame(paint)}requestAnimationFrame(paint)})();

// Align the background silhouette/reflection with the reserved mobile space.
(()=>{
  const opening=document.getElementById('opening'), slot=document.querySelector('.mobile-water-space');
  if(!opening||!slot)return;
  const mobile=matchMedia('(max-width:600px)');
  const align=()=>{
    if(!mobile.matches||opening.hidden||!slot.getClientRects().length)return;
    opening.style.setProperty('--mobile-water-y',`${slot.getBoundingClientRect().top-opening.getBoundingClientRect().top}px`);
  };
  if('ResizeObserver' in window){const observer=new ResizeObserver(align);observer.observe(opening);observer.observe(slot);observer.observe(document.querySelector('.hero-main'));}
  window.addEventListener('resize',align,{passive:true});
  if(mobile.addEventListener)mobile.addEventListener('change',align);
  if(document.fonts)document.fonts.ready.then(align);
  new MutationObserver(align).observe(opening,{attributes:true,attributeFilter:['hidden']});
  align();
})();
