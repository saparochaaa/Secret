const messages = [
  "Thank you for always being there for me 🤗",
  "Thank you for all the laughs and memories",
  "I’m grateful to have friends like you in my life rawr 🌟",
  "You can lean on me anytime hmmm (don't be shy shy shy)",
  "You’re appreciated more than you know 💙✨"
];

let index = 0;

function nextMessage() {
  const msg = document.getElementById('message');
  const btn = document.getElementById('btn');

  msg.style.opacity = 0;
  setTimeout(() => {
    if (index < messages.length) {
      msg.textContent = messages[index];
      index++;
    } else {
      btn.style.display = "none";
    }
    msg.style.opacity = 1;
  }, 100);
}

function createHeart() {
  const heart = document.createElement('div');
  heart.className = 'floating-heart';
  heart.textContent = '💗';
  heart.style.left = Math.random() * 100 + 'vw';
  heart.style.animationDuration = 3 + Math.random() * 3 + 's';
  document.body.appendChild(heart);

  setTimeout(() => heart.remove(), 9000);
}

setInterval(createHeart, 900);
