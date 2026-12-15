console.log("Bayon JS loaded");
function makePlaceholderSvg(label, subtitle, accentColor = "#f59e0b") {
  const safeTitle = String(label).replace(/[<>&"]/g, "");
  const safeSub = String(subtitle).replace(/[<>&"]/g, "");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="560" viewBox="0 0 800 560">
    <rect width="800" height="560" fill="#0f172a"/>
    <rect x="28" y="28" width="744" height="504" rx="20" fill="none" stroke="${accentColor}" stroke-opacity="0.45" stroke-width="3"/>
    <text x="400" y="250" text-anchor="middle" fill="#f8fafc" font-family="sans-serif" font-size="38" font-weight="700">${safeTitle}</text>
    <text x="400" y="305" text-anchor="middle" fill="#94a3b8" font-family="sans-serif" font-size="22">${safeSub}</text>
  </svg>`;
  return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}

function setImageWithCandidates(imgEl, candidates, fallbackSvg) {
  let idx = 0;

  function tryNext() {
    if (idx >= candidates.length) {
      imgEl.onerror = null;
      imgEl.src = fallbackSvg;
      return;
    }
    const nextSrc = candidates[idx++];
    imgEl.onerror = tryNext;
    imgEl.src = nextSrc;
  }

  tryNext();
}

function getSlideCandidates(n) {
  const padded = String(n).padStart(2, "0");
  return [
    `images/bayon-${padded}.jpg`,
    `images/bayon-${n}.jpg`,
    `bayon-${padded}.jpg`,
    `bayon-${n}.jpg`,
    `images/bayon-${padded}.png`,
    `images/bayon-${n}.png`
  ];
}

function getBookCandidates(n) {
  const padded = String(n).padStart(2, "0");
  return [
    `images/book-${padded}.jpg`,
    `images/book-${n}.jpg`,
    `books/book-${padded}.jpg`,
    `books/book-${n}.jpg`,
    `book-${padded}.jpg`,
    `book-${n}.jpg`,
    `images/book-${padded}.png`,
    `images/book-${n}.png`
  ];
}

// --- Section 1: Slideshow 10 រូបភាព + ភ្លេង ---
const track = document.getElementById("slidesTrack");
const slides = Array.from(document.querySelectorAll(".slide-item"));
const counter = document.getElementById("slideCounter");
const dotsContainer = document.getElementById("dotsContainer");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const playPauseBtn = document.getElementById("playPauseBtn");
const musicBtn = document.getElementById("musicBtn");
const bgMusic = document.getElementById("bgMusic");

const totalSlides = slides.length;
let currentIndex = 0;
let isPlaying = true;
let slideInterval = null;
const intervalTime = 3500;

slides.forEach((slide, idx) => {
  const num = idx + 1;
  const padded = String(num).padStart(2, "0");
  const img = slide.querySelector("img");
  if (img) {
    setImageWithCandidates(img, getSlideCandidates(num), makePlaceholderSvg(`Slide ${padded} / 10`, "Bayon Temple"));
  }

  const dot = document.createElement("button");
  dot.type = "button";
  dot.classList.add("dot");
  if (idx === 0) dot.classList.add("active");
  dot.setAttribute("aria-label", `រូបភាពទី ${num}`);
  dot.addEventListener("click", () => {
    goToSlide(idx);
    if (isPlaying) startAutoPlay();
  });
  dotsContainer.appendChild(dot);
});

const dots = Array.from(document.querySelectorAll(".dot"));

function updateSlide() {
  const padded = String(currentIndex + 1).padStart(2, "0");
  const totalPadded = String(totalSlides).padStart(2, "0");
  track.style.transform = `translateX(-${currentIndex * 100}%)`;
  counter.textContent = `${padded} / ${totalPadded}`;
  slides.forEach((s, idx) => s.classList.toggle("is-active", idx === currentIndex));
  dots.forEach((d, idx) => d.classList.toggle("active", idx === currentIndex));
}

function goToSlide(index) {
  currentIndex = (index + totalSlides) % totalSlides;
  updateSlide();
}

function nextSlide() {
  goToSlide(currentIndex + 1);
}

function prevSlide() {
  goToSlide(currentIndex - 1);
}

function startAutoPlay() {
  stopAutoPlay();
  slideInterval = setInterval(nextSlide, intervalTime);
  isPlaying = true;
  playPauseBtn.textContent = "⏸ ផ្អាក Slide";
}

function stopAutoPlay() {
  if (slideInterval) clearInterval(slideInterval);
  isPlaying = false;
  playPauseBtn.textContent = "▶ បន្ត Slide";
}

prevBtn.addEventListener("click", () => {
  prevSlide();
  if (isPlaying) startAutoPlay();
});

nextBtn.addEventListener("click", () => {
  nextSlide();
  if (isPlaying) startAutoPlay();
});

playPauseBtn.addEventListener("click", () => {
  if (isPlaying) {
    stopAutoPlay();
  } else {
    startAutoPlay();
  }
});

musicBtn.addEventListener("click", () => {
  if (bgMusic.paused) {
    bgMusic.play().then(() => {
      musicBtn.textContent = "🔇 បិទភ្លេង";
    }).catch(() => {
      alert("សូមពិនិត្យថាមានឯកសារភ្លេងនៅទីតាំង music/audio.mp3");
    });
  } else {
    bgMusic.pause();
    musicBtn.textContent = "🎵 បើកភ្លេង";
  }
});

let touchStartX = 0;
const viewport = document.getElementById("sliderViewport");
viewport.addEventListener("touchstart", (e) => {
  touchStartX = e.changedTouches[0].screenX;
}, { passive: true });

viewport.addEventListener("touchend", (e) => {
  const touchEndX = e.changedTouches[0].screenX;
  if (touchStartX - touchEndX > 40) {
    nextSlide();
    if (isPlaying) startAutoPlay();
  } else if (touchEndX - touchStartX > 40) {
    prevSlide();
    if (isPlaying) startAutoPlay();
  }
}, { passive: true });

updateSlide();
startAutoPlay();

// --- Section 3: សៀវភៅរូបភាព ២៣ សន្លឹក (បើកម្តង ១ សន្លឹក) ---
const TOTAL_BOOK_PAGES = 23;
const bookPages = Array.from({ length: TOTAL_BOOK_PAGES }, (_, i) => {
  const num = i + 1;
  return {
    pageNumber: num,
    title: `សន្លឹកទី ${num} — Bayon Temple Album`,
    note: `កំពុងបើកមើលសន្លឹកទី ${num} ក្នុងចំណោម ${TOTAL_BOOK_PAGES} សន្លឹក។ ចុចប៊ូតុង ឬអូសដើម្បីបើកសន្លឹកបន្ទាប់។`
  };
});

let currentBookPage = 0;
const bookSheet = document.getElementById("bookSheet");
const bookIndicator = document.getElementById("bookIndicator");
const bookBadge = document.getElementById("bookBadge");
const bookPageImg = document.getElementById("bookPageImg");
const bookPageTitle = document.getElementById("bookPageTitle");
const bookPageNote = document.getElementById("bookPageNote");
const prevPageBtn = document.getElementById("prevPageBtn");
const nextPageBtn = document.getElementById("nextPageBtn");
const pageSelect = document.getElementById("pageSelect");

for (let i = 0; i < TOTAL_BOOK_PAGES; i++) {
  const opt = document.createElement("option");
  opt.value = String(i);
  opt.textContent = `សន្លឹកទី ${i + 1} / ${TOTAL_BOOK_PAGES}`;
  pageSelect.appendChild(opt);
}

function renderBookPage(index, animate = true) {
  currentBookPage = (index + TOTAL_BOOK_PAGES) % TOTAL_BOOK_PAGES;
  const page = bookPages[currentBookPage];
  const padded = String(page.pageNumber).padStart(2, "0");
  const fallback = makePlaceholderSvg(`សន្លឹកទី ${page.pageNumber} / ${TOTAL_BOOK_PAGES}`, "Bayon Photo Book", "#f59e0b");

  if (animate) {
    bookSheet.classList.add("flipping");
    setTimeout(() => bookSheet.classList.remove("flipping"), 180);
  }

  setImageWithCandidates(bookPageImg, getBookCandidates(page.pageNumber), fallback);
  bookPageImg.alt = page.title;

  bookIndicator.textContent = `សន្លឹកទី ${page.pageNumber} / ${TOTAL_BOOK_PAGES}`;
  bookBadge.textContent = `ទំព័រ ${padded} / ${TOTAL_BOOK_PAGES}`;
  bookPageTitle.textContent = page.title;
  bookPageNote.textContent = page.note;
  pageSelect.value = String(currentBookPage);
}

prevPageBtn.addEventListener("click", () => renderBookPage(currentBookPage - 1));
nextPageBtn.addEventListener("click", () => renderBookPage(currentBookPage + 1));
pageSelect.addEventListener("change", (e) => renderBookPage(Number(e.target.value)));

let bookTouchStartX = 0;
bookSheet.addEventListener("touchstart", (e) => {
  bookTouchStartX = e.changedTouches[0].clientX;
}, { passive: true });
bookSheet.addEventListener("touchend", (e) => {
  const diff = e.changedTouches[0].clientX - bookTouchStartX;
  if (Math.abs(diff) > 40) {
    renderBookPage(diff < 0 ? currentBookPage + 1 : currentBookPage - 1);
  }
}, { passive: true });

renderBookPage(0, false);
