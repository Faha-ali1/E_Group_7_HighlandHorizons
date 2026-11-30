/**
 * Highland Horizons — Step 3 of 3: Booking Confirmation Script
 * Reads confirmed trip details from URL parameters and localStorage ("hhBookingData"),
 * computes/verifies final totals (Base + Add-ons + 5% Tax), and wires PDF print receipt.
 */
(function () {
  "use strict";

  var STORAGE_KEY = "hhBookingData";
  var TAX_RATE = 0.05;
  var DEFAULT_REFERENCE_ID = "#HH-2026-8942";

  var PACKAGE_CATALOG = {
    hunza: {
      id: "hunza",
      name: "Hunza",
      duration: "5 Days",
      durationDetail: "5 Days / 4 Nights",
      pricePerPerson: 67500,
      badge: "Signature Expedition",
      location: "Gilgit-Baltistan \u00b7 Northern Pakistan",
      image: "../assets/images/hunzaM.jpg",
      imageAlt: "Hunza Valley mountains and terraced orchards"
    },
    skardu: {
      id: "skardu",
      name: "Skardu",
      duration: "7 Days",
      durationDetail: "7 Days / 6 Nights",
      pricePerPerson: 101500,
      badge: "Grand Alpine Tour",
      location: "Baltistan \u00b7 Northern Pakistan",
      image: "../assets/images/skarduM.jpg",
      imageAlt: "Skardu Valley alpine lakes and peaks"
    },
    "fairy-meadows": {
      id: "fairy-meadows",
      name: "Fairy Meadows",
      duration: "4 Days",
      durationDetail: "4 Days / 3 Nights",
      pricePerPerson: 48000,
      badge: "Trekker's Choice",
      location: "Diamer \u00b7 Nanga Parbat Base",
      image: "../assets/images/fairymeadowsM.jpg",
      imageAlt: "Fairy Meadows pine forest facing Nanga Parbat"
    },
    shogran: {
      id: "shogran",
      name: "Shogran",
      duration: "3 Days",
      durationDetail: "3 Days / 2 Nights",
      pricePerPerson: 31500,
      badge: "Weekend Getaway",
      location: "Kaghan Valley \u00b7 Khyber Pakhtunkhwa",
      image: "../assets/images/shogranM.jpg",
      imageAlt: "Shogran cedar hills and Siri Paye meadows"
    }
  };

  var ADDON_CATALOG = {
    jeep: {
      id: "jeep",
      label: "Private 4x4 Jeep Upgrade",
      unitPrice: 25000,
      perPerson: false
    },
    guide: {
      id: "guide",
      label: "Professional Local Tour Guide",
      unitPrice: 15000,
      perPerson: false
    },
    "luxury-room": {
      id: "luxury-room",
      label: "Luxury Room Upgrade",
      unitPrice: 20000,
      perPerson: false
    },
    meals: {
      id: "meals",
      label: "All-Inclusive Meals",
      unitPrice: 10000,
      perPerson: true
    }
  };

  function normalizePackageId(rawValue) {
    if (!rawValue) return null;
    var key = String(rawValue).trim().toLowerCase().replace(/\s+/g, "-");
    if (PACKAGE_CATALOG[key]) return key;
    if (key.indexOf("hunza") !== -1) return "hunza";
    if (key.indexOf("skardu") !== -1) return "skardu";
    if (key.indexOf("fairy") !== -1) return "fairy-meadows";
    if (key.indexOf("shogran") !== -1) return "shogran";
    return null;
  }

  function formatPkr(amount) {
    return "PKR " + Math.round(Number(amount) || 0).toLocaleString("en-US");
  }

  function formatDisplayDate(dateString) {
    if (!dateString) return "To be confirmed";
    var parts = String(dateString).split("-");
    if (parts.length === 3) {
      var year = Number(parts[0]);
      var month = Number(parts[1]) - 1;
      var day = Number(parts[2]);
      var parsed = new Date(year, month, day);
      if (!isNaN(parsed.getTime())) {
        return parsed.toLocaleDateString("en-US", {
          year: "numeric",
          month: "long",
          day: "numeric"
        });
      }
    }
    return String(dateString);
  }

  function getFutureDemoDate() {
    var d = new Date();
    d.setDate(d.getDate() + 21);
    var y = d.getFullYear();
    var m = String(d.getMonth() + 1).padStart(2, "0");
    var day = String(d.getDate()).padStart(2, "0");
    return y + "-" + m + "-" + day;
  }

  function normalizeAddonsFromQuery(rawAddons, travellers) {
    if (!rawAddons) return [];
    var labels = String(rawAddons)
      .split(",")
      .map(function (part) { return part.trim(); })
      .filter(Boolean);

    var matched = [];
    labels.forEach(function (label) {
      var lower = label.toLowerCase();
      var found = null;
      Object.keys(ADDON_CATALOG).forEach(function (key) {
        var entry = ADDON_CATALOG[key];
        if (entry.id === lower || entry.label.toLowerCase() === lower) {
          found = entry;
        }
      });
      if (found) {
        matched.push({
          id: found.id,
          label: found.label,
          unitPrice: found.unitPrice,
          perPerson: found.perPerson,
          totalPrice: found.perPerson ? found.unitPrice * travellers : found.unitPrice
        });
      }
    });
    return matched;
  }

  function resolveAddonPrice(addon, travellers) {
    if (typeof addon.totalPrice === "number" && !isNaN(addon.totalPrice)) {
      return addon.totalPrice;
    }
    var catalogItem = ADDON_CATALOG[addon.id];
    var unitPrice = Number(addon.unitPrice || (catalogItem && catalogItem.unitPrice) || 0);
    var perPerson = typeof addon.perPerson === "boolean"
      ? addon.perPerson
      : Boolean(catalogItem && catalogItem.perPerson);
    return perPerson ? unitPrice * travellers : unitPrice;
  }

  function generateBookingReference() {
    var randomFour = Math.floor(1000 + Math.random() * 9000);
    return "#HH-" + new Date().getFullYear() + "-" + randomFour;
  }

  function setText(id, value) {
    var el = document.getElementById(id);
    if (el) {
      el.textContent = value;
    }
  }

  function loadBookingData() {
    var stored = null;
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object") {
          stored = parsed;
        }
      }
    } catch (e) {
      // Ignore storage read errors in restricted environments
    }

    var params = new URLSearchParams(window.location.search);
    var hasUrlBooking =
      params.has("packageId") ||
      params.has("package") ||
      params.has("fullName") ||
      params.has("grandTotal");
    var hasStoredBooking = Boolean(
      stored && (stored.packageId || stored.packageName || stored.fullName || stored.email)
    );
    var isDemoFallback = !hasUrlBooking && !hasStoredBooking;

    var pkgId = normalizePackageId(
      params.get("packageId") ||
      params.get("package") ||
      (stored && (stored.packageId || stored.packageName))
    ) || "hunza";
    var pkgInfo = PACKAGE_CATALOG[pkgId];

    var rawTravellers = Number(
      params.get("travellers") ||
      params.get("guests") ||
      (stored && stored.travellers) ||
      (isDemoFallback ? 2 : 1)
    );
    var travellers = !isNaN(rawTravellers) && rawTravellers >= 1
      ? Math.min(10, Math.round(rawTravellers))
      : 1;

    var urlPrice = Number(params.get("pricePerPerson"));
    var pricePerPerson = !isNaN(urlPrice) && urlPrice > 0
      ? urlPrice
      : (stored && Number(stored.pricePerPerson) > 0 ? Number(stored.pricePerPerson) : pkgInfo.pricePerPerson);

    var addonsList = [];
    if (params.has("addons")) {
      addonsList = normalizeAddonsFromQuery(params.get("addons"), travellers);
    } else if (stored && Array.isArray(stored.addons)) {
      addonsList = stored.addons.map(function (item) {
        if (typeof item === "string") {
          var cat = ADDON_CATALOG[item] || { id: item, label: item, unitPrice: 0, perPerson: false };
          return {
            id: cat.id,
            label: cat.label,
            unitPrice: cat.unitPrice,
            perPerson: cat.perPerson,
            totalPrice: cat.perPerson ? cat.unitPrice * travellers : cat.unitPrice
          };
        }
        return {
          id: item.id || "",
          label: item.label || "Expedition Add-On",
          unitPrice: Number(item.unitPrice) || 0,
          perPerson: Boolean(item.perPerson),
          totalPrice: resolveAddonPrice(item, travellers)
        };
      });
    }

    var baseTotal = pricePerPerson * travellers;
    var addonsTotal = addonsList.reduce(function (sum, item) {
      return sum + resolveAddonPrice(item, travellers);
    }, 0);

    var urlBase = Number(params.get("baseTotal"));
    var urlAddons = Number(params.get("addonsTotal"));
    if (!isNaN(urlBase) && urlBase > 0) baseTotal = urlBase;
    if (!isNaN(urlAddons) && urlAddons >= 0 && params.has("addonsTotal")) addonsTotal = urlAddons;

    var subtotal = baseTotal + addonsTotal;
    var taxAmount = Math.round(subtotal * TAX_RATE);
    var grandTotal = subtotal + taxAmount;

    var bookingRef =
      params.get("ref") ||
      params.get("bookingRef") ||
      (stored && stored.bookingReference) ||
      (isDemoFallback ? DEFAULT_REFERENCE_ID : generateBookingReference());

    if (bookingRef && bookingRef.charAt(0) !== "#") {
      bookingRef = "#" + bookingRef;
    }

    var fullName = params.has("fullName")
      ? (params.get("fullName") || "").trim()
      : (stored && stored.fullName ? String(stored.fullName).trim() : (isDemoFallback ? "Ayesha Khan" : ""));

    var email = params.has("email")
      ? (params.get("email") || "").trim()
      : (stored && stored.email ? String(stored.email).trim() : (isDemoFallback ? "ayesha.khan@example.com" : ""));

    var phone = params.has("phone")
      ? (params.get("phone") || "").trim()
      : (stored && stored.phone ? String(stored.phone).trim() : (isDemoFallback ? "+92 300 1234567" : ""));

    var travelDate = params.has("travelDate")
      ? (params.get("travelDate") || "").trim()
      : (stored && stored.travelDate ? String(stored.travelDate).trim() : (isDemoFallback ? getFutureDemoDate() : ""));

    var specialRequests = params.has("specialRequests")
      ? (params.get("specialRequests") || "").trim()
      : (stored && stored.specialRequests ? String(stored.specialRequests).trim() : "");

    var result = {
      packageId: pkgInfo.id,
      packageName: params.get("package") || pkgInfo.name,
      duration: params.get("duration") || pkgInfo.duration,
      durationDetail: pkgInfo.durationDetail,
      badge: pkgInfo.badge,
      location: pkgInfo.location,
      image: pkgInfo.image,
      imageAlt: pkgInfo.imageAlt,
      pricePerPerson: pricePerPerson,
      travellers: travellers,
      travelDate: travelDate,
      addons: addonsList,
      baseTotal: baseTotal,
      addonsTotal: addonsTotal,
      taxAmount: taxAmount,
      grandTotal: grandTotal,
      fullName: fullName,
      email: email,
      phone: phone,
      specialRequests: specialRequests,
      bookingReference: bookingRef
    };

    // Persist generated reference ID for real bookings so reloads keep the same ID
    if (!isDemoFallback && stored) {
      try {
        stored.bookingReference = bookingRef;
        stored.confirmedAt = stored.confirmedAt || new Date().toISOString();
        localStorage.setItem(STORAGE_KEY, JSON.stringify(stored));
      } catch (e) {
        // Ignore storage write errors
      }
    }

    return result;
  }

  function renderConfirmation(data) {
    var imgEl = document.getElementById("confirmPackageImage");
    if (imgEl) {
      imgEl.addEventListener("error", function () {
        imgEl.classList.add("is-img-missing");
      });
      imgEl.addEventListener("load", function () {
        imgEl.classList.remove("is-img-missing");
      });
      imgEl.setAttribute("src", data.image);
      imgEl.setAttribute("alt", data.imageAlt);
    }

    var guestLabel = data.travellers === 1 ? "1 Guest" : data.travellers + " Guests";
    var issuedLabel = new Date().toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric"
    });

    setText("bookingReferenceId", data.bookingReference);
    setText("confirmRefCopy", data.bookingReference);
    setText("bookingIssueDate", "Issued " + issuedLabel);

    setText("confirmPackageFallback", data.packageName);
    setText("confirmPackageBadge", data.badge);
    setText("confirmDurationBadge", data.duration);
    setText("confirmPackageLocation", data.location);
    setText("confirmPackageName", data.packageName);
    setText(
      "confirmPackageDuration",
      data.packageName + " \u2014 " + data.duration + " (" + data.durationDetail + ")"
    );
    setText("confirmTravelDate", formatDisplayDate(data.travelDate));
    setText("confirmGuestCount", guestLabel);
    setText("confirmRatePerPerson", formatPkr(data.pricePerPerson) + " / guest");

    setText(
      "confirmBaseSub",
      formatPkr(data.pricePerPerson) + " \u00d7 " + guestLabel.toLowerCase()
    );
    setText("confirmBaseTotal", formatPkr(data.baseTotal));
    setText("confirmAddonsTotal", formatPkr(data.addonsTotal));
    setText("confirmTaxAmount", formatPkr(data.taxAmount));
    setText("confirmGrandTotal", formatPkr(data.grandTotal));

    var addonsListEl = document.getElementById("confirmAddonsList");
    if (addonsListEl) {
      addonsListEl.innerHTML = "";
      if (data.addons.length === 0) {
        var emptyLi = document.createElement("li");
        emptyLi.textContent = "No add-ons selected";
        addonsListEl.appendChild(emptyLi);
      } else {
        data.addons.forEach(function (addon) {
          var li = document.createElement("li");
          var price = resolveAddonPrice(addon, data.travellers);
          li.textContent = price > 0
            ? addon.label + " (" + formatPkr(price) + ")"
            : addon.label;
          addonsListEl.appendChild(li);
        });
      }
    }

    setText("confirmFullName", data.fullName || "Not provided");
    setText("confirmEmail", data.email || "Not provided");
    setText("confirmPhone", data.phone || "Not provided");
    setText("confirmSpecialRequests", data.specialRequests || "None specified");
  }

  document.addEventListener("DOMContentLoaded", function () {
    var bookingData = loadBookingData();
    renderConfirmation(bookingData);

    var printBtn = document.getElementById("printReceiptBtn");
    if (printBtn) {
      printBtn.addEventListener("click", function () {
        window.print();
      });
    }
  });
})();
