const sections = document.querySelectorAll(".section");
const openNav = document.querySelector(".navigation");

const openNavBtn = document.querySelector(".navigation__open-btn");

const closeNav = document.querySelector(".section-hero");

const closeNavBtn = document.querySelector(".navigation__close-btn");

openNavBtn.addEventListener("click", openNavigation);

closeNav.addEventListener("click", closeNavigation);

closeNavBtn.addEventListener("click", closeNavigation);

function openNavigation() {
  openNav.classList.add("open-nav");
}

function closeNavigation() {
  openNav.classList.remove("open-nav");
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");

      observer.unobserve(entry.target);
    }
  });
});

sections.forEach((section) => {
  observer.observe(section);
});
