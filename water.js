"use strict";
(()=>{
  const c = document.getElementById("water");
  if(!c) return;
  const ctx = c.getContext("2d");
  const open = document.getElementById("opening");
  if(!ctx) return;
  let w = 0, h = 0;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

  function resize(){
    w = Math.max(320, Math.round(c.clientWidth || window.innerWidth));
    h = Math.max(420, Math.round(c.clientHeight || window.innerHeight));
    c.width = w;
    c.height = h;
  }
  resize();
  window.addEventListener("resize", resize);

  function paint(t){
    if(!open || open.hidden){
      requestAnimationFrame(paint);
      return;
    }
    const time = t * 0.00038;
    const top = h * 0.58;
    ctx.clearRect(0, 0, w, h);

    const g = ctx.createLinearGradient(0, top, 0, h);
    g.addColorStop(0, "rgba(92,84,100,.12)");
    g.addColorStop(.28, "rgba(31,28,36,.18)");
    g.addColorStop(1, "rgba(9,9,11,.58)");
    ctx.fillStyle = g;
    ctx.fillRect(0, top, w, h - top);

    for(let i = 0; i < 16; i++){
      const depth = i / 15;
      const y = top + 20 + depth * (h - top - 26) + Math.sin(time * 1.6 + i * 0.55) * 1.6;
      const amp = 1.4 + depth * 3.2;
      const phase = time * (1.2 + depth * 0.9) + i * 0.5;

      ctx.beginPath();
      for(let x = -20; x <= w + 20; x += 8){
        const wave = Math.sin(x * 0.010 + phase) * amp + Math.sin(x * 0.022 - phase * 1.3) * (amp * 0.35);
        if(x === -20) ctx.moveTo(x, y + wave);
        else ctx.lineTo(x, y + wave);
      }
      ctx.strokeStyle = `rgba(181,176,188,${0.035 + depth * 0.03})`;
      ctx.lineWidth = 0.8 + depth * 0.5;
      ctx.stroke();

      if(i < 10){
        ctx.beginPath();
        for(let x = -20; x <= w + 20; x += 14){
          const wave = Math.sin(x * 0.012 + phase * 1.08) * (amp * 0.55);
          if(x === -20) ctx.moveTo(x, y + 6 + wave);
          else ctx.lineTo(x, y + 6 + wave);
        }
        ctx.strokeStyle = `rgba(228,223,232,${0.012 + depth * 0.014})`;
        ctx.lineWidth = 0.45;
        ctx.stroke();
      }
    }

    if(!reduced) requestAnimationFrame(paint);
  }

  requestAnimationFrame(paint);
})();
