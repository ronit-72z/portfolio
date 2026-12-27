/* =========================================================
   RONIT PORTFOLIO — MAIN SCRIPT
   Themes | Animations | Navigation | Interactions
   ========================================================= */


/* ================= THEME SYSTEM ================= */

(function () {
    const STORAGE_KEY = "ronit-portfolio-theme";
    const DEFAULT_THEME = "premium-dark";

    const ALLOWED_THEMES = [
        "navy-glass",
        "midnight-neon",
        "light-glass",
        "premium-dark"
    ];

    function applyTheme(themeName) {
        if (!ALLOWED_THEMES.includes(themeName)) {
            themeName = DEFAULT_THEME;
        }

        document.documentElement.setAttribute("data-theme", themeName);

        localStorage.setItem(STORAGE_KEY, themeName);

        document.querySelectorAll(".theme-option").forEach((button) => {
            const selected =
                button.getAttribute("data-theme-value") === themeName;

            button.classList.toggle("active", selected);
            button.setAttribute("aria-pressed", String(selected));
        });
    }

    function initThemeSelector() {
        const savedTheme = localStorage.getItem(STORAGE_KEY);
        applyTheme(savedTheme || DEFAULT_THEME);

        const fab = document.getElementById("themeFab");
        const popup = document.getElementById("themePopup");

        const options = document.querySelectorAll(".theme-option");

        if (!fab || !popup) return;

        function openPopup() {
            popup.classList.add("open");
            fab.setAttribute("aria-expanded", "true");
        }

        function closePopup() {
            popup.classList.remove("open");
            fab.setAttribute("aria-expanded", "false");
        }

        fab.addEventListener("click", function (event) {
            event.stopPropagation();

            const isOpen = popup.classList.contains("open");

            if (isOpen) {
                closePopup();
            } else {
                openPopup();
            }
        });

        options.forEach((option) => {
            option.addEventListener("click", function () {
                const selectedTheme =
                    this.getAttribute("data-theme-value");

                if (!selectedTheme) return;

                applyTheme(selectedTheme);
                closePopup();

                fab.focus();
            });
        });

        document.addEventListener("click", function (event) {
            if (
                !popup.contains(event.target) &&
                !fab.contains(event.target)
            ) {
                closePopup();
            }
        });

        document.addEventListener("keydown", function (event) {
            if (event.key === "Escape") {
                closePopup();
                fab.focus();
            }
        });
    }

    window.PortfolioThemes = {
        init: initThemeSelector,
        apply: applyTheme
    };

})();


/* ================= SCROLL REVEAL ================= */

(function () {

    function initScrollReveal() {
        const elements = document.querySelectorAll(".reveal");

        if (!elements.length) return;

        const prefersReducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        if (
            prefersReducedMotion ||
            !("IntersectionObserver" in window)
        ) {
            elements.forEach((element) => {
                element.classList.add("is-visible");
            });

            return;
        }

        const observer = new IntersectionObserver(
            (entries, observerInstance) => {

                entries.forEach((entry) => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("is-visible");

                        observerInstance.unobserve(entry.target);
                    }

                });

            },
            {
                threshold: 0.12,
                rootMargin: "0px 0px -40px 0px"
            }
        );

        elements.forEach((element) => {
            observer.observe(element);
        });
    }


    /* ACTIVE NAVIGATION LINK */

    function initActiveSectionObserver() {
        const sections = document.querySelectorAll("section[id]");
        const navLinks = document.querySelectorAll(".nav-links a");

        if (
            !sections.length ||
            !navLinks.length ||
            !("IntersectionObserver" in window)
        ) return;

        const observer = new IntersectionObserver(
            (entries) => {

                entries.forEach((entry) => {

                    if (entry.isIntersecting) {

                        const sectionId =
                            entry.target.getAttribute("id");

                        navLinks.forEach((link) => {

                            const isActive =
                                link.getAttribute("href") === `#${sectionId}`;

                            link.classList.toggle("active", isActive);

                        });

                    }

                });

            },
            {
                rootMargin: "-35% 0px -55% 0px",
                threshold: 0
            }
        );

        sections.forEach((section) => {
            observer.observe(section);
        });
    }


    window.PortfolioAnimations = {

        init: function () {
            initScrollReveal();
            initActiveSectionObserver();
        }

    };

})();


/* ================= INTERACTIONS ================= */

(function () {


    /* 3D PROJECT CARD EFFECT */

    function init3DTilt() {

        const canHover = window.matchMedia(
            "(hover: hover) and (pointer: fine)"
        ).matches;

        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        if (!canHover || reducedMotion) return;

        document.querySelectorAll(".project-card").forEach((card) => {

            card.addEventListener("mousemove", function (event) {

                const rect = this.getBoundingClientRect();

                const x = event.clientX - rect.left;
                const y = event.clientY - rect.top;

                const rotateX =
                    ((y - rect.height / 2) / (rect.height / 2)) * -6;

                const rotateY =
                    ((x - rect.width / 2) / (rect.width / 2)) * 6;

                this.style.transform =
                    `perspective(1000px)
                     rotateX(${rotateX}deg)
                     rotateY(${rotateY}deg)
                     translateY(-4px)`;

            });

            card.addEventListener("mouseleave", function () {

                this.style.transform = "";

            });

        });

    }


    /* MOBILE NAVIGATION */

    function initMobileMenu() {

        const menuButton = document.getElementById("menuToggle");
        const navLinks = document.getElementById("navLinks");

        if (!menuButton || !navLinks) return;

        function closeMenu() {

            navLinks.classList.remove("open");

            menuButton.setAttribute("aria-expanded", "false");

            menuButton.textContent = "☰";

        }

        menuButton.addEventListener("click", function (event) {

            event.stopPropagation();

            const isOpen = navLinks.classList.toggle("open");

            menuButton.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

            menuButton.textContent = isOpen ? "✕" : "☰";

        });

        navLinks.querySelectorAll("a").forEach((link) => {

            link.addEventListener("click", closeMenu);

        });

        document.addEventListener("click", function (event) {

            if (
                !navLinks.contains(event.target) &&
                !menuButton.contains(event.target)
            ) {
                closeMenu();
            }

        });

    }


    /* HEADER SCROLL EFFECT */

    function initHeaderScroll() {

        const header = document.getElementById("header");

        const backToTop = document.getElementById("backTop");

        function handleScroll() {

            const scrollPosition =
                window.scrollY || window.pageYOffset;

            if (header) {

                header.classList.toggle(
                    "scrolled",
                    scrollPosition > 40
                );

            }

            if (backToTop) {

                backToTop.classList.toggle(
                    "visible",
                    scrollPosition > 400
                );

            }

        }

        window.addEventListener(
            "scroll",
            handleScroll,
            { passive: true }
        );

        handleScroll();


        /* BACK TO TOP BUTTON */

        if (backToTop) {

            backToTop.addEventListener("click", function () {

                if (window.jQuery) {

                    window.jQuery("html, body").animate(
                        { scrollTop: 0 },
                        600
                    );

                } else {

                    window.scrollTo({
                        top: 0,
                        behavior: "smooth"
                    });

                }

            });

        }

    }


    window.PortfolioInteractions = {

        init: function () {

            init3DTilt();

            initMobileMenu();

            initHeaderScroll();

        }

    };

})();


/* ================= INITIALIZATION ================= */

$(document).ready(function () {

    window.PortfolioThemes?.init();

    window.PortfolioAnimations?.init();

    window.PortfolioInteractions?.init();

});