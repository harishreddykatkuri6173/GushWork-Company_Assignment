// Sticky Header Logic
const header = document.getElementById("sticky-header");
let lastScrollY = window.scrollY;

window.addEventListener("scroll", () => {
  if (window.scrollY > 100 && window.scrollY > lastScrollY) {
    header.classList.remove("hidden");
  } else if (window.scrollY < lastScrollY) {
    header.classList.add("hidden");
  }
  lastScrollY = window.scrollY;
});

// Carousel Logic
const carousel = document.querySelector(".carousel-container");
const items = document.querySelectorAll(".carousel-item");
const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");

let index = 0;

function showSlide(i) {
  carousel.style.transform = `translateX(${-i * 100}%)`;
}

prevBtn.addEventListener("click", () => {
  index = (index > 0) ? index - 1 : items.length - 1;
  showSlide(index);
});

nextBtn.addEventListener("click", () => {
  index = (index < items.length - 1) ? index + 1 : 0;
  showSlide(index);
});