export function initHero() {
    document.addEventListener("app:ready", () => {
        startHero();
    });
}

function startHero() {
    runTyping();
    runCounters();
}

/* =======================
   TYPING EFFECT
======================= */

function runTyping() {
    const el = document.getElementById("typed-text");
    if (!el) return;

    const words = [
        "Backend Developer.",
        "Python Engineer.",
        "Automation Architect.",
        "Full-Stack Builder.",
    ];

    let wordIndex = 0;
    let charIndex = 0;
    let deleting = false;

    function typeLoop() {
        const currentWord = words[wordIndex];

        if (!deleting) {
            el.textContent = currentWord.substring(0, charIndex++);
            if (charIndex > currentWord.length) {
                deleting = true;
                setTimeout(typeLoop, 1200);
                return;
            }
        } else {
            el.textContent = currentWord.substring(0, charIndex--);
            if (charIndex < 0) {
                deleting = false;
                wordIndex = (wordIndex + 1) % words.length;
            }
        }

        setTimeout(typeLoop, deleting ? 40 : 80);
    }

    typeLoop();
}

/* =======================
   COUNTER EFFECT
======================= */

function runCounters() {
    const counters = document.querySelectorAll(".stat-num[data-count]");

    counters.forEach(counter => {
        const target = parseInt(counter.dataset.count);
        const suffix = counter.querySelector("span")?.outerHTML || "";
        let value = 0;

        const duration = 1200;
        const stepTime = 16;
        const steps = duration / stepTime;
        const increment = target / steps;

        function update() {
            value += increment;

            if (value >= target) {
                counter.innerHTML = target + suffix;
                return;
            }

            counter.innerHTML = Math.floor(value) + suffix;
            requestAnimationFrame(update);
        }

        update();
    });
}