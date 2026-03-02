export function initLoader() {
  const loader = document.getElementById("loader");
  const pct = document.getElementById("loader-pct");
  const bar = document.querySelector(".loader-bar");

  if (!loader) return;

  let progress = 0;

  const interval = setInterval(() => {
    progress += 2;

    if (bar) bar.style.width = progress + "%";
    if (pct) pct.textContent = progress + "%";

    if (progress >= 100) {
      clearInterval(interval);

      loader.classList.add("loaded");

      setTimeout(() => {
        loader.remove();

        // 🔥 THIS LINE WAS MISSING
        document.dispatchEvent(new Event("app:ready"));

      }, 600);
    }
  }, 25);
}