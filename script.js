// Palm Bay Commercial Solar — vanilla JS (<15KB): menu, header shadow,
// reveal-on-scroll, savings estimator, 3-step quote form. Progressive enhancement:
// content and form fields remain usable without JS.
(function () {
  "use strict";
  document.documentElement.classList.remove("no-js");
  document.documentElement.classList.add("js");
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Mobile menu
  var menuBtn = document.querySelector(".menu-btn");
  var nav = document.getElementById("main-nav");
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
      menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
  }

  // Header shadow after scroll (desktop sticky header)
  var header = document.querySelector(".site-header");
  if (header) {
    var onScroll = function () {
      header.classList.toggle("scrolled", window.scrollY > 8);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  // Reveal on scroll (final numbers are already in the HTML)
  var revealEls = document.querySelectorAll(".reveal");
  if (reduced || !("IntersectionObserver" in window)) {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { io.observe(el); });
  }

  // Savings estimator: ~1,500 kWh per kW per year, $0.11/kWh (labelled estimate)
  document.querySelectorAll("[data-estimator]").forEach(function (box) {
    var kw = box.querySelector("[data-est-kw]");
    var kwVal = box.querySelector("[data-est-kw-val]");
    var kwh = box.querySelector("[data-est-kwh]");
    var save = box.querySelector("[data-est-save]");
    var mo = box.querySelector("[data-est-month]");
    if (!kw) return;
    var fmt = function (n) { return Math.round(n).toLocaleString("en-US"); };
    var update = function () {
      var size = parseFloat(kw.value) || 0;
      var annualKwh = size * 1500;
      var annualSave = annualKwh * 0.11;
      if (kwVal) kwVal.textContent = fmt(size) + " kW";
      if (kwh) kwh.textContent = fmt(annualKwh) + " kWh";
      if (save) save.textContent = "$" + fmt(annualSave);
      if (mo) mo.textContent = "$" + fmt(annualSave / 12);
    };
    kw.addEventListener("input", update);
    update();
  });

  // 3-step quote form (client-side demo; contact details last)
  document.querySelectorAll("[data-quote-form]").forEach(function (form) {
    var steps = Array.prototype.slice.call(form.querySelectorAll(".form-step"));
    var bar = form.querySelector(".progress .bar i");
    var label = form.querySelector(".progress .step-label");
    var success = form.querySelector(".form-success");
    var current = 0;
    function show(i) {
      current = Math.max(0, Math.min(i, steps.length - 1));
      steps.forEach(function (s, idx) { s.classList.toggle("active", idx === current); });
      if (bar) bar.style.width = ((current + 1) / steps.length * 100) + "%";
      if (label) label.textContent = "Step " + (current + 1) + " of " + steps.length;
      var first = steps[current].querySelector("input,select,textarea");
      if (first && current > 0) first.focus({ preventScroll: true });
    }
    function valid(stepEl) {
      var fields = stepEl.querySelectorAll("[required]");
      for (var i = 0; i < fields.length; i++) {
        if (!fields[i].checkValidity()) { fields[i].reportValidity(); return false; }
      }
      return true;
    }
    form.querySelectorAll("[data-next]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (valid(steps[current])) show(current + 1);
      });
    });
    form.querySelectorAll("[data-back]").forEach(function (btn) {
      btn.addEventListener("click", function () { show(current - 1); });
    });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!valid(steps[current])) return;
      steps.forEach(function (s) { s.classList.remove("active"); });
      var progress = form.querySelector(".progress");
      if (progress) progress.style.display = "none";
      if (success) { success.classList.add("active"); success.focus(); }
    });
    show(0);
    form._showStep = show;
  });

  // Hero intent cards: scroll to the quote form with the interest pre-selected
  document.querySelectorAll("[data-interest]").forEach(function (card) {
    card.addEventListener("click", function (e) {
      var form = document.getElementById("quote-form");
      if (!form) return;
      var select = form.querySelector('select[name="interest"]');
      if (!select) return;
      e.preventDefault();
      select.value = card.getAttribute("data-interest");
      var success = form.querySelector(".form-success");
      if (success) success.classList.remove("active");
      var progress = form.querySelector(".progress");
      if (progress) progress.style.display = "";
      if (form._showStep) form._showStep(0);
      if (window.history && history.pushState) {
        history.pushState(null, "", "#quote-form");
      }
      select.focus({ preventScroll: true });
      form.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
    });
  });
})();
