let lastScroll = 0;
const header = document.getElementById("header");

window.addEventListener("scroll", () => {
  if (!header) return;

  const currentScroll = window.pageYOffset;

  // hide/show header
  header.style.top = currentScroll > lastScroll ? "-120px" : "0";
  lastScroll = currentScroll;

  // add/remove class
  header.classList.toggle("scrolled", currentScroll > 50);
});


// ----------------- LANGUAGE SELECTOR -----------------
const selectedLang = document.getElementById("selected-lang");
const langOptions = document.getElementById("lang-options");

function applyLanguage(lang) {
  document.querySelectorAll("[data-en]").forEach(el => {
    const text = el.getAttribute(`data-${lang}`);
    if (!text) return;

    if (el.tagName === "INPUT") {
      el.placeholder = text;
    } else {
      el.textContent = text;
    }
  });
}

// Load saved language
const savedLang = localStorage.getItem("language") || "en";
applyLanguage(savedLang);

// Fix flag loading
const savedFlag = document.querySelector(`.flag-option[data-lang="${savedLang}"]`);
if (savedFlag && selectedLang) {
  const img = savedFlag.querySelector("img");
  if (img) selectedLang.querySelector("img").src = img.src;
}

// Toggle dropdown
if (selectedLang && langOptions) {
  selectedLang.addEventListener("click", () => {
    langOptions.style.display =
      langOptions.style.display === "block" ? "none" : "block";
  });
}

// Change language
document.querySelectorAll(".flag-option").forEach(flag => {
  flag.addEventListener("click", () => {
    const lang = flag.getAttribute("data-lang");
    localStorage.setItem("language", lang);
    applyLanguage(lang);

    const img = flag.querySelector("img");
    if (img && selectedLang) {
      selectedLang.querySelector("img").src = img.src;
    }

    if (langOptions) langOptions.style.display = "none";
  });
});

// Close dropdown outside click
document.addEventListener("click", (event) => {
  const selector = document.querySelector(".lang-selector");
  if (selector && !selector.contains(event.target)) {
    if (langOptions) langOptions.style.display = "none";
  }
});


// ----------------- FLATPICKR (SAFE INIT) -----------------
if (typeof flatpickr !== "undefined") {
  const checkinInput = document.getElementById("checkin");
  const checkoutInput = document.getElementById("checkout");

  if (checkinInput && checkoutInput) {
    const checkoutCalendar = flatpickr("#checkout", {
      dateFormat: "Y-m-d",
      minDate: new Date().fp_incr(1)
    });

    flatpickr("#checkin", {
      dateFormat: "Y-m-d",
      minDate: "today",
      onChange: function(selectedDates, dateStr) {
        checkoutCalendar.set("minDate", dateStr);
      }
    });
  }
}


// ----------------- BOOKING FORM -----------------
const bookingForm = document.getElementById("bookingForm");

if (bookingForm) {
  bookingForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const checkin = document.getElementById("checkin").value;
    const checkout = document.getElementById("checkout").value;
    const guests = document.getElementById("guests").value;

    if (!checkin || !checkout || !guests) {
      alert("Please fill in all required fields.");
      return;
    }

    if (new Date(checkout) <= new Date(checkin)) {
      alert("Check-out date must be after check-in date.");
      return;
    }

    alert("✅ Your Deluxe Room booking has been submitted!");
  });
}


// ----------------- LIGHTBOX / GALLERY -----------------
const mainImage = document.getElementById("mainImage");
const thumbs = document.querySelectorAll(".thumbs img");
const lightbox = document.getElementById("lightbox");

if (mainImage && lightbox) {
  const lightboxImg = document.getElementById("lightbox-img");
  const prevBtn = lightbox.querySelector(".prev");
  const nextBtn = lightbox.querySelector(".next");

  const galleryImages = [
    mainImage.src,
    ...Array.from(thumbs).map(img => img.src)
  ];

  let currentIndex = 0;

  function openLightbox(index) {
    currentIndex = index;
    lightbox.style.display = "flex";
    lightboxImg.src = galleryImages[currentIndex];
  }

  mainImage.addEventListener("click", () => openLightbox(0));

  thumbs.forEach((thumb, i) => {
    thumb.addEventListener("click", () => openLightbox(i + 1));
  });

  if (prevBtn) {
    prevBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      currentIndex = (currentIndex - 1 + galleryImages.length) % galleryImages.length;
      lightboxImg.src = galleryImages[currentIndex];
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      currentIndex = (currentIndex + 1) % galleryImages.length;
      lightboxImg.src = galleryImages[currentIndex];
    });
  }

  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) {
      lightbox.style.display = "none";
    }
  });
}