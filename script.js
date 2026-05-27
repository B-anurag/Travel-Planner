// Slide Data definitions
const slideData = {
    "01": {
        title: "KELIMUTU<br>VOLCANO",
        background: "assets/kelimutu_lake.png",
        col1: "Mount Kelimutu is a volcano located on Flores Island, NTT Province, Indonesia. The location of this mountain is precisely in Pemo Village.",
        col2: "Famous for its three crater lakes, which change color periodically due to chemical reactions.",
        col3: "It is one of the most mysterious and beautiful natural phenomenons in Indonesia, drawing travelers from all over."
    },
    "02": {
        title: "LEMBONGAN<br>ISLAND",
        background: "assets/nusa_lembongan.png",
        col1: "Nusa Lembongan is a small island off the southeast coast of Bali. It is a popular tourist destination for its relaxed pace.",
        col2: "Known for its pristine beaches, cliff jumps, crystal-clear snorkeling spots, and vibrant seaweed farming.",
        col3: "A quiet sanctuary away from the hustle of mainland Bali, offering beautiful views of Mount Agung."
    },
    "03": {
        title: "VISIT<br>INDONESIA",
        background: "assets/hero_kelimutu.png",
        col1: "Mount Kelimutu is a volcano located on Flores Island, NTT Province, Indonesia. The location of this mountain is precisely in Pemo Village.",
        col2: "Nusa Penida Island is in the southeastern part of the mainland island of Bali.",
        col3: "The Raja Ampat Islands are a group of islands located in the western part of the Bird's Head peninsula on the island of New Guinea."
    },
    "04": {
        title: "BALINESE<br>TEMPLES",
        background: "assets/pura_ulun.png",
        col1: "Pura Ulun Danu Beratan is a major Shaivite Hindu temple complex on the shores of Lake Beratan in Bedugul, Bali.",
        col2: "Built in 1633, the temple is used for offering ceremonies to the lake goddess Dewi Danu.",
        col3: "The temple appears floating when the lake water rises, creating a magical misty backdrop against the mountains."
    },
    "05": {
        title: "RAJA<br>AMPAT",
        background: "assets/piaynemo.png",
        col1: "The Piaynemo islands in Raja Ampat are famous for their karst limestone islets dotting the turquoise sea.",
        col2: "This archipelago contains over 1,500 small islands, cays, and shoals surrounding the four main islands.",
        col3: "It has the highest recorded marine life diversity on Earth, making it the ultimate destination for divers and adventurers."
    }
};

// Video IDs definitions for YouTube API
const videoLinks = {
    main: "qycqF1mNKkU",
    swim: "84M9E77F_rE",
    resort: "fmsbUoHkFp4"
};

// Elements
const hero = document.getElementById("hero");
const heroTitle = document.getElementById("heroTitle");
const col1Desc = document.getElementById("col1Desc");
const col2Desc = document.getElementById("col2Desc");
const col3Desc = document.getElementById("col3Desc");
const pagerItems = document.querySelectorAll(".pager-item");

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

const videoModal = document.getElementById("videoModal");
const videoContainer = document.getElementById("videoContainer");
const modalCloseBtn = document.getElementById("modalCloseBtn");
const mainPlayBtn = document.getElementById("mainPlayBtn");
const thumbSwim = document.getElementById("thumbSwim");
const thumbResort = document.getElementById("thumbResort");

// Slide Transition
function changeSlide(slideNum) {
    const data = slideData[slideNum];
    if (!data) return;

    // Remove active class from all pager items
    pagerItems.forEach(item => item.classList.remove("active"));
    
    // Add active class to clicked pager item
    const activePager = Array.from(pagerItems).find(item => item.getAttribute("data-slide") === slideNum);
    if (activePager) {
        activePager.classList.add("active");
    }

    // Apply fade animation
    const animateElements = [heroTitle, col1Desc, col2Desc, col3Desc];
    animateElements.forEach(el => {
        el.style.opacity = 0;
        el.style.transform = "translateY(20px)";
        el.style.transition = "none";
    });

    // Timeout to swap content and trigger fade in
    setTimeout(() => {
        hero.style.backgroundImage = `url('${data.background}')`;
        heroTitle.innerHTML = data.title;
        col1Desc.textContent = data.col1;
        col2Desc.textContent = data.col2;
        col3Desc.textContent = data.col3;

        animateElements.forEach(el => {
            el.style.transition = "opacity 0.6s cubic-bezier(0.25, 0.8, 0.25, 1), transform 0.6s cubic-bezier(0.25, 0.8, 0.25, 1)";
            // Force reflow
            el.offsetHeight;
            el.style.opacity = 1;
            el.style.transform = "translateY(0)";
        });
    }, 250);
}

