/* =========================================
   SARAH LUCKY PORTFOLIO
   MAIN JAVASCRIPT FILE
========================================= */


/* =========================================
   1. BACK TO TOP BUTTON
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const backToTopButton = document.querySelector(".back-to-top");

    if (backToTopButton) {

        window.addEventListener("scroll", function () {

            if (window.scrollY > 400) {
                backToTopButton.classList.add("show");
            } else {
                backToTopButton.classList.remove("show");
            }

        });

        backToTopButton.addEventListener("click", function (event) {

            event.preventDefault();

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });

    }


    /* =========================================
       2. SCROLL REVEAL ANIMATIONS
    ========================================= */

    const revealElements = document.querySelectorAll(
        ".section-title, .about-content, .experience-card, .education-card, .skill-card, .project-card, .achievement-card, .contact-content"
    );

    if ("IntersectionObserver" in window) {

        const revealObserver = new IntersectionObserver(

            function (entries, observer) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("revealed");

                        observer.unobserve(entry.target);

                    }

                });

            },

            {
                threshold: 0.15
            }

        );

        revealElements.forEach(function (element) {

            element.classList.add("reveal");

            revealObserver.observe(element);

        });

    } else {

        revealElements.forEach(function (element) {
            element.classList.add("revealed");
        });

    }


    /* =========================================
       3. AUTOMATIC FOOTER YEAR
    ========================================= */

    const footerYear = document.querySelector("#currentYear");

    if (footerYear) {

        footerYear.textContent = new Date().getFullYear();

    }


    /* =========================================
       4. CONTACT FORM VALIDATION
    ========================================= */

    const contactForm = document.querySelector("#contactForm");

    if (contactForm) {

        contactForm.addEventListener("submit", function (event) {

            const name = contactForm.querySelector('[name="name"]');

            const email = contactForm.querySelector('[name="email"]');

            const message = contactForm.querySelector('[name="message"]');

            if (
                !name ||
                !email ||
                !message ||
                !name.value.trim() ||
                !email.value.trim() ||
                !message.value.trim()
            ) {

                event.preventDefault();

                alert("Please complete all required fields before submitting.");

            }

        });

    }


    /* =========================================
       5. CONSOLE WELCOME MESSAGE
    ========================================= */

    console.log(
        "%cWelcome to Sarah Lucky's Portfolio!",
        "color: #C9A96E; font-size: 18px; font-weight: bold;"
    );

    console.log(
        "Thank you for exploring my professional journey."
    );

});