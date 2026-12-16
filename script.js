document.addEventListener("DOMContentLoaded", () => {
  // 1. Slideshow (10 រូបភាព)
  try {
    const sliderViewport = document.getElementById("sliderViewport");
    const slidesTrack = document.getElementById("slidesTrack");
    const slideItems = slidesTrack ? Array.from(slidesTrack.querySelectorAll(".slide-item")) : [];
    const slideCounter = document.getElementById("slideCounter");
    const prevBtn = document.getElementById("prevBtn");
    const nextBtn = document.getElementById("nextBtn");
    const dotsContainer = document.getElementById("dotsContainer");
    const playPauseBtn = document.getElementById("playPauseBtn");

    let currentSlide = 0;
    let isPlaying = true;
    let slideTimer = null;

    function renderSlide(index) {
      if (!slidesTrack || slideItems.length === 0) return;
      currentSlide = (index + slideItems.length) % slideItems.length;
      slidesTrack.style.transform = "translateX(-" + currentSlide * 100 + "%)";

      slideItems.forEach((item, i) => {
        item.classList.toggle("is-active", i === currentSlide);
      });

      if (slideCounter) {
        const num = String(currentSlide + 1).padStart(2, "0");
        const total = String(slideItems.length).padStart(2, "0");
        slideCounter.textContent = num + " / " + total;
      }

      if (dotsContainer) {
        Array.from(dotsContainer.children).forEach((dot, i) => {
          dot.classList.toggle("active", i === currentSlide);
        });
      }
    }

    function stopAutoSlide() {
      if (slideTimer) {
        clearInterval(slideTimer);
        slideTimer = null;
      }
    }

    function startAutoSlide() {
      stopAutoSlide();
      if (!isPlaying || slideItems.length <= 1) return;
      slideTimer = setInterval(() => {
        renderSlide(currentSlide + 1);
      }, 4000);
    }

    if (dotsContainer && slideItems.length > 0) {
      dotsContainer.innerHTML = "";
      slideItems.forEach((_, i) => {
        const dot = document.createElement("button");
        dot.type = "button";
        dot.className = "dot" + (i === 0 ? " active" : "");
        dot.setAttribute("aria-label", "ទៅកាន់ Slide ទី " + (i + 1));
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
        if (isPlaying) startAutoSlide();
        else stopAutoSlide();
      });
    }

    if (sliderViewport) {
      let startX = 0;
      sliderViewport.addEventListener("touchstart", (e) => {
        startX = e.changedTouches[0].screenX;
      }, { passive: true });
      sliderViewport.addEventListener("touchend", (e) => {
        const diff = e.changedTouches[0].screenX - startX;
        if (Math.abs(diff) > 40) {
          renderSlide(diff < 0 ? currentSlide + 1 : currentSlide - 1);
          startAutoSlide();
        }
      }, { passive: true });
    }

    renderSlide(0);
    startAutoSlide();
  } catch (err) {
    console.error("Slide error:", err);
  }

  // 2. ភ្លេងកំដរ (audio.mp3)
  try {
    const musicBtn = document.getElementById("musicBtn");
    const bgMusic = document.getElementById("bgMusic");
    if (musicBtn && bgMusic) {
      let playingAudio = false;
      musicBtn.addEventListener("click", async () => {
        try {
          if (!playingAudio) {
            await bgMusic.play();
            playingAudio = true;
            musicBtn.textContent = "🔇 បិទភ្លេង";
          } else {
            bgMusic.pause();
            playingAudio = false;
            musicBtn.textContent = "🎵 បើកភ្លេង";
          }
        } catch (e) {
          playingAudio = false;
          musicBtn.textContent = "🎵 បើកភ្លេង";
        }
      });
    }
  } catch (err) {
    console.error("Audio error:", err);
  }

  // 3. សៀវភៅរូបភាព ២៣ សន្លឹក (book-01.jpg ដល់ book-23.jpg)
  try {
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

    function renderBookPage(pageNum, animate = true) {
      const nextP = Math.max(1, Math.min(totalPages, pageNum));
      if (animate && bookSheet && nextP !== currentPage) {
        bookSheet.classList.add("flipping");
        setTimeout(() => bookSheet.classList.remove("flipping"), 180);
      }

      currentPage = nextP;
      const padded = String(currentPage).padStart(2, "0");
      const fileName = "book-" + padded + ".jpg";

      if (bookPageImg) {
        bookPageImg.src = fileName;
        bookPageImg.alt = "សន្លឹកទី " + padded;
      }
      if (bookBadge) bookBadge.textContent = "សន្លឹកទី " + padded + " / " + totalPages;
      if (bookIndicator) bookIndicator.textContent = padded + " / " + totalPages;
      if (bookFileHint) bookFileHint.textContent = fileName;
      if (bookPageTitle) {
        bookPageTitle.textContent =
          currentPage === 1
            ? "សន្លឹកទី " + padded + "៖ គម្របសៀវភៅប្រាសាទបាយ័ន"
            : "សន្លឹកទី " + padded + "៖ ប្រាសាទបាយ័ន";
      }
      if (pageSelect) pageSelect.value = String(currentPage);
      if (prevPageBtn) prevPageBtn.disabled = currentPage <= 1;
      if (nextPageBtn) nextPageBtn.disabled = currentPage >= totalPages;

      if (bookThumbsStrip) {
        Array.from(bookThumbsStrip.children).forEach((btn, idx) => {
          const active = idx + 1 === currentPage;
          btn.classList.toggle("active", active);
          if (active) {
            btn.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
          }
        });
      }
    }

    if (pageSelect) {
      pageSelect.innerHTML = "";
      for (let p = 1; p <= totalPages; p++) {
        const padded = String(p).padStart(2, "0");
        const opt = document.createElement("option");
        opt.value = String(p);
        opt.textContent = "សន្លឹកទី " + padded;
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
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "book-thumb-item" + (p === 1 ? " active" : "");
        btn.textContent = padded;
        btn.setAttribute("aria-label", "ទៅកាន់សន្លឹកទី " + padded);
        btn.addEventListener("click", () => renderBookPage(p));
        bookThumbsStrip.appendChild(btn);
      }
    }

    if (prevPageBtn) prevPageBtn.addEventListener("click", () => renderBookPage(currentPage - 1));
    if (nextPageBtn) nextPageBtn.addEventListener("click", () => renderBookPage(currentPage + 1));

    if (bookSheet) {
      let bookStartX = 0;
      bookSheet.addEventListener("touchstart", (e) => {
        bookStartX = e.changedTouches[0].screenX;
      }, { passive: true });
      bookSheet.addEventListener("touchend", (e) => {
        const diff = e.changedTouches[0].screenX - bookStartX;
        if (Math.abs(diff) > 40) {
          renderBookPage(diff < 0 ? currentPage + 1 : currentPage - 1);
        }
      }, { passive: true });
    }

    renderBookPage(1, false);
  } catch (err) {
    console.error("Book error:", err);
  }
});
