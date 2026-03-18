const root = document.documentElement;
const modeToggle = document.querySelector(".mode");
const animatedText = document.querySelector(".animated-text");
const revealNodes = document.querySelectorAll(".reveal");
const form = document.querySelector(".form");
const responseHint = document.getElementById("response");

const phrases = [
  "web apps",
  "delightful UI",
  "motion experiences",
  "fast interfaces",
  "accessible designs",
];

let phraseIndex = 0;
let letterIndex = 0;
let typingTimeout;

function typeNextLetter() {
  const phrase = phrases[phraseIndex];
  if (letterIndex <= phrase.length) {
    animatedText.textContent = phrase.slice(0, letterIndex);
    letterIndex += 1;
    typingTimeout = window.setTimeout(typeNextLetter, 90);
    return;
  }

  window.setTimeout(() => {
    letterIndex = 0;
    phraseIndex = (phraseIndex + 1) % phrases.length;
    typingTimeout = window.setTimeout(typeNextLetter, 450);
  }, 1200);
}

function setupRevealObserver() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      });
    },
    {
      rootMargin: "0px 0px -120px 0px",
      threshold: 0.15,
    }
  );

  revealNodes.forEach((node) => observer.observe(node));
}

function toggleMode() {
  const isDark = document.body.classList.toggle("dark");
  modeToggle.textContent = isDark ? "☀️" : "🌙";
  if (isDark) {
    localStorage.setItem("portfolia-mode", "dark");
  } else {
    localStorage.removeItem("portfolia-mode");
  }
}

function restoreMode() {
  if (localStorage.getItem("portfolia-mode") === "dark") {
    document.body.classList.add("dark");
    modeToggle.textContent = "☀️";
  }
}

function onSubmit(event) {
  event.preventDefault();
  responseHint.textContent = "Thanks! This demo doesn't send messages yet, but you're welcome to add an API endpoint or email link here.";
  responseHint.style.color = "rgba(109, 224, 255, 0.9)";
  form.reset();
}

function init() {
  if (!animatedText) return;

  restoreMode();
  typeNextLetter();
  setupRevealObserver();

  modeToggle?.addEventListener("click", toggleMode);
  form?.addEventListener("submit", onSubmit);
}

document.addEventListener("DOMContentLoaded", init);
