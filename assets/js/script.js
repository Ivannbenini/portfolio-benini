const burgerButton = document.getElementById("burger-btn");
const mainNavigation = document.getElementById("main-nav");

const closeNavigation = () => {
  if (!burgerButton || !mainNavigation) return;

  mainNavigation.classList.remove("open");
  burgerButton.classList.remove("open");
  burgerButton.setAttribute("aria-expanded", "false");
  burgerButton.setAttribute("aria-label", "Ouvrir le menu");
};

if (burgerButton && mainNavigation) {
  burgerButton.addEventListener("click", () => {
    const isOpen = mainNavigation.classList.toggle("open");
    burgerButton.classList.toggle("open", isOpen);
    burgerButton.setAttribute("aria-expanded", String(isOpen));
    burgerButton.setAttribute("aria-label", isOpen ? "Fermer le menu" : "Ouvrir le menu");
  });

  mainNavigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeNavigation);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeNavigation();
  });
}

const animatedElements = document.querySelectorAll("[data-animate]");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (reduceMotion || !("IntersectionObserver" in window)) {
  animatedElements.forEach((element) => element.classList.add("in-view"));
} else {
  document.documentElement.classList.add("animations-enabled");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        entry.target.classList.add("in-view");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.12 }
  );

  animatedElements.forEach((element) => observer.observe(element));
}

const currentYear = document.getElementById("current-year");
if (currentYear) currentYear.textContent = String(new Date().getFullYear());
