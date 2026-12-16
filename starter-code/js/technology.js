const intersectorOne = document.querySelector(".intersector1");
const intersectorTwo = document.querySelector(".intersector2");
const intersectorThree = document.querySelector(".intersector3");

const headingSub = document.querySelector(".heading-tertiary__sub");
const description = document.querySelector(".description");
const technologyImage = document.querySelector(".technology-image");

const textWrapper = document.querySelector(".text-wrapper");
const imageWrapper = document.querySelector(".image-wrapper");

const sections = document.querySelectorAll(".section");

const openNav = document.querySelector(".navigation");

const openNavBtn = document.querySelector(".navigation__open-btn");

const closeNav = document.querySelector(".section-technology");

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

// TECHNOLOGY DATA

const technologyData = {
  launchVehicle: {
    heading: "Launch Vehicle",
    description:
      "A launch vehicle or carrier rocket is a rocket-propelled vehicle used to carry a payload from Earth's surface to space, usually to Earth orbit or beyond. Our WEB-X carrier rocket is the most powerful in operation. Standing 150 metres tall, it's quite an awe-inspiring sight on the launch pad!",
    portrait: "./assets/technology/image-launch-vehicle-portrait.jpg",
    landscape: "./assets/technology/image-launch-vehicle-landscape.jpg",
  },

  spacePort: {
    heading: "Spaceport",
    description:
      "A spaceport or cosmodrome is a site for launching (or receiving) spacecraft, by analogy to the seaport for ships or airport for aircraft. Based in the famous Cape Canaveral, our spaceport is ideally situated to take advantage of the Earth's rotation for launch.",
    portrait: "./assets/technology/image-spaceport-portrait.jpg",
    landscape: "./assets/technology/image-spaceport-landscape.jpg",
  },

  spaceCapsule: {
    heading: "Space Capsule",
    description:
      "A space capsule is an often-crewed spacecraft that uses a blunt-body reentry capsule to reenter the Earth's atmosphere without wings. Our capsule is where you'll spend your time during the flight. It includes a space gym, cinema, and plenty of other activities to keep you entertained.",
    portrait: "./assets/technology/image-space-capsule-portrait.jpg",
    landscape: "./assets/technology/image-space-capsule-landscape.jpg",
  },
};

// KEEP TRACK OF THE CURRENT TECHNOLOGY

let currentTechnology = technologyData.launchVehicle;

// CHANGE IMAGE BASED ON SCREEN SIZE

function changeTechnologyImage() {
  const isTablet = window.matchMedia(
    "(min-width: 36em) and (max-width: 62em)",
  ).matches;

  technologyImage.src = isTablet
    ? currentTechnology.landscape
    : currentTechnology.portrait;
}

// INITIAL IMAGE
changeTechnologyImage();

// UPDATE IMAGE WHEN SCREEN SIZE CHANGES
window.addEventListener("resize", changeTechnologyImage);

// TRANSITION ANIMATION

function technologyTransition(callback) {
  textWrapper.classList.add("fade-out");
  imageWrapper.classList.add("fade-out");

  setTimeout(() => {
    callback();

    textWrapper.classList.remove("fade-out");
    imageWrapper.classList.remove("fade-out");
  }, 400);
}

// REMOVE ACTIVE BUTTON

function removeActiveIntersectors() {
  intersectorOne.classList.remove("active-intersector");
  intersectorTwo.classList.remove("active-intersector");
  intersectorThree.classList.remove("active-intersector");
}

// UPDATE TECHNOLOGY CONTENT

function updateTechnology(data) {
  currentTechnology = data;

  headingSub.textContent = data.heading;
  description.textContent = data.description;

  changeTechnologyImage();
}

// DISPLAY LAUNCH VEHICLE

function displayLaunchVehicle() {
  technologyTransition(() => {
    removeActiveIntersectors();

    intersectorOne.classList.add("active-intersector");

    updateTechnology(technologyData.launchVehicle);
  });
}

// DISPLAY SPACEPORT

function displaySpacePort() {
  technologyTransition(() => {
    removeActiveIntersectors();

    intersectorTwo.classList.add("active-intersector");

    updateTechnology(technologyData.spacePort);
  });
}

// DISPLAY SPACE CAPSULE

function displaySpaceCapsule() {
  technologyTransition(() => {
    removeActiveIntersectors();

    intersectorThree.classList.add("active-intersector");

    updateTechnology(technologyData.spaceCapsule);
  });
}

// BUTTON EVENTS

intersectorOne.addEventListener("click", displayLaunchVehicle);
intersectorTwo.addEventListener("click", displaySpacePort);
intersectorThree.addEventListener("click", displaySpaceCapsule);

// INITIAL IMAGE

changeTechnologyImage();

// UPDATE IMAGE WHEN SCREEN SIZE CHANGES

window.addEventListener("resize", changeTechnologyImage);

// SCROLL ANIMATION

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
