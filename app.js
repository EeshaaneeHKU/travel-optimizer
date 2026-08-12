// Countries Data grouped by regions
const regionsData = {
  "Southeast Asia": [
    "Singapore", "Malaysia", "Thailand", "Indonesia", "Vietnam", 
    "Cambodia", "Laos", "Philippines", "Myanmar", "Brunei"
  ],
  "East & South Asia": [
    "Japan", "South Korea", "Taiwan", "India", "Nepal", "Sri Lanka", "Bhutan"
  ],
  "Central Asia & Middle East": [
    "Kyrgyzstan", "Kazakhstan", "Uzbekistan", "Tajikistan", "Turkey", "Georgia", "Armenia"
  ],
  "East Africa & Others": [
    "Tanzania", "Kenya", "Ethiopia", "Egypt", "Jordan", "Morocco"
  ]
};

// Travel Destinations Database (Focus on hikes, history, flight cost minimization)
const destinations = [
  {
    name: "Annapurna Sanctuary / Poon Hill",
    country: "Nepal",
    type: "hike",
    duration: "9 Days",
    cost: "8,500 HKD",
    costBreakdown: { flights: "4,000 HKD", lodging: "1,500 HKD", guides: "2,000 HKD", food: "1,000 HKD" },
    flightStrategy: "Skip direct flights (Cathay Pacific is often over 6,500 HKD). Fly <strong>AirAsia</strong> via Kuala Lumpur (KUL) or <strong>China Southern</strong> via Guangzhou (CAN) to Kathmandu (KTM) to save up to 40%. Best booking window is 120 days out.",
    description: "Incredible teahouse trekking through rhododendron forests with views of Annapurna South and Machapuchare. Historic capital Kathmandu is rich in ancient temples.",
    companionTips: {
      solo: "Highly social! You'll meet tons of trekkers in teahouses. Hiring a local guide is cheap and recommended for solo safety.",
      partner: "Charming teahouses with cozy fireplaces. Sharing sunset views over the Himalayas is unforgettable.",
      friends: "Great team bonding. Low cost allows group savings on shared guides and private jeep transfers.",
      family: "Opt for Poon Hill (lower altitude and shorter hiking days) which is suitable for active family members."
    }
  },
  {
    name: "Ala-Archa & Song-Kul Lake",
    country: "Kyrgyzstan",
    type: "hike",
    duration: "9 Days",
    cost: "9,500 HKD",
    costBreakdown: { flights: "5,000 HKD", lodging: "1,500 HKD", transport: "1,800 HKD", food: "1,200 HKD" },
    flightStrategy: "Fly from HKG to <strong>Almaty (ALA), Kazakhstan</strong> via Air Astana or China Southern. From Almaty, skip regional flights and take a scenic 4-hour marshrutka (shared minibus) across the border to Bishkek for just 150 HKD.",
    description: "Pristine mountain hikes in Ala-Archa gorge followed by sleeping in traditional yurts by Song-Kul lake. Explore ancient Silk Road caravan ruins.",
    companionTips: {
      solo: "Safe but remote. Learn basic Russian phrases. Use shared marshrutkas to keep transport costs low.",
      partner: "Stargazing at 3,000m from a cozy yurt next to a lakeside bonfire is incredibly romantic.",
      friends: "Horse riding across the high steppe and challenging canyon climbs make this the ultimate adventure trip.",
      family: "Best with older kids/adults. Yurts are rustic with basic facilities, so ensure everyone is comfortable with homestays."
    }
  },
  {
    name: "Svaneti Valley (Mestia to Ushguli)",
    country: "Georgia",
    type: "hike",
    duration: "9 Days",
    cost: "9,800 HKD",
    costBreakdown: { flights: "5,500 HKD", lodging: "1,800 HKD", transport: "1,000 HKD", food: "1,500 HKD" },
    flightStrategy: "Book flight tickets to <strong>Kutaisi (KUT)</strong> or <strong>Tbilisi (TBS)</strong>. Fly HKG to Istanbul (IST) via Qatar Airways, then catch a low-cost connecting flight via <strong>Pegasus Airlines</strong> to Georgia. Direct booking on Pegasus is 40% cheaper than full carriers.",
    description: "Hike village-to-village beneath snow-capped peaks and 12th-century medieval defense towers. Uncover Tbilisi's ancient sulfur baths and wine culture.",
    companionTips: {
      solo: "Very safe and friendly. Svaneti route is well-marked. Guesthouses provide massive homestyle dinners.",
      partner: "Stay in boutique guesthouses in Mestia, drink local amber wine, and explore UNESCO-heritage stone villages.",
      friends: "Extremely cheap wine and food! Split rooms in mountain huts and hike with stunning mountain backdrops.",
      family: "Ushguli can be reached by 4x4. Families can do day-hikes from Mestia instead of the multi-day point-to-point trek."
    }
  },
  {
    name: "Lycian Way Coastline & Ephesus",
    country: "Turkey",
    type: "history",
    duration: "7-9 Days",
    cost: "8,900 HKD",
    costBreakdown: { flights: "5,000 HKD", lodging: "1,600 HKD", transport: "1,000 HKD", food: "1,300 HKD" },
    flightStrategy: "Fly HKG to Istanbul (IST) via <strong>Gulf Air</strong> or <strong>Kuwait Airways</strong> (typically cheapest). Book a separate domestic connection to Izmir (ADB) or Dalaman (DLM) using Turkish LCCs <strong>Pegasus</strong> or <strong>AJet</strong> (often only 300 HKD).",
    description: "Hike along dramatic Mediterranean cliffs passing ancient Lycian ruins, combined with a visit to the monumental Roman city of Ephesus.",
    companionTips: {
      solo: "Excellent hostels and well-connected buses. Turkish hospitality means you will never feel lonely.",
      partner: "Charming coastal pensions, seaside dining, and sunset walks through Ephesus' historical ruins.",
      friends: "Perfect mix of culture and coastal swimming. Renting a budget car to explore historic ruins is ideal for groups.",
      family: "Very comfortable bus network. Historical sites are stroller-accessible, though coastal paths can be rocky."
    }
  },
  {
    name: "Ha Giang Loop & Fansipan Peak",
    country: "Vietnam",
    type: "hike",
    duration: "5-7 Days",
    cost: "5,200 HKD",
    costBreakdown: { flights: "1,800 HKD", lodging: "1,200 HKD", transport: "1,200 HKD", food: "1,000 HKD" },
    flightStrategy: "Fly <strong>HK Express</strong> or <strong>VietJet Air</strong> direct to Hanoi (HAN). Keep costs low by checking flight prices for Tuesday/Wednesday departures, which are typically 30% cheaper than weekend flights.",
    description: "Conquer Indochina's highest peak (Fansipan) on foot or ride a motorbike through the breathtaking limestone passes of the northern frontier.",
    companionTips: {
      solo: "Join an easy-rider group tour for the Ha Giang loop. Extremely budget-friendly and easy to meet peers.",
      partner: "Sapa offers premium ecolodges with mountain views at budget prices. Romantic and misty landscapes.",
      friends: "The ultimate group road trip. Rent motorbikes or hire a group minivan to navigate the scenic loops together.",
      family: "Take the modern Sapa cable car to Fansipan summit so all family members can enjoy the views."
    }
  },
  {
    name: "Mount Rinjani Caldera",
    country: "Indonesia",
    type: "hike",
    duration: "5 Days",
    cost: "5,800 HKD",
    costBreakdown: { flights: "2,500 HKD", lodging: "1,000 HKD", trekPackage: "1,800 HKD", food: "500 HKD" },
    flightStrategy: "Fly <strong>AirAsia</strong> to Kuala Lumpur (KUL) or Singapore (SIN), then book a separate low-cost ticket to Lombok (LOP). Booking separate PNRs avoids premium direct flight pricing on seasonal routes.",
    description: "Challenging volcanic ascent to Lombok's active volcano summit. Relax afterwards by the crater lake and hot springs.",
    companionTips: {
      solo: "Join a shared trekking group to split guide/porter costs and meet adventure partners.",
      partner: "Stunning campsite views above the clouds. Watching the sunrise over the crater lake together is magical.",
      friends: "High-intensity physical challenge. Push each other to reach the summit at dawn.",
      family: "Very demanding hike. Only recommended for highly active and fit teenagers/adults."
    }
  },
  {
    name: "Ladakh & Spiti Monasteries",
    country: "India",
    type: "history",
    duration: "9 Days",
    cost: "6,900 HKD",
    costBreakdown: { flights: "3,200 HKD", lodging: "1,200 HKD", transport: "1,500 HKD", food: "1,000 HKD" },
    flightStrategy: "Fly <strong>Indigo</strong> direct from HKG to New Delhi (DEL). From Delhi, book a budget regional flight on SpiceJet or Alliance Air to Leh (IXL) or take the local overnight bus to Spiti via Manali.",
    description: "High-altitude desert monasteries, stunning lakes, and winding roads. Immerse yourself in authentic Buddhist culture and spectacular Himalayan scenery.",
    companionTips: {
      solo: "Great spiritual and backpacking hub. Stay in clean homestays and practice caution with night travel.",
      partner: "Peaceful Himalayan views, cozy cafes in Leh, and exploring quiet Buddhist monasteries.",
      friends: "Very inexpensive. Great for long treks, hiring shared jeeps, and experiencing unique local culture.",
      family: "Focus on Leh and easy day drives. Acclimatization is key; not recommended for very young children."
    }
  }
];

