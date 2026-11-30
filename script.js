const yesBtn = document.getElementById("yes");
const noBtn = document.getElementById("no");
const hint = document.getElementById("hint");
const question = document.getElementById("question");
const answer = document.getElementById("answer");
const heartsBox = document.getElementById("hearts");

const hints = [
  "Hmm... parece que o botão está com defeito.",
  "Tenta de novo hahaha",
  "Quase, Mas não.",
  "Ele não quer ser clicado...KKKKKKK",
  "Sério que você ainda está tentando, Ysa?",
  "O \"Sim\" está logo ali, olha só",
  "Eu não desisto de você bb",
];

let attempts = 0;
let yesScale = 1;

/* ---------- Botão "Não" fugindo ---------- */
function moveNoButton() {
  const margin = 12;
  const w = noBtn.offsetWidth;
  const h = noBtn.offsetHeight;

  // Primeira fuga: tira o botão do fluxo e deixa livre pela tela
  noBtn.classList.add("runaway");

  const maxX = window.innerWidth - w - margin;
  const maxY = window.innerHeight - h - margin;

  const current = noBtn.getBoundingClientRect();
  let x, y, tries = 0;

  // Garante que o novo lugar seja bem diferente do atual
  do {
    x = margin + Math.random() * (maxX - margin);
    y = margin + Math.random() * (maxY - margin);
    tries++;
  } while (
    Math.hypot(x - current.left, y - current.top) < 160 && tries < 30
  );

  noBtn.style.left = `${x}px`;
  noBtn.style.top = `${y}px`;

  // Efeitos: mensagem divertida + "Sim" cresce um pouquinho
  hint.textContent = hints[attempts % hints.length];
  attempts++;
  yesScale = Math.min(yesScale + 0.08, 1.6);
  yesBtn.style.transform = `scale(${yesScale})`;
}

// Foge ao passar o mouse, tocar ou tentar clicar/focar (teclado)
["mouseenter", "pointerdown", "click", "focus"].forEach((evt) => {
  noBtn.addEventListener(evt, (e) => {
    e.preventDefault();
    moveNoButton();
  });
});

// No celular, evita que o toque "acerte" o botão
noBtn.addEventListener(
  "touchstart",
  (e) => {
    e.preventDefault();
    moveNoButton();
  },
  { passive: false }
);

// Se a janela mudar de tamanho, mantém o botão dentro da tela
window.addEventListener("resize", () => {
  if (noBtn.classList.contains("runaway")) moveNoButton();
});

/* ---------- Botão "Sim" ---------- */
yesBtn.addEventListener("click", () => {
  question.classList.add("hidden");
  answer.classList.remove("hidden");
  noBtn.style.display = "none";
  celebrate();
});

function celebrate() {
  const colors = ["#ff5e8a", "#ff8f5e", "#ffd166", "#c78bff", "#ffffff", "#ff3d6e"];
  const symbols = ["💖", "💗", "💕", "✨", "🌹"];

  for (let i = 0; i < 90; i++) {
    const el = document.createElement("div");
    el.className = "confetti";
    el.style.left = Math.random() * 100 + "vw";
    el.style.animationDuration = 2.5 + Math.random() * 3 + "s";
    el.style.animationDelay = Math.random() * 1.2 + "s";

    if (i % 3 === 0) {
      el.textContent = symbols[Math.floor(Math.random() * symbols.length)];
      el.style.fontSize = 18 + Math.random() * 18 + "px";
    } else {
      const size = 8 + Math.random() * 8;
      el.style.width = size + "px";
      el.style.height = size * 0.6 + "px";
      el.style.background = colors[Math.floor(Math.random() * colors.length)];
      el.style.borderRadius = "2px";
    }

    document.body.appendChild(el);
    setTimeout(() => el.remove(), 8000);
  }
}

/* ---------- Corações flutuando no fundo ---------- */
function spawnHeart() {
  const h = document.createElement("span");
  h.className = "heart";
  h.textContent = ["💗", "💖", "💕", "🤍"][Math.floor(Math.random() * 4)];
  h.style.left = Math.random() * 100 + "vw";
  h.style.fontSize = 14 + Math.random() * 22 + "px";
  h.style.animationDuration = 7 + Math.random() * 6 + "s";
  heartsBox.appendChild(h);
  setTimeout(() => h.remove(), 14000);
}

setInterval(spawnHeart, 600);
for (let i = 0; i < 8; i++) setTimeout(spawnHeart, i * 250);
