const messages = [
  "You are my favorite gift, today and every day.",
  "Your smile shines brighter than any Christmas light.",
  "Home is wherever you are.",
  "Thank you for filling my year with so much joy.",
  "I wish you warm hugs, happy days and sweet dreams.",
  "I love you so much, my baby. Merry Christmas!"
];
const spots = [[7.7,5],[5.6,9],[9.6,10],[4,13.5],[7.8,14.5],[11.5,14]];
const tree = document.getElementById("tree");
const opened = new Set();
spots.forEach(([x, y], i) => {
  const b = document.createElement("button");
  b.className = "ball";
  b.style.left = x + "rem";
  b.style.top = y + "rem";
  b.setAttribute("aria-label", "Open message " + (i + 1));
  b.onclick = () => {
    opened.add(i);
    b.classList.add("open");
    const note = document.getElementById("note");
    note.classList.add("fade");
    clearTimeout(tree.timer);
    tree.timer = setTimeout(() => {
      note.textContent = messages[i];
      note.classList.remove("fade");
    }, 350);
    document.getElementById("count").textContent = opened.size + " of 6 opened";
  };
  tree.appendChild(b);
});

const canvas = document.getElementById("snow");
const ctx = canvas.getContext("2d");
const flakes = Array.from({length: 90}, () => ({x: Math.random(), y: Math.random(), r: 1 + Math.random() * 2.5}));
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
function draw() {
  canvas.width = innerWidth;
  canvas.height = innerHeight;
  ctx.fillStyle = "rgba(255,255,255,.95)";
  for (const f of flakes) {
    if (!still) f.y = (f.y + f.r * 0.0006) % 1;
    ctx.beginPath();
    ctx.arc(f.x * canvas.width, f.y * canvas.height, f.r, 0, Math.PI * 2);
    ctx.fill();
  }
  if (!still) requestAnimationFrame(draw);
}
draw();

function hearts(el) {
  if (still) return;
  const r = el.getBoundingClientRect();
  for (let i = 0; i < 10; i++) {
    const h = document.createElement("span");
    h.className = "heart";
    h.textContent = "♥";
    h.style.left = r.left + r.width / 2 + "px";
    h.style.top = r.top + "px";
    h.style.setProperty("--x", (Math.random() * 12 - 6) + "rem");
    document.body.appendChild(h);
    setTimeout(() => h.remove(), 1400);
  }
}
tree.addEventListener("click", e => { if (e.target.matches(".ball")) hearts(e.target); });

document.getElementById("gift").onclick = e => {
  document.getElementById("surprise").textContent = "My wish this Christmas is more days with you. ♥";
  hearts(e.target);
  document.getElementById("bouquet").showModal();
};


// The Spotify player is added outside the Claude preview, which blocks it
if (!location.hostname.includes("claude")) {
  const player = document.createElement("iframe");
  player.src = "https://open.spotify.com/embed/track/4mrJaQAFk6SVvYJDuVOq5Q";
  player.title = "Our song";
  player.allow = "autoplay; encrypted-media";
  document.getElementById("song").appendChild(player);
}

const reasons = [
  "Your smile makes my whole day better.",
  "You make ordinary moments feel special.",
  "Being near you feels like home.",
  "You teach me new ways to love.",
  "Your laugh is my favorite sound.",
  "You make me want to be a better person.",
  "You are perfectly, wonderfully you.",
  "My world is brighter because you are in it."
];
let next = 0;
document.getElementById("jar").onclick = e => {
  document.getElementById("reason").textContent = reasons[next];
  next = (next + 1) % reasons.length;
  hearts(e.currentTarget);
};

document.getElementById("secret").onclick = e => {
  document.getElementById("secretText").textContent = "Merry Christmas, my love. You are the best part of my year. If you ever wonder where you stand with me, know that I choose you, today and every day. You never have to be perfect to be loved by me. On your happy days and your heavy ones, I am here, and I am staying. I love you so much. ♥";
  hearts(e.target);
};

// Draws the pink rose bouquet
(function () {
  let svg = '<svg viewBox="0 0 200 250" role="img" aria-label="Bouquet of pink roses">' +
    '<defs><radialGradient id="petal" cx=".5" cy=".8" r=".9"><stop offset="0" stop-color="#b92d66"/><stop offset=".6" stop-color="#f27fa9"/><stop offset="1" stop-color="#ffd5e4"/></radialGradient>' +
    '<linearGradient id="paper" x2="1"><stop stop-color="#f7b6cc"/><stop offset=".5" stop-color="#fff0f5"/><stop offset="1" stop-color="#eea0bc"/></linearGradient></defs>';
  svg += '<path d="M20 100 L100 75 L180 100 L115 245 L85 245Z" fill="#f2a9c2"/>';
  for (let i = 0; i < 12; i++) {
    const a = -100 + i * 18;
    svg += `<path d="M100 130 Q75 80 100 20 Q125 80 100 130" transform="rotate(${a} 100 130)" fill="${i % 2 ? "#3f7d52" : "#5c9a68"}"/>`;
  }
  const rose = (x, y, size) => {
    let out = `<g transform="translate(${x} ${y}) scale(${size})">`;
    [[7, 30, 1], [6, 22, .8], [5, 15, .62], [4, 9, .45]].forEach(([count, far, s], ring) => {
      for (let i = 0; i < count; i++) {
        out += `<path d="M0 4 C-20 -2 -18 -22 -6 -22 Q0 -18 6 -22 C18 -22 20 -2 0 4Z" transform="rotate(${i * 360 / count + ring * 27}) translate(0 ${-far * .25}) scale(${s})" fill="url(#petal)" stroke="#a82459" stroke-width=".8"/>`;
      }
    });
    return out + '<path d="M-4 0 C-3 -6 6 -5 4 1 C2 5 -3 3 -1 0" fill="none" stroke="#8c1746" stroke-width="1.5"/></g>';
  };
  [[62,62,.95],[138,62,.95],[100,45,1.05],[45,102,.9],[155,102,.9],[78,98,1.1],[124,100,1.1],[101,128,1]].forEach(r => svg += rose(...r));
  for (let i = 0; i < 40; i++) {
    svg += `<circle cx="${30 + (i * 47) % 140}" cy="${25 + (i * 31) % 110}" r="2" fill="#fff" stroke="#e7b9c9"/>`;
  }
  svg += '<path d="M25 105 Q70 150 108 162 L112 245 L85 245Z M175 105 Q130 150 92 162 L88 245 L115 245Z" fill="url(#paper)"/>' +
    '<path d="M100 185 C60 160 60 205 100 190 C140 205 140 160 100 185 M98 190 L80 232 M102 190 L122 232" fill="#d6336c" stroke="#a82459" stroke-width="3"/></svg>';
  document.querySelector(".flowers").innerHTML = svg;
})();