// Palm Bay Commercial Solar — shared site scripts
// 1) Mobile hamburger menu  2) Home-page savings estimator  3) Quote form (client-side only)
(function () {
  "use strict";

  // --- Hamburger menu ---
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  // --- Savings estimator (home page) ---
  // Basis: ~1,500 kWh per kW per year on the Space Coast; commercial
  // electricity assumed at $0.11/kWh for the rough size estimate.
  var billInput = document.getElementById("monthly-bill");
  var billRange = document.getElementById("monthly-bill-range");
  var sizeOut = document.getElementById("est-size");
  var prodOut = document.getElementById("est-production");
  var panelsOut = document.getElementById("est-panels");
  function updateEstimator() {
    if (!billInput) return;
    var bill = parseFloat(billInput.value) || 0;
    if (billRange) billRange.value = bill;
    var monthlyKwh = bill / 0.11;
    var annualKwh = monthlyKwh * 12;
    var kw = annualKwh / 1500;
    var production = kw * 1500;
    var panels = Math.round((kw * 1000) / 400);
    if (sizeOut) sizeOut.textContent = kw > 0 ? kw.toFixed(0) + " kW" : "—";
    if (prodOut) prodOut.textContent = production > 0 ? Math.round(production).toLocaleString("en-US") + " kWh/yr" : "—";
    if (panelsOut) panelsOut.textContent = panels > 0 ? "~" + panels.toLocaleString("en-US") + " panels" : "—";
  }
  if (billInput) {
    billInput.addEventListener("input", updateEstimator);
    if (billRange) billRange.addEventListener("input", function () { billInput.value = billRange.value; updateEstimator(); });
    updateEstimator();
  }

  // --- Quote form (client-side only; no backend on this demo site) ---
  var form = document.getElementById("quote-form");
  var success = document.getElementById("form-success");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      form.style.display = "none";
      if (success) {
        success.style.display = "block";
        success.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    });
  }
})();
