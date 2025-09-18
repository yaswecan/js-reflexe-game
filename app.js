const gameContainer = document.getElementById('game');
let score = 0;
const rounds = 5;

function wait(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

function showTarget() {
  return new Promise((resolve) => {
    const target = document.createElement('div');
    target.className = 'target';
    target.style.top = `${Math.random() * 80}%`;
    target.style.left = `${Math.random() * 80}%`;
    gameContainer.appendChild(target);

    target.addEventListener('click', () => {
      score++;
      gameContainer.removeChild(target);
      resolve(true); // joueur a cliqué
    });

    // Si le joueur ne clique pas après 2s
    wait(2000).then(() => {
      if (gameContainer.contains(target)) {
        gameContainer.removeChild(target);
        resolve(false); // joueur a raté
      }
    });
  });
}

async function startGame() {
  for (let i = 0; i < rounds; i++) {
    console.log(`Round ${i+1}`);
    await wait(Math.random() * 2000 + 1000); // délai aléatoire avant apparition
    const clicked = await showTarget();
    console.log(clicked ? 'Bien joué !' : 'Raté !');
  }
  alert(`Jeu terminé ! Score: ${score}/${rounds}`);
}

startGame();

