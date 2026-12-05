(function(){
  var canvas = document.getElementById('particles');
  if(!canvas) return;

  var context = canvas.getContext('2d', {alpha:true});
  if(!context) return;

  var flakes = [];
  var width = 0;
  var height = 0;
  var frame = 0;
  var pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
  var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var flakeCount = Math.min(70, Math.max(30, Math.round(window.innerWidth / 22)));

  function createFlake(randomY){
    return {
      x: Math.random() * width,
      y: randomY ? Math.random() * height : -6,
      radius: Math.random() * 1.5 + 0.8,
      speed: Math.random() * 0.55 + 0.3,
      drift: Math.random() * 0.018 + 0.006,
      phase: Math.random() * Math.PI * 2,
      opacity: Math.random() * 0.35 + 0.2
    };
  }

  function resize(){
    pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.round(width * pixelRatio);
    canvas.height = Math.round(height * pixelRatio);
    canvas.style.width = width + 'px';
    canvas.style.height = height + 'px';
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    flakeCount = Math.min(70, Math.max(30, Math.round(width / 22)));
    while(flakes.length < flakeCount) flakes.push(createFlake(true));
    flakes.length = flakeCount;
  }

  function draw(){
    context.clearRect(0, 0, width, height);
    flakes.forEach(function(flake){
      flake.phase += flake.drift;
      flake.y += flake.speed;
      flake.x += Math.sin(flake.phase) * 0.35;

      if(flake.y > height + 6 || flake.x < -6 || flake.x > width + 6){
        Object.assign(flake, createFlake(false));
      }

      context.beginPath();
      context.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
      context.fillStyle = 'rgba(255,255,255,' + flake.opacity + ')';
      context.fill();
    });
    frame = window.requestAnimationFrame(draw);
  }

  resize();
  window.addEventListener('resize', resize, {passive:true});

  if(!reducedMotion){
    frame = window.requestAnimationFrame(draw);
    document.addEventListener('visibilitychange', function(){
      if(document.hidden){
        window.cancelAnimationFrame(frame);
      } else {
        frame = window.requestAnimationFrame(draw);
      }
    });
  }
})();