// Hong Kong Public Holidays and Leave Optimization Data
const leaveHacks = {
  2026: [
    {
      title: "Lunar New Year Extended Trip",
      dates: "Feb 14 (Sat) - Feb 22 (Sun)",
      holidays: ["Feb 17 (Tue)", "Feb 18 (Wed)", "Feb 19 (Thu)"],
      leaves: ["Feb 16 (Mon)", "Feb 20 (Fri)"],
      daysOff: 9,
      leavesRequired: 2,
      daysList: [
        { d: "14", type: "weekend", label: "Sat" },
        { d: "15", type: "weekend", label: "Sun" },
        { d: "16", type: "leave", label: "Mon" },
        { d: "17", type: "holiday", label: "Tue" },
        { d: "18", type: "holiday", label: "Wed" },
        { d: "19", type: "holiday", label: "Thu" },
        { d: "20", type: "leave", label: "Fri" },
        { d: "21", type: "weekend", label: "Sat" },
        { d: "22", type: "weekend", label: "Sun" }
      ],
      idealDestinations: ["Nepal", "Vietnam", "India"]
    },
    {
      title: "Easter & Ching Ming Mega Combo",
      dates: "Apr 2 (Thu) - Apr 12 (Sun)",
      holidays: ["Apr 3 (Fri)", "Apr 4 (Sat)", "Apr 6 (Mon)", "Apr 7 (Tue)"],
      leaves: ["Apr 2 (Thu)", "Apr 8 (Wed)", "Apr 9 (Thu)", "Apr 10 (Fri)"],
      daysOff: 11,
      leavesRequired: 4,
      daysList: [
        { d: "2", type: "leave", label: "Thu" },
        { d: "3", type: "holiday", label: "Fri" },
        { d: "4", type: "holiday", label: "Sat" },
        { d: "5", type: "weekend", label: "Sun" },
        { d: "6", type: "holiday", label: "Mon" },
        { d: "7", type: "holiday", label: "Tue" },
        { d: "8", type: "leave", label: "Wed" },
        { d: "9", type: "leave", label: "Thu" },
        { d: "10", type: "leave", label: "Fri" },
        { d: "11", type: "weekend", label: "Sat" },
        { d: "12", type: "weekend", label: "Sun" }
      ],
      idealDestinations: ["Kyrgyzstan", "Georgia", "Turkey"]
    },
    {
      title: "National Day Autumn getaway",
      dates: "Oct 1 (Thu) - Oct 4 (Sun)",
      holidays: ["Oct 1 (Thu)"],
      leaves: ["Oct 2 (Fri)"],
      daysOff: 4,
      leavesRequired: 1,
      daysList: [
        { d: "1", type: "holiday", label: "Thu" },
        { d: "2", type: "leave", label: "Fri" },
        { d: "3", type: "weekend", label: "Sat" },
        { d: "4", type: "weekend", label: "Sun" }
      ],
      idealDestinations: ["Vietnam", "Taiwan"]
    }
  ],
  2027: [
    {
      title: "Lunar New Year Trip",
      dates: "Feb 6 (Sat) - Feb 14 (Sun)",
      holidays: ["Feb 6 (Sat)", "Feb 8 (Mon)", "Feb 9 (Tue)"],
      leaves: ["Feb 10 (Wed)", "Feb 11 (Thu)", "Feb 12 (Fri)"],
      daysOff: 9,
      leavesRequired: 3,
      daysList: [
        { d: "6", type: "holiday", label: "Sat" },
        { d: "7", type: "weekend", label: "Sun" },
        { d: "8", type: "holiday", label: "Mon" },
        { d: "9", type: "holiday", label: "Tue" },
        { d: "10", type: "leave", label: "Wed" },
        { d: "11", type: "leave", label: "Thu" },
        { d: "12", type: "leave", label: "Fri" },
        { d: "13", type: "weekend", label: "Sat" },
        { d: "14", type: "weekend", label: "Sun" }
      ],
      idealDestinations: ["Vietnam", "India", "Nepal"]
    },
    {
      title: "Easter & Ching Ming Super Hack",
      dates: "Mar 26 (Fri) - Apr 5 (Mon)",
      holidays: ["Mar 26 (Fri)", "Mar 27 (Sat)", "Mar 29 (Mon)", "Apr 5 (Mon)"],
      leaves: ["Mar 30 (Tue)", "Mar 31 (Wed)", "Apr 1 (Thu)", "Apr 2 (Fri)"],
      daysOff: 11,
      leavesRequired: 4,
      daysList: [
        { d: "26", type: "holiday", label: "Fri" },
        { d: "27", type: "holiday", label: "Sat" },
        { d: "28", type: "weekend", label: "Sun" },
        { d: "29", type: "holiday", label: "Mon" },
        { d: "30", type: "leave", label: "Tue" },
        { d: "31", type: "leave", label: "Wed" },
        { d: "1", type: "leave", label: "Thu" },
        { d: "2", type: "leave", label: "Fri" },
        { d: "3", type: "weekend", label: "Sat" },
        { d: "4", type: "weekend", label: "Sun" },
        { d: "5", type: "holiday", label: "Mon" }
      ],
      idealDestinations: ["Kyrgyzstan", "Georgia", "Turkey"]
    },
    {
      title: "HKSAR Mid-Year Break",
      dates: "Jul 1 (Thu) - Jul 4 (Sun)",
      holidays: ["Jul 1 (Thu)"],
      leaves: ["Jul 2 (Fri)"],
      daysOff: 4,
      leavesRequired: 1,
      daysList: [
        { d: "1", type: "holiday", label: "Thu" },
        { d: "2", type: "leave", label: "Fri" },
        { d: "3", type: "weekend", label: "Sat" },
        { d: "4", type: "weekend", label: "Sun" }
      ],
      idealDestinations: ["Indonesia", "Vietnam"]
    }
  ]
};

