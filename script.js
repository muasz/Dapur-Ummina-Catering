// Mobile Navigation Drawer (Slide-in Left Drawer - Reference Style)
const hamburgerBtn = document.getElementById("hamburgerBtn");
const navMenu = document.getElementById("navMenu");

if (hamburgerBtn && navMenu) {
  // Inject mobile drawer header, divider, footer, and backdrop once
  const drawerHeader = document.createElement("div");
  drawerHeader.className = "mobile-drawer-only mobile-drawer__header";
  drawerHeader.innerHTML = `
    <div class="mobile-drawer__brand">Dapur Ummina<br />Catering Service</div>
    <button type="button" class="mobile-drawer__close" aria-label="Tutup menu navigasi">&times;</button>
  `;
  navMenu.prepend(drawerHeader);

  const drawerDivider = document.createElement("div");
  drawerDivider.className = "mobile-drawer-only mobile-drawer__divider";
  navMenu.appendChild(drawerDivider);

  const drawerFooter = document.createElement("div");
  drawerFooter.className = "mobile-drawer-only mobile-drawer__footer";
  drawerFooter.innerHTML = `
    <a href="https://wa.me/6287891882663" target="_blank" rel="noopener noreferrer" class="mobile-drawer__phone">
      +6287891882663
    </a>
    <div class="mobile-drawer__socials">
      <a href="https://www.facebook.com/dapurummina/" target="_blank" rel="noopener noreferrer" aria-label="Facebook Dapur Ummina">
        <svg viewBox="0 0 24 24" fill="currentColor"><path d="M15 3h3V0h-3c-3.3 0-6 2.7-6 6v3H6v4h3v11h4V13h3.3l.7-4H13V6c0-.6.4-1 1-1z"/></svg>
      </a>
      <a href="https://www.instagram.com/dapur.ummina/" target="_blank" rel="noopener noreferrer" aria-label="Instagram Dapur Ummina">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>
      </a>
      <a href="https://www.tiktok.com/@dapur.ummina" target="_blank" rel="noopener noreferrer" aria-label="TikTok Dapur Ummina">
        <svg viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.75a4.85 4.85 0 0 1-1.01-.06z"/></svg>
      </a>
      <a href="https://wa.me/6287891882663" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp Dapur Ummina">
        <img src="assets/images/icon-wa.png" alt="" />
      </a>
    </div>
  `;
  navMenu.appendChild(drawerFooter);

  const backdrop = document.createElement("div");
  backdrop.className = "mobile-nav-backdrop";
  document.body.appendChild(backdrop);

  const closeDrawerBtn = drawerHeader.querySelector(".mobile-drawer__close");

  const setDrawerState = (open) => {
    navMenu.classList.toggle("open", open);
    backdrop.classList.toggle("open", open);
    hamburgerBtn.setAttribute("aria-expanded", String(open));
  };

  hamburgerBtn.addEventListener("click", () => {
    setDrawerState(!navMenu.classList.contains("open"));
  });

  if (closeDrawerBtn) {
    closeDrawerBtn.addEventListener("click", () => setDrawerState(false));
  }

  backdrop.addEventListener("click", () => setDrawerState(false));

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && navMenu.classList.contains("open")) {
      setDrawerState(false);
    }
  });

  const mobileDropdownToggle = navMenu.querySelector(".nav-dropdown__toggle");
  const mobileDropdownParent = document.getElementById("navDropdown");
  if (mobileDropdownToggle && mobileDropdownParent) {
    mobileDropdownToggle.addEventListener("click", (e) => {
      if (window.innerWidth <= 980) {
        e.preventDefault();
        const isOpen = mobileDropdownParent.classList.toggle("open");
        mobileDropdownToggle.setAttribute("aria-expanded", String(isOpen));
      }
    });
  }

  navMenu.querySelectorAll("a:not(.nav-dropdown__toggle)").forEach((link) => {
    link.addEventListener("click", () => setDrawerState(false));
  });
}

// Menu Category Filtering
const filterButtons = document.querySelectorAll(".filter-btn");
const menuCards = document.querySelectorAll(".menu-card");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.getAttribute("data-filter");

    filterButtons.forEach((btn) => {
      btn.classList.remove("active");
      btn.setAttribute("aria-selected", "false");
    });
    button.classList.add("active");
    button.setAttribute("aria-selected", "true");

    menuCards.forEach((card) => {
      const category = card.getAttribute("data-category");
      if (filter === "all" || category === filter) {
        card.classList.remove("hidden");
      } else {
        card.classList.add("hidden");
      }
    });
  });
});

// Navbar Dropdown & Package Tile Pre-fill Integration
const navDropdown = document.getElementById("navDropdown");
const packageSelect = document.getElementById("packageSelect");
const packageTriggerLinks = document.querySelectorAll("[data-package]");

