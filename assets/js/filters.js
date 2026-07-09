// Brownbook Housing - Listings Filter Engine
document.addEventListener("DOMContentLoaded", function() {
  const findAPlacePage = document.getElementById("find-a-place-page");
  if (!findAPlacePage) return;

  // Initialize filters
  initFilters();
});

function initFilters() {
  const listingsList = document.getElementById("listings-list-container");
  const mapPane = document.getElementById("map-pins-container");
  const rentSlider = document.getElementById("filter-rent");
  const rentValue = document.getElementById("rent-value");
  
  if (!listingsList) return;

  const db = window.BrownbookData;
  if (!db) return;

  // 1. Synchronize slider value label
  if (rentSlider && rentValue) {
    rentValue.textContent = rentSlider.value;
    rentSlider.addEventListener("input", function() {
      rentValue.textContent = rentSlider.value;
      applyFilters();
    });
  }

  // 2. Add change/click listeners to other input fields
  const filterInputs = document.querySelectorAll(".filter-input");
  filterInputs.forEach(input => {
    input.addEventListener("change", applyFilters);
    input.addEventListener("input", applyFilters);
  });

  // 3. Render initial set of listings
  applyFilters();

  function applyFilters() {
    // Gather values
    const query = document.getElementById("search-query") ? document.getElementById("search-query").value.toLowerCase() : "";
    const uniFilter = document.getElementById("filter-uni") ? document.getElementById("filter-uni").value : "all";
    const areaFilter = document.getElementById("filter-area") ? document.getElementById("filter-area").value : "all";
    const typeFilter = document.getElementById("filter-type") ? document.getElementById("filter-type").value : "all";
    const maxRent = rentSlider ? parseInt(rentSlider.value) : 4000;
    const genderFilter = document.querySelector('input[name="filter-gender"]:checked') ? document.querySelector('input[name="filter-gender"]:checked').value : "all";
    const dietFilter = document.querySelector('input[name="filter-diet"]:checked') ? document.querySelector('input[name="filter-diet"]:checked').value : "all";
    
    // Hometown state filter
    const hometownFilter = document.getElementById("filter-hometown") ? document.getElementById("filter-hometown").value.toLowerCase() : "";

    // Program keyword filter
    const programFilter = document.getElementById("filter-program") ? document.getElementById("filter-program").value.toLowerCase() : "";

    // Selected lifestyle pills
    const selectedPills = Array.from(document.querySelectorAll('.pill-checkbox:checked')).map(p => p.value);

    // Apply logic to data.js listings array
    const filtered = db.listings.filter(listing => {
      // Search text match (title or description)
      if (query && !listing.title.toLowerCase().includes(query) && !listing.description.toLowerCase().includes(query)) return false;
      
      // University match
      if (uniFilter !== "all" && listing.uniId !== uniFilter) return false;
      
      // Neighborhood match
      if (areaFilter !== "all" && listing.neighborhoodId !== areaFilter) return false;
      
      // Listing type match
      if (typeFilter !== "all" && listing.type !== typeFilter) return false;
      
      // Rent range check
      if (listing.rent > maxRent) return false;
      
      // Gender preference match
      if (genderFilter !== "all" && listing.genderPref !== "Any" && listing.genderPref !== genderFilter) return false;
      
      // Diet preference match
      if (dietFilter !== "all" && listing.dietPref !== "Any" && listing.dietPref !== dietFilter) return false;
      
      // Hometown state match
      if (hometownFilter && !listing.hometownPref.toLowerCase().includes(hometownFilter)) return false;

      // Program match
      if (programFilter && !listing.programPref.toLowerCase().includes(programFilter)) return false;

      // Lifestyle tags checklist match (must match all selected pills)
      if (selectedPills.length > 0) {
        const matchesAll = selectedPills.every(pill => listing.lifestyle.includes(pill));
        if (!matchesAll) return false;
      }

      return true;
    });

    // 4. Render listings list
    renderListings(filtered);

    // 5. Render map pins
    renderMapPins(filtered);
  }

  function renderListings(items) {
    if (items.length === 0) {
      listingsList.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-icon">
            <i data-lucide="search-x" style="width: 32px; height: 32px;"></i>
          </div>
          <h3>No Listings Match Your Filters</h3>
          <p>Try loosening your budget range, changing your roommate preferences, or modifying your tags.</p>
          <button class="btn btn-primary" onclick="resetAllFilters()">Reset All Filters</button>
        </div>
      `;
    } else {
      listingsList.innerHTML = items.map(listing => {
        const uni = db.universities.find(u => u.id === listing.uniId);
        const area = db.neighborhoods.find(n => n.id === listing.neighborhoodId);
        
        return `
          <div class="listing-card fade-in" id="card-${listing.id}" onmouseenter="highlightPin('${listing.id}')" onmouseleave="unhighlightPin('${listing.id}')">
            <div class="listing-card-img-wrapper">
              <img src="${listing.images[0]}" alt="${listing.title}" class="listing-card-img">
              <button class="bookmark-btn" aria-label="Bookmark this listing">
                <i data-lucide="bookmark" style="width: 16px;"></i>
              </button>
            </div>
            
            <div class="listing-card-info">
              <div>
                <div class="listing-card-top">
                  <div class="listing-card-rent">$${listing.rent}<span>/month</span></div>
                  <span class="badge ${listing.verifiedStatus === 'verified' ? 'badge-verified' : 'badge-primary'}">
                    ${listing.verifiedStatus === 'verified' ? '<i data-lucide="shield-check" style="width:12px;height:12px;"></i> Verified' : 'Pending'}
                  </span>
                </div>
                
                <h3 class="listing-card-title">
                  <a href="listing-details.html?id=${listing.id}">${listing.title}</a>
                </h3>
                
                <div class="listing-card-meta">
                  <span style="display:flex; align-items:center; gap:4px;"><i data-lucide="map-pin" style="width:14px;height:14px;"></i> ${area ? area.name : 'Boston'}</span>
                  <span>&bull;</span>
                  <span>${uni ? uni.shortName : 'Northeastern'}</span>
                </div>
                
                <div class="listing-card-tags">
                  <span class="badge badge-primary">${listing.roomType}</span>
                  <span class="badge badge-gold">${listing.genderPref} Roommate</span>
                  ${listing.dietPref !== 'Any' ? `<span class="badge badge-gold">${listing.dietPref} Diet</span>` : ''}
                </div>
              </div>

              <div class="listing-card-footer">
                <div class="listing-card-host">
                  <img src="${listing.host.avatar}" alt="${listing.host.name}" class="listing-card-avatar">
                  <div style="font-size: 0.8rem;">
                    <div style="font-weight: 700; color: var(--color-text-near-black); display:flex; align-items:center; gap:2px;">
                      ${listing.host.name}
                      ${listing.host.verified ? '<i data-lucide="check-circle-2" style="width:12px;height:12px;color:var(--color-success-green);fill:var(--color-success-green-light)"></i>' : ''}
                    </div>
                    <div style="color: var(--color-text-muted); font-size: 0.75rem;">${listing.host.rating} ★ (${listing.host.reviewsCount} reviews)</div>
                  </div>
                </div>
                <a href="chat.html?id=${listing.id}" class="btn btn-outline" style="padding: 6px 12px; font-size: 0.8rem; border-radius: var(--border-radius-sm);">
                  <i data-lucide="message-square" style="width:14px;"></i> Message
                </a>
              </div>
            </div>
          </div>
        `;
      }).join("");
    }

    if (typeof lucide !== "undefined") {
      lucide.createIcons();
    }
  }

  function renderMapPins(items) {
    if (!mapPane) return;
    
    // Clear old pins
    const pins = mapPane.querySelectorAll(".map-pin");
    pins.forEach(p => p.remove());

    items.forEach(listing => {
      // Map coordinate translation into overlay absolute styles
      // Generates mock visual scatter points on a static map
      const x = ((listing.lng + 71.14) / 0.08) * 100; // Translating lat/lng to percentage bounds
      const y = (1 - ((listing.lat - 42.32) / 0.04)) * 100;
      
      if (x < 0 || x > 100 || y < 0 || y > 100) return; // Out of bounds safety check

      const pin = document.createElement("div");
      pin.className = "map-pin";
      pin.id = `pin-${listing.id}`;
      pin.style.left = `${x}%`;
      pin.style.top = `${y}%`;
      pin.innerHTML = `$${listing.rent}`;
      
      pin.addEventListener("click", function() {
        // Scroll to card
        const card = document.getElementById(`card-${listing.id}`);
        if (card) {
          card.scrollIntoView({ behavior: 'smooth', block: 'center' });
          highlightCard(listing.id);
        }
      });

      mapPane.appendChild(pin);
    });
  }
}

// Map pin linking hover animations
function highlightPin(id) {
  const pin = document.getElementById(`pin-${id}`);
  if (pin) pin.classList.add("active");
}

function unhighlightPin(id) {
  const pin = document.getElementById(`pin-${id}`);
  if (pin) pin.classList.remove("active");
}

function highlightCard(id) {
  const card = document.getElementById(`card-${id}`);
  if (!card) return;
  card.style.borderColor = "var(--color-accent-gold)";
  card.style.boxShadow = "var(--shadow-lg)";
  setTimeout(() => {
    card.style.borderColor = "";
    card.style.boxShadow = "";
  }, 2000);
}

// Reset filters button trigger
function resetAllFilters() {
  const searchInput = document.getElementById("search-query");
  if (searchInput) searchInput.value = "";

  const uniSelect = document.getElementById("filter-uni");
  if (uniSelect) uniSelect.value = "all";

  const areaSelect = document.getElementById("filter-area");
  if (areaSelect) areaSelect.value = "all";

  const typeSelect = document.getElementById("filter-type");
  if (typeSelect) typeSelect.value = "all";

  const rentSlider = document.getElementById("filter-rent");
  if (rentSlider) rentSlider.value = 4000;

  const rentValue = document.getElementById("rent-value");
  if (rentValue) rentValue.textContent = "4000";

  const allGenders = document.getElementById("gender-all");
  if (allGenders) allGenders.checked = true;

  const allDiets = document.getElementById("diet-all");
  if (allDiets) allDiets.checked = true;

  const hometown = document.getElementById("filter-hometown");
  if (hometown) hometown.value = "";

  const program = document.getElementById("filter-program");
  if (program) program.value = "";

  const pills = document.querySelectorAll(".pill-checkbox");
  pills.forEach(p => p.checked = false);

  // Trigger filters compilation
  const event = new Event("change");
  if (rentSlider) rentSlider.dispatchEvent(event);
}

// Global expose
window.resetAllFilters = resetAllFilters;
window.highlightPin = highlightPin;
window.unhighlightPin = unhighlightPin;
