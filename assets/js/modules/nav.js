export function initNav() {
  const hamburger = document.getElementById("hamburger-btn");
  const mobileNav = document.getElementById("mobile-nav");
  const links = document.querySelectorAll(".mobile-link");
  const header = document.getElementById("header");

  if (!hamburger || !mobileNav || !header) return;

  // Toggle mobile nav
  hamburger.addEventListener("click", () => {
    mobileNav.classList.toggle("active");
    document.body.classList.toggle("no-scroll");
  });

  // Close mobile nav when link clicked
  links.forEach(link => {
    link.addEventListener("click", () => {
      mobileNav.classList.remove("active");
      document.body.classList.remove("no-scroll");
    });
  });

  // Scroll header effect
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      header.classList.add("sticky");
    } else {
      header.classList.remove("sticky");
    }
  });
}