(function () {
    const THEME_STORAGE_KEY = "techbridge_theme_v1";

    function applyTheme(theme) {
        const normalized = theme === "dark" ? "dark" : "light";
        document.documentElement.setAttribute("data-theme", normalized);
        document.body.classList.toggle("dark-theme", normalized === "dark");

        const themeIcon = document.getElementById("themeIcon");
        if (themeIcon) {
        themeIcon.textContent = normalized === "dark" ? "☀️" : "🌙";
        }
    }

    function initTheme() {
        const saved = localStorage.getItem(THEME_STORAGE_KEY) || "light";
        applyTheme(saved);

        const themeToggleBtn = document.getElementById("themeToggle");
        if (themeToggleBtn) {
        themeToggleBtn.addEventListener("click", () => {
            const current = document.documentElement.getAttribute("data-theme") || "light";
            const next = current === "dark" ? "light" : "dark";
            localStorage.setItem(THEME_STORAGE_KEY, next);
            applyTheme(next);
        });
        }
    }

    function initMobileNav() {
        const mobileMenuBtn = document.getElementById("mobileMenuBtn");
        const navLinksEl = document.getElementById("navLinks");
        if (!mobileMenuBtn || !navLinksEl) return;

        mobileMenuBtn.addEventListener("click", () => {
        const isOpen = navLinksEl.classList.toggle("open");
        mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
        });
    }

    document.addEventListener("DOMContentLoaded", () => {
        initTheme();
        initMobileNav();
    });
})();