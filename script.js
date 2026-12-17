
/* =========================================
   VEETIL — INTERACTIONS & ANIMATIONS
   ========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const pageLoader = document.getElementById("pageLoader");
    const header = document.getElementById("header");
    const menuToggle = document.getElementById("menuToggle");
    const navigation = document.getElementById("navigation");

    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;


    /* =====================================
       1. PAGE LOADER
       ===================================== */

    function hideLoader() {
        if (pageLoader) {
            pageLoader.classList.add("loaded");
            document.body.classList.remove("loading");
        }
    }

    document.body.classList.add("loading");

    if (document.readyState === "complete") {
        setTimeout(hideLoader, 700);
    } else {
        window.addEventListener("load", function () {
            setTimeout(hideLoader, 700);
        }, { once: true });
    }

    // Safety fallback if an external image takes too long.
    setTimeout(hideLoader, 3000);


    /* =====================================
       2. STICKY NAVIGATION
       ===================================== */

    function updateHeader() {
        if (window.scrollY > 60) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    }

    window.addEventListener("scroll", updateHeader, {
        passive: true
    });

    updateHeader();


    /* =====================================
       3. MOBILE NAVIGATION
       ===================================== */

    function closeMenu() {
        navigation.classList.remove("open");
        menuToggle.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        document.body.classList.remove("menu-open");
    }

    menuToggle.addEventListener("click", function () {

        const isOpen = navigation.classList.toggle("open");

        menuToggle.classList.toggle("active", isOpen);
        menuToggle.setAttribute("aria-expanded", isOpen);

        document.body.classList.toggle("menu-open", isOpen);
    });

    const navigationLinks = navigation.querySelectorAll("a");

    navigationLinks.forEach(function (link) {
        link.addEventListener("click", closeMenu);
    });

    window.addEventListener("resize", function () {
        if (window.innerWidth > 700) {
            closeMenu();
        }
    });


    /* =====================================
       4. SCROLL REVEAL ANIMATIONS
       ===================================== */

    const revealElements = document.querySelectorAll(
        ".reveal, .reveal-image"
    );

    if ("IntersectionObserver" in window && !reduceMotion) {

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
                threshold: 0.12,
                rootMargin: "0px 0px -45px 0px"
            }
        );

        revealElements.forEach(function (element, index) {

            // Slightly stagger nearby elements.
            element.style.transitionDelay =
                (index % 4) * 100 + "ms";

            revealObserver.observe(element);

        });

    } else {

        revealElements.forEach(function (element) {
            element.classList.add("visible");
        });

    }


    /* =====================================
       5. HERO PARALLAX
       ===================================== */

    const hero = document.querySelector(".hero");
    const heroImage = document.querySelector(".hero-image img");

    if (hero && heroImage && !reduceMotion) {

        let ticking = false;

        window.addEventListener("scroll", function () {

            if (!ticking) {

                window.requestAnimationFrame(function () {

                    const scrollPosition = window.scrollY;

                    if (scrollPosition < hero.offsetHeight) {

                        const movement = scrollPosition * 0.18;

                        heroImage.style.transform =
                            "translateY(" + movement + "px) scale(1)";

                    }

                    ticking = false;

                });

                ticking = true;

            }

        }, { passive: true });

    }


    /* =====================================
       6. SERVICE CARD HOVER EFFECT
       ===================================== */

    const serviceItems = document.querySelectorAll(".service-item");

    serviceItems.forEach(function (item) {

        item.addEventListener("mouseenter", function () {
            item.classList.add("hovered");
        });

        item.addEventListener("mouseleave", function () {
            item.classList.remove("hovered");
        });

    });


    /* =====================================
       7. SMOOTH ANCHOR NAVIGATION
       ===================================== */

    document.querySelectorAll('a[href^="#"]').forEach(function (link) {

        link.addEventListener("click", function (event) {

            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") {
                return;
            }

            const target = document.querySelector(targetId);

            if (target) {

                event.preventDefault();

                target.scrollIntoView({
                    behavior: reduceMotion ? "auto" : "smooth",
                    block: "start"
                });

                history.replaceState(null, "", targetId);

            }

        });

    });


    /* =====================================
       8. FOOTER YEAR
       ===================================== */

    const yearElements = document.querySelectorAll(".current-year");

    yearElements.forEach(function (element) {
        element.textContent = new Date().getFullYear();
    });


    console.log("VEETIL website initialized successfully.");

});
