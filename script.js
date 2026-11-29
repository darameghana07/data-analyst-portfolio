// 1. Typing Effect inside the Purple Role Pill
const roles = [
  "Data Analyst"
];

const typedRoleEl = document.getElementById("typed-role");
let roleIndex = 0;
let charIndex = roles[0].length;
let isDeleting = false;

function typeLoop() {
  const currentText = roles[roleIndex];

  if (!isDeleting) {
    typedRoleEl.textContent = currentText.substring(0, charIndex + 1);
    charIndex++;

    if (charIndex === currentText.length) {
      isDeleting = true;
      setTimeout(typeLoop, 1800); // Pause when full title is shown
      return;
    }
  } else {
    typedRoleEl.textContent = currentText.substring(0, charIndex - 1);
    charIndex--;

    if (charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
    }
  }

  setTimeout(typeLoop, isDeleting ? 55 : 95);
}

// Start typing loop after initial pause
setTimeout(() => {
  isDeleting = true;
  typeLoop();
}, 2000);

// 2. Mobile Menu Toggle
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const navItems = document.querySelectorAll(".nav-item");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

navItems.forEach((item) => {
  item.addEventListener("click", () => {
    navLinks.classList.remove("open");
  });
});

// 3. Active Navigation Highlight on Scroll
const sections = document.querySelectorAll("section[id]");

window.addEventListener("scroll", () => {
  const scrollY = window.pageYOffset;

  sections.forEach((section) => {
    const sectionHeight = section.offsetHeight;
    const sectionTop = section.offsetTop - 120;
    const sectionId = section.getAttribute("id");
    const matchingLink = document.querySelector(`.nav-links a[href="#${sectionId}"]`);

    if (matchingLink) {
      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        matchingLink.classList.add("active");
      } else {
        matchingLink.classList.remove("active");
      }
    }
  });
});

// 4. Top-Right Gear Button (Switches between Light Lilac & Crisp Ivory-Lilac)
const themeToggle = document.getElementById("themeToggle");
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("soft-ivory");
});