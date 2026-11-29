/**
 * Highland Horizons — About Us Page
 * Stores the page sections in an array of objects and renders them into <main>.
 */
(function () {
  "use strict";

  // Array of objects storing each section's heading and paragraph
  var aboutSections = [
    {
      heading: "OUR STORY",
      paragraph:
        "Highland Horizons began with a simple idea: the mountains of Northern Pakistan should be easy for students to explore. We saw friends dream about Hunza, Skardu and Fairy Meadows but give up because planning felt confusing and expensive. So we built a tour company from Islamabad that handles the roads, stays and local guides, so you can focus on the journey."
    },
    {
      heading: "OUR MISSION",
      paragraph:
        "Our mission is to make safe, affordable and memorable trips to the north possible for every university student. We work with local guides and family-run lodges so that the communities we visit benefit from every journey. We believe travel should leave the mountains as beautiful as we found them."
    }
  ];

  // Create semantic <section> elements and append them to <main>
  function renderAboutSections() {
    var mainEl = document.querySelector("main");
    if (!mainEl) {
      return;
    }

    // Narrow centered container for clean readability
    var containerEl = document.createElement("div");
    containerEl.className = "container hh-about-container";

    aboutSections.forEach(function (item, index) {
      var sectionEl = document.createElement("section");
      sectionEl.className = "hh-about-section";

      // First section uses <h1> for the main page heading; second uses <h2>
      var headingTag = index === 0 ? "h1" : "h2";
      var headingEl = document.createElement(headingTag);
      headingEl.className = "hh-about-heading";
      headingEl.textContent = item.heading;

      var paragraphEl = document.createElement("p");
      paragraphEl.className = "hh-about-text";
      paragraphEl.textContent = item.paragraph;

      sectionEl.appendChild(headingEl);
      sectionEl.appendChild(paragraphEl);
      containerEl.appendChild(sectionEl);
    });

    mainEl.appendChild(containerEl);
  }

  document.addEventListener("DOMContentLoaded", renderAboutSections);
})();
