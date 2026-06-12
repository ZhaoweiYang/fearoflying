/* SteadySkies — 21-day course */
(function () {
  "use strict";
  var SS = window.SS;

  var WEEKS = [
    { title: "Week 1 · Understand", blurb: "Replace the unknown with the known. An informed brain raises fewer alarms." },
    { title: "Week 2 · Train", blurb: "Calm is a motor skill. This week you build it — on the ground, where it's easy." },
    { title: "Week 3 · Fly", blurb: "Assemble everything into a plan for a real flight — booked or future." }
  ];

  var DAYS = [
    // ---- Week 1: Understand ----
    { w: 0, title: "Name your fear precisely", min: 10,
      body: "\"I'm afraid of flying\" is too vague to treat. Today you get specific: afraid of crashing? Of being trapped? Of panicking? Of handing over control? Precision is the first dose of relief — a named fear is a smaller fear.",
      ex: "Take the fear-type test, read your report, and write one sentence: \"My fear is mostly about ___.\"", link: ["quiz.html", "Take the test"] },
    { w: 0, title: "How a wing actually works", min: 12,
      body: "Lift isn't magic or luck — it's physics that works every time air moves over a wing. A wing doesn't 'hold the plane up' the way a shelf holds a book; the plane rides on air the way a boat rides water. Air is a substance, not emptiness.",
      ex: "Out a car window or in a sink of water, feel how a tilted flat hand gets pushed up as it moves. That's lift. Your plane's wing does this with 500 km/h of airflow — continuously, automatically, without effort." },
    { w: 0, title: "Who's flying you", min: 12,
      body: "Two pilots, each with thousands of hours, simulator-tested every six months on engine failures and emergencies most will never see in a career. Plus an autopilot, air traffic control watching the whole route, and dispatchers tracking the flight from the ground. You're not trusting one stranger — you're trusting an overlapping system of professionals checking each other.",
      ex: "Read three answers in the Pilot Q&A, starting with \"What do pilots do during a flight?\"", link: ["experts.html", "Pilot Q&A"] },
    { w: 0, title: "The script of a normal flight", min: 15,
      body: "Almost every scary moment on a plane is scheduled: the thrust reduction 'drop', the gear thunk, the descent hush. Today you learn the script, so next flight your brain says 'right on time' instead of 'what was that?'",
      ex: "Read the Sounds & Sensations guide from gate to landing — the whole flight, in order.", link: ["sounds.html", "Read the script"] },
    { w: 0, title: "Turbulence, retired", min: 15,
      body: "The single biggest fear-fuel, dismantled: bumps are texture, the wing is certified far past anything you'll feel, and the real (small) risk is fully solved by your seatbelt. Today is the day turbulence becomes weather instead of danger.",
      ex: "Read the Calm Explainer, then explain turbulence out loud to someone (or your mirror) in three sentences. Teaching it locks it in.", link: ["turbulence.html", "Calm Explainer"] },
    { w: 0, title: "Why flying keeps getting safer", min: 10,
      body: "Aviation's superpower is institutional learning: every incident anywhere becomes mandatory lessons everywhere. Redundancy is the design language — two engines where one suffices, multiple hydraulic systems, backup instruments for the backups. Commercial flying's safety record improved roughly tenfold over recent decades while traffic multiplied.",
      ex: "Write down the three facts from this week that landed hardest for you. That card is your week-1 trophy." },
    { w: 0, title: "Week 1 review: your fear, re-examined", min: 10,
      body: "Revisit day 1's sentence. Knowing what you know now — about wings, crews, scripts, turbulence — re-rate the believability of your scariest thought from 0–100%. Most people see it drop. Not to zero, and it doesn't need to. Calm isn't certainty; it's proportion.",
      ex: "Re-rate your scary thought. Then rest — week 2 is the fun one." },

    // ---- Week 2: Train ----
    { w: 1, title: "The physiology of panic (it's a smoke alarm)", min: 12,
      body: "Racing heart, tight chest, dizzy head: adrenaline, released by an alarm system that can't tell a real fire from burnt toast. Panic is uncomfortable, self-limiting, and incapable of harming you. The wave rises, peaks in minutes, and falls — every single time.",
      ex: "Read the therapist's answer on what panic can and can't do. Write down: \"It's a wave. It has a ceiling. It always passes.\"", link: ["experts.html", "Therapist Q&A"] },
    { w: 1, title: "The long exhale: your circuit breaker", min: 10,
      body: "Your exhale is wired to the calming branch of your nervous system. Breathe in 4, out 8, and your heart rate has to follow — physiology, not willpower. Today you start making it automatic, because a skill you only practise during emergencies isn't a skill yet.",
      ex: "Two rounds of 4-7-8 breathing with the pacer: morning and night, 3 minutes each.", link: ["relax.html", "Open the pacer"] },
    { w: 1, title: "Grounding: come back to the room", min: 10,
      body: "Anxiety lives in imagined futures; senses only work in the present. The 5-4-3-2-1 technique (5 things you see, 4 touch, 3 hear, 2 smell, 1 taste) is a portable, invisible reset you can run from any seat — including 23F.",
      ex: "Run 5-4-3-2-1 twice today in ordinary places: at your desk, on a bus, in a queue. Boring practice = available under pressure." },
    { w: 1, title: "Thought-catching: cross-examine the alarm", min: 15,
      body: "Anxious thoughts pose as facts: \"that noise means something's wrong.\" Today you learn the CBT move: catch the thought, ask 'what's the evidence? what's the boring explanation?', and answer with what you learned in week 1. You're not suppressing thoughts — you're cross-examining them.",
      ex: "Write your top 3 scary thoughts and, next to each, the boring explanation. Keep the card; it boards with you." },
    { w: 1, title: "First exposure rungs", min: 15,
      body: "Avoidance teaches your brain that planes are dangerous; exposure teaches it the truth. Today you start the ladder at rungs that cost nothing: takeoff videos, cabin sounds. The rule: stay in each step until the anxiety drops by half. That drop IS the treatment.",
      ex: "Complete rungs 1–2 of the exposure ladder, rating your anxiety before and after.", link: ["exposure.html", "Exposure ladder"] },
    { w: 1, title: "Ride the simulated cabin", min: 15,
      body: "Sound is the biggest in-flight trigger — so today you train with it. Sit with the synthesized cabin hum, add light 'turbulence', and practise your long exhale while it wobbles. You're pairing the trigger with the calm response, on a loop, until they're attached.",
      ex: "10 minutes of cabin audio with turbulence level 1–2, breathing pacer running.", link: ["exposure.html", "Cabin simulator"] },
    { w: 1, title: "Week 2 review: your toolkit", min: 10,
      body: "You now have: a circuit breaker (long exhale), a reset (grounding), a cross-examination (thought-catching), and exposure evidence. That's a complete in-flight toolkit. Note which tool feels strongest — that's your first responder; the rest are backup.",
      ex: "Run each tool once today, back to back. Total time: under 10 minutes." },

    // ---- Week 3: Fly ----
    { w: 2, title: "Plan a flight (real or rehearsal)", min: 12,
      body: "Booked flight? Today it gets a script. No flight booked? Pick a plausible one anyway — planning is itself exposure, and a surprising amount of fear dissolves in the specifics. Anxiety hates an itinerary.",
      ex: "Generate your Flight Calm Plan and read it end to end.", link: ["flight-plan.html", "Build the plan"] },
    { w: 2, title: "Booking & seat strategy", min: 10,
      body: "Small logistics, big calm: over-wing seats feel the least motion; aisle = freedom for Space Keepers, window = horizon for Control Seekers. Morning flights are statistically smoother (less daytime heat convection). Tight connections are anxiety loans you repay at the gate — book generous ones.",
      ex: "Write your personal booking checklist: time of day, seat, connection buffer, and the one upgrade that genuinely helps you." },
    { w: 2, title: "Climb the ladder, higher rungs", min: 15,
      body: "Back to the exposure ladder for the rungs with teeth: full takeoff audio, turbulence at level 2–3, the boarding visualization. Same rule as ever — stay until the wave drops by half. You've done it before; the rungs only look taller from below.",
      ex: "Complete two higher rungs with before/after ratings.", link: ["exposure.html", "Continue the ladder"] },
    { w: 2, title: "The dress rehearsal", min: 15,
      body: "Mental rehearsal works because your brain runs the same circuits imagining as doing. Today: full run-through. Cabin audio on, eyes closed, walk through your Calm Plan from door-close to landing — including the thrust-reduction dip, including bumps — breathing long the whole way.",
      ex: "One full 15-minute rehearsal. If a moment spikes you, pause, breathe it down, rewind, repeat that scene." },
    { w: 2, title: "Your flight-day protocol", min: 12,
      body: "Decisions made in advance don't drain you on the day. Protocol: pack the night before; caffeine ≤ 1 cup; arrive early; walk the terminal; tell the crew you're nervous (it works — ask any flight attendant); panic kit preloaded; phone in airplane mode WITH the kit cached.",
      ex: "Write your protocol as a checklist in your notes app. Preload the Panic Kit now while you think of it.", link: ["panic-kit.html", "Preload the kit"] },
    { w: 2, title: "Plan for the wobble (not against it)", min: 10,
      body: "Perfect calm is not the goal — a plan for the wobble is. If anxiety shows up at 36,000 ft, that's not failure, it's the rep you trained for: kit open, exhale long, ground, cross-examine, let the wave crest. People who allow the wobble wobble less. That's the paradox that sets you free.",
      ex: "Write your 'wobble card': the exact 4 steps you'll take at the first flutter. Photograph it." },
    { w: 2, title: "Graduation: the evidence habit", min: 10,
      body: "After every flight from now on, you'll write one line: what you feared vs. what happened. That growing gap is your personal evidence file, and it compounds — flight two is easier than flight one, and flight five is a different life. The fear took years to learn. You just spent 21 days unlearning it. Keep flying.",
      ex: "Write your day-1 vs day-21 comparison, then share a milestone with the community — your story is someone else's day 1.", link: ["community.html", "Share your milestone"] }
  ];

  var container = document.getElementById("course-weeks");
  if (!container) return;

  var done = SS.store.get("courseDone", []);

  function render() {
    container.innerHTML = WEEKS.map(function (week, w) {
      var days = DAYS.map(function (d, i) { return { d: d, i: i }; }).filter(function (x) { return x.d.w === w; });
      return (
        '<section style="margin-bottom:2.5rem">' +
        "<h2>" + SS.esc(week.title) + "</h2>" +
        '<p class="muted" style="margin-bottom:1.2rem">' + SS.esc(week.blurb) + "</p>" +
        '<div class="grid">' +
        days.map(function (x) {
          var i = x.i, d = x.d;
          var isDone = done.indexOf(i) !== -1;
          var link = d.link ? ' <a class="btn btn--sm btn--soft" href="' + d.link[0] + '">' + SS.esc(d.link[1]) + "</a>" : "";
          return (
            '<article class="card day-card' + (isDone ? " is-done" : "") + '">' +
            '<div class="day-num">' + (isDone ? "✓" : i + 1) + "</div>" +
            '<div style="flex:1">' +
            '<div class="kicker-row" style="margin-bottom:0.3rem"><h3 style="margin:0">Day ' + (i + 1) + " · " + SS.esc(d.title) + '</h3><span class="pill pill--outline">' + d.min + " min</span></div>" +
            '<p class="small" style="color:var(--ink-soft)">' + SS.esc(d.body) + "</p>" +
            '<p class="small" style="color:var(--ink-soft)"><strong>Today’s exercise:</strong> ' + SS.esc(d.ex) + link + "</p>" +
            '<button class="btn btn--sm ' + (isDone ? "btn--ghost" : "btn--primary") + '" data-day="' + i + '">' +
            (isDone ? "Mark as not done" : "Mark day " + (i + 1) + " complete") + "</button>" +
            "</div></article>"
          );
        }).join("") +
        "</div></section>"
      );
    }).join("");
    updateProgress();
  }

  function updateProgress() {
    var n = done.length;
    document.getElementById("course-progress").style.width = (n / DAYS.length) * 100 + "%";
    document.getElementById("course-progress-label").textContent = n + " of " + DAYS.length + " days complete";
    var streakEl = document.getElementById("course-streak");
    if (n === DAYS.length) {
      streakEl.textContent = "Graduated. Go fly. ✈";
    } else if (n > 0) {
      streakEl.textContent = "Next up: Day " + (nextDay() + 1);
    } else {
      streakEl.textContent = "Start with Day 1 — it's a 10-minute test.";
    }
  }

  function nextDay() {
    for (var i = 0; i < DAYS.length; i++) if (done.indexOf(i) === -1) return i;
    return DAYS.length - 1;
  }

  container.addEventListener("click", function (e) {
    var btn = e.target.closest("button[data-day]");
    if (!btn) return;
    var i = +btn.getAttribute("data-day");
    var idx = done.indexOf(i);
    if (idx === -1) {
      done.push(i);
      if (done.length === DAYS.length) SS.toast("Day 21 done — you finished the course. Land proud. 🛬");
      else SS.toast("Day " + (i + 1) + " complete. See you tomorrow.");
    } else {
      done.splice(idx, 1);
    }
    SS.store.set("courseDone", done);
    render();
  });

  render();
})();
