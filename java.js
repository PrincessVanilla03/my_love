// all images used in slideshow (same order as thumbnails)
const images = [
  "funny/Am I The Only One Around Here.png",
  "funny/Burning House Girl.png",
  "funny/Don't You Squidward.png",
  "funny/Drake Hotline Bling.png",
  "funny/elmo fire.png",
  "funny/I Bet He's Thinking About Other Women.png",
  "funny/Uncle Sam.png",
  "funny/Red pill blue pill.png",
  "funny/side eye teddy.png",
  "funny/Smiling Cat.png",
  "funny/Swerving Car.png",
  "funny/Thinking Black Guy.png",
  "funny/Types of Headaches meme.png"
];

let current = 0;

const slideImage = document.getElementById("slideImage");
const thumbnails = document.querySelectorAll(".thumbnails img");

// show selected slide
function showSlide(index) {
  current = index;
  slideImage.src = images[current];

  // active thumbnail highlight
  thumbnails.forEach((thumb, i) => {
    thumb.classList.toggle("active", i === current);
  });
}

// next / previous buttons
function nextSlide() {
  current = (current + 1) % images.length;
  showSlide(current);
}

function prevSlide() {
  current = (current - 1 + images.length) % images.length;
  showSlide(current);
}

// click on thumbnails
thumbnails.forEach((thumb, index) => {
  thumb.addEventListener("click", () => {
    showSlide(index);
  });
});

// auto slideshow (optional)
let autoSlide = setInterval(nextSlide, 4000);

// pause when hovering over main image
slideImage.addEventListener("mouseenter", () => clearInterval(autoSlide));
slideImage.addEventListener("mouseleave", () => {
  autoSlide = setInterval(nextSlide, 4000);
});

// initial load
showSlide(0);

console.log("slideshow ready 😎");


