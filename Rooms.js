let lastScroll = 0;
const header = document.getElementById("header");

window.addEventListener("scroll", () => {
  const currentScroll = window.pageYOffset;

  if (currentScroll > lastScroll) {
    header.style.top = "-120px";
  } else {
    header.style.top = "0";
  }

  lastScroll = currentScroll;
});

/* LANGUAGE SELECTOR */
const selectedLang = document.getElementById("selected-lang");
const langOptions = document.getElementById("lang-options");

function applyLanguage(lang) {
  document.querySelectorAll("[data-en]").forEach(el => {
    const text = el.getAttribute(`data-${lang}`);
    if (el.tagName === "INPUT") {
      el.placeholder = text;
    } else {
      el.textContent = text;
    }
  });
}

/* LOAD SAVED LANGUAGE */
const savedLang = localStorage.getItem("language") || "en";
applyLanguage(savedLang);

const savedFlag = document.querySelector(`.flag-option[data-lang="${savedLang}"]`);
if (savedFlag) {
  selectedLang.querySelector("img").src = savedFlag.src;
}

/* TOGGLE LANGUAGE DROPDOWN */
selectedLang.addEventListener("click", () => {
  langOptions.style.display =
    langOptions.style.display === "block" ? "none" : "block";
});

/* CHANGE LANGUAGE */
document.querySelectorAll(".flag-option").forEach(flag => {
  flag.addEventListener("click", () => {
    const lang = flag.getAttribute("data-lang");
    localStorage.setItem("language", lang);
    applyLanguage(lang);
    selectedLang.querySelector("img").src = flag.src;
    langOptions.style.display = "none";
  });
});

/* CLOSE LANGUAGE MENU IF CLICK OUTSIDE */
document.addEventListener("click", function (event) {
  if (!document.querySelector(".lang-selector").contains(event.target)) {
    langOptions.style.display = "none";
  }
});

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});

/* ROOM POPUP + SLIDESHOW */
document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".room-card");
  const popup = document.getElementById("popup");
  const closeBtn = document.getElementById("close");

  const slideImg = document.getElementById("slide-img");
  const prevBtn = document.querySelector(".prev");
  const nextBtn = document.querySelector(".next");

  let currentImages = [];
  let index = 0;

  /* FUNCTION TO UPDATE IMAGE */
  function updateSlide() {
    if (currentImages.length > 0) {
      slideImg.src = currentImages[index];
    }
  }

  /* OPEN ROOM POPUP */
  cards.forEach(card => {
    card.addEventListener("click", () => {
      const lang = localStorage.getItem("language") || "en";

      document.getElementById("popup-name").innerText =
        card.getAttribute(`data-name-${lang}`);
      document.getElementById("popup-desc").innerText =
        card.getAttribute(`data-desc-${lang}`);
      document.getElementById("popup-price").innerText =
        card.getAttribute(`data-price-${lang}`);

      /* ROOM IMAGES */
      const roomName = card.getAttribute("data-name-en"); // use English key for matching
      if (roomName === "Deluxe Room") {
        currentImages = [
          "photo/Tlou aesthetic.jpg",
          "photo/Luxury hotel homepag.png",
          "photo/room1-3.jpg"
        ];
      } else if (roomName === "Luxury Suite") {
        currentImages = [
          "photo/Deluxe Five Star Hotel Standard Room.jpg",
          "photo/room2-2.jpg",
          "photo/room2-3.jpg"
        ];
      } else if (roomName === "Presidential Room") {
        currentImages = [
          "photo/3d Rendering Of A Modern And Natural Styled Bedroom Interior, Hotel Room, Hotel Bedroom, Bedroom Background Image And Wallpaper for Free Download.jpg",
          "photo/room3-2.jpg",
          "photo/room3-3.jpg"
        ];
      }

      index = 0;
      updateSlide();

      popup.style.display = "flex";
    });
  });

  /* NEXT SLIDE */
  nextBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    if (currentImages.length === 0) return;
    index = (index + 1) % currentImages.length;
    updateSlide();
  });

  /* PREVIOUS SLIDE */
  prevBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    if (currentImages.length === 0) return;
    index = (index - 1 + currentImages.length) % currentImages.length;
    updateSlide();
  });

  /* CLOSE POPUP */
  closeBtn.addEventListener("click", () => {
    popup.style.display = "none";
  });

  /* CLOSE IF CLICK OUTSIDE POPUP */
  popup.addEventListener("click", e => {
    if (e.target === popup) {
      popup.style.display = "none";
    }
  });
});
