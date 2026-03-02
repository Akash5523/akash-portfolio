// modal.js
import { iconMap } from "../config/iconMap.js";

export function initModal() {
  const cards = document.querySelectorAll(".proj-card");
  const modal = document.getElementById("modal");
  const title = document.getElementById("modal-title");
  const desc = document.getElementById("modal-desc");
  const stack = document.getElementById("modal-stack");
  const closeBtn = document.getElementById("modal-close");

  if (!cards.length) return;

  cards.forEach(card => {
    card.addEventListener("click", () => {
      title.innerHTML = card.dataset.title;
      desc.innerHTML = card.dataset.desc;

      stack.innerHTML = "";

      card.dataset.stack.split(",").forEach(tech => {
        const cleaned = tech.trim();
        const iconClass = iconMap[cleaned] || "";

        const wrapper = document.createElement("div");
        wrapper.className = "tech-pill";

        if (iconClass) {
          const icon = document.createElement("i");
          icon.className = iconClass;
          wrapper.appendChild(icon);
        }

        const label = document.createElement("span");
        label.textContent = cleaned;
        wrapper.appendChild(label);

        stack.appendChild(wrapper);
      });

      modal.classList.add("open");
      document.body.style.overflow = "hidden";
    });
  });

  function closeModal() {
    modal.classList.remove("open");
    document.body.style.overflow = "";
  }

  closeBtn.addEventListener("click", closeModal);

  modal.addEventListener("click", e => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener("keydown", e => {
    if (e.key === "Escape") closeModal();
  });
}