// Global App State
let state = {
  currentAge: 26,
  targetAge: 30,
  visitedCountries: [],
  photobook: {}, // Structure: { "CountryName": { date: "string", caption: "string", image: "string" } }
  activeYear: 2026,
  activeCompanion: "solo"
};

// Elements
const visitedCountEl = document.getElementById("visited-count");
const targetAgeEl = document.getElementById("target-age");
const remainingCountriesEl = document.getElementById("remaining-countries");
const countriesNeededEl = document.getElementById("countries-needed");
const yearsLeftEl = document.getElementById("years-left");
const progressCircle = document.getElementById("progress-circle");
const progressNumberEl = document.getElementById("progress-number");
const countrySectionsEl = document.getElementById("country-sections");
const leaveHacksListEl = document.getElementById("leave-hacks-list");
const destinationsListEl = document.getElementById("destinations-list");
const photobookListEl = document.getElementById("photobook-list");

// Load State from LocalStorage
function loadState() {
  const saved = localStorage.getItem("travel_optimizer_state");
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      state.visitedCountries = parsed.visitedCountries || [];
      state.photobook = parsed.photobook || {};
      state.activeCompanion = parsed.activeCompanion || "solo";
      state.activeYear = parsed.activeYear || 2026;
    } catch (e) {
      console.error("Error parsing saved state", e);
    }
  }
}

