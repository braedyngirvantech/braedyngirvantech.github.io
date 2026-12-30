document.getElementById("year").textContent = new Date().getFullYear();

const track = document.getElementById("track");
const cards = Array.from(track.children);
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const dotsContainer = document.getElementById("dots");

let currentIndex = 0;

function getVisibleCount() {
  if (window.innerWidth <= 580) return 1;
  if (window.innerWidth <= 860) return 2;
  return 3;
}

function getMaxIndex() {
  return Math.max(0, cards.length - getVisibleCount());
}

function renderDots() {
  const maxIndex = getMaxIndex();
  dotsContainer.innerHTML = "";
  for (let i = 0; i <= maxIndex; i++) {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "dot" + (i === currentIndex ? " active" : "");
    dot.setAttribute("aria-label", `Go to slide ${i + 1}`);
    dot.addEventListener("click", () => {
      currentIndex = i;
      updateCarousel();
    });
    dotsContainer.appendChild(dot);
  }
}

function updateCarousel() {
  const maxIndex = getMaxIndex();
  currentIndex = Math.min(Math.max(currentIndex, 0), maxIndex);

  const gap = 18;
  const cardWidth = cards[0].getBoundingClientRect().width;
  const offset = currentIndex * (cardWidth + gap);
  track.style.transform = `translateX(-${offset}px)`;

  Array.from(dotsContainer.children).forEach((dot, i) => {
    dot.classList.toggle("active", i === currentIndex);
  });
}

prevBtn.addEventListener("click", () => {
  const maxIndex = getMaxIndex();
  currentIndex = currentIndex <= 0 ? maxIndex : currentIndex - 1;
  updateCarousel();
});

nextBtn.addEventListener("click", () => {
  const maxIndex = getMaxIndex();
  currentIndex = currentIndex >= maxIndex ? 0 : currentIndex + 1;
  updateCarousel();
});

window.addEventListener("resize", () => {
  renderDots();
  updateCarousel();
});

renderDots();
updateCarousel();