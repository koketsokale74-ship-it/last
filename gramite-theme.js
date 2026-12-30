

(function () {
    const STORAGE_KEY = "gramite_display_settings_v1";

    const palettes = {
        dark: {
            bg: "#121212",
            panel: "#1b1b1b",
            card: "#242424",
            border: "#333333",
            text: "#ffffff",
            muted: "#a0a0a0"
        },
        default: {
            bg: "#f5f5f5",
            panel: "#ffffff",
            card: "#ffffff",
            border: "#e2e2e2",
            text: "#171717",
            muted: "#707070"
        },
        warm: {
            bg: "#f7f1e8",
            panel: "#fffaf2",
            card: "#ffffff",
            border: "#e8ddce",
            text: "#29231e",
            muted: "#82766b"
        },
        cool: {
            bg: "#edf3f8",
            panel: "#f8fbff",
            card: "#ffffff",
            border: "#d8e2ec",
            text: "#172536",
            muted: "#687b8e"
        }
    };

    function applyTheme() {
        let settings = {};

        try {
            settings = JSON.parse(
                localStorage.getItem(STORAGE_KEY) || "{}"
            );
        } catch (error) {
            settings = {};
        }

        let dark = settings.darkMode !== false;

        if (settings.followSystemTheme) {
            dark = window.matchMedia(
                "(prefers-color-scheme: dark)"
            ).matches;
        }

        if (settings.themeSchedule === "always-dark") dark = true;
        if (settings.themeSchedule === "always-light") dark = false;

        if (settings.themeSchedule === "sunset") {
            const hour = new Date().getHours();
            dark = hour >= 18 || hour < 6;
        }

        const palette = dark
            ? palettes.dark
            : (palettes[settings.lightThemeStyle] || palettes.default);

        const root = document.documentElement;

        root.dataset.gramiteTheme = dark ? "dark" : "light";
        root.style.colorScheme = dark ? "dark" : "light";

        Object.entries(palette).forEach(([key, value]) => {
            root.style.setProperty("--" + key, value);
        });

        if (settings.reduceLightBrightness && !dark) {
            root.style.setProperty("--bg", "#e9e9e9");
        }

        document.body?.classList.toggle("gramite-light", !dark);
        document.body?.classList.toggle("gramite-dark", dark);
    }

    applyTheme();

    window.addEventListener("storage", function (event) {
        if (event.key === STORAGE_KEY) applyTheme();
    });

    window.addEventListener("pageshow", applyTheme);

    window.addEventListener("DOMContentLoaded", applyTheme);

    window.addEventListener("gramite-theme-change", applyTheme);

    window.gramiteApplyTheme = applyTheme;
})();
