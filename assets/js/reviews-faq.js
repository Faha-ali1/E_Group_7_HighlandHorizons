/**
 * Highland Horizons — Traveller Reviews & FAQ Page Logic
 * Vanilla JavaScript (no external libraries beyond Bootstrap 5.3.3 bundle for Modal).
 */
(function () {
  "use strict";

  var SUBMITTED_REVIEWS_KEY = "hh_reviews_submitted";
  var SESSION_KEY = "hh_current_user";

  /* ------------------------------------------------------------------------
     1. Seed Data: 14 Realistic Traveller Reviews (Northern Pakistan)
     ------------------------------------------------------------------------ */
  var DEFAULT_REVIEWS = [
    {
      id: "seed-1",
      name: "Bilal K.",
      destination: "Hunza",
      rating: 5,
      date: "October 2026",
      title: "A journey we'll always remember.",
      text: "From the first mountain view to our last evening in Hunza, every day felt thoughtfully planned. The local guide made the valley's stories come alive."
    },
    {
      id: "seed-2",
      name: "Hamza",
      destination: "Skardu",
      rating: 5,
      date: "September 2026",
      title: "The perfect escape to the north.",
      text: "Beautiful lakes, unhurried days and a team that knew the region so well. Skardu was even more memorable than we imagined."
    },
    {
      id: "seed-3",
      name: "Ayesha M.",
      destination: "Fairy Meadows",
      rating: 5,
      date: "August 2026",
      title: "Waking up facing Nanga Parbat.",
      text: "The jeep ride up to Tattu and the hike through pine forests were unforgettable. Our camp host kept the fire warm and served fresh chapshuro after sunset."
    },
    {
      id: "seed-4",
      name: "Zainab R.",
      destination: "Swat",
      rating: 4,
      date: "August 2026",
      title: "Lush green valleys and calm rivers.",
      text: "Kalam and Mahodand Lake were stunning in late summer. Roads near the lake were bumpy in places, so having an experienced driver made all the difference."
    },
    {
      id: "seed-5",
      name: "Omar Farooq",
      destination: "Hunza",
      rating: 5,
      date: "July 2026",
      title: "Smooth logistics from Islamabad to Passu.",
      text: "We travelled as a family of five and never once felt rushed. Eagle's Nest at sunset and Attabad Lake boating were the highlights for our kids."
    },
    {
      id: "seed-6",
      name: "Sana Tariq",
      destination: "Naran",
      rating: 4,
      date: "July 2026",
      title: "Cool mountain air away from the city heat.",
      text: "Saif-ul-Malook was busy in peak July, but our guide timed our morning visit early enough to enjoy the quiet reflection of Malika Parbat."
    },
    {
      id: "seed-7",
      name: "Usman A.",
      destination: "Skardu",
      rating: 5,
      date: "June 2026",
      title: "Deosai Plains in early summer bloom.",
      text: "Crossing Deosai and seeing Sheosar Lake under clear blue skies felt surreal. The Highland Horizons crew checked altitude comfort for everyone daily."
    },
    {
      id: "seed-8",
      name: "Hira S.",
      destination: "Hunza",
      rating: 5,
      date: "May 2026",
      title: "Apricot blossoms and Baltit Fort.",
      text: "Spring in Karimabad is pure magic. Every guesthouse had clean rooms, warm hospitality, and views straight onto Rakaposhi."
    },
    {
      id: "seed-9",
      name: "Danial N.",
      destination: "Fairy Meadows",
      rating: 3,
      date: "May 2026",
      title: "Incredible views, chilly nights in May.",
      text: "The scenery at Beyal Camp is unmatched, though night temperatures dropped below freezing. Bring extra thermal layers if you visit before June."
    },
    {
      id: "seed-10",
      name: "Mehwish J.",
      destination: "Swat",
      rating: 5,
      date: "April 2026",
      title: "Peaceful spring week in Malam Jabba.",
      text: "Great balance of short walks, local trout lunches by the Swat River, and quiet evenings at our lodge. Ideal for a first trip up north."
    },
    {
      id: "seed-11",
      name: "Taimoor B.",
      destination: "Skardu",
      rating: 4,
      date: "October 2025",
      title: "Golden poplars around Upper Kachura.",
      text: "Autumn colours in Baltistan are breathtaking. Our domestic flight from Islamabad was delayed by weather, and the team smoothly arranged the backup drive."
    },
    {
      id: "seed-12",
      name: "Nadia W.",
      destination: "Naran",
      rating: 2,
      date: "September 2025",
      title: "Babusar Top closed early due to snowfall.",
      text: "An unexpected early snowstorm closed Babusar Pass on our return day, forcing a longer detour. The driver stayed calm, though we missed our last stop."
    },
    {
      id: "seed-13",
      name: "Fawad H.",
      destination: "Hunza",
      rating: 5,
      date: "August 2025",
      title: "Khunjerab Pass and Hussaini Bridge.",
      text: "Standing at 4,693 metres was a bucket-list moment. Our guide carried oxygen canisters just in case and paced the day thoughtfully."
    },
    {
      id: "seed-14",
      name: "Rania Z.",
      destination: "Fairy Meadows",
      rating: 5,
      date: "July 2025",
      title: "Starry skies above the Karakoram.",
      text: "Zero light pollution, crackling bonfires, and helpful porters on the trail. One of the best-organised mountain trips I have ever joined."
    }
  ];

  /* ------------------------------------------------------------------------
     2. FAQ Data: 6 Realistic Questions & Answers
     ------------------------------------------------------------------------ */
  var FAQ_ITEMS = [
    {
      id: "faq-best-time",
      question: "When is the best time to visit?",
      answer: "April to October is ideal for most northern valleys. Spring brings blossom to Hunza, while autumn fills the valleys with gold. For snow and skiing, plan a winter journey."
    },
    {
      id: "faq-package-includes",
      question: "What is included in a tour package?",
      answer: "Every Highland Horizons package includes private mountain transport with an experienced local driver, vetted guesthouse or hotel stays, daily breakfast, regional sightseeing permits, and an English- and Urdu-speaking trip guide."
    },
    {
      id: "faq-customise",
      question: "Can I customise my trip?",
      answer: "Yes. You can adjust trip duration, accommodation tier, rest days, and add-on treks such as Fairy Meadows or Deosai Plains. Use our Find Your Trip tool or reach out to our planners for a tailored itinerary."
    },
    {
      id: "faq-packing",
      question: "What should I pack for the mountains?",
      answer: "Pack breathable layers for daytime sun, a warm fleece or down jacket for chilly evenings, sturdy walking shoes, sunscreen, sunglasses, a reusable water bottle, and your original CNIC or passport for valley checkpoints."
    },
    {
      id: "faq-safety",
      question: "How do you handle altitude and mountain safety?",
      answer: "Our routes are paced gradually so travellers acclimatise comfortably. Vehicles carry first-aid kits and portable oxygen for high-altitude stops like Khunjerab Pass and Babusar Top, and guides monitor weather and road updates daily."
    },
    {
      id: "faq-cancellations",
      question: "What is your cancellation and rescheduling policy?",
      answer: "You can reschedule free of charge or receive a partial refund up to 14 days before departure. If mountain weather or road closures affect a route, we help reroute your stay or credit your booking toward new dates."
    }
  ];

  /* ------------------------------------------------------------------------
     3. LocalStorage Helpers
     ------------------------------------------------------------------------ */
  function loadSubmittedReviews() {
    try {
      var raw = localStorage.getItem(SUBMITTED_REVIEWS_KEY);
      var parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (err) {
      return [];
    }
  }

  function saveSubmittedReviews(submittedList) {
    try {
      localStorage.setItem(SUBMITTED_REVIEWS_KEY, JSON.stringify(submittedList));
    } catch (err) {
      // Ignore storage quota or private-browsing errors gracefully
    }
  }

  function getLoggedInUserName() {
    try {
      var raw = localStorage.getItem(SESSION_KEY);
      if (!raw) {
        return "";
      }
      if (raw.charAt(0) === "{") {
        var parsed = JSON.parse(raw);
        return (parsed && parsed.fullName) ? String(parsed.fullName).trim() : "";
      }
      return "";
    } catch (err) {
      return "";
    }
  }

  function formatCurrentMonthYear() {
    var months = [
      "January", "February", "March", "April", "May", "June",
      "July", "August", "September", "October", "November", "December"
    ];
    var now = new Date();
    return months[now.getMonth()] + " " + now.getFullYear();
  }

  /* ------------------------------------------------------------------------
     4. Rendering Helpers (Stars, Summary, Review Cards, FAQ)
     ------------------------------------------------------------------------ */
  function buildStarNodes(rating, totalStars) {
    var fragment = document.createDocumentFragment();
    var rounded = Math.round(rating);

    for (var i = 1; i <= totalStars; i += 1) {
      var starSpan = document.createElement("span");
      starSpan.setAttribute("aria-hidden", "true");
      starSpan.textContent = "\u2605";
      if (i > rounded) {
        starSpan.className = "hh-star-muted";
      }
      fragment.appendChild(starSpan);
    }
    return fragment;
  }

  function renderSummary(reviews) {
    var avgEl = document.getElementById("averageRatingValue");
    var starsEl = document.getElementById("averageRatingStars");
    var countEl = document.getElementById("totalReviewsText");
    var barsContainer = document.getElementById("ratingBarsContainer");

    var total = reviews.length;
    var sum = 0;
    var counts = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };

    for (var i = 0; i < total; i += 1) {
      var r = Number(reviews[i].rating);
      if (r >= 1 && r <= 5) {
        sum += r;
        counts[r] += 1;
      }
    }

    var average = total > 0 ? (sum / total) : 0;
    avgEl.textContent = average.toFixed(1);

    starsEl.innerHTML = "";
    starsEl.appendChild(buildStarNodes(average, 5));
    starsEl.setAttribute("aria-label", average.toFixed(1) + " out of 5 stars");

    countEl.textContent = "Based on " + total + (total === 1 ? " review" : " reviews");

    barsContainer.innerHTML = "";
    for (var star = 5; star >= 1; star -= 1) {
      var rowCount = counts[star];
      var pct = total > 0 ? Math.round((rowCount / total) * 100) : 0;

      var row = document.createElement("div");
      row.className = "hh-bar-row";

      var label = document.createElement("span");
      label.className = "hh-bar-label";
      label.textContent = star + " \u2605";

      var track = document.createElement("div");
      track.className = "hh-bar-track";
      track.setAttribute("aria-hidden", "true");

      var fill = document.createElement("div");
      fill.className = "hh-bar-fill";
      fill.style.width = pct + "%";
      track.appendChild(fill);

      var countText = document.createElement("span");
      countText.className = "hh-bar-count";
      countText.textContent = String(rowCount);

      row.appendChild(label);
      row.appendChild(track);
      row.appendChild(countText);
      barsContainer.appendChild(row);
    }
  }

  function renderReviewsList(reviews, activeFilter, onResetFilter) {
    var listEl = document.getElementById("reviewsList");
    listEl.innerHTML = "";

    var filtered = reviews.filter(function (item) {
      if (activeFilter === "all") {
        return true;
      }
      return Number(item.rating) === Number(activeFilter);
    });

    if (filtered.length === 0) {
      var emptyBox = document.createElement("div");
      emptyBox.className = "hh-empty-state";

      var emptyTitle = document.createElement("p");
      emptyTitle.className = "hh-empty-title";
      emptyTitle.textContent = "No " + activeFilter + "-star reviews yet";

      var emptyText = document.createElement("p");
      emptyText.className = "hh-empty-text";
      emptyText.textContent = "Try viewing all ratings or be the first traveller to share a " + activeFilter + "-star review.";

      var resetBtn = document.createElement("button");
      resetBtn.type = "button";
      resetBtn.className = "hh-reset-filter-btn";
      resetBtn.textContent = "Show all ratings";
      resetBtn.addEventListener("click", onResetFilter);

      emptyBox.appendChild(emptyTitle);
      emptyBox.appendChild(emptyText);
      emptyBox.appendChild(resetBtn);
      listEl.appendChild(emptyBox);
      return;
    }

    for (var i = 0; i < filtered.length; i += 1) {
      var review = filtered[i];

      var card = document.createElement("article");
      card.className = "hh-review-card";

      var header = document.createElement("div");
      header.className = "hh-review-header";

      var metaWrap = document.createElement("div");
      var author = document.createElement("p");
      author.className = "hh-review-author";
      author.textContent = review.name + " \u00B7 " + review.destination;

      var date = document.createElement("p");
      date.className = "hh-review-date";
      date.textContent = review.date;

      metaWrap.appendChild(author);
      metaWrap.appendChild(date);

      var stars = document.createElement("div");
      stars.className = "hh-review-stars";
      stars.setAttribute("role", "img");
      stars.setAttribute("aria-label", review.rating + " out of 5 stars");
      stars.appendChild(buildStarNodes(review.rating, 5));

      header.appendChild(metaWrap);
      header.appendChild(stars);

      var title = document.createElement("h3");
      title.className = "hh-review-title";
      title.textContent = review.title;

      var body = document.createElement("p");
      body.className = "hh-review-text";
      body.textContent = review.text;

      card.appendChild(header);
      card.appendChild(title);
      card.appendChild(body);
      listEl.appendChild(card);
    }
  }

  function renderFaqAccordion(items) {
    var container = document.getElementById("faqAccordion");
    container.innerHTML = "";

    var buttons = [];
    var panels = [];
    var icons = [];

    function setOpenIndex(targetIndex) {
      for (var i = 0; i < items.length; i += 1) {
        var isOpening = i === targetIndex;
        var currentlyExpanded = buttons[i].getAttribute("aria-expanded") === "true";
        var nextState = isOpening ? !currentlyExpanded : false;

        buttons[i].setAttribute("aria-expanded", String(nextState));
        panels[i].hidden = !nextState;
        icons[i].textContent = nextState ? "\u2212" : "+";
      }
    }

    for (var i = 0; i < items.length; i += 1) {
      var item = items[i];
      var isFirst = i === 0;
      var panelId = item.id + "-panel";

      var wrapper = document.createElement("div");
      wrapper.className = "hh-faq-item";

      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "hh-faq-trigger";
      btn.setAttribute("aria-expanded", String(isFirst));
      btn.setAttribute("aria-controls", panelId);

      var qText = document.createElement("span");
      qText.textContent = item.question;

      var icon = document.createElement("span");
      icon.className = "hh-faq-icon";
      icon.setAttribute("aria-hidden", "true");
      icon.textContent = isFirst ? "\u2212" : "+";

      btn.appendChild(qText);
      btn.appendChild(icon);

      var panel = document.createElement("div");
      panel.id = panelId;
      panel.className = "hh-faq-panel";
      panel.hidden = !isFirst;

      var answer = document.createElement("p");
      answer.className = "hh-faq-answer";
      answer.textContent = item.answer;
      panel.appendChild(answer);

      (function (index) {
        btn.addEventListener("click", function () {
          setOpenIndex(index);
        });
      })(i);

      wrapper.appendChild(btn);
      wrapper.appendChild(panel);
      container.appendChild(wrapper);

      buttons.push(btn);
      panels.push(panel);
      icons.push(icon);
    }
  }

  /* ------------------------------------------------------------------------
     5. Page Initialisation
     ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", function () {
    var submittedReviews = loadSubmittedReviews();
    var allReviews = submittedReviews.concat(DEFAULT_REVIEWS);
    var activeFilter = "all";

    var filterSelect = document.getElementById("ratingFilter");
    var successBanner = document.getElementById("reviewSuccessBanner");
    var successMessage = document.getElementById("reviewSuccessMessage");
    var dismissSuccessBtn = document.getElementById("dismissSuccessBtn");

    // Modal & Form elements
    var modalEl = document.getElementById("writeReviewModal");
    var openModalBtn = document.getElementById("openReviewModalBtn");
    var reviewForm = document.getElementById("writeReviewForm");
    var nameInput = document.getElementById("reviewerName");
    var nameError = document.getElementById("reviewerNameError");
    var destinationInput = document.getElementById("reviewDestination");
    var destinationError = document.getElementById("reviewDestinationError");
    var titleInput = document.getElementById("reviewTitle");
    var commentInput = document.getElementById("reviewComment");
    var commentError = document.getElementById("reviewCommentError");
    var commentCharCount = document.getElementById("commentCharCount");

    // Star picker elements
    var starButtons = Array.prototype.slice.call(document.querySelectorAll("#starPicker .hh-star-btn"));
    var starValueText = document.getElementById("starPickerValueText");
    var ratingError = document.getElementById("ratingPickerError");
    var selectedRating = 0;

    function updateReviewsUI() {
      renderSummary(allReviews);
      renderReviewsList(allReviews, activeFilter, function () {
        activeFilter = "all";
        filterSelect.value = "all";
        updateReviewsUI();
      });
    }

    // Initial render
    updateReviewsUI();
    renderFaqAccordion(FAQ_ITEMS);

    // Filter dropdown change
    filterSelect.addEventListener("change", function () {
      activeFilter = filterSelect.value;
      renderReviewsList(allReviews, activeFilter, function () {
        activeFilter = "all";
        filterSelect.value = "all";
        updateReviewsUI();
      });
    });

    // Dismiss success banner
    dismissSuccessBtn.addEventListener("click", function () {
      successBanner.hidden = true;
    });

    /* ----------------------------------------------------------------------
       Star Picker (Click + Hover + Keyboard Arrow/Enter/Number Support)
       ---------------------------------------------------------------------- */
    function renderStarPicker(hoverValue) {
      var displayValue = hoverValue || selectedRating;
      for (var i = 0; i < starButtons.length; i += 1) {
        var val = Number(starButtons[i].getAttribute("data-value"));
        var isSelected = val === selectedRating;
        starButtons[i].setAttribute("aria-checked", String(isSelected));
        starButtons[i].classList.toggle("is-filled", val <= selectedRating);
        starButtons[i].classList.toggle("is-hovered", hoverValue > 0 && val <= displayValue);
      }

      if (selectedRating > 0) {
        starValueText.textContent = selectedRating + (selectedRating === 1 ? " star" : " stars");
      } else {
        starValueText.textContent = "Select a rating";
      }
    }

    function setRating(value) {
      selectedRating = value;
      renderStarPicker(0);
      setFieldError(null, ratingError, "");
    }

    starButtons.forEach(function (btn, index) {
      var value = Number(btn.getAttribute("data-value"));

      btn.addEventListener("click", function () {
        setRating(value);
      });

      btn.addEventListener("mouseenter", function () {
        renderStarPicker(value);
      });

      btn.addEventListener("mouseleave", function () {
        renderStarPicker(0);
      });

      btn.addEventListener("keydown", function (event) {
        if (event.key === "ArrowRight" || event.key === "ArrowUp") {
          event.preventDefault();
          var nextIdx = Math.min(starButtons.length - 1, index + 1);
          setRating(nextIdx + 1);
          starButtons[nextIdx].focus();
        } else if (event.key === "ArrowLeft" || event.key === "ArrowDown") {
          event.preventDefault();
          var prevIdx = Math.max(0, index - 1);
          setRating(prevIdx + 1);
          starButtons[prevIdx].focus();
        } else if (/^[1-5]$/.test(event.key)) {
          event.preventDefault();
          var num = Number(event.key);
          setRating(num);
          starButtons[num - 1].focus();
        }
      });
    });

    /* ----------------------------------------------------------------------
       Inline Validation Helpers
       ---------------------------------------------------------------------- */
    function setFieldError(inputEl, errorEl, message) {
      if (message) {
        errorEl.textContent = message;
        errorEl.hidden = false;
        if (inputEl) {
          inputEl.classList.add("is-invalid-field");
          inputEl.setAttribute("aria-invalid", "true");
        }
      } else {
        errorEl.textContent = "";
        errorEl.hidden = true;
        if (inputEl) {
          inputEl.classList.remove("is-invalid-field");
          inputEl.setAttribute("aria-invalid", "false");
        }
      }
    }

    function validateName() {
      var val = nameInput.value.trim();
      var lettersOnly = val.replace(/[^a-zA-Z]/g, "");
      if (lettersOnly.length < 2) {
        setFieldError(nameInput, nameError, "Please enter your name (at least 2 letters).");
        return false;
      }
      setFieldError(nameInput, nameError, "");
      return true;
    }

    function validateDestination() {
      var val = destinationInput.value.trim();
      if (!val || val.length < 2 || val.length > 40 || !/^[A-Za-z\s-]+$/.test(val)) {
        setFieldError(
          destinationInput,
          destinationError,
          "Please enter a destination (2-40 characters, letters, spaces, or hyphens only)."
        );
        return false;
      }
      setFieldError(destinationInput, destinationError, "");
      return true;
    }

    function validateRating() {
      if (selectedRating < 1 || selectedRating > 5) {
        setFieldError(null, ratingError, "Please select a star rating between 1 and 5.");
        return false;
      }
      setFieldError(null, ratingError, "");
      return true;
    }

    function validateComment() {
      var len = commentInput.value.trim().length;
      if (len < 20) {
        setFieldError(
          commentInput,
          commentError,
          "Please write at least 20 characters (" + (20 - len) + " more needed)."
        );
        return false;
      }
      setFieldError(commentInput, commentError, "");
      return true;
    }

    commentInput.addEventListener("input", function () {
      var len = commentInput.value.trim().length;
      commentCharCount.textContent = len < 20 ? len + " / 20 min" : len + " characters";
      if (!commentError.hidden) {
        validateComment();
      }
    });

    nameInput.addEventListener("input", function () {
      if (!nameError.hidden) {
        validateName();
      }
    });

    destinationInput.addEventListener("input", function () {
      if (!destinationError.hidden) {
        validateDestination();
      }
    });

    /* ----------------------------------------------------------------------
       Modal Lifecycle: Prefill Logged-In User & Return Focus on Close
       ---------------------------------------------------------------------- */
    modalEl.addEventListener("show.bs.modal", function () {
      // Reset validation states
      setFieldError(nameInput, nameError, "");
      setFieldError(destinationInput, destinationError, "");
      setFieldError(null, ratingError, "");
      setFieldError(commentInput, commentError, "");

      // Prefill name if user is logged in via login.html (localStorage hh_current_user)
      var loggedInName = getLoggedInUserName();
      if (loggedInName && !nameInput.value.trim()) {
        nameInput.value = loggedInName;
      }
    });

    modalEl.addEventListener("hidden.bs.modal", function () {
      // Ensure focus returns cleanly to the "Write a review" button
      if (openModalBtn && typeof openModalBtn.focus === "function") {
        openModalBtn.focus();
      }
    });

    /* ----------------------------------------------------------------------
       Form Submission
       ---------------------------------------------------------------------- */
    reviewForm.addEventListener("submit", function (event) {
      event.preventDefault();

      var isNameOk = validateName();
      var isDestinationOk = validateDestination();
      var isRatingOk = validateRating();
      var isCommentOk = validateComment();

      if (!isNameOk) {
        nameInput.focus();
        return;
      }
      if (!isDestinationOk) {
        destinationInput.focus();
        return;
      }
      if (!isRatingOk) {
        starButtons[0].focus();
        return;
      }
      if (!isCommentOk) {
        commentInput.focus();
        return;
      }

      var chosenDestination = destinationInput.value.trim();
      var rawTitle = titleInput.value.trim();

      var newReview = {
        id: "user-" + Date.now(),
        name: nameInput.value.trim(),
        destination: chosenDestination,
        rating: selectedRating,
        date: formatCurrentMonthYear(),
        title: rawTitle || (chosenDestination + " Experience"),
        text: commentInput.value.trim()
      };

      // Prepend to top of both submitted storage list and active list
      submittedReviews.unshift(newReview);
      saveSubmittedReviews(submittedReviews);
      allReviews.unshift(newReview);

      // Reset filter to "all" so the newly submitted review is immediately visible
      activeFilter = "all";
      filterSelect.value = "all";
      updateReviewsUI();

      // Reset form & star picker
      reviewForm.reset();
      selectedRating = 0;
      renderStarPicker(0);
      commentCharCount.textContent = "0 / 20 min";

      // Close modal via Bootstrap Modal API
      if (window.bootstrap && window.bootstrap.Modal) {
        var modalInstance = window.bootstrap.Modal.getOrCreateInstance(modalEl);
        modalInstance.hide();
      }

      // Show confirmation banner
      successMessage.textContent = "Thank you, " + newReview.name + "! Your review for " + newReview.destination + " has been added.";
      successBanner.hidden = false;
    });
  });
})();
