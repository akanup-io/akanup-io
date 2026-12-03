const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const cards = Array.from(document.querySelectorAll("[data-card]"));
const portrait = document.querySelector('[data-depth="portrait"]');
const sections = Array.from(document.querySelectorAll("section[id], aside[id]"));
const navLinks = Array.from(document.querySelectorAll(".nav-link"));

let smoothY = window.scrollY;

function lerp(current, target, ease) {
  return current + (target - current) * ease;
}

function updateActiveNav() {
  const scrollPos = window.scrollY + 180;
  let currentId = "home";

  for (const sec of sections) {
    if (sec.offsetTop <= scrollPos) {
      currentId = sec.id;
    }
  }

  navLinks.forEach((link) => {
    const matches = link.getAttribute("href") === `#${currentId}`;
    link.classList.toggle("is-active", matches);
  });
}

function tick() {
  const targetY = window.scrollY;
  smoothY = lerp(smoothY, targetY, 0.08);

  if (!reducedMotion && window.innerWidth > 860) {
    const vh = window.innerHeight || 800;

    if (portrait) {
      const tiltY = Math.min((smoothY / vh) * 3, 3.5);
      const liftZ = Math.min((smoothY / vh) * 18, 18);
      portrait.style.transform = `translate3d(0, 0, ${liftZ.toFixed(1)}px) rotateY(${tiltY.toFixed(2)}deg)`;
    }

    cards.forEach((card) => {
      const rect = card.getBoundingClientRect();
      const offset = (rect.top + rect.height * 0.5 - vh * 0.5) / vh;
      const clamped = Math.max(-1, Math.min(1, offset));

      const rotateX = (-clamped * 4).toFixed(2);
      const rotateY = (clamped * 2.5).toFixed(2);
      const translateZ = ((1 - Math.abs(clamped)) * 20).toFixed(1);

      card.style.transform = `translate3d(0, 0, ${translateZ}px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });
  }

  updateActiveNav();
  requestAnimationFrame(tick);
}

requestAnimationFrame(tick);