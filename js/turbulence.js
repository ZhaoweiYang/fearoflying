/* SteadySkies — illustrative turbulence outlook (deterministic demo model) */
(function () {
  "use strict";
  var SS = window.SS;

  var form = document.getElementById("tb-form");
  if (!form) return;

  var MONTHS = ["January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"];
  var monthSel = document.getElementById("tb-month");
  var now = new Date();
  monthSel.innerHTML = MONTHS.map(function (m, i) {
    return '<option value="' + i + '"' + (i === now.getMonth() ? " selected" : "") + ">" + m + "</option>";
  }).join("");

  var LEVELS = [
    { key: "calm", label: "Mostly smooth", cls: "tb-calm", note: "glassy to faint ripples" },
    { key: "light", label: "Light chop", cls: "tb-light", note: "wavelets — drinks wobble, nothing more" },
    { key: "lmod", label: "Light–moderate", cls: "tb-lmod", note: "seatbelt-sign weather; feels bigger than it is" },
    { key: "mod", label: "Moderate patches", cls: "tb-mod", note: "occasional firm bumps; crew may pause service" }
  ];

  // Months with more active jet streams / convection get a slight bias.
  var SEASON_BIAS = [0.18, 0.16, 0.12, 0.08, 0.06, 0.1, 0.12, 0.1, 0.06, 0.08, 0.12, 0.16];

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var from = document.getElementById("tb-from").value.trim();
    var to = document.getElementById("tb-to").value.trim();
    var month = +monthSel.value;
    if (!from || !to) return;

    var rand = SS.seeded((from + "|" + to + "|" + month).toLowerCase());
    var bias = SEASON_BIAS[month];

    var segments = ["Climb", "Early cruise", "Mid cruise", "Late cruise", "Descent"].map(function (name, i) {
      var r = rand() + bias + (i === 0 || i === 4 ? 0.08 : 0); // climb/descent slightly bumpier (low-level air)
      var level;
      if (r < 0.45) level = LEVELS[0];
      else if (r < 0.78) level = LEVELS[1];
      else if (r < 0.95) level = LEVELS[2];
      else level = LEVELS[3];
      return { name: name, level: level };
    });

    var worst = segments.reduce(function (a, s) {
      return LEVELS.indexOf(s.level) > LEVELS.indexOf(a.level) ? s : a;
    }, segments[0]);

    var beltPct = Math.min(92, Math.round(25 + bias * 220 + rand() * 30));

    var headline;
    if (worst.level.key === "calm") headline = "A boring ride, in the best way";
    else if (worst.level.key === "light") headline = "A few wobbles, nothing your coffee can't survive";
    else if (worst.level.key === "lmod") headline = "Expect the seatbelt sign — and expect to be fine";
    else headline = "A bumpier season on this route — uncomfortable ≠ unsafe";

    var out = document.getElementById("tb-output");
    out.classList.remove("hidden");
    out.innerHTML =
      '<div class="card" style="padding:2rem">' +
      '<span class="pill pill--amber" style="margin-bottom:0.8rem">Illustrative outlook · ' + SS.esc(MONTHS[+monthSel.value]) + "</span>" +
      "<h2>" + SS.esc(from) + " → " + SS.esc(to) + "</h2>" +
      '<p class="lede" style="margin-bottom:1.6rem">' + headline + ".</p>" +
      '<div class="route-bar" role="img" aria-label="Route bumpiness by phase">' +
      segments.map(function (s) { return '<div class="' + s.level.cls + '" title="' + SS.esc(s.name + ": " + s.level.label) + '">' + SS.esc(s.name) + "</div>"; }).join("") +
      "</div>" +
      '<div class="legend" style="margin-top:0.9rem">' +
      LEVELS.map(function (l) { return "<span><i class=\"" + l.cls + "\"></i>" + l.label + "</span>"; }).join("") +
      "</div>" +
      '<hr class="divider">' +
      '<div class="grid grid--3">' +
      '<div><div class="stat__num" style="color:var(--ink)">' + beltPct + "%</div><div class=\"small muted\">chance the seatbelt sign comes on at some point (it usually does — that's normal ops)</div></div>" +
      '<div><div class="stat__num" style="color:var(--ink)">' + SS.esc(worst.level.label) + '</div><div class="small muted">worst patch you should plan for: ' + SS.esc(worst.level.note) + "</div></div>" +
      '<div><div class="stat__num" style="color:var(--ink)">0</div><div class="small muted">modern jets brought down by turbulence alone — in any month, on any route</div></div>' +
      "</div>" +
      '<div class="callout callout--info" style="margin-top:1.6rem"><strong>How to read this:</strong> bumps live in patches, not whole flights. ' +
      "Pilots get ride reports from every aircraft ahead of yours and will change altitude to dodge the worst of it. " +
      'Your move: belt stays loosely on whenever seated, and the bumps become weather — like rain on a car roof.</div>' +
      "</div>";
    out.scrollIntoView({ behavior: "smooth", block: "start" });
  });
})();
