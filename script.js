
document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");

  const navigationItems = document.querySelectorAll(
    '.nav-links a[href^="#"]'
  );

  const sections = document.querySelectorAll(
    "main section[id]"
  );

  const yearElement = document.getElementById("year");

  // Automatically update the copyright year
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  // Mobile navigation menu
  function closeMenu() {
    if (!menuToggle || !navLinks) return;

    navLinks.classList.remove("show");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
  }

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("show");

      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
      );
    });

    navigationItems.forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    // Close menu when Escape is pressed
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeMenu();
      }
    });

    // Close mobile menu when clicking outside navigation
    document.addEventListener("click", (event) => {
      if (
        !navLinks.contains(event.target) &&
        !menuToggle.contains(event.target)
      ) {
        closeMenu();
      }
    });

    // Close menu when returning to desktop layout
    window.addEventListener("resize", () => {
      if (window.innerWidth > 850) {
        closeMenu();
      }
    });
  }

  // Highlight exactly one navigation item at a time
  function updateActiveNavigation() {
    if (!sections.length || !navigationItems.length) return;

    const scrollPosition = window.scrollY;
    const activationPoint = scrollPosition + 160;

    let currentSection = sections[0];

    sections.forEach((section) => {
      if (section.offsetTop <= activationPoint) {
        currentSection = section;
      }
    });

    // Ensure Contact becomes active at the bottom of the page
    const pageBottom =
      window.innerHeight + window.scrollY >=
      document.documentElement.scrollHeight - 5;

    if (pageBottom) {
      currentSection = sections[sections.length - 1];
    }

    navigationItems.forEach((link) => {
      const isActive =
        link.getAttribute("href") === `#${currentSection.id}`;

      link.classList.toggle("active", isActive);

      if (isActive) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  // Update navigation on scrolling
  window.addEventListener("scroll", updateActiveNavigation, {
    passive: true
  });

  // Set correct navigation state on page load
  updateActiveNavigation();
});
