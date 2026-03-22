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

document.addEventListener("DOMContentLoaded", () => {
  const welcomeDiv = document.getElementById("welcome-message");
  const loginLink = document.getElementById("login-link");

  const currentUser = localStorage.getItem("currentUser");

  if (currentUser && welcomeDiv) {
    welcomeDiv.textContent = "👤 " + currentUser;
  }

  if (loginLink) {
    loginLink.addEventListener("click", (e) => {
      e.preventDefault();
      if (currentUser) {
        window.location.href = "account.html";
      } else {
        window.location.href = "login.html";
      }
    });
  }
});
