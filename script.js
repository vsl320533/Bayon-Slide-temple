document.addEventListener("DOMContentLoaded", () => {
  // ==========================================
  // Section 01: Slideshow (10 រូបភាព) + ភ្លេង
  // ==========================================
  const sliderViewport = document.getElementById("sliderViewport");
  const slidesTrack = document.getElementById("slidesTrack");
  const slideItems = slidesTrack ? Array.from(slidesTrack.querySelectorAll(".slide-item")) : [];
  const slideCounter = document.getElementById("slideCounter");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");
  const dotsContainer = document.getElementById("dotsContainer");
  const playPauseBtn = document.getElementById("playPauseBtn");
  const musicBtn = document.getElementById("musicBtn");
  const bgMusic = document.getElementById("bgMusic");

  let currentSlide = 0;
  let isPlaying = true;
  let slideTimer = null;

  function renderSlide(index) {
    if (!slidesTrack || slideItems.length === 0) return;
    currentSlide = (index + slideItems.length) % slideItems.length;
    slidesTrack.style.transform = `translateX(-${currentSlide * 100}%)`;

    slideItems.forEach((item, i) => {
      item.classList.toggle("is-active", i === currentSlide);
    });

    if (slideCounter) {
      const num = String(currentSlide + 1).padStart(2, "0");
      const total = String(slideItems.length).padStart(2, "0");
      slideCounter.textContent = `${num} / ${total}`;
    }

    if (dotsContainer) {
      Array.from(dotsContainer.children).forEach((dot, i) => {
        dot.classList.toggle("active", i === currentSlide);
      });
    }
  }

  function startAutoSlide() {
    stopAutoSlide();
    if (!isPlaying || slideItems.length <= 1) return;
    slideTimer = setInterval(() => {
      renderSlide(currentSlide + 1);
    }, 4000);
  }

  function stopAutoSlide() {
    if (slideTimer) {
      clearInterval(slideTimer);
      slideTimer = null;
    }
  }

  if (dotsContainer && slideItems.length > 0) {
    dotsContainer.innerHTML = "";
    slideItems.forEach((_, i) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "dot" + (i === 0 ? " active" : "");
      dot.setAttribute("aria-label", `ទៅកាន់ Slide ទី ${i + 1}`);
      dot.addEventListener("click", () => {
        renderSlide(i);
        startAutoSlide();
      });
      dotsContainer.appendChild(dot);
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      renderSlide(currentSlide - 1);
      startAutoSlide();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      renderSlide(currentSlide + 1);
      startAutoSlide();
    });
  }

  if (playPauseBtn) {
    playPauseBtn.addEventListener("click", () => {
      isPlaying = !isPlaying;
      playPauseBtn.textContent = isPlaying ? "⏸ ផ្អាក Slide" : "▶ ចាក់ Slide";
      if (isPlaying) {
        startAutoSlide();
      } else {
        stopAutoSlide();
      }
    });
  }

  // អូសឆ្វេង/ស្តាំលើ Slide Viewport
  if (sliderViewport) {
    let touchStartX = 0;
    sliderViewport.addEventListener(
      "touchstart",
      (e) => {
        touchStartX = e.changedTouches[0].screenX;
      },
      { passive: true }
    );
    sliderViewport.addEventListener(
      "touchend",
      (e) => {
        const diffX = e.changedTouches[0].screenX - touchStartX;
        if (Math.abs(diffX) > 40) {
          if (diffX < 0) {
            renderSlide(currentSlide + 1);
          } else {
            renderSlide(currentSlide - 1);
          }
          startAutoSlide();
        }
      },
      { passive: true }
    );
  }

  // ប៊ូតុងបើក/បិទភ្លេង
  if (musicBtn && bgMusic) {
    let musicOn = false;
    musicBtn.addEventListener("click", async () => {
      try {
        if (!musicOn) {
          await bgMusic.play();
          musicOn = true;
          musicBtn.textContent = "🔇 បិទភ្លេង";
        } else {
          bgMusic.pause();
          musicOn = false;
          musicBtn.textContent = "🎵 បើកភ្លេង";
        }
      } catch (e) {
        musicOn = false;
        musicBtn.textContent = "🎵 បើកភ្លេង";
        console.warn("Audio play blocked or missing file:", e);
      }
    });
  }

  renderSlide(0);
  startAutoSlide();

  // ==========================================
  // Section 03: សៀវភៅរូបភាព ២៣ សន្លឹក (books/)
  // ==========================================
  const totalPages = 23;
  const bookSheet = document.getElementById("bookSheet");
  const bookPageImg = document.getElementById("bookPageImg");
  const bookBadge = document.getElementById("bookBadge");
  const bookFileHint = document.getElementById("bookFileHint");
  const bookIndicator = document.getElementById("bookIndicator");
  const bookPageTitle = document.getElementById("bookPageTitle");
  const prevPageBtn = document.getElementById("prevPageBtn");
  const nextPageBtn = document.getElementById("nextPageBtn");
  const pageSelect = document.getElementById("pageSelect");
  const bookThumbsStrip = document.getElementById("bookThumbsStrip");

  let currentPage = 1;

  function renderBookPage(pageNum) {
    currentPage = Math.max(1, Math.min(totalPages, pageNum));
    const padded = String(currentPage).padStart(2, "0");
    const imgPath = `books/book-${padded}.jpg`;

    if (bookPageImg) {
      bookPageImg.onerror = () => {
        // សាកល្បង fallback ទៅ .JPG ប្រសិនបើ .jpg មិនឃើញ
        if (bookPageImg.src.endsWith(`.jpg`)) {
          bookPageImg.src = `books/book-${padded}.jpg`;
        } else {
          bookPageImg.onerror = null;
        }
      };
      bookPageImg.src = imgPath;
      bookPageImg.alt = `សន្លឹកទី ${padded}`;
    }

    if (bookBadge) bookBadge.textContent = `សន្លឹកទី ${padded} / ${totalPages}`;
    if (bookIndicator) bookIndicator.textContent = `${padded} / ${totalPages}`;
    if (bookFileHint) bookFileHint.textContent = imgPath;
    if (bookPageTitle) {
      bookPageTitle.textContent =
        currentPage === 1
          ? `សន្លឹកទី ${padded}៖ គម្របសៀវភៅប្រាសាទបាយ័ន`
          : `សន្លឹកទី ${padded}៖ ប្រាសាទបាយ័ន`;
    }
    if (pageSelect) pageSelect.value = String(currentPage);

    if (prevPageBtn) prevPageBtn.disabled = currentPage <= 1;
    if (nextPageBtn) nextPageBtn.disabled = currentPage >= totalPages;

    if (bookThumbsStrip) {
      Array.from(bookThumbsStrip.children).forEach((btn, idx) => {
        const isActive = idx + 1 === currentPage;
        btn.classList.toggle("active", isActive);
        if (isActive) {
          btn.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
        }
      });
    }
  }

  if (pageSelect) {
    pageSelect.innerHTML = "";
    for (let p = 1; p <= totalPages; p++) {
      const opt = document.createElement("option");
      opt.value = String(p);
      opt.textContent = `សន្លឹកទី ${String(p).padStart(2, "0")}`;
      pageSelect.appendChild(opt);
    }
    pageSelect.addEventListener("change", (e) => {
      renderBookPage(Number(e.target.value));
    });
  }

  if (bookThumbsStrip) {
    bookThumbsStrip.innerHTML = "";
    for (let p = 1; p <= totalPages; p++) {
      const padded = String(p).padStart(2, "0");
      const thumbBtn = document.createElement("button");
      thumbBtn.type = "button";
      thumbBtn.className = "thumb-item" + (p === 1 ? " active" : "");
      thumbBtn.textContent = padded;
      thumbBtn.setAttribute("aria-label", `ទៅកាន់សន្លឹកទី ${padded}`);
      thumbBtn.addEventListener("click", () => renderBookPage(p));
      bookThumbsStrip.appendChild(thumbBtn);
    }
  }

  if (prevPageBtn) {
    prevPageBtn.addEventListener("click", () => renderBookPage(currentPage - 1));
  }
  if (nextPageBtn) {
    nextPageBtn.addEventListener("click", () => renderBookPage(currentPage + 1));
  }

  // អូសឆ្វេង/ស្តាំលើសន្លឹកសៀវភៅ
  if (bookSheet) {
    let bookTouchStartX = 0;
    bookSheet.addEventListener(
      "touchstart",
      (e) => {
        bookTouchStartX = e.changedTouches[0].screenX;
      },
      { passive: true }
    );
    bookSheet.addEventListener(
      "touchend",
      (e) => {
        const diffX = e.changedTouches[0].screenX - bookTouchStartX;
        if (Math.abs(diffX) > 40) {
          if (diffX < 0) {
            renderBookPage(currentPage + 1);
          } else {
            renderBookPage(currentPage - 1);
          }
        }
      },
      { passive: true }
    );
  }

  renderBookPage(1);
});
