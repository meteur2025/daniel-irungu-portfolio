
/* ==========================================
   DANIEL IRUNGU PORTFOLIO
   Interactive JavaScript
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    // 1. MOBILE NAVIGATION
    const navbar = document.querySelector(".navbar");
    const navLinks = document.querySelector(".nav-links");

    if (navbar && navLinks) {

        const menuButton = document.createElement("button");

        menuButton.className = "menu-toggle";
        menuButton.innerHTML = "&#9776;";
        menuButton.setAttribute("aria-label", "Open navigation menu");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-controls", "main-navigation");

        navLinks.id = "main-navigation";

        navbar.insertBefore(menuButton, navLinks);

        const menuStyles = document.createElement("style");

        menuStyles.textContent = `
            .menu-toggle {
                display: none;
                background: transparent;
                color: #f8fafc;
                border: 1px solid #8b5cf6;
                border-radius: 6px;
                padding: 7px 12px;
                font-size: 22px;
                cursor: pointer;
            }

            @media (max-width: 650px) {
                .navbar {
                    position: relative;
                }

                .menu-toggle {
                    display: block;
                    position: absolute;
                    right: 20px;
                    top: 15px;
                }

                .navbar .nav-links {
                    display: none;
                    width: 100%;
                    flex-direction: column;
                    align-items: center;
                    padding: 15px 0;
                }

                .navbar .nav-links.open {
                    display: flex;
                }
            }
        `;

        document.head.appendChild(menuStyles);

        function closeMenu() {
            navLinks.classList.remove("open");
            menuButton.setAttribute("aria-expanded", "false");
            menuButton.setAttribute("aria-label", "Open navigation menu");
            menuButton.innerHTML = "&#9776;";
        }

        menuButton.addEventListener("click", function () {

            const isOpen = navLinks.classList.toggle("open");

            menuButton.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

            menuButton.setAttribute(
                "aria-label",
                isOpen ? "Close navigation menu" : "Open navigation menu"
            );

            menuButton.innerHTML = isOpen ? "&times;" : "&#9776;";
        });

        navLinks.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", closeMenu);
        });

        document.addEventListener("keydown", function (event) {
            if (event.key === "Escape") {
                closeMenu();
            }
        });

        window.addEventListener("resize", function () {
            if (window.innerWidth > 650) {
                closeMenu();
            }
        });
    }

    // 2. SCROLL REVEAL ANIMATIONS
    const revealElements = document.querySelectorAll(
        ".section-heading, " +
        ".about-text, " +
        ".skill-card, " +
        ".experience-card, " +
        ".education-card, " +
        ".project-card, " +
        ".contact-content"
    );

    if (
        "IntersectionObserver" in window &&
        !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {

        const revealObserver = new IntersectionObserver(
            function (entries, observer) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("visible");

                        observer.unobserve(entry.target);
                    }

                });

            },
            {
                threshold: 0.12
            }
        );

        const revealStyles = document.createElement("style");

        revealStyles.textContent = `
            .reveal-element {
                opacity: 0;
                transform: translateY(25px);
                transition:
                    opacity 0.7s ease,
                    transform 0.7s ease;
            }

            .reveal-element.visible {
                opacity: 1;
                transform: translateY(0);
            }

            @media (prefers-reduced-motion: reduce) {
                .reveal-element {
                    opacity: 1;
                    transform: none;
                    transition: none;
                }
            }
        `;

        document.head.appendChild(revealStyles);

        revealElements.forEach(function (element) {
            element.classList.add("reveal-element");
            revealObserver.observe(element);
        });
    }

    // 3. ACTIVE NAVIGATION LINK
    const sections = document.querySelectorAll("main section[id]");
    const navigationLinks = document.querySelectorAll(".nav-links a");

    if ("IntersectionObserver" in window) {

        const sectionObserver = new IntersectionObserver(
            function (entries) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        navigationLinks.forEach(function (link) {

                            const isActive =
                                link.getAttribute("href") ===
                                "#" + entry.target.id;

                            link.classList.toggle("active", isActive);

                            if (isActive) {
                                link.setAttribute("aria-current", "location");
                            } else {
                                link.removeAttribute("aria-current");
                            }

                        });

                    }

                });

            },
            {
                rootMargin: "-30% 0px -60% 0px"
            }
        );

        sections.forEach(function (section) {
            sectionObserver.observe(section);
        });
    }

    // 4. UPDATE COPYRIGHT YEAR
    const footer = document.querySelector(".footer");

    if (footer) {

        const footerText = footer.querySelector("p");

        if (footerText) {

            footerText.innerHTML =
                "&copy; " + new Date().getFullYear() +
                " Daniel Irungu. All Rights Reserved.";

        }
    }

    // 5. PREVENT EMPTY NAVIGATION LINKS
    document.querySelectorAll('a[href="#"]').forEach(function (link) {

        link.addEventListener("click", function (event) {
            event.preventDefault();
        });

    });

    // 6. CONSOLE CONFIRMATION
    console.log(
        "Daniel Irungu's professional portfolio is ready."
    );

});
