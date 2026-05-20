(function () {
  "use strict";

  const GOOGLE_MAPS_URL =
    "https://www.google.com/maps/search/?api=1&query=37.170529,38.800109";

  const AUTO_INTERVAL_MS = 4500;

  const REVIEWS_DATA = {
    rating: 4.3,
    totalReviews: 1059,
    reviews: [
      {
        author: "Murat K.",
        rating: 5,
        text: "Balıklar her zaman taze, ızgara levrek muhteşemdi. Personel ilgili ve güler yüzlü, kesinlikle tavsiye ederim.",
        relativeTime: "2 hafta önce",
      },
      {
        author: "Ayşe Y.",
        rating: 5,
        text: "Şanlıurfa'da balık için en güvenilir adres. Vitrin tertemiz, fiyatlar uygun, ailece sık sık geliyoruz.",
        relativeTime: "1 ay önce",
      },
      {
        author: "Fatma S.",
        rating: 5,
        text: "1989'dan beri hizmet veren köklü bir işletme. Palamut ve hamsi taptaze çıktı, mezeler de harikaydı.",
        relativeTime: "2 ay önce",
      },
      {
        author: "Zeynep T.",
        rating: 5,
        text: "Güveçte alabalık ve karides güveç favorimiz oldu. Ortam temiz, servis hızlı — tekrar geleceğiz.",
        relativeTime: "3 ay önce",
      },
      {
        author: "Emine H.",
        rating: 5,
        text: "Misafirlerimizi buraya götürdük, hepsi çok beğendi. Hem taze balık satışı hem restoran tarafı profesyonel.",
        relativeTime: "5 ay önce",
      },
      {
        author: "Hasan B.",
        rating: 5,
        text: "Levrek ve çupra her zaman taze. Paket serviste de sıcak ve lezzetli geliyor, düzenli müşteriyiz.",
        relativeTime: "6 ay önce",
      },
    ],
  };

  const track = document.getElementById("reviewsTrack");
  const ratingValue = document.getElementById("ratingValue");
  const ratingStars = document.getElementById("ratingStars");
  const reviewCount = document.getElementById("reviewCount");
  const reviewsNote = document.getElementById("reviewsNote");
  const prevBtn = document.getElementById("reviewsPrev");
  const nextBtn = document.getElementById("reviewsNext");

  let autoTimer = null;
  let isPaused = false;

  function formatReviewCount(count) {
    if (count >= 1000) {
      const bin = count / 1000;
      const rounded = Math.round(bin * 10) / 10;
      return rounded.toFixed(1).replace(".", ",") + "B";
    }
    return String(count);
  }

  function renderStars(rating, container) {
    const full = Math.round(rating);
    let html = "";
    for (let i = 1; i <= 5; i++) {
      html += `<span class="${i <= full ? "" : "empty"}">★</span>`;
    }
    container.innerHTML = html;
  }

  function escapeHtml(str) {
    const d = document.createElement("div");
    d.textContent = str || "";
    return d.innerHTML;
  }

  function renderReviewCard(review) {
    const initial = (review.author || "?").charAt(0).toUpperCase();
    let stars = "";
    for (let i = 1; i <= 5; i++) {
      stars += `<span class="${i <= review.rating ? "" : "empty"}">★</span>`;
    }
    return `
      <article class="review-card">
        <header class="review-card__header">
          <div class="review-card__avatar">${initial}</div>
          <div class="review-card__meta">
            <strong>${escapeHtml(review.author)}</strong>
            <small>${escapeHtml(review.relativeTime || "")}</small>
          </div>
        </header>
        <div class="review-card__stars" aria-label="${review.rating} yıldız">${stars}</div>
        <p>${escapeHtml(review.text)}</p>
        <span class="review-card__source">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 110-5 2.5 2.5 0 010 5z"/></svg>
          Google Maps
        </span>
      </article>`;
  }

  function getScrollStep() {
    const card = track.querySelector(".review-card");
    if (!card) return 360;
    const style = getComputedStyle(track);
    const gap = parseFloat(style.gap) || 20;
    return card.offsetWidth + gap;
  }

  function getSetWidth() {
    return track.scrollWidth / 2;
  }

  function normalizeScroll() {
    const setWidth = getSetWidth();
    if (setWidth <= 0) return;

    if (track.scrollLeft >= setWidth - 1) {
      track.style.scrollBehavior = "auto";
      track.scrollLeft -= setWidth;
      track.style.scrollBehavior = "smooth";
    }
  }

  function scrollByStep(direction) {
    const step = getScrollStep() * direction;
    const setWidth = getSetWidth();

    if (direction < 0 && track.scrollLeft <= 1) {
      track.style.scrollBehavior = "auto";
      track.scrollLeft = setWidth;
      track.style.scrollBehavior = "smooth";
    }

    track.scrollBy({ left: step, behavior: "smooth" });
  }

  function scrollNext() {
    scrollByStep(1);
  }

  function scrollPrev() {
    scrollByStep(-1);
  }

  function startAutoPlay() {
    stopAutoPlay();
    autoTimer = window.setInterval(scrollNext, AUTO_INTERVAL_MS);
  }

  function stopAutoPlay() {
    if (autoTimer) {
      window.clearInterval(autoTimer);
      autoTimer = null;
    }
  }

  function displayReviews() {
    const { rating, totalReviews, reviews } = REVIEWS_DATA;
    const cardsHtml = reviews.map(renderReviewCard).join("");

    ratingValue.textContent = rating.toFixed(1);
    renderStars(rating, ratingStars);
    reviewCount.textContent = formatReviewCount(totalReviews);

    track.innerHTML = cardsHtml + cardsHtml;

    reviewsNote.innerHTML =
      'Google Maps müşteri yorumlarından örnekler. <a href="' +
      GOOGLE_MAPS_URL +
      '" target="_blank" rel="noopener noreferrer">Tüm yorumları görüntüle</a>';
  }

  function initCarousel() {
    track.addEventListener("scroll", normalizeScroll, { passive: true });

    prevBtn.addEventListener("click", () => {
      scrollPrev();
      if (!isPaused) startAutoPlay();
    });

    nextBtn.addEventListener("click", () => {
      scrollNext();
      if (!isPaused) startAutoPlay();
    });

    const carousel = track.closest(".reviews__carousel");
    if (carousel) {
      carousel.addEventListener("mouseenter", () => {
        isPaused = true;
        stopAutoPlay();
      });
      carousel.addEventListener("mouseleave", () => {
        isPaused = false;
        startAutoPlay();
      });
    }

    window.addEventListener("resize", normalizeScroll);

    startAutoPlay();
  }

  document.addEventListener("DOMContentLoaded", () => {
    displayReviews();
    initCarousel();
  });
})();
