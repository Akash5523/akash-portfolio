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

/* =====================================================
   ANALYTICS HELPER (SAFE WRAPPER)
===================================================== */
function trackEvent(name, params = {}) {
  if (typeof window.gtag === "function") {
    window.gtag("event", name, {
      event_category: "portfolio",
      ...params,
    });
  }
}

/* =====================================================
   MAIN INITIALIZATION
===================================================== */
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

  /* ---------------- Footer Year ---------------- */
  const yr = document.getElementById("yr");
  if (yr) yr.textContent = new Date().getFullYear();

  /* ---------------- Mobile Nav ---------------- */
  const mobileNav = document.getElementById("mobile-nav");
  const hamburger = document.getElementById("hamburger-btn");
  const mobileLinks = document.querySelectorAll(".mobile-link");

  if (hamburger && mobileNav) {
    hamburger.addEventListener("click", () => {
      mobileNav.classList.toggle("open");
      trackEvent("mobile_menu_toggle");
    });
  }

  mobileLinks.forEach((link) => {
    link.addEventListener("click", () => {
      mobileNav?.classList.remove("open");
      trackEvent("mobile_nav_click", {
        event_label: link.textContent.trim(),
      });
    });
  });

  /* =====================================================
     ANALYTICS TRACKING
  ===================================================== */

  /* ---- Resume Download ---- */
  const resumeBtn = document.querySelector('[download]');
  if (resumeBtn) {
    resumeBtn.addEventListener("click", () => {
      trackEvent("resume_download", {
        event_label: "Download CV",
      });
    });
  }

  /* ---- Hire Me Button ---- */
  const hireBtn = document.querySelector(".nav-cta");
  if (hireBtn) {
    hireBtn.addEventListener("click", () => {
      trackEvent("hire_click");
    });
  }

  /* ---- Project Click Tracking ---- */
  document.addEventListener("click", (e) => {
    const card = e.target.closest(".proj-card");
    if (card) {
      const title = card.getAttribute("data-title");
      trackEvent("project_view", {
        event_label: title,
      });
    }
  });

  /* ---- Contact Form Submit ---- */
  const form = document.getElementById("contact-form");
  if (form) {
    form.addEventListener("submit", () => {
      trackEvent("contact_submit");
    });
  }

  /* ---- Outbound Social Click Tracking ---- */
  document.querySelectorAll("a[target='_blank']").forEach(link => {
    link.addEventListener("click", () => {
      trackEvent("outbound_click", {
        event_label: link.href
      });
    });
  });
});

/* =====================================================
   SCROLL DEPTH TRACKING
===================================================== */

let scrollMilestones = [25, 50, 75, 100];
let triggeredMilestones = [];

window.addEventListener("scroll", () => {
  const scrollPercent = Math.round(
    (window.scrollY /
      (document.documentElement.scrollHeight - window.innerHeight)) *
    100
  );

  scrollMilestones.forEach((milestone) => {
    if (
      scrollPercent >= milestone &&
      !triggeredMilestones.includes(milestone)
    ) {
      triggeredMilestones.push(milestone);
      trackEvent("scroll_depth", {
        event_label: `${milestone}%`,
      });
    }
  });
});

/* =====================================================
   HERO ANIMATION (After Loader)
===================================================== */
document.addEventListener("loaderComplete", () => {
  if (typeof gsap !== "undefined") {
    gsap.from("#h-badge", { y: 30, opacity: 0, duration: 0.6 });
    gsap.from("#h-name", { y: 60, opacity: 0, duration: 1, delay: 0.2 });
    gsap.from("#h-role", { y: 40, opacity: 0, duration: 0.8, delay: 0.4 });
    gsap.from("#h-sub", { y: 40, opacity: 0, duration: 0.8, delay: 0.6 });
    gsap.from("#h-stats", { y: 40, opacity: 0, duration: 0.8, delay: 0.8 });
    gsap.from("#h-btns", { y: 40, opacity: 0, duration: 0.8, delay: 1 });

    trackEvent("hero_animation_complete");
  }
});