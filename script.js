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

// Palm Bay Commercial Solar — 2026 hero interactions
// 1) Translucent glass header on scroll  2) Hero visual parallax
// 3) Animated counters for hero stats
(function () {
  "use strict";
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // --- Glass header on scroll ---
  var header = document.querySelector(".site-header");
  function onScrollHeader() {
    if (header) header.classList.toggle("scrolled", window.scrollY > 10);
  }
  window.addEventListener("scroll", onScrollHeader, { passive: true });
  onScrollHeader();

  // --- Hero visual parallax (desktop only, no reduced motion) ---
  var parallaxEls = document.querySelectorAll("[data-parallax]");
  var ticking = false;
  function applyParallax() {
    ticking = false;
    if (reduceMotion || window.innerWidth < 900) {
      parallaxEls.forEach(function (el) { el.style.transform = ""; });
      return;
    }
    var vh = window.innerHeight;
    parallaxEls.forEach(function (el) {
      var rect = el.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > vh) return;
      var progress = -rect.top / (vh + rect.height);
      var y = Math.max(-42, Math.min(42, progress * 84));
      el.style.transform = "translate3d(0, " + y.toFixed(1) + "px, 0)";
    });
  }
  function requestParallax() {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(applyParallax);
    }
  }
  if (parallaxEls.length) {
    window.addEventListener("scroll", requestParallax, { passive: true });
    window.addEventListener("resize", requestParallax);
    applyParallax();
  }

  // --- Animated counters (hero stats only; values are the verified facts) ---
  function animateCount(el) {
    var target = parseFloat(el.getAttribute("data-count"));
    var decimals = parseInt(el.getAttribute("data-decimals") || "0", 10);
    if (isNaN(target)) return;
    if (reduceMotion) {
      el.textContent = target.toFixed(decimals);
      return;
    }
    var duration = 1400;
    var start = null;
    function step(ts) {
      if (start === null) start = ts;
      var p = Math.min((ts - start) / duration, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = (target * eased).toFixed(decimals);
      if (p < 1) requestAnimationFrame(step);
      else el.textContent = target.toFixed(decimals);
    }
    requestAnimationFrame(step);
  }
  var counters = document.querySelectorAll(".count[data-count]");
  if (counters.length && "IntersectionObserver" in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCount(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });
    counters.forEach(function (el) { observer.observe(el); });
  } else {
    counters.forEach(animateCount);
  }
})();
