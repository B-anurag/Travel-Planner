// Multi-Color Accent Theme Switcher
document.addEventListener("DOMContentLoaded", () => {
    const themeConfigs = {
        red: {
            accent: "#ff3b30",
            hover: "#ff453a"
        },
        blue: {
            accent: "#00a8ff",
            hover: "#0097e6"
        },
        green: {
            accent: "#4cd964",
            hover: "#44db5e"
        }
    };

    // Inject Floating theme switcher markup dynamically
    const switcherHTML = `
        <div class="theme-switcher" id="themeSwitcher">
            <button class="theme-toggle-btn" id="themeToggleBtn" aria-label="Toggle theme color panel">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                    <path d="M12 3c-4.97 0-9 4.03-9 9s4.03 9 9 9c.83 0 1.5-.67 1.5-1.5 0-.39-.15-.75-.39-1.04-.23-.29-.38-.68-.38-1.1 0-.83.67-1.5 1.5-1.5H16c2.76 0 5-2.24 5-5 0-4.42-4.03-8-9-8zm-5.5 9c-.83 0-1.5-.67-1.5-1.5S5.67 9 6.5 9 8 9.67 8 10.5 7.33 12 6.5 12zm3-4c-.83 0-1.5-.67-1.5-1.5S8.67 5 9.5 5s1.5.67 1.5 1.5S10.33 8 10.5 8zm5 0c-.83 0-1.5-.67-1.5-1.5S13.67 5 14.5 5s1.5.67 1.5 1.5S15.33 8 15.5 8zm3 4c-.83 0-1.5-.67-1.5-1.5S16.67 9 17.5 9s1.5.67 1.5 1.5-.67 1.5-1.5 1.5z"/>
                </svg>
            </button>
            <div class="theme-options" id="themeOptions">
                <span class="theme-dot" data-theme="red" style="background-color: #ff3b30;" title="Volcano Red"></span>
                <span class="theme-dot" data-theme="blue" style="background-color: #00a8ff;" title="Turquoise Ocean"></span>
                <span class="theme-dot" data-theme="green" style="background-color: #4cd964;" title="Misty Jungle"></span>
            </div>
        </div>
    `;

    document.body.insertAdjacentHTML("beforeend", switcherHTML);

    const switcher = document.getElementById("themeSwitcher");
    const toggleBtn = document.getElementById("themeToggleBtn");
    const dots = document.querySelectorAll(".theme-dot");

    // Toggle menu expand
    if (toggleBtn) {
        toggleBtn.addEventListener("click", () => {
            switcher.classList.toggle("active");
        });
    }

    // Apply color values to root element variables
    function applyTheme(themeName) {
        const config = themeConfigs[themeName] || themeConfigs.red;
        
        document.documentElement.style.setProperty('--accent-red', config.accent);
        document.documentElement.style.setProperty('--accent-red-hover', config.hover);
        
        // Save choice
        localStorage.setItem("selectedThemeColor", themeName);

        // Update active class on dots
        dots.forEach(dot => {
            if (dot.getAttribute("data-theme") === themeName) {
                dot.classList.add("active");
            } else {
                dot.classList.remove("active");
            }
        });
    }

    // Bind click events on dots
    dots.forEach(dot => {
        dot.addEventListener("click", () => {
            const selectedTheme = dot.getAttribute("data-theme");
            applyTheme(selectedTheme);
        });
    });

    // Initialize theme from storage (defaulting to Volcano Red)
    const savedTheme = localStorage.getItem("selectedThemeColor") || "red";
    applyTheme(savedTheme);
});
