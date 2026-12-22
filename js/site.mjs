const root = document.documentElement;
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// 1. Morphing floating capsule navbar on scroll
let scrollTicking = false;
function syncScrolled() {
  root.dataset.scrolled = window.scrollY > 18 ? "true" : "false";
  scrollTicking = false;
}
syncScrolled();
window.addEventListener("scroll", () => {
  if (!scrollTicking) {
    scrollTicking = true;
    requestAnimationFrame(syncScrolled);
  }
}, { passive: true });

// 2. Hero Before -> After interactive sample switcher
const heroTabs = [...document.querySelectorAll("[data-hero-sample]")];
const heroPanels = [...document.querySelectorAll("[data-hero-panel]")];
if (heroTabs.length && heroPanels.length) {
  let heroTimer = null;
  let activeIndex = 0;

  const setHeroSample = id => {
    heroTabs.forEach((tab, idx) => {
      const selected = tab.dataset.heroSample === id;
      tab.setAttribute("aria-selected", String(selected));
      if (selected) activeIndex = idx;
    });
    heroPanels.forEach(panel => {
      panel.hidden = panel.dataset.heroPanel !== id;
    });
  };

  const stopAutoCycle = () => {
    if (heroTimer !== null) {
      clearInterval(heroTimer);
      heroTimer = null;
    }
  };

  const startAutoCycle = () => {
    if (reducedMotion || heroTimer !== null) return;
    heroTimer = setInterval(() => {
      const next = heroTabs[(activeIndex + 1) % heroTabs.length];
      if (next) setHeroSample(next.dataset.heroSample);
    }, 4800);
  };

  heroTabs.forEach(tab => {
    tab.addEventListener("click", () => {
      stopAutoCycle();
      setHeroSample(tab.dataset.heroSample);
    });
  });

  const stage = document.querySelector(".mac-stage-window");
  if (stage) {
    stage.addEventListener("mouseenter", stopAutoCycle);
    stage.addEventListener("focusin", stopAutoCycle);
    stage.addEventListener("mouseleave", startAutoCycle);
  }
  startAutoCycle();
}

// 3. Jump from Hero Before -> After directly into the live showcase
document.querySelectorAll("[data-jump-sample]").forEach(link => {
  link.addEventListener("click", event => {
    const sampleId = link.dataset.jumpSample;
    const target = document.getElementById("interactive-demo");
    if (!target || !sampleId) return;
    event.preventDefault();
    window.dispatchEvent(new CustomEvent("phrasecut:select-sample", { detail: sampleId }));
    target.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
  });
});

// 4. Cursor-tracking OKLab radial spotlight on Bento & Storyboard cards
document.querySelectorAll(".spotlight-card").forEach(card => {
  card.addEventListener("pointermove", event => {
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${Math.round(event.clientX - rect.left)}px`);
    card.style.setProperty("--my", `${Math.round(event.clientY - rect.top)}px`);
  });
});

// 5. Progressive IntersectionObserver scroll reveals
const revealNodes = [...document.querySelectorAll("[data-reveal]")];
if (revealNodes.length && !reducedMotion && "IntersectionObserver" in window) {
  root.classList.add("js-motion");
  const vh = window.innerHeight || 800;
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.dataset.reveal = "in";
        observer.unobserve(entry.target);
      }
    }
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });

  for (const node of revealNodes) {
    const rect = node.getBoundingClientRect();
    if (rect.top < vh * 0.92) {
      node.dataset.reveal = "in";
    } else {
      node.dataset.reveal = "wait";
      observer.observe(node);
    }
  }
} else {
  revealNodes.forEach(node => { node.dataset.reveal = "in"; });
}