packageTriggerLinks.forEach((item) => {
  item.addEventListener("click", () => {
    const packageName = item.getAttribute("data-package");
    if (packageSelect && packageName) {
      packageSelect.value = packageName;
    }
    if (navDropdown) {
      navDropdown.classList.remove("open");
    }
  });
});

// Scroll-Reveal Entrance Animation for Photos & Cards
const revealTargets = document.querySelectorAll(
  ".promo-card, .package-tile, .paket-card, .about__image, .testimonial-card, .gallery-card"
);

if (revealTargets.length > 0) {
  revealTargets.forEach((el, index) => {
    el.classList.add("reveal-photo");
    el.style.transitionDelay = `${(index % 4) * 160}ms`;
    el.addEventListener(
      "transitionend",
      () => {
        el.style.transitionDelay = "0ms";
      },
      { once: true }
    );
  });

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.18 }
    );

    setTimeout(() => {
      revealTargets.forEach((el) => revealObserver.observe(el));
    }, 80);
  } else {
    revealTargets.forEach((el) => el.classList.add("is-visible"));
  }
}

// Gallery Lightbox Preview
const galleryLightbox = document.getElementById("galleryLightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxCaption = document.getElementById("lightboxCaption");
const lightboxClose = document.getElementById("lightboxClose");

if (galleryLightbox && lightboxImg && lightboxCaption) {
  document.querySelectorAll(".gallery-card").forEach((card) => {
    card.addEventListener("click", () => {
      const img = card.querySelector("img");
      if (!img) return;
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightboxCaption.textContent = card.getAttribute("data-caption") || img.alt;
      galleryLightbox.hidden = false;
    });
  });

  const closeLightbox = () => {
    galleryLightbox.hidden = true;
    lightboxImg.src = "";
  };

  if (lightboxClose) {
    lightboxClose.addEventListener("click", closeLightbox);
  }

  galleryLightbox.addEventListener("click", (e) => {
    if (e.target === galleryLightbox) closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !galleryLightbox.hidden) closeLightbox();
  });
}

// FAQ Accordion
const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach((item) => {
  const questionBtn = item.querySelector(".faq-question");
  const answer = item.querySelector(".faq-answer");
  if (!questionBtn || !answer) return;

  questionBtn.addEventListener("click", () => {
    const isOpen = item.classList.contains("open");

    faqItems.forEach((other) => {
      other.classList.remove("open");
      const otherBtn = other.querySelector(".faq-question");
      const otherAnswer = other.querySelector(".faq-answer");
      if (otherBtn) otherBtn.setAttribute("aria-expanded", "false");
      if (otherAnswer) otherAnswer.style.maxHeight = null;
    });

    if (!isOpen) {
      item.classList.add("open");
      questionBtn.setAttribute("aria-expanded", "true");
      answer.style.maxHeight = `${answer.scrollHeight}px`;
    }
  });
});

// Order Form Validation & WhatsApp Redirect
const orderForm = document.getElementById("orderForm");
const formFeedback = document.getElementById("formFeedback");
const WHATSAPP_NUMBER = "6287891882663";

if (orderForm && formFeedback) {
  // Set minimum date to today
  const eventDateInput = document.getElementById("eventDate");
  if (eventDateInput) {
    const today = new Date().toISOString().split("T")[0];
    eventDateInput.setAttribute("min", today);
  }

  orderForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("customerName")?.value.trim() || "";
    const phone = document.getElementById("customerPhone")?.value.trim() || "";
    const selectedPackage = packageSelect?.value || "";
    const portionCount = document.getElementById("portionCount")?.value.trim() || "";
    const eventDate = document.getElementById("eventDate")?.value || "";
    const notes = document.getElementById("notes")?.value.trim() || "-";

    if (!name || !phone || !selectedPackage || !portionCount || !eventDate) {
      formFeedback.textContent = "Mohon lengkapi seluruh kolom wajib sebelum mengirim pesanan.";
      formFeedback.className = "form-feedback form-feedback--error";
      return;
    }

    const message = [
      "Halo Dapur Ummina, saya ingin tanya pricelist / memesan katering:",
      "",
      `• Nama / Instansi: ${name}`,
      `• No. WhatsApp: ${phone}`,
      `• Paket Pilihan: ${selectedPackage}`,
      `• Estimasi Jumlah: ${portionCount} porsi/box`,
      `• Tanggal Acara: ${eventDate}`,
      `• Catatan: ${notes}`,
    ].join("\n");

    const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    formFeedback.textContent = "Mengalihkan ke WhatsApp dengan detail pesanan Anda...";
    formFeedback.className = "form-feedback form-feedback--success";

    window.open(waUrl, "_blank", "noopener,noreferrer");
  });
}
