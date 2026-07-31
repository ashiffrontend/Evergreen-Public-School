(function () {
  "use strict";

  const navToggle = document.querySelector(".nav-toggle");
  const navMenu = document.querySelector(".nav-menu");
  const navLinks = document.querySelectorAll(".nav-menu a, .footer-links a");
  const backToTop = document.querySelector(".back-to-top");
  const revealItems = document.querySelectorAll(".reveal");
  const counterItems = document.querySelectorAll("[data-counter]");
  const galleryButtons = document.querySelectorAll(".gallery-item");
  const lightbox = document.querySelector(".lightbox");
  const lightboxImage = lightbox ? lightbox.querySelector("img") : null;
  const lightboxClose = document.querySelector(".lightbox-close");

  function closeMenu() {
    if (!navToggle || !navMenu) return;
    navToggle.classList.remove("is-active");
    navMenu.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open navigation menu");
  }

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", function () {
      const isOpen = navMenu.classList.toggle("is-open");
      navToggle.classList.toggle("is-active", isOpen);
      navToggle.setAttribute("aria-expanded", String(isOpen));
      navToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
    });
  }

  navLinks.forEach(function (link) {
    link.addEventListener("click", closeMenu);
  });

  function animateCounter(counter) {
    const target = Number(counter.dataset.target || 0);
    const prefix = counter.dataset.prefix || "";
    const suffix = counter.dataset.suffix || "";
    const duration = 1200;
    const startTime = performance.now();

    function update(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = prefix === "250-"
        ? 250 + Math.round((target - 250) * eased)
        : Math.round(target * eased);

      if (prefix === "250-") {
        counter.textContent = `${prefix}${value}${suffix}`;
      } else {
        counter.textContent = `${value}${suffix}`;
      }

      if (progress < 1) {
        requestAnimationFrame(update);
      } else if (prefix === "250-") {
        counter.textContent = "250-300";
      }
    }

    requestAnimationFrame(update);
  }

  const revealObserver = "IntersectionObserver" in window
    ? new IntersectionObserver(function (entries, observer) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");

          if (entry.target.hasAttribute("data-counter") && !entry.target.dataset.done) {
            entry.target.dataset.done = "true";
            animateCounter(entry.target);
          }

          observer.unobserve(entry.target);
        });
      }, { threshold: 0.16 })
    : null;

  revealItems.forEach(function (item) {
    if (revealObserver) {
      revealObserver.observe(item);
    } else {
      item.classList.add("is-visible");
    }
  });

  counterItems.forEach(function (counter) {
    if (revealObserver) {
      revealObserver.observe(counter);
    } else {
      animateCounter(counter);
    }
  });

  function openLightbox(image) {
    if (!lightbox || !lightboxImage) return;
    lightboxImage.src = image.src;
    lightboxImage.alt = image.alt;
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    if (lightboxClose) lightboxClose.focus();
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.hidden = true;
    document.body.style.overflow = "";
  }

  galleryButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const image = button.querySelector("img");
      if (image) openLightbox(image);
    });
  });

  if (lightboxClose) {
    lightboxClose.addEventListener("click", closeLightbox);
  }

  if (lightbox) {
    lightbox.addEventListener("click", function (event) {
      if (event.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      closeMenu();
      closeLightbox();
    }
  });

  function updateBackToTop() {
    if (!backToTop) return;
    backToTop.classList.toggle("is-visible", window.scrollY > 560);
  }

  window.addEventListener("scroll", updateBackToTop, { passive: true });
  updateBackToTop();

  if (backToTop) {
    backToTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
}());