// Save State to LocalStorage
function saveState() {
  localStorage.setItem("travel_optimizer_state", JSON.stringify({
    visitedCountries: state.visitedCountries,
    photobook: state.photobook,
    activeCompanion: state.activeCompanion,
    activeYear: state.activeYear
  }));
}

// Calculate Progress Metrics
function updateProgress() {
  const totalVisited = state.visitedCountries.length;
  const target = 30;
  const progressPercent = Math.min(100, Math.round((totalVisited / target) * 100));

  // Circle SVG Dash offset calculation
  const radius = 70;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (progressPercent / 100) * circumference;
  if (progressCircle) {
    progressCircle.style.strokeDasharray = circumference;
    progressCircle.style.strokeDashoffset = offset;
  }

  // Update Stats
  if (progressNumberEl) progressNumberEl.innerText = `${progressPercent}%`;
  if (visitedCountEl) visitedCountEl.innerText = totalVisited;
  if (targetAgeEl) targetAgeEl.innerText = state.targetAge;
  
  const remaining = Math.max(0, target - totalVisited);
  if (remainingCountriesEl) remainingCountriesEl.innerText = remaining;
  if (countriesNeededEl) countriesNeededEl.innerText = remaining;

  const yearsLeft = state.targetAge - state.currentAge;
  if (yearsLeftEl) yearsLeftEl.innerText = yearsLeft;
}

