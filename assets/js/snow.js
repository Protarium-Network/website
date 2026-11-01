(function(){
  if(matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var c = document.getElementById('snow'), g = c.getContext('2d'), W = 0, H = 0, flakes = [], raf;
  function make(randomY){
    return {x:Math.random()*W, y:randomY?Math.random()*H:-5, r:Math.random()*2+1, v:Math.random()*0.8+0.4, p:Math.random()*6.28, a:Math.random()*0.5+0.35};
  }
  function resize(){
    W = c.width = window.innerWidth; H = c.height = window.innerHeight;
    var n = Math.max(30, Math.min(70, Math.round(W/22)));
    while(flakes.length < n) flakes.push(make(true));
    flakes.length = n;
  }
  function draw(){
    g.clearRect(0, 0, W, H);
    for(var i=0; i<flakes.length; i++){
      var f = flakes[i];
      f.y += f.v; f.p += 0.015; f.x += Math.sin(f.p)*0.4;
      if(f.y > H+5 || f.x < -5 || f.x > W+5){ flakes[i] = make(false); continue; }
      g.fillStyle = 'rgba(255,255,255,'+f.a+')';
      g.beginPath(); g.arc(f.x, f.y, f.r, 0, 6.283); g.fill();
    }
    raf = requestAnimationFrame(draw);
  }
  resize();
  window.addEventListener('resize', resize);
  document.addEventListener('visibilitychange', function(){
    if(document.hidden) cancelAnimationFrame(raf); else raf = requestAnimationFrame(draw);
  });
  raf = requestAnimationFrame(draw);
})();