/* SteadySkies — fear-type test */
(function () {
  "use strict";
  var SS = window.SS;

  var QUESTIONS = [
    { t: "control", q: "Not being able to see the pilots, the instruments, or what's happening up front makes flying much harder for me." },
    { t: "danger", q: "During turbulence, my first thought is that something is wrong with the plane." },
    { t: "confine", q: "The moment the cabin door closes, knowing I can't get out is the worst part." },
    { t: "panic", q: "I'm less afraid of the plane than of having a panic attack on board." },
    { t: "control", q: "I'd feel noticeably calmer if I were the one flying — or could at least hear the pilots talking." },
    { t: "danger", q: "I replay news stories about air accidents before I fly." },
    { t: "confine", q: "Crowded rows, small seats, and people in the aisle make my anxiety spike, even on smooth flights." },
    { t: "panic", q: "I worry about embarrassing myself — crying, shaking, or needing help — in front of other passengers." },
    { t: "control", q: "Every unexplained noise or change in engine sound demands my full attention until I understand it." },
    { t: "danger", q: "Statistics don't reassure me; I keep thinking 'someone has to be the unlucky one'." },
    { t: "confine", q: "Long-haul scares me more than short flights mainly because of the hours of being shut in." },
    { t: "panic", q: "Once my heart starts racing on a plane, I'm convinced it will spiral out of control." }
  ];

  var LIKERT = ["Not me at all", "A little", "Somewhat", "Mostly me", "Exactly me"];

  var TYPES = {
    control: {
      name: "The Control Seeker",
      pill: "pill",
      headline: "Your fear is really about trust — handing your safety to strangers behind a locked door.",
      summary: "Control Seekers are often capable, responsible people; flying is hard precisely because you're good at being in charge. The fix isn't getting control back — it's getting information. When you know what the crew is doing and why, your brain re-files flying from 'helpless' to 'chauffeured'.",
      plan: [
        "Read the Pilot Q&A — especially 'what do pilots actually do all flight?'",
        "Learn the script of a normal flight with the Sounds & Sensations explainer, so nothing surprises you.",
        "Generate a Flight Calm Plan before each trip: knowing the sequence is your version of sitting in the cockpit.",
        "Use the 21-day course week 1 (how flying works) before week 2 (calming skills)."
      ],
      links: [["experts.html", "Pilot Q&A"], ["sounds.html", "Sound explainer"], ["flight-plan.html", "Flight Calm Plan"]]
    },
    danger: {
      name: "The Safety Worrier",
      pill: "pill--amber",
      headline: "Your brain has filed flying under 'dangerous' — and keeps showing you the evidence file.",
      summary: "Safety Worriers overestimate risk because vivid stories (news, movies) outweigh dull statistics in human memory. The work is retraining your gut, not your logic: repeated, calm exposure to facts about turbulence, maintenance, and redundancy until the alarm stops firing.",
      plan: [
        "Start with the Turbulence Explainer — it dismantles the single biggest false alarm.",
        "Do the 21-day course in order; week 1 is built for you.",
        "Before each flight, run the Turbulence Outlook so bumps are expected, not interpreted.",
        "Use the Panic Kit 'reframe cards' the moment catastrophic thoughts start."
      ],
      links: [["turbulence.html", "Turbulence explainer"], ["course.html", "21-day course"], ["panic-kit.html", "Panic Kit"]]
    },
    confine: {
      name: "The Space Keeper",
      pill: "pill--teal",
      headline: "For you it's less about the flying and more about the closed door — confinement is the trigger.",
      summary: "Space Keepers experience a claustrophobic alarm: it's the 'can't leave' feeling, not altitude, that spikes you. Good news — this responds extremely well to graded exposure plus body-based calming, because the threat is a feeling you can train, not an external event.",
      plan: [
        "Climb the Exposure Ladder — it's designed around the trapped feeling, in safe doses.",
        "Practise the breathing pacer daily so 'slow exhale' is automatic before you board.",
        "Choose seats with the Flight Calm Plan tips (aisle, front cabin, early boarding or last boarding).",
        "Keep the Panic Kit's grounding exercise one tap away in flight."
      ],
      links: [["exposure.html", "Exposure ladder"], ["relax.html", "Breathing pacer"], ["panic-kit.html", "Panic Kit"]]
    },
    panic: {
      name: "The Alarm Watcher",
      pill: "pill--rose",
      headline: "You're not afraid of the plane — you're afraid of your own alarm system going off at 36,000 ft.",
      summary: "Alarm Watchers fear fear itself: the racing heart, the dizziness, the 'what if I lose it up here'. The breakthrough is learning that panic is a wave with a ceiling — uncomfortable, never dangerous, always temporary. Once the fear of the symptoms drops, the symptoms quiet down.",
      plan: [
        "Read the therapist answers on what a panic attack can and cannot do to you.",
        "Train the 4-7-8 breath daily for two weeks — it's your in-seat circuit breaker.",
        "Use the Panic Kit's guided flow at the first wobble, not the peak.",
        "Tell one crew member you're a nervous flyer; removing the 'hide it' job removes half the load."
      ],
      links: [["experts.html", "Therapist Q&A"], ["relax.html", "Breathing trainer"], ["panic-kit.html", "Panic Kit"]]
    }
  };

  var form = document.getElementById("quiz-form");
  if (!form) return;

  /* Render questions */
  form.innerHTML = QUESTIONS.map(function (item, i) {
    var opts = LIKERT.map(function (label, v) {
      var id = "q" + i + "v" + v;
      return (
        '<input type="radio" name="q' + i + '" id="' + id + '" value="' + v + '">' +
        '<label for="' + id + '">' + label + "</label>"
      );
    }).join("");
    return (
      '<fieldset class="card" style="margin-bottom:1rem;border-width:1.5px">' +
      '<legend class="small muted" style="padding:0 0.4rem">Question ' + (i + 1) + " of " + QUESTIONS.length + "</legend>" +
      '<p style="font-weight:650;margin:0.2rem 0 0.9rem">' + SS.esc(item.q) + "</p>" +
      '<div class="likert">' + opts + "</div>" +
      "</fieldset>"
    );
  }).join("");

  var progress = document.getElementById("quiz-progress");
  var progressLabel = document.getElementById("quiz-progress-label");

  function answered() {
    var n = 0;
    for (var i = 0; i < QUESTIONS.length; i++) {
      if (form.querySelector('input[name="q' + i + '"]:checked')) n++;
    }
    return n;
  }

  form.addEventListener("change", function () {
    var n = answered();
    progress.style.width = (n / QUESTIONS.length) * 100 + "%";
    progressLabel.textContent = n + " of " + QUESTIONS.length + " answered";
    document.getElementById("quiz-warning").textContent = "";
  });

  document.getElementById("quiz-submit").addEventListener("click", function (e) {
    e.preventDefault();
    if (answered() < QUESTIONS.length) {
      document.getElementById("quiz-warning").textContent =
        "Answer the remaining " + (QUESTIONS.length - answered()) + " question(s) first — every one matters.";
      return;
    }

    var scores = { control: 0, danger: 0, confine: 0, panic: 0 };
    QUESTIONS.forEach(function (item, i) {
      var v = +form.querySelector('input[name="q' + i + '"]:checked').value;
      scores[item.t] += v;
    });
    // 3 questions × max 4 points = 12 per type
    var result = {
      scores: scores,
      taken: new Date().toISOString(),
      primary: null,
      secondary: null,
      intensity: 0
    };
    var ranked = Object.keys(scores).sort(function (a, b) { return scores[b] - scores[a]; });
    result.primary = ranked[0];
    result.secondary = scores[ranked[1]] >= 6 ? ranked[1] : null;
    var total = scores.control + scores.danger + scores.confine + scores.panic;
    result.intensity = Math.round((total / 48) * 100);

    SS.store.set("quizResult", result);
    renderReport(result);
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  function bar(type, score) {
    var pct = Math.round((score / 12) * 100);
    return (
      '<div class="score-row">' +
      '<div class="score-row__head"><span>' + TYPES[type].name + "</span><span>" + pct + "%</span></div>" +
      '<div class="progress"><span style="width:' + pct + '%"></span></div>' +
      "</div>"
    );
  }

  function renderReport(result) {
    var t = TYPES[result.primary];
    document.getElementById("quiz-area").classList.add("hidden");
    var area = document.getElementById("report-area");
    area.classList.remove("hidden");

    document.getElementById("report-title").textContent = t.name;
    document.getElementById("report-headline").textContent = t.headline;

    var ranked = Object.keys(result.scores).sort(function (a, b) { return result.scores[b] - result.scores[a]; });
    document.getElementById("report-scores").innerHTML = ranked.map(function (k) { return bar(k, result.scores[k]); }).join("");

    var summary = "<p><strong>Overall intensity: " + result.intensity + "%.</strong> " + SS.esc(t.summary) + "</p>";
    if (result.secondary) {
      summary += "<p>You also scored high as <strong>" + TYPES[result.secondary].name + "</strong> — mix in that plan's first step too.</p>";
    }
    document.getElementById("report-summary").innerHTML = summary;

    document.getElementById("report-plan").innerHTML = t.plan.map(function (s) { return "<li>" + SS.esc(s) + "</li>"; }).join("");
    document.getElementById("report-links").innerHTML = t.links.map(function (l) {
      return '<a class="btn btn--soft" href="' + l[0] + '">' + l[1] + "</a>";
    }).join("");
  }

  document.getElementById("report-retake").addEventListener("click", function () {
    document.getElementById("report-area").classList.add("hidden");
    document.getElementById("quiz-area").classList.remove("hidden");
    form.reset();
    progress.style.width = "0%";
    progressLabel.textContent = "0 of " + QUESTIONS.length + " answered";
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  document.getElementById("report-copy").addEventListener("click", function () {
    var r = SS.store.get("quizResult");
    if (!r) return;
    var t = TYPES[r.primary];
    var text = "My SteadySkies fear-type: " + t.name + " (intensity " + r.intensity + "%). " + t.headline;
    (navigator.clipboard ? navigator.clipboard.writeText(text) : Promise.reject()).then(
      function () { SS.toast("Report copied to clipboard"); },
      function () { SS.toast("Couldn't copy automatically — select and copy the title above."); }
    );
  });

  /* Returning visitor with a saved result */
  var saved = SS.store.get("quizResult");
  if (saved && saved.primary) {
    var note = document.createElement("div");
    note.className = "callout callout--good";
    note.style.marginBottom = "1.5rem";
    note.innerHTML = "You took this test before — your type was <strong>" + TYPES[saved.primary].name +
      '</strong>. <a href="#" id="show-saved">See that report again</a> or retake it below.';
    document.getElementById("quiz-area").insertBefore(note, document.getElementById("quiz-area").firstChild);
    note.querySelector("#show-saved").addEventListener("click", function (e) {
      e.preventDefault();
      renderReport(saved);
    });
  }
})();