// Build Country Checklist Grouped by Region
function renderCountryChecklist() {
  if (!countrySectionsEl) return;
  countrySectionsEl.innerHTML = "";

  Object.entries(regionsData).forEach(([region, countries]) => {
    const section = document.createElement("div");
    section.className = "region-section";

    const title = document.createElement("div");
    title.className = "region-title";
    title.innerText = region;
    section.appendChild(title);

    const group = document.createElement("div");
    group.className = "checkbox-group";

    countries.forEach(country => {
      const isChecked = state.visitedCountries.includes(country);

      const label = document.createElement("label");
      label.className = "checkbox-label";
      
      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.value = country;
      checkbox.checked = isChecked;
      checkbox.addEventListener("change", (e) => {
        if (e.target.checked) {
          if (!state.visitedCountries.includes(country)) {
            state.visitedCountries.push(country);
            // Initialize empty journal page for this country if none exists
            if (!state.photobook[country]) {
              state.photobook[country] = { date: "", caption: "", image: "" };
            }
          }
        } else {
          state.visitedCountries = state.visitedCountries.filter(c => c !== country);
        }
        saveState();
        updateProgress();
        renderPhotobook();
      });

      label.appendChild(checkbox);
      label.appendChild(document.createTextNode(country));
      group.appendChild(label);
    });

    section.appendChild(group);
    countrySectionsEl.appendChild(section);
  });
}

