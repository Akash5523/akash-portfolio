import { projects } from "../data/projects.js";
import { iconMap } from "../config/iconMap.js";

export function initProjects() {
  const grid = document.querySelector(".projects-grid");
  if (!grid) return;

  grid.innerHTML = "";

  projects.forEach((project, index) => {
    const card = document.createElement("div");
    card.className = "proj-card";
    card.setAttribute("data-title", project.title);
    card.setAttribute("data-desc", project.details);
    card.setAttribute("data-stack", project.stack.join(","));

    card.innerHTML = `
      <div class="proj-card-glow"></div>
      <div class="proj-num">${String(index + 1).padStart(2, "0")} / ${String(projects.length).padStart(2, "0")}</div>
      <div class="proj-title">${project.title}</div>
      <div class="proj-desc">${project.shortDesc}</div>

      <div class="proj-footer">
        <div class="tag-row">
          ${project.stack
        .slice(0, 2)
        .map((tech) => {
          const iconClass = iconMap[tech] || "";
          return `
                  <div class="tech-pill">
                    ${iconClass ? `<i class="${iconClass}"></i>` : ""}
                    <span>${tech}</span>
                  </div>
                `;
        })
        .join("")}
        </div>
        <div class="proj-expand">Details →</div>
      </div>
    `;

    grid.appendChild(card);
  });
}