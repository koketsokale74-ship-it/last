
(function () {
    "use strict";

    const STORAGE_KEY = "gramite_display_settings_v1";

    const palettes = {
        dark: {
            bg: "#080808",
            panel: "#141416",
            card: "#19191c",
            border: "#303034",
            text: "#f5f5f5",
            muted: "#999999"
        },
        default: {
            bg: "#f1f1f3",
            panel: "#ffffff",
            card: "#ffffff",
            border: "#dedee3",
            text: "#171719",
            muted: "#68686f"
        },
        warm: {
            bg: "#f5efe7",
            panel: "#fffaf3",
            card: "#fffaf3",
            border: "#e8ded1",
            text: "#29231e",
            muted: "#756b62"
        },
        cool: {
            bg: "#edf3f8",
            panel: "#f9fcff",
            card: "#ffffff",
            border: "#d7e1eb",
            text: "#172332",
            muted: "#667789"
        }
    };

    function getSettings() {
        try {
            return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
        } catch (error) {
            return {};
        }
    }

    function applyTheme() {
        const settings = getSettings();
        const root = document.documentElement;

        let dark = settings.darkMode !== false;

        if (settings.systemTheme || settings.followSystemTheme) {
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

        const lightStyle =
            settings.lightStyle ||
            settings.lightThemeStyle ||
            "default";

        const palette = dark
            ? palettes.dark
            : (palettes[lightStyle] || palettes.default);

        Object.entries(palette).forEach(([key, value]) => {
            root.style.setProperty("--" + key, value);
        });

        root.style.setProperty(
            "--primary",
            settings.primaryColor || "#ff1a1a"
        );

        root.style.setProperty(
            "--accent",
            settings.accentColor || "#ff8800"
        );

        root.dataset.gramiteTheme = dark ? "dark" : "light";
        root.style.colorScheme = dark ? "dark" : "light";

        if (!dark && (settings.reduceBrightness || settings.reduceLightBrightness)) {
            root.style.setProperty("--bg", "#e7e7e7");
            root.style.setProperty("--panel", "#eeeeee");
            root.style.setProperty("--card", "#eeeeee");
        }

        document.body?.classList.toggle("gramite-light", !dark);
        document.body?.classList.toggle("gramite-dark", dark);

        window.dispatchEvent(
            new CustomEvent("gramite:theme-applied", {
                detail: { theme: dark ? "dark" : "light" }
            })
        );
    }

    applyTheme();

    window.gramiteApplyTheme = applyTheme;

    window.addEventListener("storage", function (event) {
        if (event.key === STORAGE_KEY) {
            applyTheme();
        }
    });

    window.addEventListener("pageshow", applyTheme);

    window.addEventListener("DOMContentLoaded", applyTheme);

    window.addEventListener("gramite-theme-change", applyTheme);

    window.addEventListener("gramite:display-settings-changed", applyTheme);

    if (window.matchMedia) {
        window.matchMedia("(prefers-color-scheme: dark)")
            .addEventListener("change", function () {
                const settings = getSettings();

                if (settings.systemTheme || settings.followSystemTheme) {
                    applyTheme();
                }
            });
    }

})();
