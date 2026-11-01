const gamesData = {
  "bo2": {
    name: "BO2",
    img: "assets/img/games/bo2.jpg",
    steps: [
      { name: "authentication", status: "check" },
      { name: "matchmaking", status: "check" },
      { name: "emblem", status: "not finish" },
    ]
  },
  "wiisportclub": {
    name: "Wii Sport Club",
    img: "assets/img/games/wiisportclub.jpg",
    steps: [
      { name: "authentication", status: "check" },
      { name: "matchmaking", status: "soon" }
    ]
  },
  "wiiuchat": {
    name: "Wii U Chat",
    img: "assets/img/games/wiiuchat.jpg",
    steps: [
      { name: "authentication", status: "check" },
      { name: "call", status: "check" }
    ]
  },
  "terraria": {
    name: "Terraria",
    img: "assets/img/games/terraria.jpg",
    steps: [
      { name: "authentication", status: "check" },
      { name: "matchmaking", status: "soon" },
      { name: "ranking", status: "soon" }
    ]
  },
  "mariotennisultrasmash": {
    name: "Mario Tennis Ultra Smash",
    img: "assets/img/games/mariotennisultrasmash.jpg",
    steps: [
      { name: "authentication", status: "check" },
      { name: "matchmaking", status: "soon" }
    ]
  },
  "nanoassaultneo": {
    name: "Nano Assault Neo",
    img: "assets/img/games/nanoassaultneo.jpg",
    steps: [
      { name: "authentication", status: "check" },
      { name: "ranking", status: "check" }
    ]
  }
};

function initProgress() {
  const container = document.querySelector('.games');
  if (!container) return;
  
  container.innerHTML = '';
  let totalPercent = 0;
  let gameCount = 0;

  for (const key in gamesData) {
    const game = gamesData[key];
    
    let score = 0;
    game.steps.forEach(step => {
      if (step.status === "check") score += 1;
      else if (step.status === "soon") score += 0.5;
    });

    const percent = game.steps.length > 0 ? Math.round((score / game.steps.length) * 100) : 0;
    totalPercent += percent;
    gameCount++;

    const gameEl = document.createElement('div');
    gameEl.className = 'gp';
    gameEl.innerHTML = `
      <div class="gi"><img src="${game.img}" alt="${game.name}"></div>
      <div class="gc">
        <div class="row"><span>${game.name}</span><span class="n" data-v="${percent}">0%</span></div>
        <div class="bar"><i data-v="${percent}" style="width:0"></i></div>
      </div>
    `;
    container.appendChild(gameEl);
  }

  if (gameCount > 0) {
    const globalAverage = Math.round(totalPercent / gameCount);
    const totalBox = document.querySelector('.total');
    if (totalBox) {
      const globalValSpan = totalBox.querySelector('.val');
      const globalFgCircle = totalBox.querySelector('.fg');
      
      if (globalValSpan) {
        globalValSpan.setAttribute('data-v', globalAverage);
        globalValSpan.textContent = globalAverage + '%';
      }
      if (globalFgCircle) {
        globalFgCircle.setAttribute('data-v', globalAverage);
        globalFgCircle.style.strokeDasharray = (339.3 * globalAverage / 100) + ' 339.3';
      }
    }
  }

  setTimeout(animateProgressBars, 50);
}

function animateProgressBars() {
  var bars = document.querySelectorAll('.games .bar i');
  bars.forEach(function(b) {
    var val = b.getAttribute('data-v');
    b.style.width = val + '%';
  });

  var texts = document.querySelectorAll('.games .n');
  texts.forEach(function(n) {
    var val = n.getAttribute('data-v');
    n.textContent = val + '%';
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initProgress);
} else {
  initProgress();
}