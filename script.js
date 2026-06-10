const cards = document.querySelectorAll(".photo-card");
const musicBtn = document.getElementById("musicBtn");
const musicIcon = document.getElementById("musicIcon");
const musicText = document.getElementById("musicText");
const heartsLayer = document.querySelector(".floating-hearts");

const observer = new IntersectionObserver(
  entries => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add("show"), index * 120);
      }
    });
  },
  { threshold: 0.18 }
);

cards.forEach(card => observer.observe(card));

function createHeart() {
  const heart = document.createElement("span");
  heart.className = "heart";
  heart.textContent = Math.random() > 0.5 ? "❤️" : "✨";
  heart.style.left = `${Math.random() * 100}vw`;
  heart.style.animationDuration = `${5 + Math.random() * 5}s`;
  heart.style.fontSize = `${16 + Math.random() * 18}px`;
  heartsLayer.appendChild(heart);
  setTimeout(() => heart.remove(), 10000);
}

setInterval(createHeart, 700);

let audioContext;
let isPlaying = false;
let melodyTimer;
let noteIndex = 0;

const melody = [
  261.63, 329.63, 392.00, 329.63,
  293.66, 349.23, 440.00, 392.00,
  329.63, 392.00, 523.25, 493.88,
  440.00, 392.00, 329.63, 293.66
];

function playNote(frequency, duration = 0.9) {
  const now = audioContext.currentTime;
  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();

  oscillator.type = "sine";
  oscillator.frequency.setValueAtTime(frequency, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(0.12, now + 0.08);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  oscillator.connect(gain);
  gain.connect(audioContext.destination);
  oscillator.start(now);
  oscillator.stop(now + duration + 0.05);
}

function startMemorySong() {
  audioContext = audioContext || new (window.AudioContext || window.webkitAudioContext)();
  isPlaying = true;
  musicIcon.textContent = "Ⅱ";
  musicText.textContent = "Pause the memory song";

  melodyTimer = setInterval(() => {
    playNote(melody[noteIndex % melody.length]);
    noteIndex++;
  }, 720);
}

function stopMemorySong() {
  isPlaying = false;
  musicIcon.textContent = "▶";
  musicText.textContent = "Play the memory song";
  clearInterval(melodyTimer);
}

musicBtn.addEventListener("click", () => {
  if (isPlaying) {
    stopMemorySong();
  } else {
    startMemorySong();
  }
});
