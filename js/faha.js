/**
 * Highland Horizons — Home Page
 * Author: 26I-3258
 * Renders destination cards, smooth scroll on CTA click, and scroll fade-in.
 */
(function () {
  "use strict";

  // Destination card data rendered into #hhDestinationsGrid
  var DESTINATIONS = [
    {
      key: "hunza",
      name: "Hunza",
      image: "assets/images/home-hunza.jpg",
      alt: "Photo of Hunza"
    },
    {
      key: "skardu",
      name: "Skardu",
      image: "assets/images/home-skardu.jpg",
      alt: "Photo of Skardu"
    },
    {
      key: "fairy-meadows",
      name: "Fairy Meadows",
      image: "assets/images/fairymeadows.jpg",
      alt: "Photo of Fairy Meadows"
    },
    {
      key: "shogran",
      name: "Shogran",
      image: "assets/images/shogran.jpg",
      alt: "Photo of Shogran"
    }
  ];

  // Check if the user prefers reduced motion
  function prefersReducedMotion() {
    return (
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }

  // Smooth scroll to the destinations section when EXPLORE TOURS is clicked
  function initExploreScroll() {
    var exploreBtn = document.getElementById("hhExploreBtn");
    var destinationsSection = document.getElementById("destinations");

    if (!exploreBtn || !destinationsSection) {
      return;
    }

    exploreBtn.addEventListener("click", function (event) {
      event.preventDefault();
      destinationsSection.scrollIntoView({
        behavior: prefersReducedMotion() ? "auto" : "smooth",
        block: "start"
      });
    });
  }

  // Gently fade in cards as they enter the viewport
  function initCardFadeIn(cardCols) {
    if (!cardCols.length) {
      return;
    }

    if (prefersReducedMotion() || typeof IntersectionObserver !== "function") {
      return;
    }

    var observer = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    cardCols.forEach(function (colEl) {
      colEl.classList.add("hh-fade-init");
      observer.observe(colEl);
    });
  }

  // Build and insert the four destination cards into #hhDestinationsGrid
  function renderDestinations() {
    var gridEl = document.getElementById("hhDestinationsGrid");
    if (!gridEl) {
      return;
    }

    var cardCols = [];

    DESTINATIONS.forEach(function (dest) {
      var colEl = document.createElement("div");
      colEl.className = "col-12 col-md-6 col-lg-4 hh-dest-col";
      colEl.setAttribute("data-destination", dest.key);

      var cardEl = document.createElement("article");
      cardEl.className = "hh-dest-card";
      cardEl.tabIndex = 0;

      var visualEl = document.createElement("div");
      visualEl.className = "hh-dest-visual";

      var imgEl = document.createElement("img");
      imgEl.className = "hh-dest-img";
      imgEl.src = dest.image;
      imgEl.alt = dest.alt;
      imgEl.loading = "lazy";

      var bodyEl = document.createElement("div");
      bodyEl.className = "hh-dest-body";

      var titleEl = document.createElement("h3");
      titleEl.className = "hh-dest-title";
      titleEl.textContent = dest.name;

      visualEl.appendChild(imgEl);
      bodyEl.appendChild(titleEl);
      cardEl.appendChild(visualEl);
      cardEl.appendChild(bodyEl);
      colEl.appendChild(cardEl);
      gridEl.appendChild(colEl);

      cardCols.push(colEl);
    });

    initCardFadeIn(cardCols);
  }

  document.addEventListener("DOMContentLoaded", function () {
    initExploreScroll();
    renderDestinations();
  });
})();
