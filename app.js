const nameInput = document.getElementById("nameInput");
const greetButton = document.getElementById("greetButton");
const greetingText = document.getElementById("greetingText");

const confettiLayer = document.querySelector(".background-layer--confetti");
const burstLayer = document.querySelector(".background-layer--burst");
const popperLayer = document.querySelector(".background-layer--popper");

const animations = [
  { element: confettiLayer, className: "confetti-active" },
  { element: burstLayer, className: "burst-active" },
  { element: popperLayer, className: "popper-active" },
];

let animationRunning = false;

function normalizeName(raw) {
  const trimmed = raw.trim();
  if (!trimmed) return "";
  return trimmed.charAt(0).toUpperCase() + trimmed.slice(1);
}

function setGreetingText(name) {
  const displayName = name || "there";
  greetingText.textContent = `Hello ${displayName}!`;
  greetingText.classList.remove("card__greeting--visible");
  void greetingText.offsetWidth;
  greetingText.classList.add("card__greeting--visible");
}

function clearActiveAnimations() {
  animations.forEach(({ element, className }) => {
    element.classList.remove(className);
  });
}

function triggerRandomAnimation() {
  if (animationRunning) return;
  animationRunning = true;

  clearActiveAnimations();

  const choice = animations[Math.floor(Math.random() * animations.length)];
  const { element, className } = choice;

  const handleEnd = () => {
    element.classList.remove(className);
    element.removeEventListener("animationend", handleEnd);
    animationRunning = false;
  };

  element.addEventListener("animationend", handleEnd, { once: true });

  void element.offsetWidth;
  element.classList.add(className);
}

function handleGreet() {
  const normalized = normalizeName(nameInput.value);
  setGreetingText(normalized);
  triggerRandomAnimation();
}

greetButton.addEventListener("click", handleGreet);

nameInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    handleGreet();
  }
});

window.addEventListener("DOMContentLoaded", () => {
  nameInput.focus();
});

