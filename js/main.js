/* SteadySkies — shared shell: header, footer, utilities. */
(function () {
  "use strict";

  var SS = (window.SS = window.SS || {});

  /* ---------- storage ---------- */
  SS.store = {
    get: function (key, fallback) {
      try {
        var raw = localStorage.getItem("steadyskies:" + key);
        return raw === null ? fallback : JSON.parse(raw);
      } catch (e) {
        return fallback;
      }
    },
    set: function (key, value) {
      try {
        localStorage.setItem("steadyskies:" + key, JSON.stringify(value));
      } catch (e) {
        /* private mode etc. — fail quietly */
      }
    }
  };

  /* ---------- toast ---------- */
  var toastEl, toastTimer;
  SS.toast = function (msg) {
    if (!toastEl) {
      toastEl = document.createElement("div");
      toastEl.className = "toast";
      toastEl.setAttribute("role", "status");
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = msg;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove("is-visible");
    }, 2800);
  };

  /* ---------- tiny helpers ---------- */
  SS.esc = function (s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };

  /* Seeded pseudo-random from a string — deterministic demo data. */
  SS.seeded = function (str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return function () {
      h ^= h << 13; h ^= h >>> 17; h ^= h << 5;
      return ((h >>> 0) % 10000) / 10000;
    };
  };

  /* ---------- shared shell ---------- */
  var LOGO_SVG =
    '<svg width="30" height="30" viewBox="0 0 32 32" fill="none" aria-hidden="true">' +
    '<circle cx="16" cy="16" r="15" fill="#2f6fb2"/>' +
    '<path d="M5.5 18.5c5-1.2 13.5-5.7 20-11-1.5 7-5 13.5-8.5 16l-3-4.2-5 2.2 1.8-3.6-5.3.6z" fill="#fff"/>' +
    "</svg>";

  var NAV = [
    { href: "quiz.html", label: "Fear Test", page: "quiz" },
    { href: "course.html", label: "21-Day Course", page: "course" },
    { href: "index.html#tools", label: "Toolkit", page: "_tools" },
    { href: "experts.html", label: "Experts", page: "experts" },
    { href: "community.html", label: "Community", page: "community" },
    { href: "panic-kit.html", label: "Panic Kit", page: "panic-kit", cta: true }
  ];

  var FOOTER_TOOLS = [
    ["flight-plan.html", "Flight Calm Plan"],
    ["turbulence.html", "Turbulence Forecast"],
    ["panic-kit.html", "In-Flight Panic Kit"],
    ["sounds.html", "Sounds &amp; Sensations"],
    ["relax.html", "Calm Sounds &amp; Meditation"]
  ];
  var FOOTER_LEARN = [
    ["quiz.html", "Fear-Type Test"],
    ["course.html", "21-Day Course"],
    ["exposure.html", "Exposure &amp; VR Training"],
    ["experts.html", "Pilot &amp; Therapist Q&amp;A"],
    ["community.html", "Community"]
  ];

  function renderHeader() {
    var page = document.body.getAttribute("data-page") || "";
    var header = document.createElement("header");
    header.className = "site-header";
    var links = NAV.map(function (item) {
      var current = item.page === page ? ' aria-current="page"' : "";
      var cls = item.cta ? ' class="nav-cta"' : "";
      return "<a href=\"" + item.href + "\"" + cls + current + ">" + item.label + "</a>";
    }).join("");
    header.innerHTML =
      '<div class="container site-header__inner">' +
      '<a class="logo" href="index.html">' + LOGO_SVG + "<span>SteadySkies</span></a>" +
      '<button class="nav-toggle" aria-expanded="false" aria-controls="site-nav" aria-label="Menu">' +
      '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>' +
      "</button>" +
      '<nav class="site-nav" id="site-nav" aria-label="Main">' + links + "</nav>" +
      "</div>";
    document.body.insertBefore(header, document.body.firstChild);

    var toggle = header.querySelector(".nav-toggle");
    var nav = header.querySelector(".site-nav");
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    /* Skip link */
    var skip = document.createElement("a");
    skip.className = "skip-link";
    skip.href = "#main";
    skip.textContent = "Skip to content";
    document.body.insertBefore(skip, document.body.firstChild);
  }

  function linkList(items) {
    return items
      .map(function (it) { return '<li><a href="' + it[0] + '">' + it[1] + "</a></li>"; })
      .join("");
  }

  function renderFooter() {
    var footer = document.createElement("footer");
    footer.className = "site-footer";
    footer.innerHTML =
      '<div class="container">' +
      '<div class="footer-grid">' +
      "<div>" +
      '<a class="logo" href="index.html" style="color:#fff">' + LOGO_SVG + "<span>SteadySkies</span></a>" +
      '<p style="margin-top:1rem;max-width:34ch">Practical, evidence-informed tools that help nervous flyers board, fly, and land feeling in control.</p>' +
      "</div>" +
      "<div><h4>In-flight tools</h4><ul>" + linkList(FOOTER_TOOLS) + "</ul></div>" +
      "<div><h4>Learn &amp; train</h4><ul>" + linkList(FOOTER_LEARN) + "</ul></div>" +
      "<div><h4>SteadySkies</h4><ul>" +
      '<li><a href="index.html#how">How it works</a></li>' +
      '<li><a href="index.html#faq">FAQ</a></li>' +
      '<li><a href="mailto:hello@steadyskies.app">hello@steadyskies.app</a></li>' +
      "</ul></div>" +
      "</div>" +
      '<div class="footer-bottom">' +
      "<p>SteadySkies is an educational self-help tool, not medical care. It does not replace diagnosis or treatment by a licensed clinician. " +
      "If anxiety is severely affecting your life, please reach out to a mental-health professional.</p>" +
      "<p>&copy; " + new Date().getFullYear() + " SteadySkies. Made with calm. All aviation explanations reviewed for accuracy; turbulence outlooks are illustrative.</p>" +
      "</div></div>";
    document.body.appendChild(footer);
  }

  /* ---------- service worker (offline support) ---------- */
  function registerSW() {
    if (!("serviceWorker" in navigator)) return;
    if (location.protocol !== "https:" && location.hostname !== "localhost" && location.hostname !== "127.0.0.1") return;
    navigator.serviceWorker.register("sw.js").then(function (reg) {
      SS.swReady = true;
      document.dispatchEvent(new CustomEvent("ss:sw-ready"));
    }).catch(function () { /* offline mode unavailable — fine */ });
  }

  document.addEventListener("DOMContentLoaded", function () {
    renderHeader();
    renderFooter();
    registerSW();
  });
})();
