/* SteadySkies — noise mixer, breathing, guided meditations */
(function () {
  "use strict";
  var SS = window.SS;

  /* ---------- Mixer ---------- */
  var mixer = document.getElementById("mixer");
  if (!mixer) return;

  var CHANNELS = [
    { key: "cabin", type: "cabin", label: "Cabin hum", hint: "engine-like rumble" },
    { key: "brown", type: "brown", label: "Brown noise", hint: "deep & heavy, like distant surf" },
    { key: "pink", type: "pink", label: "Pink noise", hint: "balanced, like steady rain" },
    { key: "white", type: "white", label: "White noise", hint: "bright, masks chatter best" }
  ];

  mixer.innerHTML = CHANNELS.map(function (c) {
    return (
      '<div class="mix-row">' +
      '<label for="mx-' + c.key + '">' + c.label + '<br><span class="small muted" style="font-weight:400">' + c.hint + "</span></label>" +
      '<input type="range" id="mx-' + c.key + '" min="0" max="100" value="0" data-key="' + c.key + '" data-type="' + c.type + '" aria-label="' + c.label + ' volume">' +
      "</div>"
    );
  }).join("");

  var mixNote = document.getElementById("mix-note");

  mixer.addEventListener("input", function (e) {
    var slider = e.target.closest("input[type=range]");
    if (!slider) return;
    if (!SS.audio.available()) {
      mixNote.textContent = "Your browser doesn't support Web Audio — try a current Chrome, Safari, or Firefox.";
      return;
    }
    var key = slider.getAttribute("data-key");
    var type = slider.getAttribute("data-type");
    var v = (slider.value / 100) * 0.7;
    if (v <= 0.001) {
      SS.audio.stop(key);
    } else if (SS.audio.playing(key)) {
      SS.audio.setVolume(key, v);
    } else {
      SS.audio.start(key, type, v);
      mixNote.textContent = "Playing — synthesized live on your device.";
    }
  });

  document.getElementById("mix-stop").addEventListener("click", function () {
    SS.audio.stopAll();
    mixer.querySelectorAll("input[type=range]").forEach(function (s) { s.value = 0; });
    mixNote.textContent = "";
  });

  /* ---------- Breathing ---------- */
  SS.breathing.mount(document.getElementById("breath-mount"), { pattern: "coherent" });

  /* ---------- Meditations ---------- */
  var MEDS = [
    {
      key: "preflight", title: "Pre-flight settle", tag: "5 min · at the gate",
      lines: [
        [18, "Sit back. Feet flat on the floor. Let the chair take your full weight — you don't have to hold yourself up."],
        [20, "Breathe in through the nose for four… and out, slow, for eight. Again, at your own pace."],
        [20, "Look around the gate. Everyone here is doing something ordinary. Boarding passes, coffee, phone calls. This is a bus station with better windows."],
        [22, "Your aircraft is outside being walked around, checked, fuelled, loaded — the same choreography it gets before every single flight."],
        [20, "Notice what your body is doing. Shoulders up? Let them drop. Jaw tight? Unclench. You're allowed to be comfortable while alert."],
        [22, "If a worry arrives, you don't have to argue with it. Name it — 'there's the what-if' — and return to the exhale. The exhale is home base."],
        [20, "You have a plan for every phase of this flight. You've trained the skills. The only job right now is this breath."],
        [18, "One more slow round: in for four… out for eight. When you stand up to board, walk slowly. You're not escaping anything — you're going somewhere."]
      ]
    },
    {
      key: "turbulence", title: "Riding the bumps", tag: "6 min · when it's choppy",
      lines: [
        [16, "Belt on. Feet flat. Hands open on your thighs — not gripping. Grip tells your brain there's something to brace for. There isn't."],
        [20, "Feel the rhythm of the bumps. Not fighting them — feeling them. Like a boat on a wake, like a car on a gravel road. Texture, not trouble."],
        [22, "Breathe out longer than you breathe in. The bumps don't get a vote on your exhale. In for four… out for eight."],
        [22, "The wing outside is flexing exactly as designed — certified far past anything this sky can offer it. The crew up front is choosing a smoother altitude, like changing lanes."],
        [20, "Notice: the plane is still going forward, hundreds of miles an hour, on course, on schedule. Bumps are vertical noise on a horizontal journey."],
        [22, "If your stomach drops, let it. It's measuring change, not danger — a few feet, reported as a cliff. Thank it for its enthusiasm and breathe out, slow."],
        [20, "The crew has seen this a thousand times. Borrow their boredom. Somewhere ahead, the air is smooth, and you are headed exactly there."],
        [18, "Stay with the long exhale until the rhythm fades. It will. It always does. You're riding it — and riding it is winning."]
      ]
    },
    {
      key: "sleep", title: "Sleep at altitude", tag: "8 min · night flights",
      lines: [
        [20, "Seat back, blanket on, vent set to a faint breeze on your forehead. Cool face, warm body — the body's signal for sleep."],
        [22, "Let the engine hum become one long sound. Not noise — a sound the size of the sky, holding steady, holding you."],
        [24, "Breathe in for four… out for six… and let the out-breath get a little longer each round, like a tide going out."],
        [24, "Scan down your body slowly: forehead soft… jaw loose… shoulders heavy… arms heavy… hands open… stomach soft… legs heavy… feet resting."],
        [24, "Thoughts will drift past — tomorrow, the landing, the luggage. Let them be clouds out the window. You're not flying the plane tonight; two professionals are, in shifts of attention, so you don't have to."],
        [24, "Each small sound of the cabin is the machine doing its job: air whooshing, a chime, a galley clink. A workshop of quiet competence, all around you, all night."],
        [22, "There is nowhere to get to right now. The getting is being done for you at five hundred miles an hour. Your only task is to be carried."],
        [20, "Stay with the hum… the tide of the breath… heavy and held… and let the night pass beneath you."]
      ]
    }
  ];

  var medIdx = 0, medLine = -1, medTimer = null, medRunning = false;
  var tabs = document.getElementById("med-tabs");
  tabs.innerHTML = MEDS.map(function (m, i) {
    return '<button' + (i === 0 ? ' class="is-active"' : "") + ' data-med="' + i + '">' + m.title + "</button>";
  }).join("");

  var titleEl = document.getElementById("med-title");
  var timeEl = document.getElementById("med-time");
  var scriptEl = document.getElementById("med-script");
  var progEl = document.getElementById("med-progress");
  var toggleBtn = document.getElementById("med-toggle");

  function loadMed(i) {
    stopMed();
    medIdx = i;
    medLine = -1;
    var m = MEDS[i];
    titleEl.textContent = m.title;
    timeEl.textContent = m.tag;
    progEl.style.width = "0%";
    scriptEl.innerHTML = m.lines.map(function (l, j) {
      return '<p class="script-line" data-line="' + j + '">' + SS.esc(l[1]) + "</p>";
    }).join("");
    tabs.querySelectorAll("button").forEach(function (b, j) { b.classList.toggle("is-active", j === i); });
  }

  function stepMed() {
    var m = MEDS[medIdx];
    medLine++;
    if (medLine >= m.lines.length) {
      stopMed();
      progEl.style.width = "100%";
      SS.toast("Session complete. Carry the exhale with you.");
      return;
    }
    scriptEl.querySelectorAll(".script-line").forEach(function (el, j) {
      el.classList.toggle("is-now", j === medLine);
      el.classList.toggle("is-past", j < medLine);
    });
    var current = scriptEl.querySelector('[data-line="' + medLine + '"]');
    if (current && current.scrollIntoView) current.scrollIntoView({ behavior: "smooth", block: "nearest" });
    progEl.style.width = (medLine / m.lines.length) * 100 + "%";
    medTimer = setTimeout(stepMed, m.lines[medLine][0] * 1000);
  }

  function startMed() {
    medRunning = true;
    toggleBtn.textContent = "Pause";
    stepMed();
  }

  function stopMed() {
    medRunning = false;
    clearTimeout(medTimer);
    toggleBtn.textContent = medLine >= 0 ? "Resume" : "Begin";
  }

  toggleBtn.addEventListener("click", function () {
    if (medRunning) { medLine--; stopMed(); } else { startMed(); }
  });
  document.getElementById("med-reset").addEventListener("click", function () { loadMed(medIdx); });
  tabs.addEventListener("click", function (e) {
    var btn = e.target.closest("button[data-med]");
    if (btn) loadMed(+btn.getAttribute("data-med"));
  });

  loadMed(0);
  window.addEventListener("pagehide", function () { clearTimeout(medTimer); });
})();