// Add Pager Click Listeners
pagerItems.forEach(item => {
    item.addEventListener("click", () => {
        const slideNum = item.getAttribute("data-slide");
        changeSlide(slideNum);
    });
});

// Swipe button logic (cycles to the next slide without scrolling down)
const swipeBtn = document.getElementById("swipeBtn");
if (swipeBtn) {
    swipeBtn.addEventListener("click", (e) => {
        e.preventDefault();
        
        // Find current active slide
        const activePager = document.querySelector(".pager-item.active");
        if (activePager) {
            const currentSlide = activePager.getAttribute("data-slide");
            let nextSlideNum = parseInt(currentSlide, 10) + 1;
            
            // Loop back from 5 to 1
            if (nextSlideNum > 5) {
                nextSlideNum = 1;
            }
            
            // Format to 2-digit string (e.g. "01")
            const nextSlide = String(nextSlideNum).padStart(2, '0');
            changeSlide(nextSlide);
        }
    });
}

// Mobile Navbar Toggle
menuToggle.addEventListener("click", () => {
    menuToggle.classList.toggle("active");
    navMenu.classList.toggle("active");
});

// Close nav menu when clicking a link or CTA button
document.querySelectorAll(".nav-link, .nav-cta-btn").forEach(link => {
    link.addEventListener("click", () => {
        menuToggle.classList.remove("active");
        navMenu.classList.remove("active");
    });
});

// Load YouTube Iframe Player API dynamically
if (!window.YT) {
    const tag = document.createElement('script');
    tag.src = "https://www.youtube.com/iframe_api";
    const firstScriptTag = document.getElementsByTagName('script')[0];
    firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);
}

let ytPlayer = null;
let timeCheckInterval = null;

// Hotspots data config
const videoHotspotsConfig = {
    "qycqF1mNKkU": [
        {
            timeStart: 4,
            timeEnd: 12,
            x: 45, // percentage
            y: 35,
            title: "Raja Ampat Reefs",
            desc: "Swim with marine life in crystal-clear tropical waters.",
            link: "destination-piaynemo.html"
        },
        {
            timeStart: 18,
            timeEnd: 26,
            x: 65,
            y: 50,
            title: "Misty Lake Temple",
            desc: "Pura Ulun Danu Floating temple complex.",
            link: "destination-ulun-danu.html"
        },
        {
            timeStart: 30,
            timeEnd: 38,
            x: 30,
            y: 25,
            title: "Nusa Lembongan Cliffs",
            desc: "Witness Devil's Tears crashing limestone waves.",
            link: "destination-lembongan.html"
        }
    ]
};

// Video Modal Controls using YT API
function openVideoModal(videoId) {
    videoModal.classList.add("active");
    document.getElementById("hotspotsOverlay").innerHTML = "";

    if (window.YT && window.YT.Player) {
        ytPlayer = new YT.Player('videoContainer', {
            height: '100%',
            width: '100%',
            videoId: videoId,
            playerVars: {
                'autoplay': 1,
                'controls': 1,
                'rel': 0,
                'modestbranding': 1
            },
            events: {
                'onReady': onPlayerReady,
                'onStateChange': onPlayerStateChange
            }
        });
    } else {
        // Fallback to normal iframe if YT API script hasn't loaded
        videoContainer.innerHTML = `<iframe src="https://www.youtube.com/embed/${videoId}?autoplay=1" allow="autoplay" allowfullscreen></iframe>`;
    }
}

