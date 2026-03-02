export function initScroll() {
  const progressBar = document.getElementById("progress-bar");
  const depthCircle = document.getElementById("depth-circle");
  const depthPct = document.getElementById("depth-pct");

  const circumference = 2 * Math.PI * 20;

  if (depthCircle) {
    depthCircle.style.strokeDasharray = circumference;
    depthCircle.style.strokeDashoffset = circumference;
  }

  window.addEventListener("scroll", () => {
    const scrollTop = window.scrollY;
    const docHeight =
      document.documentElement.scrollHeight - window.innerHeight;

    const percent = docHeight > 0 ? scrollTop / docHeight : 0;

    // Top progress bar
    if (progressBar) {
      progressBar.style.width = percent * 100 + "%";
    }

    // Circular indicator
    if (depthCircle) {
      const offset = circumference - percent * circumference;
      depthCircle.style.strokeDashoffset = offset;
    }

    if (depthPct) {
      depthPct.textContent = Math.round(percent * 100) + "%";
    }
  });

  // Animated counters
  const counters = document.querySelectorAll(".stat-num");

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;

      const el = entry.target;
      const target = +el.dataset.count;
      let count = 0;

      const step = () => {
        count++;
        el.childNodes[0].textContent = count;
        if (count < target) requestAnimationFrame(step);
      };

      step();
      observer.unobserve(el);
    });
  });

  counters.forEach(c => observer.observe(c));
}