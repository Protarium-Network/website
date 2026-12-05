var anim;

function animate(root) {
  var bars = root.querySelectorAll('.bar i'), 
      fgs = root.querySelectorAll('.fg'), 
      ns = root.querySelectorAll('.n');

  bars.forEach(function(b){ b.style.transition = 'none'; b.style.width = '0'; });
  fgs.forEach(function(f){ f.style.transition = 'none'; f.style.strokeDasharray = '0 339.3'; });
  ns.forEach(function(n){ n.textContent = '0%'; });

  void document.body.offsetWidth;

  bars.forEach(function(b){ b.style.transition = ''; b.style.width = b.dataset.v + '%'; });
  fgs.forEach(function(f){ f.style.transition = ''; f.style.strokeDasharray = (339.3 * f.dataset.v / 100) + ' 339.3'; });

  var t0 = null; 
  cancelAnimationFrame(anim);
  
  function step(t) {
    if (!t0) t0 = t;
    var p = Math.min((t - t0) / 1600, 1), e = 1 - Math.pow(1 - p, 3);
    ns.forEach(function(n){ n.textContent = Math.round(n.dataset.v * e) + '%'; });
    if (p < 1) anim = requestAnimationFrame(step);
  }
  anim = requestAnimationFrame(step);
}

var vHome = document.getElementById('v-home'),
    vGuide = document.getElementById('v-guide'),
    vProg = document.getElementById('v-progress');

var totalBox = document.querySelector('.total');
if(totalBox) {
  new IntersectionObserver(function(es){
    if(es[0].isIntersecting) animate(vHome);
  }, {threshold: 0.3}).observe(totalBox);
}

var links = document.querySelectorAll('nav [data-p]');
function setActive(id){
  links.forEach(function(a){ a.classList.toggle('on', a.dataset.p === id); });
}

var spy = new IntersectionObserver(function(es){
  es.forEach(function(e){ if(e.isIntersecting && vHome.classList.contains('on')) setActive(e.target.id); });
}, {rootMargin: '-40% 0px -55% 0px'});
vHome.querySelectorAll('section').forEach(function(s){ spy.observe(s); });

function route(){
  var h = (location.hash || '#home').slice(1);
  var prog = h === 'progress';
  var guide = h === 'guide';
  var isHome = !prog && !guide;

  vHome.classList.toggle('on', isHome);
  vGuide.classList.toggle('on', guide);
  vProg.classList.toggle('on', prog);

  if(prog){
    setActive('progress');
    window.scrollTo({top: 0, behavior: 'auto'});
    animate(vProg);
  } else if(guide){
    setActive('guide');
    window.scrollTo({top: 0, behavior: 'auto'});
  } else {
    var el = document.getElementById(h);
    requestAnimationFrame(function(){
      if(el && (h === 'faq' || h === 'donate')) el.scrollIntoView();
      else window.scrollTo({top: 0, behavior: 'auto'});
    });
    setActive(h === 'faq' || h === 'donate' ? h : 'home');
  }
}

document.querySelectorAll('[data-guide-tab]').forEach(function(tab){
  tab.addEventListener('click', function(){
    var selected = tab.dataset.guideTab;
    document.querySelectorAll('[data-guide-tab]').forEach(function(item){
      var active = item === tab;
      item.classList.toggle('on', active);
      item.setAttribute('aria-selected', String(active));
      item.tabIndex = active ? 0 : -1;
    });
    document.querySelectorAll('[data-guide-panel]').forEach(function(panel){
      panel.hidden = panel.dataset.guidePanel !== selected;
    });
  });
});

window.addEventListener('hashchange', route);
window.addEventListener('DOMContentLoaded', route);
route();