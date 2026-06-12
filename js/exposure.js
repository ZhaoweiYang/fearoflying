/* SteadySkies — exposure ladder + cabin simulator */
(function () {
  "use strict";
  var SS = window.SS;

  /* ---------- Cabin simulator ---------- */
  var simToggle = document.getElementById("sim-toggle");
  if (!simToggle) return;

  var simVol = document.getElementById("sim-vol");
  var simNote = document.getElementById("sim-note");
  var simOn = false;

  function vol() { return (simVol.value / 100) * 0.8; }

  simToggle.addEventListener("click", function () {
    if (!SS.audio.available()) {
      simNote.textContent = "Your browser doesn't support Web Audio — try a current Chrome, Safari, or Firefox.";
      return;
    }
    simOn = !simOn;
    if (simOn) {
      SS.audio.start("cabin", "cabin", vol());
      var level = +document.querySelector('input[name="sim-turb"]:checked').value;
      SS.audio.setTurbulence(level);
      simToggle.textContent = "Stop the cabin";
      simToggle.classList.remove("btn--primary");
      simToggle.classList.add("btn--ghost");
      simNote.textContent = "You're at cruise. Long exhales: in 4, out 8. Notice the hum is steady — that's the engines at their happiest setting.";
    } else {
      SS.audio.stopAll();
      simToggle.textContent = "Start the cabin";
      simToggle.classList.add("btn--primary");
      simToggle.classList.remove("btn--ghost");
      simNote.textContent = "";
    }
  });

  simVol.addEventListener("input", function () {
    if (simOn) SS.audio.setVolume("cabin", vol());
  });

  document.querySelectorAll('input[name="sim-turb"]').forEach(function (r) {
    r.addEventListener("change", function () {
      if (simOn) {
        SS.audio.setTurbulence(+r.value);
        var msgs = [
          "Smooth air. This is most of most flights.",
          "Tiny ripples — texture in the air, like a boat wake. The aircraft doesn't notice.",
          "Light chop. Drinks wobble; the wing flexes exactly as designed. Keep the exhale long.",
          "Seatbelt-sign day. Feels big, measures small. Belt on = the entire real risk handled. Breathe — you're training for exactly this."
        ];
        simNote.textContent = msgs[+r.value];
      }
    });
  });

  /* ---------- Ladder ---------- */
  var RUNGS = [
    { title: "Read the script of a flight", desc: "Read the full Sounds & Sensations guide, gate to landing. Just reading. That's the rung.", link: ["sounds.html", "Open the guide"] },
    { title: "Watch a takeoff video", desc: "Any cockpit or cabin takeoff video online, watched twice: once to feel it, once to narrate it ('thrust set… rotation… gear up… thrust reduction')." },
    { title: "Cabin hum, 5 minutes, smooth", desc: "Cabin simulator above, turbulence off, eyes closed, slow breathing the whole time." },
    { title: "Cabin hum + ripples, 10 minutes", desc: "Add turbulence level 1–2. When the wobble lands, exhale long and narrate: 'texture, not trouble.'" },
    { title: "Seatbelt-sign day, 10 minutes", desc: "Turbulence level 3 in the simulator while keeping your breath slower than the bumps. This is the rep that counts double." },
    { title: "Visit an airport with no ticket", desc: "Coffee in the terminal, watch departures for 30 minutes. Note how routine the whole machine is — flights leaving like buses." },
    { title: "Full dress rehearsal", desc: "Cabin audio on, eyes closed, walk through your entire Flight Calm Plan from door-close to landing, including the thrust-reduction dip.", link: ["flight-plan.html", "Open my plan"] },
    { title: "Book the flight", desc: "Short route, morning departure, over-wing seat. Booking with a plan is exposure — notice the spike, ride it down before you close the laptop." },
    { title: "Fly it with your kit", desc: "Panic Kit preloaded, plan printed, audio queued. Your only job in flight: run the protocol. Comfort is optional; completing is the win.", link: ["panic-kit.html", "Preload the kit"] },
    { title: "Fly again within 8 weeks", desc: "The consolidation flight — the one that tells your brain flight #9 wasn't a fluke. This is the rung where most people report 'it finally felt boring.'" }
  ];

  var ladder = document.getElementById("ladder");
  var doneRungs = SS.store.get("ladderDone", []);
  var sudsLog = SS.store.get("sudsLog", []);

  function renderLadder() {
    ladder.innerHTML = RUNGS.map(function (r, i) {
      var isDone = doneRungs.indexOf(i) !== -1;
      var link = r.link ? ' <a class="btn btn--sm btn--soft" href="' + r.link[0] + '">' + SS.esc(r.link[1]) + "</a>" : "";
      return (
        '<article class="card rung' + (isDone ? " is-done" : "") + '">' +
        '<div class="rung__level">' + (isDone ? "✓" : i + 1) + "</div>" +
        '<div style="flex:1">' +
        "<h3 style=\"margin-bottom:0.3rem\">" + SS.esc(r.title) + "</h3>" +
        '<p class="small" style="color:var(--ink-soft)">' + SS.esc(r.desc) + link + "</p>" +
        (isDone
          ? '<button class="btn btn--sm btn--ghost" data-undo="' + i + '">Unmark</button>'
          : '<div style="display:flex;gap:0.6rem;flex-wrap:wrap;align-items:center">' +
            '<label class="small muted">Anxiety before <input type="number" min="0" max="10" value="6" style="width:64px" data-before="' + i + '"></label>' +
            '<label class="small muted">after <input type="number" min="0" max="10" value="3" style="width:64px" data-after="' + i + '"></label>' +
            '<button class="btn btn--sm btn--primary" data-done="' + i + '">Log this rung</button>' +
            "</div>") +
        "</div></article>"
      );
    }).join("");
    document.getElementById("ladder-progress").textContent = doneRungs.length + " of " + RUNGS.length + " rungs climbed";
    renderLog();
  }

  function renderLog() {
    var el = document.getElementById("suds-log");
    var empty = document.getElementById("suds-empty");
    if (!sudsLog.length) { empty.classList.remove("hidden"); el.innerHTML = ""; return; }
    empty.classList.add("hidden");
    el.innerHTML =
      '<table class="clean"><thead><tr><th>Rung</th><th>Before</th><th>After</th><th>Drop</th><th>When</th></tr></thead><tbody>' +
      sudsLog.slice().reverse().map(function (s) {
        var drop = s.before - s.after;
        return "<tr><td>" + SS.esc(RUNGS[s.rung] ? RUNGS[s.rung].title : "Rung " + (s.rung + 1)) + "</td><td>" + s.before + "</td><td>" + s.after + "</td><td>" +
          (drop > 0 ? '<span class="pill pill--green">−' + drop + "</span>" : '<span class="pill pill--outline">' + (drop === 0 ? "±0" : "+" + (-drop)) + "</span>") +
          "</td><td class=\"muted\">" + new Date(s.at).toLocaleDateString("en-US", { month: "short", day: "numeric" }) + "</td></tr>";
      }).join("") +
      "</tbody></table>";
  }

  ladder.addEventListener("click", function (e) {
    var doneBtn = e.target.closest("[data-done]");
    var undoBtn = e.target.closest("[data-undo]");
    if (doneBtn) {
      var i = +doneBtn.getAttribute("data-done");
      var before = +ladder.querySelector('[data-before="' + i + '"]').value || 0;
      var after = +ladder.querySelector('[data-after="' + i + '"]').value || 0;
      sudsLog.push({ rung: i, before: Math.min(10, before), after: Math.min(10, after), at: new Date().toISOString() });
      doneRungs.push(i);
      SS.store.set("sudsLog", sudsLog);
      SS.store.set("ladderDone", doneRungs);
      var drop = before - after;
      SS.toast(drop > 0 ? "Logged. The wave dropped " + drop + " points — that drop is the treatment working." : "Logged. Stay on this rung next time until the number falls — it will.");
      renderLadder();
    } else if (undoBtn) {
      var j = +undoBtn.getAttribute("data-undo");
      doneRungs = doneRungs.filter(function (x) { return x !== j; });
      SS.store.set("ladderDone", doneRungs);
      renderLadder();
    }
  });

  document.getElementById("vr-waitlist").addEventListener("click", function () {
    SS.store.set("vrWaitlist", true);
    document.getElementById("vr-note").textContent = "You're on the list — we'll announce it here and in the newsletter.";
    SS.toast("Added to the VR waitlist");
  });
  if (SS.store.get("vrWaitlist")) {
    document.getElementById("vr-note").textContent = "You're on the list.";
  }

  renderLadder();
})();
