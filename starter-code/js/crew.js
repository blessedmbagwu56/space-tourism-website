const authorsImage = document.querySelector(".author");
const headingSub = document.querySelector(".heading-sub");
const headingMain = document.querySelector("#heading-main");
const description = document.querySelector(".bio");
const intersectorOne = document.querySelector(".intersector1");
const intersectorTwo = document.querySelector(".intersector2");
const intersectorThree = document.querySelector(".intersector3");
const intersectorFour = document.querySelector(".intersector4");

const authorsTextWrapper = document.querySelector(".authors-text-wrapper");
const crewImageWrapper = document.querySelector(".crew-image-wrapper");

const openNav = document.querySelector(".navigation");

const openNavBtn = document.querySelector(".navigation__open-btn");

const closeNav = document.querySelector(".section-crew");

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

intersectorOne.addEventListener("click", functionIntersectorOne);
intersectorTwo.addEventListener("click", functionIntersectorTwo);
intersectorThree.addEventListener("click", functionIntersectorThree);
intersectorFour.addEventListener("click", functionIntersectorFour);

function crewTransition(callback) {
  authorsTextWrapper.classList.add("fade-out");
  crewImageWrapper.classList.add("fade-out");

  setTimeout(() => {
    callback();

    authorsTextWrapper.classList.remove("fade-out");
    crewImageWrapper.classList.remove("fade-out");
  }, 400);
}

function removeActiveIntersectionFunction() {
  intersectorOne.classList.remove("active-intersector");
  intersectorTwo.classList.remove("active-intersector");
  intersectorThree.classList.remove("active-intersector");
  intersectorFour.classList.remove("active-intersector");
}

function functionIntersectorOne() {
  crewTransition(() => {
    removeActiveIntersectionFunction();
    intersectorOne.classList.add("active-intersector");

    headingSub.textContent = "Commander";
    headingMain.textContent = "Douglas Hurley";
    description.textContent =
      "Douglas Gerald Hurley is an American engineer, former Marine Corps pilot and former NASA astronaut. He launched into space for the third time as commander of Crew Dragon Demo-2.";
    authorsImage.src = "./assets/crew/image-douglas-hurley.png";
  });
}

function functionIntersectorTwo() {
  crewTransition(() => {
    removeActiveIntersectionFunction();
    intersectorTwo.classList.add("active-intersector");

    headingSub.textContent = "Mission Specialist";
    headingMain.textContent = "Mark Shuttleworth";
    description.textContent =
      "Mark Richard Shuttleworth is the founder and CEO of Canonical, the company behind the Linux-based Ubuntu operating system. Shuttleworth became the first South African to travel to space as a space tourist.";
    authorsImage.src = "./assets/crew/image-mark-shuttleworth.png";
  });
}

function functionIntersectorThree() {
  crewTransition(() => {
    removeActiveIntersectionFunction();
    intersectorThree.classList.add("active-intersector");

    headingSub.textContent = "Pilot";
    headingMain.textContent = "Victor Glover";
    description.textContent =
      "Pilot on the first operational flight of the SpaceX Crew Dragon to the International Space Station. Glover is a commander in the U.S. Navy where he pilots an F/A-18. He was a crew member of Expedition 64, and served as a station systems flight engineer.";
    authorsImage.src = "./assets/crew/image-victor-glover.png";
  });
}

function functionIntersectorFour() {
  crewTransition(() => {
    removeActiveIntersectionFunction();
    intersectorFour.classList.add("active-intersector");

    headingSub.textContent = "Flight Engineer";
    headingMain.textContent = "Anoshe Asari";
    description.textContent =
      "Anousheh Ansari is an Iranian American engineer and co-founder of Prodea Systems. Ansari was the fourth self-funded space tourist, the first self-funded woman to fly to the ISS, and the first Iranian in space.";
    authorsImage.src = "./assets/crew/image-anousheh-ansari.png";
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
