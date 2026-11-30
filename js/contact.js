/**
 * Highland Horizons — Contact Page
 * Renders contact details, validates the form, persists drafts, and handles submit states.
 */
(function () {
  "use strict";

  var DRAFT_STORAGE_KEY = "hhContactDraft";
  var MESSAGES_STORAGE_KEY = "hhContactMessages";
  var EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  var MAX_MESSAGE_LENGTH = 500;
  var AMBER_WARNING_LIMIT = 50;

  // Contact details data rendered into the left column
  var contactDetails = [
    {
      label: "Email",
      value: "info@highland.pk",
      href: "mailto:info@highland.pk",
      iconType: "email"
    },
    {
      label: "Phone",
      value: "+92 319 1234037",
      href: "tel:+923191234037",
      iconType: "phone"
    },
    {
      label: "Location",
      value: "Islamabad",
      href: null,
      iconType: "location"
    }
  ];

  // Build an inline SVG icon matching the site's clean stroke style
  function createContactIcon(iconType) {
    var svgNS = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("class", "hh-contact-detail-icon");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("aria-hidden", "true");

    if (iconType === "email") {
      var rect = document.createElementNS(svgNS, "rect");
      rect.setAttribute("x", "2.5");
      rect.setAttribute("y", "5");
      rect.setAttribute("width", "19");
      rect.setAttribute("height", "14");
      rect.setAttribute("rx", "1.5");
      rect.setAttribute("stroke", "currentColor");
      rect.setAttribute("stroke-width", "1.6");

      var flap = document.createElementNS(svgNS, "path");
      flap.setAttribute("d", "M3 6L12 13L21 6");
      flap.setAttribute("stroke", "currentColor");
      flap.setAttribute("stroke-width", "1.6");
      flap.setAttribute("stroke-linecap", "round");
      flap.setAttribute("stroke-linejoin", "round");

      svg.appendChild(rect);
      svg.appendChild(flap);
    } else if (iconType === "phone") {
      var phonePath = document.createElementNS(svgNS, "path");
      phonePath.setAttribute(
        "d",
        "M5.5 4.5H9L10.7 8.8L8.6 10.2C9.7 12.4 11.6 14.3 13.8 15.4L15.2 13.3L19.5 15V18.5C19.5 19.3 18.8 20 18 20C10.8 19.6 4.4 13.2 4 6C4 5.2 4.7 4.5 5.5 4.5Z"
      );
      phonePath.setAttribute("stroke", "currentColor");
      phonePath.setAttribute("stroke-width", "1.6");
      phonePath.setAttribute("stroke-linecap", "round");
      phonePath.setAttribute("stroke-linejoin", "round");

      svg.appendChild(phonePath);
    } else {
      var pin = document.createElementNS(svgNS, "path");
      pin.setAttribute(
        "d",
        "M12 21C12 21 18.5 14.5 18.5 9.5C18.5 5.91015 15.5899 3 12 3C8.41015 3 5.5 5.91015 5.5 9.5C5.5 14.5 12 21 12 21Z"
      );
      pin.setAttribute("stroke", "currentColor");
      pin.setAttribute("stroke-width", "1.6");

      var dot = document.createElementNS(svgNS, "circle");
      dot.setAttribute("cx", "12");
      dot.setAttribute("cy", "9.5");
      dot.setAttribute("r", "2.5");
      dot.setAttribute("stroke", "currentColor");
      dot.setAttribute("stroke-width", "1.6");

      svg.appendChild(pin);
      svg.appendChild(dot);
    }

    return svg;
  }

  // Render the contactDetails array into the left column list
  function renderContactDetails() {
    var listEl = document.getElementById("hhContactDetailsList");
    if (!listEl) {
      return;
    }

    contactDetails.forEach(function (item) {
      var listItem = document.createElement("li");
      listItem.className = "hh-contact-detail-card";

      var iconWrap = document.createElement("span");
      iconWrap.className = "hh-contact-icon-wrap";
      iconWrap.appendChild(createContactIcon(item.iconType));

      var textWrap = document.createElement("div");
      textWrap.className = "hh-contact-item-body";

      var labelEl = document.createElement("span");
      labelEl.className = "hh-contact-item-label";
      labelEl.textContent = item.label;
      textWrap.appendChild(labelEl);

      if (item.href) {
        var linkEl = document.createElement("a");
        linkEl.className = "hh-contact-item-value hh-contact-item-link";
        linkEl.href = item.href;
        linkEl.textContent = item.value;
        textWrap.appendChild(linkEl);
      } else {
        var valueEl = document.createElement("span");
        valueEl.className = "hh-contact-item-value";
        valueEl.textContent = item.value;
        textWrap.appendChild(valueEl);
      }

      listItem.appendChild(iconWrap);
      listItem.appendChild(textWrap);
      listEl.appendChild(listItem);
    });
  }

  // Safely read JSON from localStorage
  function readStorage(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (error) {
      return fallback;
    }
  }

  // Safely write JSON to localStorage
  function writeStorage(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      // Ignore storage errors (e.g. private browsing quota)
    }
  }

  function initContactForm() {
    var formEl = document.getElementById("hhContactForm");
    var nameInput = document.getElementById("hhContactName");
    var emailInput = document.getElementById("hhContactEmail");
    var messageInput = document.getElementById("hhContactMessage");
    var nameError = document.getElementById("hhContactNameError");
    var emailError = document.getElementById("hhContactEmailError");
    var messageError = document.getElementById("hhContactMessageError");
    var messageCounterEl = document.getElementById("hhContactMessageCounter");
    var counterCountEl = document.getElementById("hhContactCounterCount");
    var counterRemainingEl = document.getElementById("hhContactCounterRemaining");
    var sendingEl = document.getElementById("hhContactSending");
    var successEl = document.getElementById("hhContactSuccess");

    if (!formEl || !nameInput || !emailInput || !messageInput) {
      return;
    }

    var fields = [
      {
        input: nameInput,
        errorEl: nameError,
        validate: function (value) {
          if (!value.trim()) {
            return "Please enter your name.";
          }
          return "";
        }
      },
      {
        input: emailInput,
        errorEl: emailError,
        validate: function (value) {
          var trimmed = value.trim();
          if (!trimmed || !EMAIL_PATTERN.test(trimmed)) {
            return "Please enter a valid email.";
          }
          return "";
        }
      },
      {
        input: messageInput,
        errorEl: messageError,
        validate: function (value) {
          // Treat a spaces-only message as empty and show the required error
          var trimmed = value.trim();
          if (!trimmed || trimmed.length < 10) {
            return "Please enter a message of at least 10 characters.";
          }
          return "";
        }
      }
    ];

    // Trim pasted or restored text if it exceeds the 500-character limit
    function enforceMessageLimit() {
      if (messageInput.value.length > MAX_MESSAGE_LENGTH) {
        messageInput.value = messageInput.value.slice(0, MAX_MESSAGE_LENGTH);
      }
    }

    // Choose normal (green), amber (<= 50 left), or red (0 left) state class
    function getCounterStateClass(remaining) {
      if (remaining <= 0) {
        return "hh-contact-counter--red";
      }
      if (remaining <= AMBER_WARNING_LIMIT) {
        return "hh-contact-counter--amber";
      }
      return "hh-contact-counter--normal";
    }

    // Recalculate and display character count, remaining characters, and colour state
    function updateMessageCounter() {
      enforceMessageLimit();

      var currentLength = messageInput.value.length;
      var remaining = MAX_MESSAGE_LENGTH - currentLength;
      var remainingUnit = remaining === 1 ? "character" : "characters";

      if (counterCountEl) {
        counterCountEl.textContent = currentLength + " / " + MAX_MESSAGE_LENGTH + " characters";
      }
      if (counterRemainingEl) {
        counterRemainingEl.textContent = remaining + " " + remainingUnit + " left";
      }
      if (messageCounterEl) {
        messageCounterEl.classList.remove(
          "hh-contact-counter--normal",
          "hh-contact-counter--amber",
          "hh-contact-counter--red"
        );
        messageCounterEl.classList.add(getCounterStateClass(remaining));
      }
    }

    // Show or clear the error message for one field
    function validateField(field) {
      var errorMessage = field.validate(field.input.value);
      var hasError = Boolean(errorMessage);

      field.input.classList.toggle("hh-contact-input-invalid", hasError);
      field.input.setAttribute("aria-invalid", hasError ? "true" : "false");

      if (field.errorEl) {
        field.errorEl.textContent = errorMessage;
        field.errorEl.hidden = !hasError;
      }

      return !hasError;
    }

    // Save current input values as a draft in localStorage
    function saveDraft() {
      writeStorage(DRAFT_STORAGE_KEY, {
        name: nameInput.value,
        email: emailInput.value,
        message: messageInput.value
      });
    }

    // Restore any saved draft on page load
    function restoreDraft() {
      var draft = readStorage(DRAFT_STORAGE_KEY, null);
      if (!draft || typeof draft !== "object") {
        return;
      }
      if (typeof draft.name === "string") {
        nameInput.value = draft.name;
      }
      if (typeof draft.email === "string") {
        emailInput.value = draft.email;
      }
      if (typeof draft.message === "string") {
        messageInput.value = draft.message;
      }
    }

    // Clear saved draft after successful submission
    function clearDraft() {
      try {
        localStorage.removeItem(DRAFT_STORAGE_KEY);
      } catch (error) {
        // Ignore storage errors
      }
    }

    // Save sent message into an array in localStorage
    function saveSentMessage() {
      var messages = readStorage(MESSAGES_STORAGE_KEY, []);
      if (!Array.isArray(messages)) {
        messages = [];
      }

      messages.push({
        name: nameInput.value.trim(),
        email: emailInput.value.trim(),
        message: messageInput.value.trim(),
        sentAt: new Date().toISOString()
      });

      writeStorage(MESSAGES_STORAGE_KEY, messages);
    }

    // Switch visible state between form, loading spinner, and success message
    function setFormState(state) {
      formEl.hidden = state !== "form";
      if (sendingEl) {
        sendingEl.hidden = state !== "sending";
      }
      if (successEl) {
        successEl.hidden = state !== "success";
      }
    }

    // Live validation on blur, and update counter/draft on every keystroke
    fields.forEach(function (field) {
      field.input.addEventListener("blur", function () {
        validateField(field);
      });

      field.input.addEventListener("input", function () {
        if (field.input === messageInput) {
          updateMessageCounter();
        }
        saveDraft();
        if (field.input.classList.contains("hh-contact-input-invalid")) {
          validateField(field);
        }
      });
    });

    // Keep the counter in sync if the form is reset
    formEl.addEventListener("reset", function () {
      setTimeout(updateMessageCounter, 0);
    });

    // Validate all fields on submit, then simulate 1.5s sending before success
    formEl.addEventListener("submit", function (event) {
      event.preventDefault();

      var firstInvalidField = null;
      fields.forEach(function (field) {
        var isValid = validateField(field);
        if (!isValid && !firstInvalidField) {
          firstInvalidField = field;
        }
      });

      if (firstInvalidField) {
        firstInvalidField.input.focus();
        return;
      }

      setFormState("sending");

      setTimeout(function () {
        saveSentMessage();
        clearDraft();
        formEl.reset();
        updateMessageCounter();
        setFormState("success");

        if (successEl) {
          successEl.focus();
        }
      }, 1500);
    });

    restoreDraft();
    updateMessageCounter();
  }

  document.addEventListener("DOMContentLoaded", function () {
    renderContactDetails();
    initContactForm();
  });
})();
