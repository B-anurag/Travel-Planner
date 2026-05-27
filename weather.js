// Live Weather & Time Widget Engine
document.addEventListener("DOMContentLoaded", () => {
    // Detect destination
    const titleElement = document.querySelector(".detail-title");
    const destination = titleElement ? titleElement.textContent.trim().toLowerCase() : "";

    let config = {
        name: "Indonesia",
        timezoneOffset: 8, // UTC+8 default (WITA)
        timezoneLabel: "WITA",
        temp: "30°C",
        condition: "Partly Cloudy",
        svgIcon: ""
    };

    // Animated SVG weather icon templates
    const iconSun = `
        <svg class="weather-svg" viewBox="0 0 64 64">
            <!-- Glowing background sun shape -->
            <circle cx="32" cy="32" r="12" fill="#ffb300" opacity="0.15" />
            <!-- Main Sun Core -->
            <circle cx="32" cy="32" r="10" fill="#ffa000" />
            <!-- Rotational Sun Rays -->
            <g class="anim-sun-rays" stroke="#ffa000" stroke-width="2.5" stroke-linecap="round">
                <line x1="32" y1="16" x2="32" y2="10" />
                <line x1="32" y1="48" x2="32" y2="54" />
                <line x1="16" y1="32" x2="10" y2="32" />
                <line x1="48" y1="32" x2="54" y2="32" />
                <line x1="20.7" y1="20.7" x2="16.4" y2="16.4" />
                <line x1="43.3" y1="43.3" x2="47.6" y2="47.6" />
                <line x1="20.7" y1="43.3" x2="16.4" y2="47.6" />
                <line x1="43.3" y1="20.7" x2="47.6" y2="16.4" />
            </g>
        </svg>
    `;

    const iconRainMist = `
        <svg class="weather-svg" viewBox="0 0 64 64">
            <!-- Mist lines -->
            <g stroke="#ffffff" stroke-width="2" stroke-linecap="round" opacity="0.6">
                <line class="anim-mist-line" x1="15" y1="40" x2="35" y2="40" />
                <line class="anim-mist-line" x1="20" y1="45" x2="45" y2="45" />
                <line class="anim-mist-line" x1="12" y1="50" x2="30" y2="50" />
            </g>
            <!-- Heavy Cloud Front -->
            <path class="anim-cloud" d="M46,32.4c0-4.6-3.7-8.4-8.4-8.4c-0.9,0-1.8,0.1-2.7,0.4C32.7,21,29.1,19,25,19c-5.5,0-10,4.5-10,10c0,0.6,0.1,1.1,0.2,1.7C10.7,31.7,7,35.9,7,41c0,5.5,4.5,10,10,10h29c4.4,0,8-3.6,8-8C54,36.9,50.5,33.3,46,32.4z" fill="#757575" />
            <!-- Dripping Rain drops -->
            <g stroke="#00b0ff" stroke-width="2" stroke-linecap="round">
                <line class="anim-rain-drop" x1="20" y1="53" x2="17" y2="59" />
                <line class="anim-rain-drop" x1="30" y1="53" x2="27" y2="59" />
                <line class="anim-rain-drop" x1="40" y1="53" x2="37" y2="59" />
            </g>
        </svg>
    `;

    const iconSunCloud = `
        <svg class="weather-svg" viewBox="0 0 64 64">
            <!-- Sun Peeking -->
            <g transform="translate(-6, -6)">
                <circle cx="28" cy="28" r="8" fill="#ffa000" />
                <g class="anim-sun-rays" stroke="#ffa000" stroke-width="2" stroke-linecap="round">
                    <line x1="28" y1="16" x2="28" y2="12" />
                    <line x1="28" y1="40" x2="28" y2="44" />
                    <line x1="16" y1="28" x2="12" y2="28" />
                    <line x1="40" y1="28" x2="44" y2="28" />
                </g>
            </g>
            <!-- Foreground White Cloud -->
            <path class="anim-cloud" d="M46,32.4c0-4.6-3.7-8.4-8.4-8.4c-0.9,0-1.8,0.1-2.7,0.4C32.7,21,29.1,19,25,19c-5.5,0-10,4.5-10,10c0,0.6,0.1,1.1,0.2,1.7C10.7,31.7,7,35.9,7,41c0,5.5,4.5,10,10,10h29c4.4,0,8-3.6,8-8C54,36.9,50.5,33.3,46,32.4z" fill="#eceff1" />
        </svg>
    `;

    const iconCloud = `
        <svg class="weather-svg" viewBox="0 0 64 64">
            <!-- Cloud Backing -->
            <path class="anim-cloud-back" d="M42,28.4c0-4-3.2-7.2-7.2-7.2c-0.8,0-1.5,0.1-2.3,0.4C30.6,18.5,27.5,17,24,17c-4.7,0-8.6,3.9-8.6,8.6c0,0.5,0.1,1,0.2,1.5C12.3,27.8,9,31.4,9,35.8c0,4.7,3.9,8.6,8.6,8.6h24.8c3.8,0,6.9-3.1,6.9-6.9C49.3,32.3,46.1,29.1,42,28.4z" fill="#b0bec5" opacity="0.6" />
            <!-- Cloud Front -->
            <path class="anim-cloud" d="M46,32.4c0-4.6-3.7-8.4-8.4-8.4c-0.9,0-1.8,0.1-2.7,0.4C32.7,21,29.1,19,25,19c-5.5,0-10,4.5-10,10c0,0.6,0.1,1.1,0.2,1.7C10.7,31.7,7,35.9,7,41c0,5.5,4.5,10,10,10h29c4.4,0,8-3.6,8-8C54,36.9,50.5,33.3,46,32.4z" fill="#eceff1" />
        </svg>
    `;

    // Configure properties based on specific details pages
    if (destination.includes("lembongan")) {
        config = {
            name: "Nusa Lembongan",
            timezoneOffset: 8, // WITA
            timezoneLabel: "WITA",
            temp: "29°C",
            condition: "Sunny Shoreline",
            svgIcon: iconSun
        };
    } else if (destination.includes("ulun") || destination.includes("bali")) {
        config = {
            name: "Bedugul Bali",
            timezoneOffset: 8, // WITA
            timezoneLabel: "WITA",
            temp: "21°C", // Highlands are cooler
            condition: "Misty Rain",
            svgIcon: iconRainMist
        };
    } else if (destination.includes("piaynemo") || destination.includes("raja")) {
        config = {
            name: "Piaynemo Papua",
            timezoneOffset: 9, // WIT (Eastern Indonesia)
            timezoneLabel: "WIT",
            temp: "31°C",
            condition: "Tropical Breeze",
            svgIcon: iconSunCloud
        };
    } else if (destination.includes("kelimutu")) {
        config = {
            name: "Flores Crater",
            timezoneOffset: 8, // WITA
            timezoneLabel: "WITA",
            temp: "24°C", // Volcanic altitude
            condition: "Partly Cloudy",
            svgIcon: iconCloud
        };
    }

    // Build the weather card widget DOM element
    const weatherCardHTML = `
        <div class="weather-card">
            <div class="weather-header">
                <span class="weather-title">Time & Weather</span>
                <span class="weather-timezone">${config.timezoneLabel} (UTC+${config.timezoneOffset})</span>
            </div>
            <div class="weather-body">
                <div class="weather-time-info">
                    <div class="weather-clock" id="liveClock">00:00:00</div>
                    <div class="weather-desc-row">
                        <span class="weather-temp">${config.temp}</span>
                        <span style="color: rgba(255, 255, 255, 0.2)">|</span>
                        <span class="weather-condition">${config.condition}</span>
                    </div>
                </div>
                <div class="weather-icon-box">
                    ${config.svgIcon}
                </div>
            </div>
        </div>
    `;

    // Locate sidebar container and insert above Quick Facts
    const sidebar = document.querySelector(".detail-sidebar");
    if (sidebar) {
        const quickFactsCard = sidebar.querySelector(".info-card");
        if (quickFactsCard) {
            quickFactsCard.insertAdjacentHTML("beforebegin", weatherCardHTML);
        } else {
            // Fallback: append at bottom of sidebar
            sidebar.insertAdjacentHTML("beforeend", weatherCardHTML);
        }
    }

    // Dynamic Clock Loop
    const clockElement = document.getElementById("liveClock");
    
    function updateClock() {
        if (!clockElement) return;
        
        // Calculate UTC time
        const now = new Date();
        const utc = now.getTime() + (now.getTimezoneOffset() * 60000);
        
        // Compute target local time
        const localTime = new Date(utc + (3600000 * config.timezoneOffset));
        
        // Format time values with padded double-digits
        const hours = String(localTime.getHours()).padStart(2, '0');
        const minutes = String(localTime.getMinutes()).padStart(2, '0');
        const seconds = String(localTime.getSeconds()).padStart(2, '0');
        
        clockElement.textContent = `${hours}:${minutes}:${seconds}`;
    }

    // Start Clock loop and run initial ticks immediately
    updateClock();
    setInterval(updateClock, 1000);
});