function onPlayerReady(event) {
    event.target.playVideo();
    startTimeTracking(event.target);
}

function onPlayerStateChange(event) {
    if (event.data === YT.PlayerState.PLAYING) {
        startTimeTracking(event.target);
    } else {
        stopTimeTracking();
    }
}

function startTimeTracking(player) {
    stopTimeTracking();
    
    // Ensure we can check the video ID
    const videoData = player.getVideoData();
    const videoId = videoData ? videoData.video_id : null;
    const hotspots = videoHotspotsConfig[videoId] || [];
    
    if (hotspots.length === 0) return;

    timeCheckInterval = setInterval(() => {
        if (player && player.getCurrentTime) {
            const currentTime = player.getCurrentTime();
            updateHotspotsOverlay(currentTime, hotspots);
        }
    }, 500);
}

function stopTimeTracking() {
    if (timeCheckInterval) {
        clearInterval(timeCheckInterval);
        timeCheckInterval = null;
    }
}

function updateHotspotsOverlay(currentTime, hotspots) {
    const container = document.getElementById("hotspotsOverlay");
    if (!container) return;

    hotspots.forEach((h, index) => {
        const id = `hotspot-${index}`;
        let marker = document.getElementById(id);
        
        const isVisible = currentTime >= h.timeStart && currentTime <= h.timeEnd;
        
        if (isVisible) {
            if (!marker) {
                const hotspotHTML = `
                    <div class="hotspot" id="${id}" style="top: ${h.y}%; left: ${h.x}%;">
                        <div class="hotspot-card">
                            <h4>${h.title}</h4>
                            <p>${h.desc}</p>
                            <div style="display:flex; gap:10px;">
                                <a href="${h.link}" class="hotspot-card-btn">Explore</a>
                                <button class="hotspot-card-btn resume-video-btn" style="background:#333; border:none; cursor:pointer;">Resume</button>
                            </div>
                        </div>
                    </div>
                `;
                container.insertAdjacentHTML("beforeend", hotspotHTML);
                
                // Add click listener
                const newMarker = document.getElementById(id);
                newMarker.addEventListener("click", (e) => {
                    e.stopPropagation();
                    if (e.target.classList.contains("resume-video-btn")) {
                        if (ytPlayer && ytPlayer.playVideo) {
                            ytPlayer.playVideo();
                        }
                    } else if (!e.target.classList.contains("hotspot-card-btn")) {
                        if (ytPlayer && ytPlayer.pauseVideo) {
                            ytPlayer.pauseVideo();
                        }
                    }
                });
            }
        } else {
            if (marker) {
                marker.remove();
            }
        }
    });
}

function closeVideoModal() {
    videoModal.classList.remove("active");
    stopTimeTracking();
    if (ytPlayer) {
        try {
            ytPlayer.destroy();
        } catch(e) {}
        ytPlayer = null;
    }
    videoContainer.innerHTML = "";
    document.getElementById("hotspotsOverlay").innerHTML = "";
}

mainPlayBtn.addEventListener("click", () => openVideoModal(videoLinks.main));
thumbSwim.addEventListener("click", () => openVideoModal(videoLinks.swim));
thumbResort.addEventListener("click", () => openVideoModal(videoLinks.resort));

modalCloseBtn.addEventListener("click", closeVideoModal);

// Close modal if clicking outside container
videoModal.addEventListener("click", (e) => {
    if (e.target === videoModal) {
        closeVideoModal();
    }
});

// --- Live Travel Budget & Currency Calculator Logic ---
const calcDaysInput = document.getElementById("calcDays");
const calcDaysDisplay = document.getElementById("calcDaysDisplay");
const calcGuestsInput = document.getElementById("calcGuests");
const calcTotalPriceDisplay = document.getElementById("calcTotalPrice");
const currencyButtons = document.querySelectorAll("#currencyToggles .currency-btn");
const seasonButtons = document.querySelectorAll("[data-season]");
const diningButtons = document.querySelectorAll("[data-dining]");
const activityCheckboxes = document.querySelectorAll(".activity-checkbox-card input[type='checkbox']");