// Render Travel Journey Photobook
function renderPhotobook() {
  if (!photobookListEl) return;
  photobookListEl.innerHTML = "";

  if (state.visitedCountries.length === 0) {
    photobookListEl.innerHTML = `
      <div class="photobook-empty fade-in">
        <h3>Your Photobook is Empty</h3>
        <p style="margin-top: 0.5rem; font-size: 0.9rem;">Go to the "Optimizer & Checklist" tab and check the countries you have already visited to begin adding details of your journey!</p>
      </div>
    `;
    return;
  }

  state.visitedCountries.forEach(country => {
    const details = state.photobook[country] || { date: "", caption: "", image: "" };
    const card = document.createElement("div");
    card.className = "photobook-card fade-in";

    const hasImage = details.image && details.image.trim() !== "";
    const imageElementHTML = hasImage 
      ? `<img src="${details.image}" alt="${country} image" class="photobook-img">`
      : `<div class="photobook-img-placeholder">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="opacity:0.5;"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>
          <span>No image added</span>
         </div>`;

    card.innerHTML = `
      <div class="photobook-img-container">
        ${imageElementHTML}
        <span class="photobook-badge">${country}</span>
      </div>
      <div class="photobook-body" id="pb-body-${country.replace(/\s+/g, '')}">
        <div class="photobook-date">📅 Visit Date: ${details.date || "Not specified yet"}</div>
        <p class="photobook-caption">${details.caption || "Click edit to add your travel memories or photo details here!"}</p>
        <div class="photobook-actions">
          <button class="btn btn-secondary" onclick="editPhotobookCard('${country}')">Edit Details</button>
        </div>
      </div>
    `;

    photobookListEl.appendChild(card);
  });
}

// Edit Form Toggle
window.editPhotobookCard = function(country) {
  const containerId = `pb-body-${country.replace(/\s+/g, '')}`;
  const element = document.getElementById(containerId);
  if (!element) return;

  const details = state.photobook[country] || { date: "", caption: "", image: "" };

  element.innerHTML = `
    <form class="journal-form" onsubmit="savePhotobookCard(event, '${country}')">
      <div class="form-group">
        <label class="form-label">Visit Date</label>
        <input type="text" class="form-input" id="edit-date-${country.replace(/\s+/g, '')}" value="${details.date}" placeholder="e.g. Dec 2024">
      </div>
      
      <div class="form-group">
        <label class="form-label">Memories / Highlights</label>
        <textarea class="form-textarea" id="edit-caption-${country.replace(/\s+/g, '')}" placeholder="Add descriptions, highlights, or tips...">${details.caption}</textarea>
      </div>

      <div class="form-group">
        <label class="form-label">Image URL</label>
        <input type="url" class="form-input" id="edit-image-${country.replace(/\s+/g, '')}" value="${details.image}" placeholder="e.g. https://yoursite.com/photo.jpg">
      </div>

      <div class="photobook-actions">
        <button type="submit" class="btn btn-primary">Save</button>
        <button type="button" class="btn btn-secondary" onclick="renderPhotobook()">Cancel</button>
      </div>
    </form>
  `;
};

// Save Card Details
window.savePhotobookCard = function(e, country) {
  e.preventDefault();
  const idStr = country.replace(/\s+/g, '');
  const dateVal = document.getElementById(`edit-date-${idStr}`).value;
  const captionVal = document.getElementById(`edit-caption-${idStr}`).value;
  const imageVal = document.getElementById(`edit-image-${idStr}`).value;

  state.photobook[country] = {
    date: dateVal,
    caption: captionVal,
    image: imageVal
  };

  saveState();
  renderPhotobook();
};

// Render Leave Hacks
function renderLeaveHacks() {
  if (!leaveHacksListEl) return;
  leaveHacksListEl.innerHTML = "";

  const hacks = leaveHacks[state.activeYear] || [];
  
  hacks.forEach(hack => {
    const card = document.createElement("div");
    card.className = "hack-card fade-in";

    let timelineHTML = "";
    hack.daysList.forEach(day => {
      timelineHTML += `
        <div class="timeline-day ${day.type}" title="${day.label} ${day.d}">
          <span>${day.d}</span>
          <span style="font-size: 0.5rem; opacity: 0.8;">${day.label}</span>
        </div>
      `;
    });

    card.innerHTML = `
      <div class="hack-header">
        <span class="hack-title">${hack.title}</span>
        <span class="hack-badge">${hack.daysOff} Days Off</span>
      </div>
      <div>
        <div style="font-size: 0.85rem; color: var(--text-secondary); margin-bottom: 0.5rem;">
          📅 <strong>${hack.dates}</strong>
        </div>
        <div class="hack-timeline">
          ${timelineHTML}
        </div>
      </div>
      <div class="hack-meta">
        <div>Requires: <strong>${hack.leavesRequired} Days Leave</strong></div>
        <div>Ideal for: <strong>${hack.idealDestinations.join(", ")}</strong></div>
      </div>
    `;

    leaveHacksListEl.appendChild(card);
  });
}

