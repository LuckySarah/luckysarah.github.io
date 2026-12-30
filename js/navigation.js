/* =========================================
   SARAH LUCKY PORTFOLIO
   NAVIGATION & TAB SWITCHING
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const menuToggle = document.querySelector(".menu-toggle");
    const navLinks = document.querySelector(".nav-links");
    const navigationLinks = document.querySelectorAll("a[data-tab]");
    const sections = document.querySelectorAll("main > section");

    if (!menuToggle || !navLinks) {
        console.warn("Navigation elements were not found.");
        return;
    }

    // Reset mobile navigation
    function closeMenu() {

        navLinks.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");

        const icon = menuToggle.querySelector("i");

        if (icon) {
            icon.classList.remove("bi-x-lg");
            icon.classList.add("bi-list");
        }

    }

    // Open and close mobile navigation
    menuToggle.addEventListener("click", function (event) {

        event.stopPropagation();

        navLinks.classList.toggle("active");

        const isOpen = navLinks.classList.contains("active");

        menuToggle.setAttribute("aria-expanded", isOpen);

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );

        const icon = menuToggle.querySelector("i");

        if (icon) {
            icon.classList.toggle("bi-list", !isOpen);
            icon.classList.toggle("bi-x-lg", isOpen);
        }

    });


    // TAB SWITCHING FUNCTION
    function showTab(tabId) {

        const selectedSection = document.getElementById(tabId);

        // Check whether the requested section exists
        if (!selectedSection || !selectedSection.matches("main > section")) {
            return;
        }

        // Hide all sections
        sections.forEach(function (section) {
            section.style.display = "none";
        });

        // Display selected section
        selectedSection.style.display = "block";

        // Update active navigation link
        navigationLinks.forEach(function (link) {

            link.classList.toggle(
                "active",
                link.dataset.tab === tabId
            );

        });

        // Close mobile menu
        closeMenu();

        // Return to top
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }


    // Navigation link clicks
    navigationLinks.forEach(function (link) {

        link.addEventListener("click", function (event) {

            event.preventDefault();

            const tabId = link.dataset.tab;

            showTab(tabId);

            history.pushState(null, "", "#" + tabId);

        });

    });


    // Browser back and forward buttons
    window.addEventListener("popstate", function () {

        const tabId = window.location.hash.substring(1) || "home";

        showTab(tabId);

    });


    // Close menu when clicking outside
    document.addEventListener("click", function (event) {

        if (
            !navLinks.contains(event.target) &&
            !menuToggle.contains(event.target)
        ) {
            closeMenu();
        }

    });


    // Close menu using Escape
    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {
            closeMenu();
        }

    });


    // Close menu when resizing to desktop
    window.addEventListener("resize", function () {

        if (window.innerWidth > 768) {
            closeMenu();
        }

    });


    // Display initial tab
    const initialTab = window.location.hash.substring(1) || "home";

    showTab(initialTab);

});