let selectedCurrency = "USD";
let selectedSeason = "off"; // off, peak
let selectedDining = "local"; // local, mid, fine

// Exchange rates (1 USD base rate)
const exchangeRates = {
    USD: 1,
    IDR: 15400,
    EUR: 0.92,
    AUD: 1.51
};

const currencySymbols = {
    USD: "$",
    IDR: "Rp ",
    EUR: "€",
    AUD: "A$"
};

// Base cost variables (USD)
const baseRates = {
    lodging: 90, // per room per night
    foodLocal: 15, // per guest per day
    foodMid: 40,
    foodFine: 120,
    transport: 25, // per group per day
    diving: 80, // flat rate per guest
    hiking: 45,
    culture: 30,
    spa: 50
};

function calculateBudget() {
    if (!calcDaysInput) return; // Verify element exists on page
    
    const days = parseInt(calcDaysInput.value, 10);
    const guests = parseInt(calcGuestsInput.value, 10) || 1;
    
    const roomsCount = Math.ceil(guests / 2);
    const seasonMultiplier = selectedSeason === "peak" ? 1.35 : 1.0;
    
    const lodgingCost = baseRates.lodging * roomsCount * days * seasonMultiplier;
    
    let diningRate = baseRates.foodLocal;
    if (selectedDining === "mid") diningRate = baseRates.foodMid;
    else if (selectedDining === "fine") diningRate = baseRates.foodFine;
    const foodCost = diningRate * guests * days;
    
    const transportCost = baseRates.transport * days * seasonMultiplier;
    
    let activitiesCost = 0;
    activityCheckboxes.forEach(chk => {
        if (chk.checked) {
            const actId = chk.id;
            if (actId === "chkDiving") activitiesCost += baseRates.diving;
            else if (actId === "chkHiking") activitiesCost += baseRates.hiking;
            else if (actId === "chkCulture") activitiesCost += baseRates.culture;
            else if (actId === "chkSpa") activitiesCost += baseRates.spa;
        }
    });
    activitiesCost *= guests;
    
    const totalUSD = lodgingCost + foodCost + transportCost + activitiesCost;
    
    const rate = exchangeRates[selectedCurrency];
    const totalConverted = Math.round(totalUSD * rate);
    
    // Update Display total price with animation
    animateNumberDisplay(calcTotalPriceDisplay, totalConverted, selectedCurrency);
    
    // Update Donut Chart
    updateDonutChart(lodgingCost, foodCost, activitiesCost, transportCost, totalUSD);
}

function animateNumberDisplay(element, endVal, currency) {
    const symbol = currencySymbols[currency];
    const startVal = parseInt(element.textContent.replace(/[^0-9]/g, ''), 10) || 0;
    
    if (startVal === endVal) {
        element.textContent = symbol + endVal.toLocaleString();
        return;
    }
    
    const duration = 500; // ms
    const startTime = performance.now();
    
    function updateNumber(now) {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const easeProgress = progress * (2 - progress);
        const currentVal = Math.round(startVal + (endVal - startVal) * easeProgress);
        
        element.textContent = symbol + currentVal.toLocaleString();
        
        if (progress < 1) {
            requestAnimationFrame(updateNumber);
        }
    }
    
    requestAnimationFrame(updateNumber);
}

