// Navbar scroll effect
const navbar = document.getElementById("navbar");

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

// Toggle menu for mobile
function toggleMenu() {
  document.getElementById("navLinks").classList.toggle("show");
}

// Hero background slider
const hero = document.getElementById("hero");

const heroImages = [
  "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=1600&q=80",
  "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1600&q=80",
  "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1600&q=80"
];

let heroIndex = 0;

function changeHeroBackground() {
  hero.style.backgroundImage = `url(${heroImages[heroIndex]})`;
  heroIndex = (heroIndex + 1) % heroImages.length;
}

// set first image immediately
changeHeroBackground();

// change every 5 seconds
setInterval(changeHeroBackground, 5000);


// Add background on scroll
window.addEventListener("scroll", function() {
  const header = document.querySelector("header");
  if (window.scrollY > 0) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});

// Auto-scroll carousel
let currentIndex = 0;
const track = document.getElementById("carouselTrack");
const cards = document.querySelectorAll(".card");
const visibleCards = 3; // show 3 at once
const totalCards = cards.length;

function moveCarousel() {
  currentIndex++;
  if (currentIndex > totalCards - visibleCards) {
    currentIndex = 0; // loop back
  }
  const offset = -(currentIndex * (cards[0].offsetWidth + 20));
  track.style.transform = `translateX(${offset}px)`;
}

setInterval(moveCarousel, 3000); // move every 3s

// Pop-in effect on scroll
const specialityCards = document.querySelectorAll(".card");

const observer = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.2 }
);

specialityCards.forEach(card => observer.observe(card));



// // Multi-card auto carousel
// let currentIndex = 0;
// const track = document.getElementById("carouselTrack");
// const cards = document.querySelectorAll(".card");
// const visibleCards = 3; // show 3 at once
// const totalCards = cards.length;

// function moveCarousel() {
//   currentIndex++;
//   if (currentIndex > totalCards - visibleCards) {
//     currentIndex = 0; // loop back
//   }
//   const offset = -(currentIndex * (cards[0].offsetWidth + 20));
//   track.style.transform = `translateX(${offset}px)`;
// }

// setInterval(moveCarousel, 3000); // move every 3s




