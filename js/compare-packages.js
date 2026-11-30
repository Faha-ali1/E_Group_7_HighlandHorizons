/* ==========================================================================
   Highland Horizons - Compare Packages Page Script
   Author: Asher Maqsood (26i-3246)
   ========================================================================== */

(function () {
  "use strict";

  // Storage keys consistent with Tour Packages & Package Details pages
  const STORAGE_KEYS = {
    COMPARE_IDS: "hh_compare_packages",
    SELECTED_DETAIL_ID: "hh_selected_package_id"
  };

  /**
   * Master package dataset.
   * Matches IDs, prices, durations, hotels, meals, and guides exactly.
   */
  const TOUR_PACKAGES = [
    {
      id: "hunza-valley",
      name: "Hunza Valley",
      destination: "Hunza",
      durationDays: 5,
      durationLabel: "5 days",
      pricePkr: 25000,
      description: "Discover Karimabad, Baltit Fort, Attabad Lake, and panoramic views of Rakaposhi on a scenic five-day journey through Hunza.",
      hotelCategory: "3-star hotel",
      meals: "Breakfast included",
      tourGuideAvailable: true,
      tourGuideLabel: "Tour guide available"
    },
    {
      id: "skardu-adventure",
      name: "Skardu Adventure",
      destination: "Skardu",
      durationDays: 7,
      durationLabel: "7 days",
      pricePkr: 35000,
      description: "Experience Shangrila Resort, Upper Kachura Lake, Shigar Fort, and the cold desert of Sarfaranga over an unforgettable week.",
      hotelCategory: "4-star hotel",
      meals: "All meals included",
      tourGuideAvailable: true,
      tourGuideLabel: "Tour guide available"
    },
    {
      id: "fairy-meadows-trek",
      name: "Fairy Meadows Trek",
      destination: "Fairy Meadows",
      durationDays: 6,
      durationLabel: "6 days",
      pricePkr: 30000,
      description: "Take a thrilling jeep ride to Tato and trek up to lush alpine meadows facing the towering north face of Nanga Parbat.",
      hotelCategory: "Alpine cabins & camps",
      meals: "Breakfast & dinner included",
      tourGuideAvailable: true,
      tourGuideLabel: "Tour guide available"
    },
    {
      id: "swat-valley-escape",
      name: "Swat Valley Escape",
      destination: "Swat",
      durationDays: 3,
      durationLabel: "3 days",
      pricePkr: 15000,
      description: "Unwind along the Swat River with visits to Mingora, Malam Jabba chairlift, and the cedar forests of Kalam.",
      hotelCategory: "3-star hotel",
      meals: "Breakfast included",
      tourGuideAvailable: true,
      tourGuideLabel: "Tour guide available"
    },
    {
      id: "naran-kaghan-tour",
      name: "Naran Kaghan Tour",
      destination: "Naran Kaghan",
      durationDays: 4,
      durationLabel: "4 days",
      pricePkr: 20000,
      description: "Cruise along the Kunhar River to Saif-ul-Malook Lake, Lulusar Lake, and the misty heights of Babusar Top.",
      hotelCategory: "3-star hotel",
      meals: "Breakfast & dinner included",
      tourGuideAvailable: true,
      tourGuideLabel: "Tour guide available"
    },
    {
      id: "shogran-tour",
      name: "Shogran Tour",
      destination: "Shogran",
      durationDays: 3,
      durationLabel: "3 days",
      pricePkr: 18000,
      description: "Enjoy a refreshing pine-forest retreat in Shogran with a jeep excursion up to Siri Paye Meadows and Makra Peak views.",
      hotelCategory: "3-star hill resort",
      meals: "Breakfast included",
      tourGuideAvailable: true,
      tourGuideLabel: "Tour guide available"
    }
  ];

  // DOM Elements
  const dom = {
    selectP1: document.getElementById("cp-select-p1"),
    selectP2: document.getElementById("cp-select-p2"),
    btnCompare: document.getElementById("cp-btn-compare"),
    statusMessage: document.getElementById("cp-status-message"),
    tableSection: document.getElementById("cp-table-section"),
    thP1: document.getElementById("cp-th-p1"),
    thP2: document.getElementById("cp-th-p2"),
    tableBody: document.getElementById("cp-table-body"),
    tableFooter: document.getElementById("cp-table-footer")
  };

  /**
   * Helper: Formats PKR values (e.g. 25000 -> "PKR 25,000")
   */
  function formatPkr(amount) {
    return "PKR " + Number(amount).toLocaleString("en-PK");
  }

  /**
   * Finds a package by ID
   */
  function findPackageById(id) {
    if (!id) return null;
    return TOUR_PACKAGES.find(function (pkg) {
      return pkg.id.toLowerCase() === id.trim().toLowerCase();
    }) || null;
  }

  /**
   * Populates both dropdown selects with all 6 packages
   */
  function populateDropdowns() {
    [dom.selectP1, dom.selectP2].forEach(function (selectEl) {
      if (!selectEl) return;
      // Preserve "Select package" placeholder
      selectEl.innerHTML = '<option value="">Select package</option>';
      TOUR_PACKAGES.forEach(function (pkg) {
        const option = document.createElement("option");
        option.value = pkg.id;
        option.textContent = pkg.name;
        selectEl.appendChild(option);
      });
    });
  }

  /**
   * Displays status/validation message according to prototype states
   * type: 'error' (red), 'warning' (amber), 'success' (green), or null to hide
   */
  function setStatus(message, type) {
    if (!dom.statusMessage) return;

    if (!message) {
      dom.statusMessage.hidden = true;
      dom.statusMessage.textContent = "";
      dom.statusMessage.className = "cp-status-message";
      return;
    }

    dom.statusMessage.hidden = false;
    dom.statusMessage.className = "cp-status-message cp-status-message--" + type;

    // SVG icon for the status message
    let iconSvg = "";
    if (type === "error") {
      iconSvg = `
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="10"></circle>
          <line x1="12" y1="8" x2="12" y2="12"></line>
          <line x1="12" y1="16" x2="12.01" y2="16"></line>
        </svg>
      `;
    } else if (type === "warning") {
      iconSvg = `
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path>
          <line x1="12" y1="9" x2="12" y2="13"></line>
          <line x1="12" y1="17" x2="12.01" y2="17"></line>
        </svg>
      `;
    } else if (type === "success") {
      iconSvg = `
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
          <polyline points="22 4 12 14.01 9 11.01"></polyline>
        </svg>
      `;
    }

    dom.statusMessage.innerHTML = iconSvg + `<span>${message}</span>`;
  }

  /**
   * Clears the comparison table and hides the section
   */
  function clearComparisonTable() {
    if (dom.tableSection) {
      dom.tableSection.hidden = true;
    }
    if (dom.tableBody) {
      dom.tableBody.innerHTML = "";
    }
    if (dom.tableFooter) {
      dom.tableFooter.innerHTML = "";
    }
  }

  /**
   * Cleans hotels/meals/guides values for concise, clean table display
   */
  function formatHotel(val) {
    if (!val) return "—";
    return val.replace(/\s+hotel$/i, "").replace(/\s+resort$/i, "");
  }

  function formatMeals(val) {
    if (!val) return "—";
    return val.replace(/\s+included$/i, "");
  }

  /**
   * Generates and displays the side-by-side comparison table
   */
  function renderComparisonTable(pkg1, pkg2) {
    if (!pkg1 || !pkg2) return;

    // Set column headers
    if (dom.thP1) dom.thP1.textContent = pkg1.name;
    if (dom.thP2) dom.thP2.textContent = pkg2.name;

    // Define 5 essential rows per prototype
    const rows = [
      {
        feature: "Price",
        val1: formatPkr(pkg1.pricePkr),
        val2: formatPkr(pkg2.pricePkr),
        isPrice: true
      },
      {
        feature: "Duration",
        val1: pkg1.durationLabel,
        val2: pkg2.durationLabel
      },
      {
        feature: "Hotel",
        val1: formatHotel(pkg1.hotelCategory),
        val2: formatHotel(pkg2.hotelCategory)
      },
      {
        feature: "Meals",
        val1: formatMeals(pkg1.meals),
        val2: formatMeals(pkg2.meals)
      },
      {
        feature: "Tour Guide",
        val1: pkg1.tourGuideAvailable ? "Yes" : "No",
        val2: pkg2.tourGuideAvailable ? "Yes" : "No",
        isGuide: true
      }
    ];

    if (dom.tableBody) {
      dom.tableBody.innerHTML = "";
      rows.forEach(function (r) {
        const tr = document.createElement("tr");

        let cell1Content = r.val1;
        let cell2Content = r.val2;

        if (r.isPrice) {
          cell1Content = `<span class="cp-price-val">${r.val1}</span>`;
          cell2Content = `<span class="cp-price-val">${r.val2}</span>`;
        } else if (r.isGuide) {
          cell1Content = `<span class="cp-badge-guide">${r.val1}</span>`;
          cell2Content = `<span class="cp-badge-guide">${r.val2}</span>`;
        }

        tr.innerHTML = `
          <th scope="row" class="cp-td-feature">${r.feature}</th>
          <td class="cp-td-val">${cell1Content}</td>
          <td class="cp-td-val">${cell2Content}</td>
        `;
        dom.tableBody.appendChild(tr);
      });
    }

    // Populate action footer links
    if (dom.tableFooter) {
      dom.tableFooter.innerHTML = `
        <div class="cp-footer-actions">
          <a href="package-details.html?id=${encodeURIComponent(pkg1.id)}" class="cp-btn cp-btn--outline">
            View ${pkg1.name} Details
          </a>
          <a href="package-details.html?id=${encodeURIComponent(pkg2.id)}" class="cp-btn cp-btn--outline">
            View ${pkg2.name} Details
          </a>
        </div>
      `;
    }

    // Show table
    if (dom.tableSection) {
      dom.tableSection.hidden = false;
    }

    // State 4 feedback: green success indicator
    setStatus("Comparison displayed.", "success");

    // Persist active comparison selections to localStorage
    try {
      localStorage.setItem(STORAGE_KEYS.COMPARE_IDS, JSON.stringify([pkg1.id, pkg2.id]));
    } catch (e) {
      // Ignore
    }
  }

  /**
   * Main Comparison Action: Handles all four prototype states
   */
  function handleCompare() {
    const val1 = dom.selectP1 ? dom.selectP1.value.trim() : "";
    const val2 = dom.selectP2 ? dom.selectP2.value.trim() : "";

    // State 1 & State 2: Missing one or both selections
    if (!val1 && !val2) {
      clearComparisonTable();
      setStatus("Please select two packages to compare.", "warning");
      return;
    }

    if (!val1 || !val2) {
      clearComparisonTable();
      setStatus("Please select both packages to compare.", "warning");
      return;
    }

    // State 3: Both selections are identical (Error State)
    if (val1 === val2) {
      clearComparisonTable();
      setStatus("Select different packages!", "error");
      return;
    }

    // Verify package existence (graceful handling of invalid IDs)
    const pkg1 = findPackageById(val1);
    const pkg2 = findPackageById(val2);

    if (!pkg1 || !pkg2) {
      clearComparisonTable();
      setStatus("One or more selected packages could not be found. Please re-select.", "error");
      return;
    }

    // State 4: Success - Two different packages chosen
    renderComparisonTable(pkg1, pkg2);
  }

  /**
   * Reads URL query parameters (?p1=ID&p2=ID) or localStorage to restore state
   */
  function checkIncomingSelection() {
    const urlParams = new URLSearchParams(window.location.search);
    let p1Id = urlParams.get("p1");
    let p2Id = urlParams.get("p2");

    // Fall back to localStorage if URL params are not present
    if (!p1Id || !p2Id) {
      try {
        const raw = localStorage.getItem(STORAGE_KEYS.COMPARE_IDS);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed) && parsed.length >= 2) {
            p1Id = p1Id || parsed[0];
            p2Id = p2Id || parsed[1];
          }
        }
      } catch (e) {
        // Ignore
      }
    }

    if (p1Id && p2Id) {
      const pkg1 = findPackageById(p1Id);
      const pkg2 = findPackageById(p2Id);

      // Gracefully check if both IDs are valid and different
      if (pkg1 && pkg2 && pkg1.id !== pkg2.id) {
        if (dom.selectP1) dom.selectP1.value = pkg1.id;
        if (dom.selectP2) dom.selectP2.value = pkg2.id;
        renderComparisonTable(pkg1, pkg2);
        return;
      } else if (pkg1 && pkg2 && pkg1.id === pkg2.id) {
        if (dom.selectP1) dom.selectP1.value = pkg1.id;
        if (dom.selectP2) dom.selectP2.value = "";
      } else if (pkg1) {
        if (dom.selectP1) dom.selectP1.value = pkg1.id;
      }
    } else if (p1Id) {
      const pkg1 = findPackageById(p1Id);
      if (pkg1 && dom.selectP1) {
        dom.selectP1.value = pkg1.id;
      }
    }

    // State 1: Default (No table displayed)
    clearComparisonTable();
    setStatus("", null);
  }

  /**
   * Setup event listeners
   */
  function setupEventListeners() {
    if (dom.btnCompare) {
      dom.btnCompare.addEventListener("click", handleCompare);
    }

    // Clear outdated comparison results when selection changes
    [dom.selectP1, dom.selectP2].forEach(function (selectEl) {
      if (!selectEl) return;
      selectEl.addEventListener("change", function () {
        // Clear previous table and status to allow repeated comparisons
        clearComparisonTable();
        setStatus("", null);
      });
    });
  }

  function init() {
    populateDropdowns();
    setupEventListeners();
    checkIncomingSelection();
  }

  // Run on DOM ready
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