function updateDonutChart(lodging, food, activities, transport, total) {
    if (total === 0) return;
    
    const pLodging = lodging / total;
    const pFood = food / total;
    const pActivities = activities / total;
    const pTransport = transport / total;
    
    // Update labels percentages
    document.getElementById("pctLodging").textContent = Math.round(pLodging * 100) + "%";
    document.getElementById("pctFood").textContent = Math.round(pFood * 100) + "%";
    document.getElementById("pctActivities").textContent = Math.round(pActivities * 100) + "%";
    document.getElementById("pctTransport").textContent = Math.round(pTransport * 100) + "%";
    
    const radius = 70;
    const circumference = 2 * Math.PI * radius; // 439.8
    
    const segLodging = document.getElementById("segmentLodging");
    const segFood = document.getElementById("segmentFood");
    const segActivities = document.getElementById("segmentActivities");
    const segTransport = document.getElementById("segmentTransport");
    
    // Lodging Segment
    const offsetLodging = circumference * (1 - pLodging);
    segLodging.style.strokeDashoffset = offsetLodging;
    
    // Food Segment
    const offsetFood = circumference * (1 - (pLodging + pFood));
    segFood.style.strokeDashoffset = offsetFood;
    segFood.style.transform = `rotate(${pLodging * 360 - 90}deg)`;
    
    // Activities Segment
    const offsetActivities = circumference * (1 - (pLodging + pFood + pActivities));
    segActivities.style.strokeDashoffset = offsetActivities;
    segActivities.style.transform = `rotate(${(pLodging + pFood) * 360 - 90}deg)`;
    
    // Transport Segment
    const offsetTransport = circumference * (1 - (pLodging + pFood + pActivities + pTransport));
    segTransport.style.strokeDashoffset = offsetTransport;
    segTransport.style.transform = `rotate(${(pLodging + pFood + pActivities) * 360 - 90}deg)`;
}

// Bind Calculator Listeners
if (calcDaysInput) {
    calcDaysInput.addEventListener("input", (e) => {
        calcDaysDisplay.textContent = `${e.target.value} Days`;
        calculateBudget();
    });
    
    calcGuestsInput.addEventListener("input", calculateBudget);
    calcGuestsInput.addEventListener("change", (e) => {
        if (e.target.value < 1) e.target.value = 1;
        calculateBudget();
    });
    
    seasonButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            seasonButtons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            selectedSeason = btn.getAttribute("data-season");
            calculateBudget();
        });
    });
    
    diningButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            diningButtons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            selectedDining = btn.getAttribute("data-dining");
            calculateBudget();
        });
    });
    
    currencyButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            currencyButtons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            selectedCurrency = btn.getAttribute("data-currency");
            document.querySelector(".price-unit").textContent = selectedCurrency;
            calculateBudget();
        });
    });
    
    activityCheckboxes.forEach(chk => {
        chk.addEventListener("change", () => {
            const card = chk.closest(".activity-checkbox-card");
            if (chk.checked) card.classList.add("selected");
            else card.classList.remove("selected");
            calculateBudget();
        });
    });
    
    // Initial Calc
    calculateBudget();
}

// Header scroll color change
window.addEventListener("scroll", () => {
    const header = document.getElementById("header");
    if (window.scrollY > 50) {
        header.style.backgroundColor = "rgba(7, 7, 7, 0.95)";
        header.style.padding = "16px 6%";
    } else {
        header.style.backgroundColor = "rgba(7, 7, 7, 0.8)";
        header.style.padding = "24px 6%";
    }
});

