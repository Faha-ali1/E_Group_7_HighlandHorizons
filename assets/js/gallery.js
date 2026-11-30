/**
 * Highland Horizons — Gallery Page Script
 * Displays Northern Pakistan photographs from a local data list,
 * filters them by destination (All, Hunza, Skardu, Swat, Naran),
 * and opens a simple larger view when a photograph is clicked.
 */
(function () {
  "use strict";

  // Gallery photographs (image paths are relative to pages/gallery.html)
  var GALLERY_PHOTOS = [
    // HUNZA
    {
      place: "Hunza Valley",
      destination: "Hunza",
      image: "../assets/images/hunza.jpg",
      alt: "Turquoise river winding past steep mountains, tall green trees, and a bridge in Hunza Valley"
    },
    {
      place: "Attabad Lake",
      destination: "Hunza",
      image: "../assets/images/hunza-attabad.jpg",
      imagePosition: "center 78%",
      alt: "Bright turquoise water of Attabad Lake surrounded by steep rocky mountains in Hunza"
    },
    {
      place: "Passu Cones",
      destination: "Hunza",
      image: "../assets/images/hunza-passu.jpg",
      alt: "Jagged cathedral-shaped peaks of Passu Cones rising above Upper Hunza"
    },
    {
      place: "Karimabad",
      destination: "Hunza",
      image: "../assets/images/hunza-karimabad.jpg",
      alt: "Hillside town of Karimabad overlooking green orchards and snow-covered mountain peaks"
    },
    {
      place: "Khunjerab Pass",
      destination: "Hunza",
      image: "../assets/images/hunza-khunjrab pass.jpg",
      alt: "Khunjerab Pass border gateway framed by snow-dusted peaks in Upper Hunza"
    },
    {
      place: "Ganish Khun Village",
      destination: "Hunza",
      image: "../assets/images/hunza-ganish khun village.jpg",
      alt: "Historic carved wooden houses and stone foundations in Ganish Khun Village beneath snowy Hunza peaks"
    },

    // SKARDU
    {
      place: "Skardu Valley",
      destination: "Skardu",
      image: "../assets/images/skardu.jpg",
      alt: "Deep blue mountain lake surrounded by golden autumn trees and rugged peaks in Skardu Valley"
    },
    {
      place: "Shangrila Lake",
      destination: "Skardu",
      image: "../assets/images/skardu-shangrilla.jpg",
      alt: "Red-roofed cottages and green lawns beside calm Shangrila Lake framed by mountains"
    },
    {
      place: "Satpara Lake",
      destination: "Skardu",
      image: "../assets/images/skardu-satpara.jpg",
      alt: "Blue glacial waters of Satpara Lake nestled between barren rocky hills in Skardu"
    },
    {
      place: "Shigar Valley",
      destination: "Skardu",
      image: "../assets/images/skardu-shigar.jpg",
      alt: "Green valley orchards, river plains, and towering mountains in Shigar Valley"
    },
    {
      place: "Buddha Fort",
      destination: "Skardu",
      image: "../assets/images/skardu-buddha fort.jpg",
      alt: "Ancient carved Buddha rock relief surrounded by golden autumn trees and rocky hills near Skardu"
    },
    {
      place: "Kharpocho Fort",
      destination: "Skardu",
      image: "../assets/images/skardu-kharphocho fort.jpg",
      alt: "Historic stone walls of Kharpocho Fort overlooking the Indus River and Skardu valley"
    },

    // SWAT
    {
      place: "Swat Valley",
      destination: "Swat",
      image: "../assets/images/sawat.jpg",
      alt: "Lush green alpine meadows, pine trees, and a calm pond under cloudy skies in Swat Valley"
    },
    {
      place: "Kalam Valley",
      destination: "Swat",
      image: "../assets/images/sawat-kalam.jpg",
      alt: "Clear river flowing past forested slopes and mountain peaks in Kalam Valley, Swat"
    },
    {
      place: "Malam Jabba",
      destination: "Swat",
      image: "../assets/images/sawat-malam-jabba.jpg",
      alt: "Snow-dusted mountain slopes and pine ridges at Malam Jabba in Swat Valley"
    },
    {
      place: "Mahodand Lake",
      destination: "Swat",
      image: "../assets/images/sawat-mahodand.jpg",
      alt: "Glacial Mahodand Lake surrounded by green meadows and snow-dusted peaks in Usho Valley"
    },
    {
      place: "Jarogo Waterfall",
      destination: "Swat",
      image: "../assets/images/sawat-jarogo waterfall.jpg",
      imagePosition: "center 55%",
      alt: "Tall cascade of Jarogo Waterfall tumbling down steep mossy cliffs surrounded by pine trees in Swat"
    },
    {
      place: "Matiltan Village",
      destination: "Swat",
      image: "../assets/images/sawat-matiltan village.jpg",
      alt: "Green trees and mountain homes in Matiltan Village beneath snow-capped peaks in Swat"
    },

    // NARAN
    {
      place: "Naran Valley",
      destination: "Naran",
      image: "../assets/images/Naran.jpg",
      alt: "Clear mountain river flowing over rocks beside pine-covered slopes in Naran Valley"
    },
    {
      place: "Lake Saif-ul-Malook",
      destination: "Naran",
      image: "../assets/images/naran-saif ul malook.jpg",
      imagePosition: "center 65%",
      alt: "Emerald waters of Lake Saif-ul-Malook reflecting snowy mountain peaks in Naran"
    },
    {
      place: "Lulusar Lake",
      destination: "Naran",
      image: "../assets/images/naran-lulusar.jpg",
      imagePosition: "center 58%",
      alt: "Long blue mountain lake winding between green and rocky hills at Lulusar Lake"
    },
    {
      place: "Babusar Pass",
      destination: "Naran",
      image: "../assets/images/naran-babusar.jpg",
      imagePosition: "center 68%",
      alt: "Winding mountain road climbing toward the high ridges of Babusar Pass"
    },
    {
      place: "Lalazar",
      destination: "Naran",
      image: "../assets/images/naran-lalazar.jpg",
      alt: "Green high-altitude meadows of Lalazar plateau overlooking mountain valleys in Naran"
    },
    {
      place: "Kunhar River",
      destination: "Naran",
      image: "../assets/images/naran-kunhar river.jpg",
      imagePosition: "center 65%",
      alt: "Turquoise Kunhar River winding past grassy valley slopes with rafts gliding on clear water"
    }
  ];

  // Valid filter names (supports optional ?destination= or ?filter= URL parameter)
  var VALID_FILTERS = {
    all: "All",
    hunza: "Hunza",
    "hunza-valley": "Hunza",
    skardu: "Skardu",
    swat: "Swat",
    "swat-valley": "Swat",
    naran: "Naran",
    "naran-valley": "Naran"
  };

  var activeFilter = "All";
  var lastFocusedTrigger = null;

  // DOM element references
  var gridEl = document.getElementById("galleryGrid");
  var countEl = document.getElementById("galleryCount");
  var filterButtons = document.querySelectorAll(".hh-filter-btn");
  var lightboxEl = document.getElementById("galleryLightbox");
  var lightboxImgEl = document.getElementById("lightboxImg");
  var lightboxTitleEl = document.getElementById("lightboxTitle");
  var lightboxDestinationEl = document.getElementById("lightboxDestination");
  var lightboxCloseBtn = document.getElementById("lightboxCloseBtn");

  /**
   * Reads an optional ?destination= or ?filter= query parameter so links
   * from Destination Details can open the gallery filtered to that valley.
   */
  function getInitialFilter() {
    var params = new URLSearchParams(window.location.search);
    var requested = params.get("filter") || params.get("destination") || "";
    var key = requested.trim().toLowerCase().replace(/[\s_]+/g, "-");
    return VALID_FILTERS[key] || "All";
  }

  function syncFilterQueryParam(selectedFilter) {
    try {
      var url = new URL(window.location.href);
      url.searchParams.delete("filter");
      if (selectedFilter && selectedFilter !== "All") {
        url.searchParams.set("destination", selectedFilter.toLowerCase());
      } else {
        url.searchParams.delete("destination");
      }
      window.history.replaceState(null, "", url.toString());
    } catch (e) {
      // Ignore under restricted origins
    }
  }

  /**
   * Creates a simple fallback block if an image file fails to load.
   */
  function createImageFallback(photo) {
    var box = document.createElement("div");
    box.className = "hh-gallery-placeholder";
    box.setAttribute("role", "img");
    box.setAttribute("aria-label", photo.alt + " (image placeholder)");

    var title = document.createElement("span");
    title.className = "hh-gallery-placeholder-title";
    title.textContent = photo.place;

    var note = document.createElement("span");
    note.className = "hh-gallery-placeholder-note";
    note.textContent = "Image unavailable: " + photo.image;

    box.appendChild(title);
    box.appendChild(note);
    return box;
  }

  /**
   * Opens the larger photo preview modal.
   */
  function openLightbox(photo, triggerEl) {
    if (!lightboxEl || !lightboxImgEl || !lightboxTitleEl || !lightboxDestinationEl) {
      return;
    }

    lastFocusedTrigger = triggerEl || null;
    lightboxImgEl.src = photo.image;
    lightboxImgEl.alt = photo.alt;
    lightboxTitleEl.textContent = photo.place;
    lightboxDestinationEl.textContent = photo.destination;

    lightboxEl.hidden = false;
    document.body.style.overflow = "hidden";

    if (lightboxCloseBtn) {
      lightboxCloseBtn.focus();
    }
  }

  /**
   * Closes the larger photo preview modal and restores focus.
   */
  function closeLightbox() {
    if (!lightboxEl || lightboxEl.hidden) {
      return;
    }

    lightboxEl.hidden = true;
    document.body.style.overflow = "";

    if (lightboxImgEl) {
      lightboxImgEl.src = "";
      lightboxImgEl.alt = "";
    }

    if (lastFocusedTrigger) {
      lastFocusedTrigger.focus();
      lastFocusedTrigger = null;
    }
  }

  /**
   * Builds one responsive Bootstrap column containing a gallery photo card.
   */
  function createPhotoCard(photo) {
    var col = document.createElement("div");
    col.className = "col";

    var figure = document.createElement("figure");
    figure.className = "hh-gallery-card";

    var trigger = document.createElement("button");
    trigger.type = "button";
    trigger.className = "hh-gallery-trigger";
    trigger.setAttribute("aria-label", "View larger photograph of " + photo.place);

    var media = document.createElement("div");
    media.className = "hh-gallery-media";

    var img = document.createElement("img");
    img.className = "hh-gallery-img";
    img.src = photo.image;
    img.alt = photo.alt;
    img.loading = "lazy";
    if (photo.imagePosition) {
      img.style.objectPosition = photo.imagePosition;
    }
    img.addEventListener("error", function () {
      media.innerHTML = "";
      media.appendChild(createImageFallback(photo));
    });

    media.appendChild(img);

    var caption = document.createElement("figcaption");
    caption.className = "hh-gallery-caption";

    var badge = document.createElement("span");
    badge.className = "hh-gallery-badge";
    badge.textContent = photo.destination;

    var placeTitle = document.createElement("span");
    placeTitle.className = "hh-gallery-place";
    placeTitle.textContent = photo.place;

    caption.appendChild(badge);
    caption.appendChild(placeTitle);

    trigger.appendChild(media);
    trigger.appendChild(caption);

    trigger.addEventListener("click", function () {
      openLightbox(photo, trigger);
    });

    figure.appendChild(trigger);
    col.appendChild(figure);
    return col;
  }

  /**
   * Updates the active state and aria-pressed attribute on filter buttons.
   */
  function setActiveFilterButton(selectedFilter) {
    filterButtons.forEach(function (button) {
      var isSelected = button.getAttribute("data-filter") === selectedFilter;
      button.classList.toggle("active", isSelected);
      button.setAttribute("aria-pressed", String(isSelected));
    });
  }

  /**
   * Filters GALLERY_PHOTOS and renders the matching cards in the grid.
   */
  function renderGallery() {
    if (!gridEl) {
      return;
    }

    var matchingPhotos = GALLERY_PHOTOS.filter(function (photo) {
      return activeFilter === "All" || photo.destination === activeFilter;
    });

    gridEl.innerHTML = "";
    matchingPhotos.forEach(function (photo) {
      gridEl.appendChild(createPhotoCard(photo));
    });

    if (countEl) {
      var label = matchingPhotos.length === 1 ? "photograph" : "photographs";
      countEl.textContent =
        activeFilter === "All"
          ? "Showing all " + matchingPhotos.length + " " + label
          : "Showing " + matchingPhotos.length + " " + label + " in " + activeFilter;
    }
  }

  function initEvents() {
    filterButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        activeFilter = button.getAttribute("data-filter") || "All";
        setActiveFilterButton(activeFilter);
        syncFilterQueryParam(activeFilter);
        renderGallery();
      });
    });

    if (lightboxCloseBtn) {
      lightboxCloseBtn.addEventListener("click", closeLightbox);
    }

    if (lightboxEl) {
      lightboxEl.addEventListener("click", function (event) {
        if (event.target === lightboxEl) {
          closeLightbox();
        }
      });
    }

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && lightboxEl && !lightboxEl.hidden) {
        closeLightbox();
      }
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    activeFilter = getInitialFilter();
    setActiveFilterButton(activeFilter);
    initEvents();
    renderGallery();
  });
})();
