const messages = [
  "Thank you for always being there for me 🤗",
  "Thank you for all the laughs and memories",
  "I’m grateful to have friends like you in my life 🌟",
  "You can lean on me anytime",
  "Lastly, in the middle of your busy days don't forget to take care of yourself, and get enough rest.",
  "Always remember that you are valued and loved 💙✨"
];

let index = 0;
let isAnimating = false;

function nextMessage() {
  if (isAnimating) return;

  const msg = document.getElementById("message");
  const btn = document.getElementById("btn");

  if (index >= messages.length) {
    btn.style.display = "none";
    return;
  }

  isAnimating = true;
  msg.style.opacity = 0;

  setTimeout(() => {
    msg.textContent = messages[index];
    index++;

    msg.style.opacity = 1;
    isAnimating = false;

    if (index === messages.length) {
      btn.style.display = "none";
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
