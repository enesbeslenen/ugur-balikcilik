(function () {
  "use strict";

  const header = document.getElementById("header");
  const navToggle = document.getElementById("navToggle");
  const nav = document.getElementById("nav");
  const yearEl = document.getElementById("year");
  const contactForm = document.getElementById("contactForm");
  const galleryGrid = document.getElementById("galleryGrid");

  const WHATSAPP = "905423084440";

  const galleryItems = [
    {
      src: "assets/magaza.jpg",
      alt: "Uğur Balıkçılık dış cephe — Şanlıurfa taze balık vitrini ve balık restoranı",
      caption: "Mağazamız — dış cephe",
    },
    {
      src: "assets/menu1.jpg",
      alt: "Şanlıurfa taze balık tezgahı — günlük deniz ürünleri vitrini",
      caption: "Günlük taze balık tezgahı",
    },
    {
      src: "assets/menu2.jpg",
      alt: "Uğur Balıkçılık ızgara balık çeşitleri — kömür ateşinde taze balık",
      caption: "Izgara balık çeşitleri",
    },
    {
      src: "assets/menu3.jpg",
      alt: "Şanlıurfa balık restoranı ızgara levrek tabağı",
      caption: "Izgara levrek tabağı",
    },
    {
      src: "assets/menu4.jpg",
      alt: "Uğur Balıkçılık ızgara balık tabağı — salata ve limon ile servis",
      caption: "Izgara balık tabağı",
    },
  ];

  let lightboxIndex = 0;

  function init() {
    if (yearEl) yearEl.textContent = new Date().getFullYear();
    initHeader();
    initNav();
    initGallery();
    initContactForm();
    initSmoothNavClose();
  }

  function initHeader() {
    const topbarHideAfter = 120;

    window.addEventListener(
      "scroll",
      () => {
        const scrollY = window.scrollY;

        header.classList.toggle("scrolled", scrollY > 20);
        document.documentElement.classList.toggle(
          "is-topbar-hidden",
          scrollY > topbarHideAfter
        );
      },
      { passive: true }
    );
  }

  function initNav() {
    navToggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      navToggle.classList.toggle("active", open);
      navToggle.setAttribute("aria-expanded", String(open));
    });
  }

  function initSmoothNavClose() {
    nav.querySelectorAll('a[href^="#"]').forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("open");
        navToggle.classList.remove("active");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  function initGallery() {
    galleryGrid.innerHTML = galleryItems
      .map(
        (item, i) => `
          <button type="button" class="gallery__item${i === 0 ? " gallery__item--hero" : ""}" data-index="${i}" aria-label="${item.caption} — büyüt">
            <img src="${item.src}" alt="${item.alt}" loading="lazy" decoding="async">
            <span class="gallery__caption">${item.caption}</span>
          </button>`
      )
      .join("");

    galleryGrid.querySelectorAll(".gallery__item").forEach((btn) => {
      btn.addEventListener("click", () => openLightbox(Number(btn.dataset.index)));
    });

    document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
    document.getElementById("lightboxPrev").addEventListener("click", () => stepLightbox(-1));
    document.getElementById("lightboxNext").addEventListener("click", () => stepLightbox(1));

    document.getElementById("lightbox").addEventListener("click", (e) => {
      if (e.target.id === "lightbox") closeLightbox();
    });

    document.addEventListener("keydown", (e) => {
      const lb = document.getElementById("lightbox");
      if (lb.hidden) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") stepLightbox(-1);
      if (e.key === "ArrowRight") stepLightbox(1);
    });
  }

  function openLightbox(index) {
    lightboxIndex = index;
    updateLightbox();
    document.getElementById("lightbox").hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    document.getElementById("lightbox").hidden = true;
    document.body.style.overflow = "";
  }

  function stepLightbox(delta) {
    lightboxIndex = (lightboxIndex + delta + galleryItems.length) % galleryItems.length;
    updateLightbox();
  }

  function updateLightbox() {
    const item = galleryItems[lightboxIndex];
    document.getElementById("lightboxImg").src = item.src;
    document.getElementById("lightboxImg").alt = item.alt;
    document.getElementById("lightboxCaption").textContent = item.caption;
  }

  function initContactForm() {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(contactForm);
      const name = fd.get("name");
      const phone = fd.get("phone") || "";
      const message = fd.get("message");
      const text = encodeURIComponent(
        `Merhaba, web sitesinden yazıyorum.\n\nAd: ${name}\nTelefon: ${phone}\n\n${message}`
      );
      const wa = WHATSAPP;
      window.open(`https://wa.me/${wa}?text=${text}`, "_blank", "noopener,noreferrer");
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
