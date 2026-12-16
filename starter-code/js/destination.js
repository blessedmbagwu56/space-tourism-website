const destinationImage = document.querySelector(".destination-image");
const destinationDescription = document.querySelector(".description");
const destinationHeading = document.querySelector(".heading-tertiary");
const marsPlanet = document.querySelector(".mars");
const moon = document.querySelector(".moon");
const europa = document.querySelector(".europa");
const titan = document.querySelector(".titan");
const distance = document.querySelector("#distance");
const distanceTime = document.querySelector("#distance-time");

// Event listeners
marsPlanet.addEventListener("click", mars);
moon.addEventListener("click", functionMoon);
europa.addEventListener("click", functionEuropa);
titan.addEventListener("click", functionTitan);

function destinationTransition(callback) {
  destinationImage.classList.add("fade-out");
  destinationHeading.classList.add("fade-out");
  destinationDescription.classList.add("fade-out");
  distance.classList.add("fade-out");
  distanceTime.classList.add("fade-out");

  setTimeout(() => {
    callback();

    destinationImage.classList.remove("fade-out");
    destinationHeading.classList.remove("fade-out");
    destinationDescription.classList.remove("fade-out");
    distance.classList.remove("fade-out");
    distanceTime.classList.remove("fade-out");
  }, 400);
}

// Remove active tab
function removeActiveTab() {
  marsPlanet.classList.remove("active-tab");
  moon.classList.remove("active-tab");
  europa.classList.remove("active-tab");
  titan.classList.remove("active-tab");
}

// Mars
function mars() {
  destinationTransition(() => {
    removeActiveTab();
    marsPlanet.classList.add("active-tab");

    destinationImage.src = "./assets/destination/image-mars.png";
    destinationHeading.textContent = "Mars";
    destinationDescription.textContent =
      "Don’t forget to pack your hiking boots. You’ll need them to tackle Olympus Mons, the tallest planetary mountain in our solar system. It’s two and a half times the size of Everest!";
    distance.textContent = "225 mil. km";
    distanceTime.textContent = "9 months";
  });
}

// Moon
function functionMoon() {
  destinationTransition(() => {
    removeActiveTab();
    moon.classList.add("active-tab");

    destinationImage.src = "./assets/destination/image-moon.png";
    destinationHeading.textContent = "Moon";
    destinationDescription.textContent =
      "See our planet as you’ve never seen it before. A perfect relaxing trip away to help regain perspective and come back refreshed. While you’re there, take in some history by visiting the Luna 2 and Apollo 11 landing sites.";
    distance.textContent = "384,400 km";
    distanceTime.textContent = "3 days";
  });
}

// Europa
function functionEuropa() {
  destinationTransition(() => {
    removeActiveTab();
    europa.classList.add("active-tab");

    destinationImage.src = "./assets/destination/image-europa.png";
    destinationHeading.textContent = "Europa";
    destinationDescription.textContent =
      "The smallest of the four Galilean moons orbiting Jupiter, Europa is a winter lover’s dream. With an icy surface, it’s perfect for a bit of ice skating, curling, hockey, or simple relaxation in your snug wintery cabin.";
    distance.textContent = "628 mil. km";
    distanceTime.textContent = "3 years";
  });
}

// Titan
function functionTitan() {
  destinationTransition(() => {
    removeActiveTab();
    titan.classList.add("active-tab");

    destinationImage.src = "./assets/destination/image-titan.png";
    destinationHeading.textContent = "Titan";
    destinationDescription.textContent =
      "The only moon known to have a dense atmosphere other than Earth, Titan is a home away from home (just a few hundred degrees colder!). As a bonus, you get striking views of the Rings of Saturn.";
    distance.textContent = "1.6 bil. km";
    distanceTime.textContent = "9 years";
  });
}

const sections = document.querySelectorAll(".section");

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

const openNav = document.querySelector(".navigation");

const openNavBtn = document.querySelector(".navigation__open-btn");

const closeNav = document.querySelector(".section-destination");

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

function changeImage() {
  if (window.matchMedia("(max-width: 36.875em)").matches) {
    destinationImage.src = "./assets/destination/image-moon-tablet.png";
  } else {
    destinationImage.src = "./assets/destination/image-moon.png";
  }
}

changeImage();

// window.addEventListener("resize", changeImage);
