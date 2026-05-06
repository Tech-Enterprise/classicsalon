const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.querySelector("[data-nav-menu]");

if (window.lucide) {
  window.lucide.createIcons();
}

if (navToggle && navMenu) {
  navToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

const reviews = document.querySelector("[data-reviews]");
const previous = document.querySelector("[data-review-prev]");
const next = document.querySelector("[data-review-next]");

function scrollReviews(direction) {
  if (!reviews) return;
  const card = reviews.querySelector(".review-card");
  const amount = card ? card.getBoundingClientRect().width + 24 : 320;
  reviews.scrollBy({ left: direction * amount, behavior: "smooth" });
}

previous?.addEventListener("click", () => scrollReviews(-1));
next?.addEventListener("click", () => scrollReviews(1));
