/* =========================================================
   DYNAMIC TYPING EFFECT
   ========================================================= */
// EDIT YOUR TYPING SKILLS & TITLES IN THIS ARRAY
const typingPhrases = [
    "SQL Queries & Optimization",
    "Python & Pandas Analytics",
    "Power BI Dashboards",
    "Exploratory Data Analysis",
    "Advanced Excel & Modeling"
];

let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typingDelay = 100;
const erasingDelay = 50;
const newPhraseDelay = 2000;
const typingElement = document.getElementById("typing-text");

function typeEffect() {
    const currentPhrase = typingPhrases[phraseIndex];
    
    if (isDeleting) {
        typingElement.textContent = currentPhrase.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingElement.textContent = currentPhrase.substring(0, charIndex + 1);
        charIndex++;
    }

    if (!isDeleting && charIndex === currentPhrase.length) {
        isDeleting = true;
        setTimeout(typeEffect, newPhraseDelay);
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % typingPhrases.length;
        setTimeout(typeEffect, 500);
    } else {
        setTimeout(typeEffect, isDeleting ? erasingDelay : typingDelay);
    }
}

document.addEventListener("DOMContentLoaded", () => {
    if (typingPhrases.length) setTimeout(typeEffect, 1000);
});

/* =========================================================
   MOBILE NAVIGATION MENU TOGGLE
   ========================================================= */
const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");

hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    navLinks.classList.toggle("active");
});

document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", () => {
        hamburger.classList.remove("active");
        navLinks.classList.remove("active");
    });
});

/* =========================================================
   NAVBAR ACTIVE STATE ON SCROLL
   ========================================================= */
const sections = document.querySelectorAll("section");
const navItems = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= (sectionTop - sectionHeight / 3)) {
            current = section.getAttribute("id");
        }
    });

    navItems.forEach(item => {
        item.classList.remove("active");
        if (item.getAttribute("href") === `#${current}`) {
            item.classList.add("active");
        }
    });
});

/* =========================================================
   CONTACT FORM SUBMISSION FEEDBACK
   ========================================================= */
const contactForm = document.getElementById("contact-form");
if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
        e.preventDefault();
        alert("Thank you! Your message has been sent successfully.");
        contactForm.reset();
    });
}

/* =========================================================
   DYNAMIC FOOTER YEAR
   ========================================================= */
document.getElementById("current-year").textContent = new Date().getFullYear();