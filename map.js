// Interactive Leaflet Map Integration
document.addEventListener("DOMContentLoaded", () => {
    // Map container ID target
    const mapElement = document.getElementById("map");
    if (!mapElement) return;

    // Center coordinates for Indonesia
    const indonesiaCenter = [-2.5489, 118.0149];
    
    // Initialize map
    const map = L.map('map', {
        center: indonesiaCenter,
        zoom: 5,
        minZoom: 4,
        maxZoom: 9,
        zoomControl: false, // Hide default zoom buttons to keep UI clean
        scrollWheelZoom: false // Disable scroll wheel zoom to avoid page-scrolling hijack
    });

    // Add custom zoom control in bottom-right corner
    L.control.zoom({
        position: 'bottomright'
    }).addTo(map);

    // Load CartoDB Dark Matter Tiles (Sleek dark vector map tiles)
    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
        subdomains: 'abcd',
        maxZoom: 20
    }).addTo(map);

    // Destination Marker details
    const destinations = [
        {
            id: "lembongan",
            coords: [-8.6757, 115.4491],
            title: "Nusa Lembongan",
            desc: "1st Place - Scenic limestone sea cliffs and manta ray diving.",
            image: "assets/nusa_lembongan.png",
            link: "destination-lembongan.html"
        },
        {
            id: "ulun-danu",
            coords: [-8.2751, 115.1663],
            title: "Pura Ulun Danu Bali",
            desc: "2nd Place - Sacred floating Hindu temple on misty Lake Beratan.",
            image: "assets/pura_ulun.png",
            link: "destination-ulun-danu.html"
        },
        {
            id: "piaynemo",
            coords: [-0.5604, 130.2743],
            title: "Piaynemo Raja Ampat",
            desc: "3rd Place - Karst islet hills rising from turquoise ocean lagoons.",
            image: "assets/piaynemo.png",
            link: "destination-piaynemo.html"
        },
        {
            id: "kelimutu",
            coords: [-8.7667, 121.8167],
            title: "Gunung Kelimutu",
            desc: "4th Place - Active volcano containing three multi-colored crater lakes.",
            image: "assets/kelimutu_lake.png",
            link: "destination-kelimutu.html"
        }
    ];

    // Create custom pulsing red dot icon using L.divIcon
    const customMarkerIcon = L.divIcon({
        className: 'custom-leaflet-marker',
        html: '<div class="pulsing-marker"></div>',
        iconSize: [14, 14],
        iconAnchor: [7, 7],
        popupAnchor: [0, -10]
    });

    // Add markers to the map
    destinations.forEach(dest => {
        // Build popup HTML layout
        const popupHTML = `
            <div class="map-popup-card">
                <img src="${dest.image}" alt="${dest.title}">
                <div class="popup-card-content">
                    <h4>${dest.title}</h4>
                    <p>${dest.desc}</p>
                    <a href="${dest.link}" class="popup-card-btn">Explore</a>
                </div>
            </div>
        `;

        // Instantiate marker and bind popup
        L.marker(dest.coords, { icon: customMarkerIcon })
            .addTo(map)
            .bindPopup(popupHTML, {
                maxWidth: 240,
                closeButton: true,
                autoPan: true
            });
    });
});
