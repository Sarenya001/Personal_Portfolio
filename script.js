const typingText = document.getElementById("typingText");
const words = ["Flutter", "mobile apps", "clean UIs", "digital solutions", "practical software"];
let wordIndex = 0, charIndex = 0, deleting = false;

function typeEffect() {
  const word = words[wordIndex];
  typingText.textContent = word.substring(0, deleting ? charIndex - 1 : charIndex + 1);
  if (!deleting) {
    charIndex++;
    if (charIndex === word.length) {
      deleting = true;
      setTimeout(typeEffect, 1300);
      return;
    }
  } else {
    charIndex--;
    if (charIndex === 0) {
      deleting = false;
      wordIndex = (wordIndex + 1) % words.length;
    }
  }
  setTimeout(typeEffect, deleting ? 45 : 85);
}
typeEffect();

const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");
menuBtn.addEventListener("click", () => navMenu.classList.toggle("active"));
document.querySelectorAll("#navMenu a").forEach(link => {
  link.addEventListener("click", () => navMenu.classList.remove("active"));
});

const glow = document.querySelector(".cursor-glow");
window.addEventListener("pointermove", e => {
  glow.style.left = `${e.clientX}px`;
  glow.style.top = `${e.clientY}px`;
});

const revealItems = document.querySelectorAll(".section, .project-card, .experience-item, .recognition-card");
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.08 });

revealItems.forEach(item => {
  item.classList.add("reveal");
  observer.observe(item);
});
