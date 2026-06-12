/* SteadySkies — panic kit flow */
(function () {
  "use strict";
  var SS = window.SS;

  var sos = document.getElementById("sos");
  if (!sos) return;

  var home = document.getElementById("sos-home");
  var steps = [1, 2, 3, 4].map(function (n) { return document.getElementById("sos-step-" + n); });
  var breath;

  function show(n) {
    home.classList.toggle("hidden", n !== 0);
    steps.forEach(function (el, i) {
      el.classList.toggle("is-active", i + 1 === n);
    });
    sos.scrollIntoView({ behavior: "smooth", block: "start" });
    if (n === 1 && !breath) {
      breath = SS.breathing.mount(document.getElementById("sos-breath"), { pattern: "478" });
      breath.start();
    } else if (n === 1 && breath) {
      breath.start();
    } else if (breath && n !== 1) {
      breath.stop();
    }
  }

  document.getElementById("sos-start").addEventListener("click", function () { show(1); });
  sos.querySelectorAll("[data-next]").forEach(function (btn) {
    btn.addEventListener("click", function () { show(+btn.getAttribute("data-next")); });
  });
  document.getElementById("sos-done").addEventListener("click", function () {
    show(0);
    SS.toast("Well ridden. The wave passed — and you steered.");
  });
  document.getElementById("sos-again").addEventListener("click", function () { show(1); });

  /* Offline badge */
  var badge = document.getElementById("offline-badge");
  var badgeText = document.getElementById("offline-badge-text");
  function setReady() {
    badge.setAttribute("data-state", "ready");
    badgeText.textContent = "Saved on this device — works in airplane mode";
  }
  if (navigator.serviceWorker && navigator.serviceWorker.controller) {
    setReady();
  } else {
    document.addEventListener("ss:sw-ready", function () {
      setTimeout(setReady, 600);
    });
    setTimeout(function () {
      if (badge.getAttribute("data-state") === "pending") {
        badgeText.textContent = "Open once on Wi-Fi to save for offline use";
      }
    }, 3000);
  }
})();