// Initialize first slide (03 is selected by default now) and setup new animations
document.addEventListener("DOMContentLoaded", () => {
    changeSlide("03");

    // Initialize GSAP & ScrollTrigger if loaded
    if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") {
        gsap.registerPlugin(ScrollTrigger);

        // 1. Hero Background Scroll Parallax
        gsap.to(".hero", {
            backgroundPositionY: "40%",
            ease: "none",
            scrollTrigger: {
                trigger: ".hero",
                start: "top top",
                end: "bottom top",
                scrub: true
            }
        });

        // 2. Holiday Section Background Scroll Parallax
        gsap.to(".holiday-section", {
            backgroundPositionY: "35%",
            ease: "none",
            scrollTrigger: {
                trigger: ".holiday-section",
                start: "top bottom",
                end: "bottom top",
                scrub: true
            }
        });

        // 3. Text Reveals: Smooth letter-by-letter fade-ins for Section Headings & Holiday Title
        function splitTextIntoLetters(element) {
            if (!element) return;
            const text = element.innerText;
            element.innerHTML = text.split("").map(char => {
                if (char === " ") return " ";
                // Use a nested span so we can apply styles cleanly
                return `<span class="anim-letter" style="display: inline-block; opacity: 0; transform: translateY(15px); transition: none;">${char}</span>`;
            }).join("");
        }

        document.querySelectorAll(".section-title, .holiday-title").forEach(title => {
            splitTextIntoLetters(title);
            
            gsap.to(title.querySelectorAll(".anim-letter"), {
                opacity: 1,
                y: 0,
                duration: 0.8,
                stagger: 0.03,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: title,
                    start: "top 85%",
                    toggleActions: "play none none none"
                }
            });
        });

        // 4. Section Card animations (Fade-in-up on scroll)
        gsap.from(".card", {
            duration: 0.8,
            stagger: 0.15,
            ease: "power2.out",
            scrollTrigger: {
                trigger: ".cards-grid",
                start: "top 80%"
            }
        });

        // 5. Testimonial carousel animation
        gsap.from(".review-card", {
            opacity: 0,
            y: 35,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: {
                trigger: ".reviews-carousel-container",
                start: "top 80%"
            }
        });

        // 6. Social photo grid items stagger-in-up
        gsap.from(".social-item", {
            opacity: 0,
            scale: 0.9,
            y: 30,
            duration: 0.8,
            stagger: 0.1,
            ease: "power2.out",
            scrollTrigger: {
                trigger: ".social-grid",
                start: "top 85%"
            }
        });
    }

    // --- Traveler Testimonials Carousel Logic ---
    const reviewsTrack = document.getElementById("reviewsTrack");
    const reviewSlides = document.querySelectorAll(".review-slide");
    const carouselDots = document.querySelectorAll(".carousel-dot");
    let currentSlideIndex = 0;
    let reviewsInterval;

    function showSlide(index) {
        if (!reviewsTrack || reviewSlides.length === 0) return;
        
        currentSlideIndex = index;
        
        // Calculate transform percentage
        const percentage = -index * 33.3333;
        reviewsTrack.style.transform = `translateX(${percentage}%)`;
        
        // Update active dot styling
        carouselDots.forEach((dot, idx) => {
            if (idx === index) {
                dot.classList.add("active");
            } else {
                dot.classList.remove("active");
            }
        });
    }

    function nextSlide() {
        let nextIndex = currentSlideIndex + 1;
        if (nextIndex >= reviewSlides.length) {
            nextIndex = 0;
        }
        showSlide(nextIndex);
    }

    function startSliderInterval() {
        reviewsInterval = setInterval(nextSlide, 5000);
    }

    function stopSliderInterval() {
        clearInterval(reviewsInterval);
    }

    // Add Dot Click Actions
    carouselDots.forEach(dot => {
        dot.addEventListener("click", () => {
            const index = parseInt(dot.getAttribute("data-index"), 10);
            showSlide(index);
            stopSliderInterval();
            startSliderInterval();
        });
    });

    // Start carousel autoplay
    if (reviewsTrack && reviewSlides.length > 0) {
        startSliderInterval();
        
        // Pause autoplay on mouse hover
        reviewsTrack.addEventListener("mouseenter", stopSliderInterval);
        reviewsTrack.addEventListener("mouseleave", startSliderInterval);
    }

    // --- Custom Image Lightbox Logic ---
    const lightbox = document.getElementById("imageLightbox");
    const lightboxImg = document.getElementById("lightboxImg");
    const lightboxCaption = document.getElementById("lightboxCaption");
    const lightboxCloseBtn = document.getElementById("lightboxCloseBtn");
    const socialItems = document.querySelectorAll(".social-item");

    if (lightbox) {
        socialItems.forEach(item => {
            item.addEventListener("click", () => {
                const imgUrl = item.getAttribute("data-img");
                const captionText = item.getAttribute("data-caption");
                
                lightboxImg.src = imgUrl;
                lightboxCaption.textContent = captionText;
                lightbox.classList.add("active");
                // Freeze body scrolling
                document.body.style.overflow = "hidden";
            });
        });

        function closeLightbox() {
            lightbox.classList.remove("active");
            document.body.style.overflow = "";
        }

        if (lightboxCloseBtn) {
            lightboxCloseBtn.addEventListener("click", closeLightbox);
        }

        lightbox.addEventListener("click", (e) => {
            if (e.target === lightbox) {
                closeLightbox();
            }
        });
    }
});
