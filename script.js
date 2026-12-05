
const loader = document.getElementById("loader");
const languageBtn = document.getElementById("languageBtn");
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");
const heroImage = document.getElementById("heroImage");
const changingWord = document.getElementById("changingWord");
const scrollProgress = document.getElementById("scrollProgress");

// Loading screen
window.addEventListener("load", () => {
  setTimeout(() => loader.classList.add("hide"), 700);
});

// Animated hero images
const images = [
  "https://images.unsplash.com/photo-1518770660439-4636190af475?w=900&auto=format&fit=crop&q=85",
  "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=900&auto=format&fit=crop&q=85",
  "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=900&auto=format&fit=crop&q=85",
  "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=900&auto=format&fit=crop&q=85"
];

let imageIndex = 0;

const imageTimer = setInterval(() => {
  imageIndex = (imageIndex + 1) % images.length;

  const nextImage = new Image();
  nextImage.src = images[imageIndex];

  nextImage.onload = () => {
    heroImage.style.opacity = "0";
    setTimeout(() => {
      heroImage.src = images[imageIndex];
      heroImage.style.opacity = "1";
    }, 450);
  };
}, 5000);

// Animated profession words
const words = [
  "Creative Thinker",
  "Web Developer",
  "Programmer",
  "Technology Enthusiast"
];

let wordIndex = 0;

setInterval(() => {
  changingWord.style.opacity = "0";

  setTimeout(() => {
    wordIndex = (wordIndex + 1) % words.length;
    changingWord.textContent = words[wordIndex];
    changingWord.style.opacity = "1";
  }, 300);
}, 2600);

// Language switching
let currentLanguage = "ar";

function changeLanguage(language) {
  currentLanguage = language;

  document.documentElement.lang = language;
  document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  document.body.dir = language === "ar" ? "rtl" : "ltr";

  document.querySelectorAll("[data-ar][data-en]").forEach(element => {
    const value = element.dataset[language];
    if (value !== undefined) element.innerHTML = value;
  });

  languageBtn.textContent = language === "ar" ? "EN" : "AR";
  localStorage.setItem("portfolioLanguage", language);
}

languageBtn.addEventListener("click", () => {
  changeLanguage(currentLanguage === "ar" ? "en" : "ar");
});

// Restore language
const savedLanguage = localStorage.getItem("portfolioLanguage");
if (savedLanguage === "en") changeLanguage("en");

// Mobile navigation
menuBtn.addEventListener("click", () => {
  nav.classList.toggle("open");
});

document.querySelectorAll(".nav a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
  });
});

// Scroll reveal animations
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach(element => {
  revealObserver.observe(element);
});

// Scroll progress
window.addEventListener("scroll", () => {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0
    ? (window.scrollY / scrollable) * 100
    : 0;

  scrollProgress.style.width = progress + "%";
});

// Active navigation link
const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".nav a");

const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        link.classList.toggle(
          "active",
          link.getAttribute("href") === "#" + entry.target.id
        );
      });
    }
  });
}, { rootMargin: "-35% 0px -55% 0px" });

sections.forEach(section => sectionObserver.observe(section));

// Clean up when page is hidden
document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    heroImage.style.animationPlayState = "paused";
  }
});
