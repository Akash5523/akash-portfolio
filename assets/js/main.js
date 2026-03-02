import { initLoader } from "./modules/loader.js";
import { initCursor } from "./modules/cursor.js";
import { initNav } from "./modules/nav.js";
import { initTheme } from "./modules/theme.js";
import { initScroll } from "./modules/scroll.js";
import { initReveal } from "./modules/reveal.js";
import { initProjects } from "./modules/projects.js";
import { initModal } from "./modules/modal.js";
import { initContact } from "./modules/contact.js";
import { initHero } from "./modules/hero.js";

document.addEventListener("DOMContentLoaded", () => {
  // Core modules
  initLoader();
  initHero();
  initCursor();
  initNav();
  initTheme();
  initScroll();
  initReveal();
  initProjects();
  initModal();
  initContact();

  // Footer year
  const yr = document.getElementById("yr");
  if (yr) yr.textContent = new Date().getFullYear();

  // Mobile nav
  const mobileNav = document.getElementById("mobile-nav");
  const hamburger = document.getElementById("hamburger-btn");
  const mobileLinks = document.querySelectorAll(".mobile-link");

  if (hamburger && mobileNav) {
    hamburger.addEventListener("click", () => {
      mobileNav.classList.toggle("open");
    });
  }

  mobileLinks.forEach((link) => {
    link.addEventListener("click", () => {
      mobileNav?.classList.remove("open");
    });
  });
});


// 🎯 Hero animation AFTER loader completes
document.addEventListener("loaderComplete", () => {
  if (typeof gsap !== "undefined") {
    gsap.from("#h-badge", { y: 30, opacity: 0, duration: 0.6 });
    gsap.from("#h-name", { y: 60, opacity: 0, duration: 1, delay: 0.2 });
    gsap.from("#h-role", { y: 40, opacity: 0, duration: 0.8, delay: 0.4 });
    gsap.from("#h-sub", { y: 40, opacity: 0, duration: 0.8, delay: 0.6 });
    gsap.from("#h-stats", { y: 40, opacity: 0, duration: 0.8, delay: 0.8 });
    gsap.from("#h-btns", { y: 40, opacity: 0, duration: 0.8, delay: 1 });
  }
});