document.addEventListener("DOMContentLoaded", function () {

  // ================= HEADER SCROLL =================
  let lastScroll = 0;
  const header = document.getElementById("header");

  window.addEventListener("scroll", () => {
    if (!header) return;
    const currentScroll = window.pageYOffset;
    header.style.top = currentScroll > lastScroll ? "-120px" : "0";
    lastScroll = currentScroll;
    header.classList.toggle("scrolled", currentScroll > 50);
  });

  // ================= LANGUAGE SELECTOR =================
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

  const savedLang = localStorage.getItem("language") || "en";
  applyLanguage(savedLang);
  const savedFlag = document.querySelector(`.flag-option[data-lang="${savedLang}"]`);
  if (savedFlag) {
    selectedLang.querySelector("img").src = savedFlag.src;
  }

  selectedLang.addEventListener("click", () => {
    langOptions.style.display = langOptions.style.display === "block" ? "none" : "block";
  });

  document.querySelectorAll(".flag-option").forEach(flag => {
    flag.addEventListener("click", () => {
      const lang = flag.getAttribute("data-lang");
      localStorage.setItem("language", lang);
      applyLanguage(lang);
      selectedLang.querySelector("img").src = flag.src;
      langOptions.style.display = "none";
    });
  });

  document.addEventListener("click", function (event) {
    if (!document.querySelector(".lang-selector").contains(event.target)) {
      langOptions.style.display = "none";
    }
  });

  // ================= LOGIN SYSTEM =================
const signupBtn = document.getElementById("signup-btn");
const signinBtn = document.getElementById("signin-btn");
const welcomeDiv = document.getElementById("welcome-message");

// Show logged user on page load
let currentUser = localStorage.getItem("currentUser") || sessionStorage.getItem("currentUser");
if (currentUser && welcomeDiv) {
  welcomeDiv.textContent = currentUser;
}

// SIGN UP
signupBtn?.addEventListener("click", () => {
  const username = document.getElementById("signup-user").value.trim();
  const email = document.getElementById("signup-email").value.trim();
  const password = document.getElementById("signup-pass").value.trim();
  const repeat = document.getElementById("signup-repeat").value.trim();

  if (!username || !email || !password || !repeat) return;
  if (password !== repeat) return;

  let users = JSON.parse(localStorage.getItem("users")) || [];

  // Prevent duplicate usernames
  if (users.find(u => u.username === username)) return;

  const hashed = CryptoJS.SHA256(password).toString();
  users.push({ username, email, password: hashed });
  localStorage.setItem("users", JSON.stringify(users));

  // Save current user and redirect
  localStorage.setItem("currentUser", username);
  window.location.href = "index.html";
});

// SIGN IN (by username)
signinBtn?.addEventListener("click", () => {
  const usernameInput = document.getElementById("signin-user");
  const passInput = document.getElementById("signin-pass");
  const username = usernameInput.value.trim();
  const password = passInput.value.trim();
  const keepSignedIn = document.getElementById("keep-signed-in")?.checked;

  let users = JSON.parse(localStorage.getItem("users")) || [];
  const hashed = CryptoJS.SHA256(password).toString();

  const user = users.find(u => u.username === username && u.password === hashed);

  // Clear old errors
  usernameInput.classList.remove("error");
  passInput.classList.remove("error");
  document.querySelectorAll(".error-message").forEach(el => el.remove());

  if (user) {
    if (keepSignedIn) {
      localStorage.setItem("currentUser", user.username);
    } else {
      sessionStorage.setItem("currentUser", user.username);
    }
    if (welcomeDiv) welcomeDiv.textContent = user.username;
    window.location.href = "index.html";   // ✅ redirect on success
  } else {
    usernameInput.classList.add("error");
    passInput.classList.add("error");
    const msg = document.createElement("div");
    msg.className = "error-message";
    msg.textContent = "Incorrect username or password";
    passInput.parentNode.appendChild(msg);
  }
});


  // Forgot Username
  document.getElementById("forgot-username")?.addEventListener("click", () => {
    const email = prompt("Enter your registered email:");
    let users = JSON.parse(localStorage.getItem("users")) || [];
    const user = users.find(u => u.email === email);
    if (user) {
      alert("Your username is: " + user.username);
    } else {
      alert("No account found with that email.");
    }
  });

  // Social login placeholders
  document.querySelectorAll(".social-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      alert("Social login with " + btn.textContent + " is not yet implemented.");
    });
  });



  // ================= LIGHTBOX =================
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
        currentIndex =
          (currentIndex - 1 + galleryImages.length) % galleryImages.length;
        lightboxImg.src = galleryImages[currentIndex];
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        currentIndex =
          (currentIndex + 1) % galleryImages.length;
        lightboxImg.src = galleryImages[currentIndex];
      });
    }

    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) {
        lightbox.style.display = "none";
      }
    });
  }

});