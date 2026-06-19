/* ===========================================================
   DADOS DOS CLUBES
   - "bg"        → composição de fundo opcional (escudo/símbolo do
                   clube). Pode deixar "" — o círculo colorido
                   (--accent) já garante o contraste atrás da foto.
   - "player"    → foto do jogador vestindo a camisa do clube,
                   exibida em primeiro plano.
   - "shield"    → ícone do escudo usado no carrossel/badge.
   - "accentRgb" → mesma cor de "accent", em formato "r, g, b"
                   (sem o #), usada nos tons claros dos cards de
                   estatística para manter a legibilidade.
   Caminhos aceitam tanto "./assets/img/x.png" quanto o formato
   CSS url('...').
=========================================================== */
const CLUBS = [
  {
    id: "verona",
    name: "Hellas Verona",
    accent: "#FFD400",
    accentSoft: "#ffe066",
    accentDark: "#c9a300",
    accentRgb: "255, 212, 0",
    position: "Volante",
    age: 22,
    games: 32,
    goals: 7,
    bg: "./assets/img/bg-verona.png",
    player: "./assets/img/challys-verona.png",
    shield: "./assets/img/verona.svg",
    isActive: true
  },
  {
    id: "calcio",
    name: "Calcio FC",
    accent: "#5e1108",
    accentSoft: "#850b00",
    accentDark: "#520801",
    accentRgb: "192, 57, 43",
    position: "Volante",
    age: 21,
    games: 22,
    goals: 5,
    bg: "./assets/img/bg-reggiana.png",
    player: "./assets/img/charllys-reggiana.png",
    shield: "./assets/img/reggiana.svg"
  },
  {
    id: "atleticopr",
    name: "Athletico PR",
    accent: "#C0392B",
    accentSoft: "#e57368",
    accentDark: "#7d2018",
    accentRgb: "192, 57, 43",
    position: "Volante",
    age: 20,
    games: 28,
    goals: 4,
    bg: "./assets/img/bg-atleticopr.png",
    player: "./assets/img/charllys-atleticopr.png",
    shield: "./assets/img/atleticopr.svg"
  },
  {
    id: "vitoria",
    name: "Vitória",
    accent: "#C0392B",
    accentSoft: "#e57368",
    accentDark: "#7d2018",
    accentRgb: "192, 57, 43", 
    position: "Volante",
    age: 17,
    games: 126,
    goals: 36,
    bg: "./assets/img/bg-vitoria.png",
    player: "./assets/img/charllys-vitoria.png",
    shield: "./assets/img/vitoria.svg"
  }
];

const root = document.documentElement;
const bgLayer = document.getElementById('bgLayer');
const glowCircle = document.getElementById('glowCircle');
const content = document.getElementById('content');
const clubsTrack = document.getElementById('clubsTrack');
const positionLabel = document.getElementById('positionLabel');
const statAge = document.getElementById('statAge');
const statGames = document.getElementById('statGames');
const statGoals = document.getElementById('statGoals');
const playerPhoto = document.getElementById('playerPhoto');
const badgeIcon = document.getElementById('badgeIcon');

// Aceita tanto "./caminho.svg" quanto "url('./caminho.svg')" sem quebrar
function resolvePath(value) {
  if (!value) return '';
  const match = value.match(/^url\(['"]?(.*?)['"]?\)$/);
  return match ? match[1] : value;
}

function genericShieldSVG() {
  return `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2L4 6v6c0 5 3.5 8.5 8 10 4.5-1.5 8-5 8-10V6l-8-4z" fill="#333"/>
  </svg>`;
}

function buildShields() {
  clubsTrack.innerHTML = '';
  CLUBS.forEach(club => {
    const el = document.createElement('div');
    el.className = 'club-shield' + (club.isActive ? ' active' : '');
    el.dataset.id = club.id;
    el.title = club.name;

    const shieldPath = resolvePath(club.shield);
    el.innerHTML = shieldPath
      ? `<img src="${shieldPath}" alt="${club.name}" onerror="this.parentElement.innerHTML=genericShieldSVG()">`
      : genericShieldSVG();

    el.addEventListener('click', () => selectClub(club.id));
    clubsTrack.appendChild(el);
  });
}

function animateValue(el, newValue) {
  el.classList.remove('flip');
  void el.offsetWidth; // restart animation
  el.textContent = newValue;
  el.classList.add('flip');
}

// Troca a foto do jogador com um leve crossfade (fade-out -> troca src -> fade-in)
function updatePlayerPhoto(path) {
  if (!path) {
    playerPhoto.classList.remove('visible');
    playerPhoto.removeAttribute('src');
    return;
  }
  playerPhoto.classList.remove('visible');
  setTimeout(() => {
    playerPhoto.src = path;
  }, 180);
}

function updateBadgeIcon(shieldPath) {
  if (!badgeIcon) return;
  badgeIcon.innerHTML = shieldPath
    ? `<img src="${shieldPath}" alt="escudo do clube" onerror="this.parentElement.innerHTML=genericShieldSVG()">`
    : genericShieldSVG();
}

function selectClub(id) {
  const club = CLUBS.find(c => c.id === id);
  if (!club) return;

  // update active shield styling
  document.querySelectorAll('.club-shield').forEach(s => {
    s.classList.toggle('active', s.dataset.id === id);
  });

  // update CSS variables (accent color + rgb p/ tons translúcidos com contraste)
  root.style.setProperty('--accent', club.accent);
  root.style.setProperty('--accent-soft', club.accentSoft);
  root.style.setProperty('--accent-dark', club.accentDark);
  root.style.setProperty('--accent-rgb', club.accentRgb);

  // composição de fundo opcional (escudo/símbolo do clube)
  const bgPath = resolvePath(club.bg);
  root.style.setProperty('--bg-img', bgPath ? `url('${bgPath}')` : "url('')");

  // quando há imagem de composição própria, o círculo CSS de fallback some
  // (verifica se a imagem realmente carrega antes de esconder o círculo)
  if (bgPath) {
    const test = new Image();
    test.onload = () => glowCircle.classList.add('hidden');
    test.onerror = () => glowCircle.classList.remove('hidden');
    test.src = bgPath;
  } else {
    glowCircle.classList.remove('hidden');
  }

  // foto do jogador, em primeiro plano
  const playerPath = resolvePath(club.player);
  updatePlayerPhoto(playerPath);

  // badge do escudo no topo
  updateBadgeIcon(resolvePath(club.shield));

  // update text content with subtle transition
  content.classList.add('switching');
  positionLabel.textContent = club.position;
  animateValue(statAge, club.age);
  animateValue(statGames, club.games);
  animateValue(statGoals, club.goals);

  setTimeout(() => content.classList.remove('switching'), 450);
}

// quando a imagem do jogador termina de carregar, faz o fade-in
playerPhoto.addEventListener('load', () => {
  if (playerPhoto.getAttribute('src')) {
    requestAnimationFrame(() => playerPhoto.classList.add('visible'));
  }
});
playerPhoto.addEventListener('error', () => {
  playerPhoto.classList.remove('visible');
});

// carousel arrow scroll
document.getElementById('scrollLeft').addEventListener('click', () => {
  clubsTrack.scrollBy({ left: -80, behavior: 'smooth' });
});
document.getElementById('scrollRight').addEventListener('click', () => {
  clubsTrack.scrollBy({ left: 80, behavior: 'smooth' });
});

// init — este script deve rodar com "defer" ou no fim do <body>
buildShields();
const defaultClub = CLUBS.find(c => c.isActive) || CLUBS[0];
selectClub(defaultClub.id);
