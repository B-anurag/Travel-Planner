// Travel Itinerary Planner Engine
document.addEventListener("DOMContentLoaded", () => {
    // Determine destination from page title or heading
    const titleElement = document.querySelector(".detail-title");
    const destination = titleElement ? titleElement.textContent.trim() : "Indonesia";
    
    // Inject the Modal HTML dynamically into body
    const modalHTML = `
        <div class="planner-modal" id="plannerModal">
            <div class="planner-modal-content">
                <button class="planner-modal-close" id="closePlannerBtn" aria-label="Close itinerary planner">&times;</button>
                
                <!-- Progress Tracker -->
                <div class="progress-tracker">
                    <div class="progress-line-fill" id="progressLine"></div>
                    <div class="step-indicator active" data-step="1">1</div>
                    <div class="step-indicator" data-step="2">2</div>
                    <div class="step-indicator" data-step="3">3</div>
                    <div class="step-indicator" data-step="4">4</div>
                </div>

                <!-- STEP 1: Select Interests -->
                <div class="planner-step active" id="step1">
                    <h3 class="step-title">Choose your interests</h3>
                    <p class="step-desc">Select what you would love to experience during your stay in ${destination}.</p>
                    <div class="options-grid">
                        <label class="option-card" for="actDiving">
                            <input type="checkbox" id="actDiving" value="Diving & Snorkeling" checked>
                            <span class="option-name">Diving & Snorkeling</span>
                            <span class="option-desc">Explore rich coral reefs, marine gardens, and aquatic wildlife.</span>
                        </label>
                        <label class="option-card" for="actHiking">
                            <input type="checkbox" id="actHiking" value="Volcano Hiking">
                            <span class="option-name">Volcano Hiking & Nature</span>
                            <span class="option-desc">Climb dramatic peaks, trek rainforest ridges, and photograph caldera views.</span>
                        </label>
                        <label class="option-card" for="actCulture">
                            <input type="checkbox" id="actCulture" value="Cultural Temples">
                            <span class="option-name">Culture & Heritage</span>
                            <span class="option-desc">Visit ancient holy sites, observe traditional ceremonies, and meet locals.</span>
                        </label>
                        <label class="option-card" for="actRelax">
                            <input type="checkbox" id="actRelax" value="Beach Relaxation" checked>
                            <span class="option-name">Leisure & Wellness</span>
                            <span class="option-desc">Enjoy pristine sand bays, massage treatment, and sunset beach dining.</span>
                        </label>
                    </div>
                </div>

                <!-- STEP 2: Duration, Budget, & Guests -->
                <div class="planner-step" id="step2">
                    <h3 class="step-title">Trip Parameters</h3>
                    <p class="step-desc">Specify your travel duration, team size, and budget style.</p>
                    
                    <div class="slider-container">
                        <div class="slider-val-box">
                            <label class="form-label" for="tripDays">Duration of Stay</label>
                            <span class="slider-value" id="daysVal">5 Days</span>
                        </div>
                        <input class="range-slider" type="range" id="tripDays" min="3" max="10" value="5">
                    </div>

                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 25px;">
                        <div class="form-group">
                            <label class="form-label" for="guestCount">Number of Guests</label>
                            <input class="form-input" type="number" id="guestCount" min="1" max="10" value="2">
                        </div>
                        <div class="form-group">
                            <label class="form-label">Budget Tier</label>
                            <div style="display: flex; gap: 10px;">
                                <label style="flex: 1;" class="option-card" for="budgetBackpacker">
                                    <input type="radio" name="budgetTier" id="budgetBackpacker" value="backpacker">
                                    <span class="option-name">$ Budget</span>
                                </label>
                                <label style="flex: 1;" class="option-card selected" for="budgetComfort">
                                    <input type="radio" name="budgetTier" id="budgetComfort" value="comfort" checked>
                                    <span class="option-name">$$ Comfort</span>
                                </label>
                                <label style="flex: 1;" class="option-card" for="budgetLuxury">
                                    <input type="radio" name="budgetTier" id="budgetLuxury" value="luxury">
                                    <span class="option-name">$$$ Luxury</span>
                                </label>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- STEP 3: Accommodation -->
                <div class="planner-step" id="step3">
                    <h3 class="step-title">Select Accommodation</h3>
                    <p class="step-desc">Pick your preferred style of stay on the island.</p>
                    <div class="options-grid">
                        <label class="option-card" for="stayEco">
                            <input type="radio" name="stayType" id="stayEco" value="Eco-Lodge">
                            <span class="option-name">Eco-Lodge / Homestay</span>
                            <span class="option-desc">Immerse yourself in nature with zero-footprint bamboo structures.</span>
                        </label>
                        <label class="option-card selected" for="stayBoutique">
                            <input type="radio" name="stayType" id="stayBoutique" value="Boutique Hotel" checked>
                            <span class="option-name">Boutique Hotel</span>
                            <span class="option-desc">Sleek local art styling, private pool access, and modern amenities.</span>
                        </label>
                        <label class="option-card" for="stayResort">
                            <input type="radio" name="stayType" id="stayResort" value="Luxury Bungalow">
                            <span class="option-name">Luxury Resort Villa</span>
                            <span class="option-desc">Private overwater villas, butler service, and private spa decks.</span>
                        </label>
                    </div>
                </div>

                <!-- STEP 4: Loader and Results -->
                <div class="planner-step" id="step4">
                    <div id="plannerLoader" class="planner-loader">
                        <div class="spinner-circle"></div>
                        <h4 style="font-family: var(--font-outfit); letter-spacing: 1px;">CALCULATING TRIP DETAILS...</h4>
                        <p class="step-desc">Generating your custom itinerary for ${destination}</p>
                    </div>
                    
                    <div id="plannerResult" style="display: none;">
                        <!-- Tab Navigation controls -->
                        <div class="itinerary-tabs">
                            <button class="tab-btn active" id="tabBtnItinerary">
                                🗺️ Itinerary
                            </button>
                            <button class="tab-btn" id="tabBtnPacking">
                                🎒 Packing Checklist
                            </button>
                        </div>
                        
                        <!-- Tab Content 1: Itinerary -->
                        <div class="tab-content active" id="tabContentItinerary">
                            <p class="step-desc" id="itinerarySubtitle">Generated itinerary for 5 days stay.</p>
                            <div class="itinerary-container" id="itineraryContainer">
                                <!-- Day schedules go here -->
                            </div>
                        </div>

                        <!-- Tab Content 2: Packing Checklist -->
                        <div class="tab-content" id="tabContentPacking">
                            <p class="step-desc">Suggested packing list for ${destination} based on your selected interests.</p>
                            <div class="packing-list-box" id="packingListBox">
                                <!-- Dynamic packing list items go here -->
                            </div>
                            
                            <!-- Add custom packing item -->
                            <div class="packing-item-add">
                                <input type="text" class="packing-input" id="customPackingInput" placeholder="Add custom item (e.g. Camera)...">
                                <button class="btn-add-item" id="btnAddPackingItem">Add</button>
                            </div>
                            
                            <div style="margin-top: 15px;">
                                <button class="btn-export-list" id="btnExportPackingList">📋 Copy Packing Checklist</button>
                            </div>
                        </div>

                        <div class="itinerary-price-card" style="margin-top: 20px;">
                            <span class="price-card-label">Estimated Total Price</span>
                            <span class="price-card-value" id="totalEstimatedPrice">$1,450 USD</span>
                        </div>
                    </div>
                </div>

                <!-- Navigation Buttons -->
                <div class="wizard-nav-btns">
                    <button class="btn-nav" id="prevBtn" style="visibility: hidden;">Back</button>
                    <button class="btn-nav btn-primary" id="nextBtn">Next</button>
                </div>
            </div>
        </div>
    `;
    
    // Append modal to body
    document.body.insertAdjacentHTML("beforeend", modalHTML);

    // Elements variables
    const modal = document.getElementById("plannerModal");
    const openBtn = document.getElementById("openPlannerBtn");
    const closeBtn = document.getElementById("closePlannerBtn");
    const steps = document.querySelectorAll(".planner-step");
    const indicators = document.querySelectorAll(".step-indicator");
    const progressLine = document.getElementById("progressLine");
    const nextBtn = document.getElementById("nextBtn");
    const prevBtn = document.getElementById("prevBtn");
    const daysSlider = document.getElementById("tripDays");
    const daysVal = document.getElementById("daysVal");
    
    // Options selectors
    const checkboxCards = document.querySelectorAll(".option-card");
    
    let currentStepIndex = 0; // 0 corresponding to step 1

    if (openBtn) {
        openBtn.addEventListener("click", () => {
            resetWizard();
            modal.classList.add("active");
        });
    }

    if (closeBtn) {
        closeBtn.addEventListener("click", () => {
            modal.classList.remove("active");
        });
    }

    // Close on click outside modal content
    modal.addEventListener("click", (e) => {
        if (e.target === modal) {
            modal.classList.remove("active");
        }
    });

    // Option Cards click styles & checked synchronization
    checkboxCards.forEach(card => {
        const input = card.querySelector('input');
        if (input) {
            input.addEventListener("change", () => {
                // If it is a radio button, unselect siblings first
                if (input.type === 'radio') {
                    const groupName = input.name;
                    document.querySelectorAll(`input[name="${groupName}"]`).forEach(siblingInput => {
                        siblingInput.closest('.option-card').classList.remove('selected');
                    });
                }
                
                if (input.checked) {
                    card.classList.add("selected");
                } else {
                    card.classList.remove("selected");
                }
            });
        }
    });

    // Duration slider value change listener
    if (daysSlider) {
        daysSlider.addEventListener("input", (e) => {
            daysVal.textContent = `${e.target.value} Days`;
        });
    }

    // Navigation triggers
    nextBtn.addEventListener("click", () => {
        if (currentStepIndex < 2) {
            currentStepIndex++;
            updateStepVisibility();
        } else if (currentStepIndex === 2) {
            // Initiate Generation Step
            currentStepIndex++;
            updateStepVisibility();
            generateItineraryResult();
        } else {
            // Close modal when clicked on done
            modal.classList.remove("active");
        }
    });

    prevBtn.addEventListener("click", () => {
        if (currentStepIndex > 0 && currentStepIndex < 3) {
            currentStepIndex--;
            updateStepVisibility();
        }
    });

    function resetWizard() {
        currentStepIndex = 0;
        document.getElementById("plannerLoader").style.display = "flex";
        document.getElementById("plannerResult").style.display = "none";
        nextBtn.textContent = "Next";
        nextBtn.style.visibility = "visible";
        updateStepVisibility();
    }

    function updateStepVisibility() {
        // Show/Hide step bodies
        steps.forEach((step, idx) => {
            if (idx === currentStepIndex) {
                step.classList.add("active");
            } else {
                step.classList.remove("active");
            }
        });

        // Update progress tracker circles
        indicators.forEach((indicator, idx) => {
            if (idx === currentStepIndex) {
                indicator.className = "step-indicator active";
            } else if (idx < currentStepIndex) {
                indicator.className = "step-indicator completed";
            } else {
                indicator.className = "step-indicator";
            }
        });

        // Update progress tracker bar length
        const progressPercentage = (currentStepIndex / 3) * 100;
        progressLine.style.width = `${progressPercentage}%`;

        // Update back/next buttons visibility and labels
        if (currentStepIndex === 0) {
            prevBtn.style.visibility = "hidden";
            nextBtn.textContent = "Next";
        } else if (currentStepIndex === 1) {
            prevBtn.style.visibility = "visible";
            nextBtn.textContent = "Next";
        } else if (currentStepIndex === 2) {
            prevBtn.style.visibility = "visible";
            nextBtn.textContent = "Generate Itinerary";
        } else if (currentStepIndex === 3) {
            prevBtn.style.visibility = "hidden";
            nextBtn.style.visibility = "hidden"; // Hide next/done button during loading, script will toggle it later
        }
    }

    // Generator Engine
    function generateItineraryResult() {
        // Parameters
        const days = parseInt(daysSlider.value, 10);
        const guests = parseInt(document.getElementById("guestCount").value, 10) || 1;
        const budgetRadio = document.querySelector('input[name="budgetTier"]:checked');
        const budget = budgetRadio ? budgetRadio.value : "comfort";
        
        const stayRadio = document.querySelector('input[name="stayType"]:checked');
        const stayType = stayRadio ? stayRadio.closest('.option-card').querySelector('.option-name').textContent.trim() : "Boutique Hotel";

        // Collect Checked Activities
        const activities = [];
        if (document.getElementById("actDiving").checked) activities.push("Diving & Snorkeling");
        if (document.getElementById("actHiking").checked) activities.push("Volcano Hiking & Nature");
        if (document.getElementById("actCulture").checked) activities.push("Culture & Heritage");
        if (document.getElementById("actRelax").checked) activities.push("Leisure & Wellness");

        // Set simulated loader duration
        setTimeout(() => {
            document.getElementById("plannerLoader").style.display = "none";
            document.getElementById("plannerResult").style.display = "block";
            nextBtn.style.visibility = "visible";
            nextBtn.textContent = "Done / Close";

            // Update title
            document.getElementById("itinerarySubtitle").textContent = `Personalized itinerary for ${days} days in ${destination} for ${guests} traveler(s).`;

            // Calculate cost
            let dayCostRate = 150;
            let stayCostRate = 120;
            if (budget === "backpacker") {
                dayCostRate = 50;
                stayCostRate = 40;
            } else if (budget === "luxury") {
                dayCostRate = 400;
                stayCostRate = 350;
            }

            const totalPrice = (dayCostRate + stayCostRate) * guests * days;
            document.getElementById("totalEstimatedPrice").textContent = `$${totalPrice.toLocaleString()} USD`;

            // Build Itinerary Content
            const container = document.getElementById("itineraryContainer");
            container.innerHTML = "";

            // Custom schedule template per destination
            let scheduleTemplate = getItineraryActivities(destination, activities);

            for (let i = 1; i <= days; i++) {
                let title = "";
                let desc = "";

                if (i === 1) {
                    title = `Day 1: Arrival & Unwinding`;
                    desc = `Arrive at the destination. Private luxury transfer picks you up to check in at your selected ${stayType}. Spend the afternoon relaxing on the private decks and enjoy a welcoming beach sunset dinner.`;
                } else if (i === days) {
                    title = `Day ${i}: Farewell & Departures`;
                    desc = `Savor a local organic breakfast. Take a brief morning stroll to shop for local artisan souvenirs. Transfer back to the airport or main dock for departure.`;
                } else {
                    const actIndex = (i - 2) % scheduleTemplate.length;
                    title = `Day ${i}: ${scheduleTemplate[actIndex].title}`;
                    desc = scheduleTemplate[actIndex].desc;
                }

                const dayHTML = `
                    <div class="itinerary-day-box">
                        <h4 class="itinerary-day-title">${title}</h4>
                        <p class="itinerary-day-desc">${desc}</p>
                    </div>
                `;
                container.insertAdjacentHTML("beforeend", dayHTML);
            }

            // --- Tab navigation controls ---
            const tabBtnItinerary = document.getElementById("tabBtnItinerary");
            const tabBtnPacking = document.getElementById("tabBtnPacking");
            const tabContentItinerary = document.getElementById("tabContentItinerary");
            const tabContentPacking = document.getElementById("tabContentPacking");
            
            if (tabBtnItinerary && tabBtnPacking) {
                tabBtnItinerary.addEventListener("click", () => {
                    tabBtnItinerary.classList.add("active");
                    tabBtnPacking.classList.remove("active");
                    tabContentItinerary.classList.add("active");
                    tabContentPacking.classList.remove("active");
                });
                
                tabBtnPacking.addEventListener("click", () => {
                    tabBtnPacking.classList.add("active");
                    tabBtnItinerary.classList.remove("active");
                    tabContentPacking.classList.add("active");
                    tabContentItinerary.classList.remove("active");
                });
            }

            // --- Generate Packing Checklist ---
            const packingListBox = document.getElementById("packingListBox");
            if (packingListBox) {
                packingListBox.innerHTML = "";
                const items = generatePackingChecklist(destination, activities);
                items.forEach((item, idx) => {
                    const chkId = `pack-item-${idx}`;
                    const itemHTML = `
                        <label class="packing-item" for="${chkId}">
                            <input type="checkbox" id="${chkId}" value="${item}">
                            <span class="packing-text">${item}</span>
                        </label>
                    `;
                    packingListBox.insertAdjacentHTML("beforeend", itemHTML);
                });
                
                const checkPackingListeners = () => {
                    document.querySelectorAll(".packing-item").forEach(card => {
                        const chk = card.querySelector("input");
                        chk.addEventListener("change", () => {
                            if (chk.checked) card.classList.add("checked");
                            else card.classList.remove("checked");
                        });
                    });
                };
                checkPackingListeners();

                // Custom Packing Add logic
                const customInput = document.getElementById("customPackingInput");
                const btnAdd = document.getElementById("btnAddPackingItem");
                if (btnAdd && customInput) {
                    const newBtn = btnAdd.cloneNode(true);
                    btnAdd.parentNode.replaceChild(newBtn, btnAdd);

                    newBtn.addEventListener("click", () => {
                        const text = customInput.value.trim();
                        if (text) {
                            const newIdx = packingListBox.children.length;
                            const newChkId = `pack-item-custom-${newIdx}`;
                            const newHTML = `
                                <label class="packing-item" for="${newChkId}">
                                    <input type="checkbox" id="${newChkId}" value="${text}">
                                    <span class="packing-text">${text}</span>
                                </label>
                            `;
                            packingListBox.insertAdjacentHTML("beforeend", newHTML);
                            customInput.value = "";
                            
                            const newCard = packingListBox.lastElementChild;
                            const newChk = newCard.querySelector("input");
                            newChk.addEventListener("change", () => {
                                if (newChk.checked) newCard.classList.add("checked");
                                else newCard.classList.remove("checked");
                            });
                        }
                    });
                }

                // Export Packing List Clipboard logic
                const btnExport = document.getElementById("btnExportPackingList");
                if (btnExport) {
                    btnExport.addEventListener("click", () => {
                        let textList = `🎒 PACKING CHECKLIST - ${destination.toUpperCase()}\n`;
                        textList += `==========================================\n\n`;
                        
                        document.querySelectorAll(".packing-item").forEach(card => {
                            const chk = card.querySelector("input");
                            const itemText = card.querySelector(".packing-text").textContent;
                            const status = chk.checked ? "[x]" : "[ ]";
                            textList += `${status} ${itemText}\n`;
                        });
                        
                        navigator.clipboard.writeText(textList).then(() => {
                            const origText = btnExport.textContent;
                            btnExport.textContent = "✓ Copied to Clipboard!";
                            btnExport.style.backgroundColor = "rgba(76, 217, 100, 0.1)";
                            btnExport.style.borderColor = "#4cd964";
                            setTimeout(() => {
                                btnExport.textContent = origText;
                                btnExport.style.backgroundColor = "transparent";
                                btnExport.style.borderColor = "rgba(255, 255, 255, 0.2)";
                            }, 2000);
                        }).catch(err => {
                            console.error("Failed to copy list: ", err);
                        });
                    });
                }
            }

        }, 1500); // 1.5s loading simulation
    }

    // Packing list helper logic
    function generatePackingChecklist(destName, selectedActs) {
        const list = [
            "Valid Passport & Travel Documents",
            "Cash (Indonesian Rupiah - IDR)",
            "Universal Power Adapter & Chargers",
            "Toiletries & Personal Medications",
            "Refillable Water Bottle",
            "Sun hat & Sunglasses"
        ];
        
        const hasAct = (actName) => selectedActs.some(a => a.toLowerCase().includes(actName.toLowerCase()));
        
        if (hasAct("diving")) {
            list.push("Swimwear & Rash Guards");
            list.push("Reef-safe Sunscreen (biodegradable)");
            list.push("Waterproof dry bag");
            list.push("Snorkeling Mask & Fins");
            list.push("Diver's Logbook & License card");
        }
        
        if (hasAct("hiking") || hasAct("volcano")) {
            list.push("Sturdy hiking boots/shoes");
            list.push("Headlight or torch (for sunrise hikes)");
            list.push("Windbreaker / Warm jacket (mountain peak cold)");
            list.push("Insect repellent spray");
            list.push("Rain jacket / light poncho");
        }
        
        if (hasAct("culture") || hasAct("heritage")) {
            list.push("Temple sash or Sarong (respect cover)");
            list.push("Lightweight, breathable cotton wear");
            list.push("Camera & Extra batteries");
            list.push("Sanitizing wet wipes");
        }
        
        if (hasAct("leisure") || hasAct("wellness") || hasAct("relax")) {
            list.push("Comfortable beach sandals / slippers");
            list.push("Extra swimsuits");
            list.push("Linen shirts & summer outfits");
            list.push("A good novel or book to read");
            list.push("Moisturizer & Aloe Vera gel");
        }
        
        return list;
    }

    // --- 360° VR Panorama Explorer Logic ---
    const openVRBtn = document.getElementById("openVRBtn");
    const vrModal = document.getElementById("vrModal");
    const closeVRBtn = document.getElementById("closeVRBtn");
    let vrViewer = null;

    const vrPanoramas = {
        "lembongan": "assets/nusa_lembongan.png",
        "danu": "assets/pura_ulun.png",
        "piaynemo": "assets/piaynemo.png",
        "kelimutu": "assets/kelimutu_lake.png"
    };

    if (openVRBtn && vrModal) {
        openVRBtn.addEventListener("click", () => {
            vrModal.classList.add("active");
            document.body.style.overflow = "hidden"; // Freeze background scroll

            const destKey = destination.toLowerCase();
            let panoImg = "assets/holiday_bg.png"; // fallback
            
            for (const key in vrPanoramas) {
                if (destKey.includes(key)) {
                    panoImg = vrPanoramas[key];
                    break;
                }
            }

            // Initialize Pannellum VR Viewer
            setTimeout(() => {
                if (typeof pannellum !== "undefined") {
                    if (vrViewer) {
                        try {
                            vrViewer.destroy();
                        } catch(e) {}
                    }
                    
                    vrViewer = pannellum.viewer('vrContainer', {
                        "type": "equirectangular",
                        "panorama": panoImg,
                        "autoLoad": true,
                        "autoRotate": -2,
                        "compass": false,
                        "title": destination,
                        "author": "TRAVEL Indonesia"
                    });
                } else {
                    document.getElementById("vrContainer").innerHTML = `
                        <div style="display:flex; justify-content:center; align-items:center; height:100%; color:#fff; font-family:var(--font-outfit);">
                            <h3>360° VR View Failed to Load (Pannellum CDN Offline)</h3>
                        </div>
                    `;
                }
            }, 300);
        });
    }

    function closeVRModal() {
        if (vrModal) {
            vrModal.classList.remove("active");
            document.body.style.overflow = ""; // Enable background scroll
            
            if (vrViewer) {
                try {
                    vrViewer.destroy();
                } catch(e) {}
                vrViewer = null;
            }
            document.getElementById("vrContainer").innerHTML = "";
        }
    }

    if (closeVRBtn) {
        closeVRBtn.addEventListener("click", closeVRModal);
    }

    if (vrModal) {
        vrModal.addEventListener("click", (e) => {
            if (e.target === vrModal) {
                closeVRModal();
            }
        });
    }

    // Data schedules generator helper
    function getItineraryActivities(destName, selectedActs) {
        const containsAct = (actType) => selectedActs.includes(actType);

        // Nusa Lembongan Schedules
        if (destName.toLowerCase().includes("lembongan")) {
            return [
                {
                    title: "Manta Ray Snorkeling & Secret Bay",
                    desc: "Embark on an early morning speedboat tour to Manta Point. Swim alongside massive, harmless reef manta rays in crystal water. In the afternoon, explore the quiet, white sand bays of Secret Beach."
                },
                {
                    title: "Mangrove Kayak & Devil's Tears Sunrise",
                    desc: "Paddle in quiet peace through the northern mangrove forest in a traditional glass kayak. Late afternoon trip to witness the dramatic wave crash blowholes at Devil's Tears during golden sunset."
                },
                {
                    title: "Scooter Tour Ceningan & Yellow Bridge",
                    desc: "Ride across the iconic Yellow Bridge to Nusa Ceningan. View the dramatic sea cliff heights at Blue Lagoon, take a lunch break at a cozy overwater beach hut, and see traditional seaweed farmers at work."
                },
                {
                    title: "Wellness Sanctuary & Spa Rituals",
                    desc: "Spend a relaxing day in a cliffside wellness cabin. Experience traditional Balinese hot stone massage, floral bath wraps, and a slow, calming yoga class overlooking the ocean reefs."
                }
            ];
        }
        
        // Bali Lakes & Temples
        if (destName.toLowerCase().includes("ulun") || destName.toLowerCase().includes("bali")) {
            return [
                {
                    title: "Lake Beratan Floating Temple & Botanical Gardens",
                    desc: "Take an early mist-veiled walk through Pura Ulun Danu temple. Cruise the calm lake waters in a traditional boat. In the afternoon, visit the sprawling mountain foliage at Bali Botanical Gardens."
                },
                {
                    title: "Jatiluwih Rice Terraces Trekking",
                    desc: "Hike through the majestic UNESCO World Heritage rice fields of Jatiluwih. Learn about Bali's historical subak cooperative irrigation systems and dine overlooking the green cascading terraces."
                },
                {
                    title: "Munduk Jungle Waterfalls Hike",
                    desc: "Trek through lush forest ridges to the breathtaking Munduk and Melanting waterfalls. Experience dense jungle ferns, misty cool breezes, and sample wild cloves and cacao pods along the trails."
                },
                {
                    title: "Traditional Cooking Masterclass & Tea Farm",
                    desc: "Visit an organic spice farm. Prepare your own traditional Balinese feast using mortar and pestles, followed by a slow tea tasting session at the local highland tea farms."
                }
            ];
        }

        // Piaynemo / Raja Ampat
        if (destName.toLowerCase().includes("piaynemo") || destName.toLowerCase().includes("raja")) {
            return [
                {
                    title: "Piaynemo Climb & Star Lagoon Lookout",
                    desc: "Hike up the wooden stairs to view the legendary karst islands panorama. Afterward, explore the hidden star-shaped Star Lagoon via a slow, scenic speed-cruising boat."
                },
                {
                    title: "Sauwandarek Village Reef Diving",
                    desc: "Dive/Snorkel in Sauwandarek house reef. Swim with massive sea turtles, school of barracudas, and colorful clownfish in the soft currents. Share stories with local Papuan children."
                },
                {
                    title: "Kabui Bay Passage Kayaking",
                    desc: "Kayak through the narrow, cliff-sheltered sea passage of Kabui Bay. Witness towering limestone walls rising from turquoise waters, and discover ancient skeletal caves."
                },
                {
                    title: "Deserted Sandbank Sunset Dinner",
                    desc: "Sail to a tiny, pristine white sandbar emerging only at low tide. Snorkel in shallow waters, and enjoy a custom grilled fish picnic while sunset glows on the ocean horizon."
                }
            ];
        }

        // Gunung Kelimutu / Flores
        return [
            {
                title: "Kelimutu Tri-Color Crater Lakes Hike",
                desc: "Climb to the summit of Mount Kelimutu before sunrise. Witness the colors of the three spiritual crater lakes change from deep green to turquoise as morning rays slice through mountain mists."
            },
            {
                title: "Wae Rebo Traditional Village Trek",
                desc: "Journey into the highland forests to see the unique conical-roof heritage homes of Wae Rebo village. Meet the local Lio elders and taste hand-roasted Flores mountain coffee."
            },
            {
                title: "Ogi Waterfall Forest Hiking",
                desc: "Hike a scenic jungle trail to the tall, powerful Ogi Waterfall. Bask in the cool forest spray and relax in a wooden cabin surrounded by lush bamboo groves and wild orchids."
            },
            {
                title: "Bena Megalithic Settlement Tour",
                desc: "Travel back in time at Bena village, a traditional stone megalithic settlement at the foot of Mount Inerie. See local women weave beautiful ikat fabrics by hand."
            }
        ];
    }
});
