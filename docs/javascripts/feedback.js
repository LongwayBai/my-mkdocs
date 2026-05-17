(function () {
  function getStorageKey() {
    return "page-feedback:" + window.location.pathname;
  }

  function readValue() {
    try {
      return window.localStorage.getItem(getStorageKey());
    } catch (error) {
      return null;
    }
  }

  function writeValue(value) {
    try {
      if (value) {
        window.localStorage.setItem(getStorageKey(), value);
      } else {
        window.localStorage.removeItem(getStorageKey());
      }
    } catch (error) {
      return;
    }
  }

  function applyState(root, value) {
    var buttons = root.querySelectorAll("[data-feedback-button]");

    buttons.forEach(function (button) {
      var isSelected = button.getAttribute("data-feedback-button") === value;
      button.classList.toggle("is-selected", isSelected);
      button.setAttribute("aria-pressed", isSelected ? "true" : "false");
    });
  }

  function initFeedback(root) {
    applyState(root, readValue());

    root.querySelectorAll("[data-feedback-button]").forEach(function (button) {
      button.addEventListener("click", function () {
        var nextValue = button.getAttribute("data-feedback-button");
        var isSelected = button.getAttribute("aria-pressed") === "true";
        var valueToStore = isSelected ? null : nextValue;

        writeValue(valueToStore);
        applyState(root, valueToStore);
      });
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll("[data-feedback-root]").forEach(initFeedback);
  });
})();
