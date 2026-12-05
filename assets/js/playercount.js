async function fetchPlayerCount() {
  const pcElement = document.getElementById('pc');
  const pdElement = document.getElementById('pd');

  try {
    const response = await fetch('/api/players');
    if (!response.ok) throw new Error('HTTP Error: ' + response.status);
    
    const games = await response.json();
    let totalPlayers = 0;

    if (Array.isArray(games)) {
      games.forEach((g) => {
        if (g && g.tracked === true) {
          if (g.name && /^Just Dance/i.test(g.name)) return;
          totalPlayers += Number(g.playerCount) || 0;
        }
      });
    }

    if (pcElement) {
      pcElement.textContent = window.formatPlayerCount
        ? window.formatPlayerCount(totalPlayers)
        : totalPlayers + (totalPlayers === 1 ? ' player' : ' players');
    }
    if (pdElement) {
      pdElement.className = 'pd' + (totalPlayers > 0 ? ' on' : '');
    }

  } catch (error) {
    console.error('Error fetching player count:', error);
    if (pcElement) {
      pcElement.textContent = '0 players';
    }
  }
}

document.addEventListener('DOMContentLoaded', () => {
  fetchPlayerCount();
  setInterval(fetchPlayerCount, 15000);
});