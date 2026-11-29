// GendyMED phase 1 — font-size controls, search chips, tafsir toggle
(function () {
  "use strict";

  // --- Font size controls (persisted) ---
  var MIN = 87.5, MAX = 131.25, STEP = 6.25;
  var stored = parseFloat(localStorage.getItem("gendymed-font-scale"));
  if (!isNaN(stored)) {
    document.documentElement.style.fontSize = Math.min(MAX, Math.max(MIN, stored)) + "%";
  }
  document.querySelectorAll("[data-font]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var current = parseFloat(document.documentElement.style.fontSize) || 100;
      var next = btn.getAttribute("data-font") === "up" ? current + STEP : current - STEP;
      next = Math.min(MAX, Math.max(MIN, next));
      document.documentElement.style.fontSize = next + "%";
      localStorage.setItem("gendymed-font-scale", String(next));
    });
  });

  // --- Tafsir show/hide ---
  var tafsirBtn = document.querySelector("[data-tafsir-toggle]");
  var tafsirBlock = document.querySelector("[data-tafsir]");
  if (tafsirBtn && tafsirBlock) {
    tafsirBtn.addEventListener("click", function () {
      var hidden = tafsirBlock.style.display === "none";
      tafsirBlock.style.display = hidden ? "" : "none";
      tafsirBtn.setAttribute("aria-expanded", hidden ? "true" : "false");
    });
  }

  // --- Search chips ---
  var activeWrap = document.querySelector("[data-active-chips]");
  function bindRemove(scope) {
    scope.querySelectorAll(".chip-x").forEach(function (x) {
      x.addEventListener("click", function () {
        x.parentElement.remove();
      });
    });
  }
  if (activeWrap) bindRemove(activeWrap);

  document.querySelectorAll(".chip-add").forEach(function (btn) {
    btn.addEventListener("click", function () {
      if (!activeWrap) return;
      var label = btn.getAttribute("data-chip");
      var chip = document.createElement("span");
      chip.className = "chip-active";
      chip.appendChild(document.createTextNode(label + ": "));
      var x = document.createElement("button");
      x.className = "chip-x";
      x.type = "button";
      x.setAttribute("aria-label", "Remove");
      x.textContent = "✕";
      chip.appendChild(x);
      activeWrap.appendChild(chip);
      bindRemove(activeWrap);
    });
  });

  // The "+" button focuses the input (adding terms happens via chips)
  var addToggle = document.querySelector("[data-add-toggle]");
  var input = document.querySelector('.search-bar input[type="text"]');
  if (addToggle && input) {
    addToggle.addEventListener("click", function () {
      input.focus();
      var row = document.querySelector("[data-add-row]");
      if (row) row.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
  }

  // Phase 1: no backend yet — keep the demo search on the page
  var form = document.querySelector("form.search-bar");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
    });
  }
})();
