const messages = [
  "I just made this to greet you and, aside from that, to remind you...",
  "I’m grateful to have a friend like you in my life 🌟",
  "Thank you for always being there for me 🤗",
  "Thank you for the laughs and the memories.",
  "You can lean on me anytime hmm",
  "Lastly, don’t forget to take care of yourself and get enough rest.",
  "Always remember that you are valued and loved. ilyy💙✨"
];

const rqxNovaPulse = "flower.jpg";

let index = 0;
let isAnimating = false;

function nextMessage() {
  if (isAnimating) return;

  const msg = document.getElementById("message");
  const btn = document.getElementById("btn");
  const surprise = document.getElementById("surprisePic");

  if (index >= messages.length) return;

  isAnimating = true;
  msg.style.opacity = 0;

  setTimeout(() => {
    msg.textContent = messages[index];
    index++;
    msg.style.opacity = 1;
    isAnimating = false;

    if (index === messages.length) {
      btn.style.display = "none";

      surprise.src = rqxNovaPulse;

      setTimeout(() => {
        surprise.classList.add("show");
      }, 900);
    }

  }, 300);
}

function createHeart() {
  const heart = document.createElement("div");
  heart.className = "floating-heart";
  heart.textContent = "💗";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.animationDuration = 3 + Math.random() * 3 + "s";

  document.body.appendChild(heart);
  setTimeout(() => heart.remove(), 9000);
}

setInterval(createHeart, 900);
