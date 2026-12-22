
/* =========================================
   DANIEL IRUNGU - PROFESSIONAL PORTFOLIO
   Responsive navigation and page management
========================================= */

document.addEventListener("DOMContentLoaded", () => {
  "use strict";

  // ---------------------------------------
  // 1. GET WEBSITE ELEMENTS
  // ---------------------------------------

  const menuToggle = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");
  const yearElement = document.getElementById("year");

  const sections = Array.from(
    document.querySelectorAll("main .page-section[id]")
  );

  const navigationLinks = Array.from(
    document.querySelectorAll('.nav-links a[href^="#"]')
  );

  // ---------------------------------------
  // 2. CHECK REQUIRED PAGE ELEMENTS
  // ---------------------------------------

  if (sections.length === 0) {
    console.error(
      "Portfolio error: No page sections were found."
    );
    return;
  }

  const sectionIds = new Set(
    sections.map((section) => section.id)
  );

  // ---------------------------------------
  // 3. UPDATE FOOTER YEAR AUTOMATICALLY
  // ---------------------------------------

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  // ---------------------------------------
  // 4. MOBILE MENU FUNCTIONS
  // ---------------------------------------

  function closeMenu() {
    if (!menuToggle || !navLinks) return;

    navLinks.classList.remove("show");

    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute(
      "aria-label",
      "Open navigation menu"
    );
  }

  function toggleMenu() {
    if (!menuToggle || !navLinks) return;

    const isOpen = navLinks.classList.toggle("show");

    menuToggle.setAttribute(
      "aria-expanded",
      String(isOpen)
    );

    menuToggle.setAttribute(
      "aria-label",
      isOpen
        ? "Close navigation menu"
        : "Open navigation menu"
    );
  }

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", (event) => {
      event.stopPropagation();
      toggleMenu();
    });

    // Close when clicking outside the menu.
    document.addEventListener("click", (event) => {
      const clickedInsideMenu =
        navLinks.contains(event.target);

      const clickedToggle =
        menuToggle.contains(event.target);

      if (!clickedInsideMenu && !clickedToggle) {
        closeMenu();
      }
    });

    // Close when pressing Escape.
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeMenu();
      }
    });
  }

  // ---------------------------------------
  // 5. DISPLAY THE SELECTED PORTFOLIO PAGE
  // ---------------------------------------

  function showTab(sectionId, updateHistory = true) {
    if (!sectionIds.has(sectionId)) {
      return;
    }

    // Show the selected section and hide the others.
    sections.forEach((section) => {
      const isSelected = section.id === sectionId;

      section.hidden = !isSelected;

      if (isSelected) {
        section.setAttribute("aria-current", "page");
      } else {
        section.removeAttribute("aria-current");
      }
    });

    // Update the active navigation link.
    navigationLinks.forEach((link) => {
      const linkSection = link
        .getAttribute("href")
        .substring(1);

      const isActive = linkSection === sectionId;

      link.classList.toggle("active", isActive);

      if (isActive) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });

    // Update the browser address without reloading.
    if (updateHistory) {
      const newUrl = `#${sectionId}`;

      if (window.location.hash !== newUrl) {
        window.history.pushState(
          { section: sectionId },
          "",
          newUrl
        );
      }
    }

    // Start the selected page at the top.
    window.scrollTo({
      top: 0,
      behavior: "auto"
    });

    // Close the mobile menu after navigation.
    closeMenu();
  }

  // ---------------------------------------
  // 6. HANDLE INTERNAL PAGE NAVIGATION
  // ---------------------------------------

  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      const href = link.getAttribute("href");

      if (!href || href === "#") return;

      const sectionId = href.substring(1);

      // Allow normal browser behaviour for other anchors.
      if (!sectionIds.has(sectionId)) return;

      // Preserve opening links in new tabs.
      if (
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      event.preventDefault();

      showTab(sectionId);
    });
  });

  // ---------------------------------------
  // 7. HANDLE BROWSER BACK AND FORWARD
  // ---------------------------------------

  window.addEventListener("popstate", () => {
    const requestedSection =
      window.location.hash.substring(1);

    const sectionId = sectionIds.has(requestedSection)
      ? requestedSection
      : "home";

    showTab(sectionId, false);
  });

  // ---------------------------------------
  // 8. OPEN THE CORRECT PAGE ON LOAD
  // ---------------------------------------

  const requestedSection =
    window.location.hash.substring(1);

  const initialSection = sectionIds.has(requestedSection)
    ? requestedSection
    : "home";

  showTab(initialSection, false);

  // Correct an invalid or missing URL hash.
  if (window.location.hash !== `#${initialSection}`) {
    window.history.replaceState(
      { section: initialSection },
      "",
      `#${initialSection}`
    );
  }

});
