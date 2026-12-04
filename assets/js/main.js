/* Binastre Technologies — site interactions */
(function () {
  "use strict";

  // Mobile navigation
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  // Active nav link
  var page = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav a[href]").forEach(function (a) {
    if (a.getAttribute("href") === page) a.classList.add("active");
  });

  // Header shadow + back-to-top
  var header = document.querySelector(".site-header");
  var toTop = document.querySelector(".to-top");
  function onScroll() {
    var y = window.scrollY;
    if (header) header.classList.toggle("scrolled", y > 10);
    if (toTop) toTop.classList.toggle("show", y > 500);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  if (toTop) toTop.addEventListener("click", function () { window.scrollTo({ top: 0 }); });

  // Reveal on scroll
  var items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add("in"); });
  }

  // Animated counters
  var counters = document.querySelectorAll("[data-count]");
  if (counters.length && "IntersectionObserver" in window) {
    var co = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var el = e.target, end = parseFloat(el.dataset.count), suffix = el.dataset.suffix || "";
        var start = null, dur = 1400;
        function step(ts) {
          if (!start) start = ts;
          var p = Math.min((ts - start) / dur, 1);
          var v = end * (1 - Math.pow(1 - p, 3));
          el.textContent = (end % 1 ? v.toFixed(2) : Math.round(v)) + suffix;
          if (p < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
        co.unobserve(el);
      });
    }, { threshold: 0.5 });
    counters.forEach(function (el) { co.observe(el); });
  }

  // Hosting: monthly / yearly billing toggle
  var billingBtns = document.querySelectorAll(".billing-toggle button");
  billingBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      billingBtns.forEach(function (b) { b.classList.remove("active"); });
      btn.classList.add("active");
      var mode = btn.dataset.billing;
      document.querySelectorAll("[data-monthly]").forEach(function (el) {
        el.textContent = el.dataset[mode];
      });
      document.querySelectorAll("[data-note-monthly]").forEach(function (el) {
        el.textContent = mode === "yearly" ? el.dataset.noteYearly : el.dataset.noteMonthly;
      });
    });
  });

  // Hosting: demo domain search
  var domainForm = document.querySelector(".domain-search");
  if (domainForm) {
    domainForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var input = domainForm.querySelector("input");
      var out = document.querySelector(".domain-result");
      var name = input.value.trim().toLowerCase().replace(/^https?:\/\//, "").replace(/\/.*$/, "");
      if (!/^[a-z0-9-]+(\.[a-z]{2,})*$/.test(name)) {
        out.textContent = "Please enter a valid domain name, e.g. mybusiness.com";
        return;
      }
      if (name.indexOf(".") === -1) name += ".com";
      out.innerHTML = "";
      var strong = document.createElement("strong");
      strong.textContent = name;
      out.append("Checking availability for ", strong, "… our team will confirm and reserve it for you. ");
      var link = document.createElement("a");
      link.href = "contact.html?subject=Domain%20registration%20" + encodeURIComponent(name);
      link.textContent = "Request this domain →";
      link.style.color = "#fff";
      link.style.textDecoration = "underline";
      out.append(link);
    });
  }

  // Contact form validation
  var form = document.querySelector("#contact-form");
  if (form) {
    var params = new URLSearchParams(location.search);
    var subj = form.querySelector("[name=subject]");
    if (params.get("subject") && subj) subj.value = params.get("subject");
    var svc = form.querySelector("[name=service]");
    if (params.get("service") && svc) svc.value = params.get("service");

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var ok = true;
      form.querySelectorAll("[required]").forEach(function (f) {
        var field = f.closest(".field");
        var valid = f.value.trim() !== "" && (f.type !== "email" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.value));
        field.classList.toggle("invalid", !valid);
        if (!valid) ok = false;
      });
      if (!ok) return;
      form.querySelector(".form-success").classList.add("show");
      form.reset();
      form.querySelector(".form-success").scrollIntoView({ block: "center" });
    });
    form.querySelectorAll("input, textarea, select").forEach(function (f) {
      f.addEventListener("input", function () { f.closest(".field").classList.remove("invalid"); });
    });
  }

  // Newsletter
  document.querySelectorAll(".newsletter").forEach(function (nl) {
    nl.addEventListener("submit", function (e) {
      e.preventDefault();
      var btn = nl.querySelector("button");
      btn.textContent = "✓";
      nl.querySelector("input").value = "";
      setTimeout(function () { btn.textContent = "Join"; }, 2500);
    });
  });

  // Footer year
  var yr = document.getElementById("year");
  if (yr) yr.textContent = new Date().getFullYear();
})();