// Render Destination Recommendations
function renderDestinations() {
  if (!destinationsListEl) return;
  destinationsListEl.innerHTML = "";

  destinations.forEach(dest => {
    const card = document.createElement("div");
    card.className = "destination-card fade-in";

    const tip = dest.companionTips[state.activeCompanion] || "";

    card.innerHTML = `
      <div>
        <div class="dest-badge-container">
          <span class="dest-badge ${dest.type}">${dest.type.toUpperCase()}</span>
          <span class="dest-badge cost">${dest.cost}</span>
        </div>
        <div class="dest-header">
          <h3 class="dest-name">${dest.name}</h3>
        </div>
        <div class="dest-country">📍 ${dest.country}</div>
        <p class="dest-description">${dest.description}</p>
        
        <!-- Flight Cost Minimizer Widget -->
        <div class="flight-minimizer">
          <div class="flight-header">
            <svg viewBox="0 0 24 24">
              <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L14 19v-5.5l7 2.5z"/>
            </svg>
            Flight Optimization Tactics (from HKG)
          </div>
          <div class="flight-content">
            ${dest.flightStrategy}
          </div>
        </div>

        <div class="dest-tips-box">
          <div class="tips-title">Companion Tip (${state.activeCompanion})</div>
          <div class="tips-content">"${tip}"</div>
        </div>
      </div>

      <div class="dest-footer">
        <div class="dest-cost-breakdown">
          <span>Flight: <strong>${dest.costBreakdown.flights || "N/A"}</strong></span>
          <span>Land cost: <strong>${dest.costBreakdown.lodging || dest.costBreakdown.trekPackage || "N/A"}</strong></span>
        </div>
        <div class="dest-duration">⏱️ ${dest.duration}</div>
      </div>
    `;

    destinationsListEl.appendChild(card);
  });
}

// Initialize Year Tabs
function initYearTabs() {
  const tabs = document.querySelectorAll(".tab-btn");
  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      tabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      state.activeYear = parseInt(tab.dataset.year);
      saveState();
      renderLeaveHacks();
    });
  });
}

// Initialize Companion Buttons
function initCompanionSelectors() {
  const buttons = document.querySelectorAll(".companion-btn");
  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      buttons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      state.activeCompanion = btn.dataset.companion;
      saveState();
      renderDestinations();
    });
  });
  
  // Set initial active state based on stored settings
  buttons.forEach(btn => {
    if (btn.dataset.companion === state.activeCompanion) {
      btn.classList.add("active");
    } else {
      btn.classList.remove("active");
    }
  });
}

// Main Top-Level Tab Navigation
function initMainTabs() {
  const mainTabButtons = document.querySelectorAll(".main-tab-link");
  const tabContents = document.querySelectorAll(".tab-content");

  mainTabButtons.forEach(button => {
    button.addEventListener("click", () => {
      mainTabButtons.forEach(b => b.classList.remove("active"));
      tabContents.forEach(c => c.classList.remove("active"));

      button.classList.add("active");
      const targetContent = document.getElementById(button.dataset.tab);
      if (targetContent) {
        targetContent.classList.add("active");
      }
    });
  });
}

// Main Init
document.addEventListener("DOMContentLoaded", () => {
  loadState();
  updateProgress();
  renderCountryChecklist();
  renderLeaveHacks();
  renderDestinations();
  renderPhotobook();
  initYearTabs();
  initCompanionSelectors();
  initMainTabs();
});
