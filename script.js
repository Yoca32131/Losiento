const redBtn = document.getElementById('redBtn');
const greenBtn = document.getElementById('greenBtn');
const greenBox = document.querySelector('.green-box');

let redPhrases = [
  "Discúlpame, no fue mi intención",
  "Lo siento mucho",
  "Perdóname por favor",
  "No volverá a pasar",
  "Sé que fallé, lo siento"
];

let index = 0;
let greenScale = 1;

// Inicialización
updateGreenScale();

// BOTÓN ROJO
redBtn.addEventListener('click', () => {
  redBtn.textContent = redPhrases[index % redPhrases.length];

  greenScale *= 1.10;
  updateGreenScale();

  // Crecer caja verde también
  greenBox.style.width = `${150 * Math.min(1.6, Math.sqrt(greenScale))}px`;
  greenBox.style.height = `${150 * Math.min(1.6, Math.sqrt(greenScale))}px`;

  index++;
});

// BOTÓN VERDE
greenBtn.addEventListener('click', () => {
  launchConfetti(60);

  greenBtn.animate([
    { transform: `scale(${greenScale})` },
    { transform: `scale(${greenScale * 1.06})` },
    { transform: `scale(${greenScale})` }
  ], { duration: 350 });
});

function updateGreenScale() {
  greenBtn.style.transform = `scale(${greenScale})`;
}

// Confetti
function launchConfetti(count = 50) {
  const container = document.createElement('div');
  container.style.position = 'fixed';
  container.style.left = '0';
  container.style.top = '0';
  container.style.width = '100%';
  container.style.height = '100%';
  container.style.pointerEvents = 'none';
  document.body.appendChild(container);

  const colors = ['#ff6b6b','#ffd166','#6bcb77','#55aaff','#ff8adf','#ffb36b'];

  for (let i = 0; i < count; i++){
    const conf = document.createElement('div');
    conf.style.position = 'absolute';
    const startX = window.innerWidth * 0.5 + (Math.random() - 0.5) * 160;
    const startY = window.innerHeight * 0.35 + (Math.random() - 0.5) * 60;
    conf.style.left = `${startX}px`;
    conf.style.top = `${startY}px`;
    conf.style.width = `${6 + Math.random() * 10}px`;
    conf.style.height = `${8 + Math.random() * 8}px`;
    conf.style.background = colors[Math.floor(Math.random() * colors.length)];
    conf.style.opacity = `${0.95 - Math.random()*0.5}`;
    conf.style.transform = `rotate(${Math.random()*360}deg)`;
    conf.style.borderRadius = '2px';

    container.appendChild(conf);

    const dx = (Math.random() - 0.5) * 300;
    const dy = window.innerHeight * (0.4 + Math.random() * 0.4);
    const rot = (Math.random() - 0.5) * 720;

    conf.animate([
      { transform: `translate(0,0) rotate(${Math.random()*50}deg)` },
      { transform: `translate(${dx}px, ${dy}px) rotate(${rot}deg)` }
    ], {
      duration: 900 + Math.random()*900,
      easing: 'cubic-bezier(.2,.7,.2,1)',
      fill: 'forwards'
    });

    setTimeout(() => conf.remove(), 2200);
  }

  setTimeout(() => container.remove(), 2500);
}