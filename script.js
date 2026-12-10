
/* =========================================
   DANIEL IRUNGU - PROFESSIONAL PORTFOLIO
   Complete tab navigation and mobile menu
========================================= */

document.addEventListener("DOMContentLoaded", () => {
  "use strict";

  // ---------------------------------------
  // 1. GET WEBSITE ELEMENTS
  // ---------------------------------------

  const menuToggle = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");

  const main = document.querySelector("main");

  const sections = Array.from(
    document.querySelectorAll("main .page-section[id]")
  );

  const navigationLinks = Array.from(
    document.querySelectorAll('.nav-links a[href^="#"]')
  );

  const yearElement = document.getElementById("year");

  // ---------------------------------------
  // 2. BASIC VALIDATION
  // ---------------------------------------

  if (!main || sections.length === 0) {
    console.error(
      "Portfolio navigation could not start: main sections are missing."
    );
    return;
  }

  // ---------------------------------------
  // 3. UPDATE FOOTER YEAR
  // ---------------------------------------

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  // ---------------------------------------
  // 4. CLOSE MOBILE MENU
  // ---------------------------------------

  function closeMenu() {
    if (!menuToggle || !navLinks) {
      return;
    }

    navLinks.classList.remove("show");

    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute(
      "aria-label",
      "Open navigation menu"
    );
  }

  // ---------------------------------------
  // 5. OPEN OR CLOSE MOBILE MENU
  // ---------------------------------------

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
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
    });

    // Close the menu when clicking outside it.
    document.addEventListener("click", (event) => {
      const clickedInsideMenu = navLinks.contains(event.target);
      const clickedToggle = menuToggle.contains(event.target);

      if (!clickedInsideMenu && !clickedToggle) {
        closeMenu();
      }
    });

    // Close the menu with the Escape key.
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeMenu();
      }
    });
  }

  // ---------------------------------------
  // 6. SHOW ONLY THE SELECTED TAB
  // ---------------------------------------

  function showTab(sectionId, updateHistory = true) {
    const selectedSection = sections.find(
      (section) => section.id === sectionId
    );

    // Do not navigate to a section that does not exist.
    if (!selectedSection) {
      return;
    }

    // Hide every section except the selected section.
    sections.forEach((section) => {
      const isSelected = section === selectedSection;

      section.hidden = !isSelected;

      if (isSelected) {
        section.setAttribute("aria-current", "page");
      } else {
        section.removeAttribute("aria-current");
      }
    });

    // Highlight only the navigation link for the selected tab.
    navigationLinks.forEach((link) => {
      const linkSection = link.getAttribute("href").substring(1);

      const isActive = linkSection === sectionId;

      link.classList.toggle("active", isActive);

      if (isActive) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });

    // Update the browser URL without reloading the website.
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

    // Start each selected tab at the top.
    window.scrollTo({
      top: 0,
      behavior: "auto"
    });

    // Close the mobile menu after navigation.
    closeMenu();
  }

  // ---------------------------------------
  // 7. HANDLE ALL INTERNAL NAVIGATION LINKS
  // ---------------------------------------

  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      const sectionId = link.getAttribute("href").substring(1);

      const sectionExists = sections.some(
        (section) => section.id === sectionId
      );

      if (!sectionExists) {
        return;
      }

      event.preventDefault();

      showTab(sectionId);
    });
  });

  // ---------------------------------------
  // 8. HANDLE BROWSER BACK AND FORWARD
  // ---------------------------------------

  window.addEventListener("popstate", () => {
    const requestedSection = window.location.hash.substring(1);

    const sectionExists = sections.some(
      (section) => section.id === requestedSection
    );

    showTab(
      sectionExists ? requestedSection : "home",
      false
    );
  });

  // ---------------------------------------
  // 9. OPEN THE CORRECT TAB ON PAGE LOAD
  // ---------------------------------------

  const initialSection = window.location.hash.substring(1);

  const initialSectionExists = sections.some(
    (section) => section.id === initialSection
  );

  showTab(
    initialSectionExists ? initialSection : "home",
    false
  );

});
