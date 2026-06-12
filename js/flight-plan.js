/* SteadySkies — Flight Calm Plan generator */
(function () {
  "use strict";
  var SS = window.SS;

  var AIRLINES = {
    AA: "American Airlines", DL: "Delta Air Lines", UA: "United Airlines", WN: "Southwest Airlines",
    AS: "Alaska Airlines", B6: "JetBlue", BA: "British Airways", VS: "Virgin Atlantic",
    LH: "Lufthansa", AF: "Air France", KL: "KLM", IB: "Iberia", AZ: "ITA Airways",
    LX: "SWISS", OS: "Austrian Airlines", SK: "SAS", AY: "Finnair", EI: "Aer Lingus",
    TP: "TAP Air Portugal", TK: "Turkish Airlines", EK: "Emirates", QR: "Qatar Airways",
    EY: "Etihad Airways", SQ: "Singapore Airlines", CX: "Cathay Pacific", QF: "Qantas",
    NZ: "Air New Zealand", JL: "Japan Airlines", NH: "ANA", KE: "Korean Air", OZ: "Asiana Airlines",
    CA: "Air China", MU: "China Eastern", CZ: "China Southern", HU: "Hainan Airlines",
    AC: "Air Canada", AM: "Aeroméxico", LA: "LATAM", AV: "Avianca",
    FR: "Ryanair", U2: "easyJet", W6: "Wizz Air", VY: "Vueling", DY: "Norwegian",
    AI: "Air India", ET: "Ethiopian Airlines", SA: "South African Airways", MS: "EgyptAir",
    HA: "Hawaiian Airlines", F9: "Frontier", NK: "Spirit Airlines", G4: "Allegiant"
  };

  var QUIZ_TIP = {
    control: {
      label: "Control Seeker",
      boarding: "As you board, glance into the cockpit if the door is open — two professionals running checklists they have practised for years. This flight is their normal Tuesday.",
      cruise: "When you hear a chime or feel a change, name it out loud from the sounds guide. Information is your control. Most chimes are crew calling each other about coffee.",
      pre: "Read two Pilot Q&A answers tonight — especially 'what are the pilots doing all flight?'. Going in informed is your superpower."
    },
    danger: {
      label: "Safety Worrier",
      boarding: "Remember as you step on: this aircraft was inspected before this flight, is maintained on a legally mandated schedule, and can fly on one engine. It is the most checked machine you will ever sit in.",
      cruise: "If the seatbelt sign comes on, that's the system working — pilots smoothing the ride, not reacting to danger. Bumps are potholes, not cliffs.",
      pre: "Run the Turbulence Outlook tonight so any bumps tomorrow are expected, not interpreted."
    },
    confine: {
      label: "Space Keeper",
      boarding: "Board calm, not early: let the queue clear, walk on near the end, and the door-close moment comes when you're settled rather than stewing.",
      cruise: "Once the seatbelt sign is off, stand up, walk to the back, stretch 30 seconds. You are allowed. The cabin is a room, not a box.",
      pre: "Practise your 4-7-8 breathing twice today so the slow exhale is automatic when the door closes."
    },
    panic: {
      label: "Alarm Watcher",
      boarding: "Quietly tell a crew member you're a nervous flyer. They handle this daily and will check on you — and hiding the fear is half the fear.",
      cruise: "First heart-flutter: open the Panic Kit immediately — at the wobble, not the peak. Panic is a wave with a ceiling; you'll surf it down.",
      pre: "Do one full Panic Kit run-through today as a rehearsal, while calm. You're training the exit route before you need it."
    }
  };

  var form = document.getElementById("plan-form");
  if (!form) return;

  var quiz = SS.store.get("quizResult");
  var quizNote = document.getElementById("pf-quiz-note");
  if (quiz && quiz.primary) {
    quizNote.textContent = "We'll tailor it to your fear-type: " + QUIZ_TIP[quiz.primary].label + ".";
  } else {
    quizNote.innerHTML = 'Tip: take the <a href="quiz.html">fear test</a> first and the plan adapts to your type.';
  }

  function parseFlight(raw) {
    var m = String(raw).toUpperCase().replace(/\s+/g, "").match(/^([A-Z][A-Z0-9]|[A-Z]{3})(\d{1,4})$/);
    if (!m) return null;
    return { code: m[1], num: m[2], airline: AIRLINES[m[1]] || null };
  }

  function fmtDate(value) {
    if (!value) return null;
    try {
      var d = new Date(value + "T12:00:00");
      return d.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });
    } catch (e) { return value; }
  }

  var SEAT_TIPS = {
    unbooked: "Seat strategy: pick a seat <strong>over the wing</strong> — it's the aircraft's centre of gravity, so bumps feel smallest there. Aisle if confinement bothers you, window if watching the horizon helps you.",
    window: "Your window seat is an asset: during climb and any bumps, look at the horizon — a fixed visual reference calms the inner ear. You'll also see the wing flex, which is exactly what it's built to do.",
    aisle: "Your aisle seat means freedom: you can stand and stretch whenever the seatbelt sign is off. Use that, especially on the first hour. Permission to move is permission to relax.",
    middle: "Middle seat plan: claim one armrest early (that's the rule — middles get both), queue your calm audio before boarding, and use the seat-back screen or a book as your 'window'."
  };

  function buildPlan(input) {
    var f = input.flight;
    var airlineLine = f.airline
      ? f.airline + " flight " + f.code + f.num
      : "Flight " + f.code + f.num;
    var crewName = f.airline ? f.airline.replace(/ (Airlines|Airways|Air Lines)$/, "") : "your airline";
    var tips = quiz && quiz.primary ? QUIZ_TIP[quiz.primary] : null;
    var dateLine = input.date ? " on " + input.date : "";

    var cruiseBlocks = {
      short: "On a flight this short you'll barely level off before descent prep begins — the whole cruise might be 40 minutes. One podcast episode and you're descending.",
      medium: "Cruise is the long, boring, safest part — pilots call it 'the office'. Plan it like a flight within the flight: 30 min of audio, a meal or snack, a walk, a show.",
      long: "Long-haul secret: break the flight into 90-minute 'rooms' — meal, movie, walk, doze, repeat. Never count down the total hours; only live in the current room. Crews fly these routes weekly and treat them as routine office shifts, because they are."
    };

    var steps = [
      {
        phase: "Tonight / day before",
        title: "Load your kit while you have Wi-Fi",
        body: "Open the <a href='panic-kit.html'>Panic Kit</a> and <a href='sounds.html'>Sounds guide</a> once on Wi-Fi so they're cached offline. Pack: water, gum or hard candy (for ear pressure and for grounding), layers (cool body = calm body). Go easy on caffeine and alcohol from tonight — both impersonate anxiety symptoms." + (tips ? "<br><br><strong>For you (" + tips.label + "):</strong> " + tips.pre : "")
      },
      {
        phase: "At the airport",
        title: "Arrive early, move slowly",
        body: "Rushing floods you with adrenaline that your brain will later misread as fear of flying. Arrive with time to spare, walk the terminal, eat something light. At the gate, watch your aircraft being prepared — fuelling, loading, checks. That choreography happens for every single flight."
      },
      {
        phase: "Boarding",
        title: "Step on with a script",
        body: (tips ? tips.boarding : "Greet the crew as you board — a 5-second human exchange tells your nervous system 'these people are relaxed, so it's safe'.") + "<br><br>" + SEAT_TIPS[input.seat] + "<br><br>Door close to pushback is paperwork time: load sheets, clearances. The thump you hear is the door seal — designed to do exactly that."
      },
      {
        phase: "Taxi & takeoff · the loud 90 seconds",
        title: "Takeoff, decoded in advance",
        body: "Engines spool to a roar — that's full song, not strain. Acceleration presses you back (fun in a car, scary only because of context). Rotation: nose lifts, ground noise stops. <strong>Then the famous moment:</strong> around 30–60 seconds in, the engines audibly quiet down and the nose lowers — many flyers feel a 'drop'. The aircraft is not dropping. It's the standard thrust reduction and flap retraction, flown the same way every time. You may also hear a thunk (landing gear tucking in) and whirring (flaps). All scripted.<br><br><strong>Your job for these 90 seconds:</strong> slow exhale breathing — in for 4, out for 8. Nothing else."
      },
      {
        phase: "Climb",
        title: "Ears, banks, and chimes",
        body: "Climbing turns feel steeper than they are — a typical 20° bank looks dramatic but you'd barely spill a coffee. Ears popping is pressure equalizing; chew your gum. The first chime usually means 10,000 ft (crew can use phones to call each other) — not a signal of anything wrong. If the seatbelt sign stays on a bit, the pilots are just finding the smoothest layer of air."
      },
      {
        phase: "Cruise",
        title: "The office hours",
        body: cruiseBlocks[input.length] + "<br><br>If bumps come: check your <a href='turbulence.html'>turbulence outlook</a> reframe — chop is uncomfortable, never unsafe; the seatbelt solves 100% of the actual risk. Queue the <a href='relax.html'>cabin-calm audio</a>." + (tips ? "<br><br><strong>For you (" + tips.label + "):</strong> " + tips.cruise : "")
      },
      {
        phase: "Descent & approach",
        title: "Quieter engines are a good sign",
        body: "Engines go noticeably quiet at top of descent — that's idle power, gliding downhill on schedule, not failure. Expect: ear pressure again (gum out), flap whine in stages, a clunk-and-rumble as gear locks down (drag is the point), and possibly a go-around — which, if it happens, is the crew choosing perfection over 'good enough'. It's a practised manoeuvre, not an emergency."
      },
      {
        phase: "Landing",
        title: "The firm thump is technique",
        body: "A firm touchdown is often deliberate — it plants the wheels for braking, especially on wet runways. The sudden roar after touchdown is reverse thrust doing its job; the lurch forward is the brakes. Then: applause optional, pride mandatory.<br><br><strong>After you land:</strong> write down one thing that went better than feared. That note is ammunition for next time — and the core exercise of <a href='course.html'>Day 21</a>."
      }
    ];

    return { airlineLine: airlineLine, crewName: crewName, dateLine: dateLine, steps: steps };
  }

  function levelIntro(level) {
    if (level === "dread") {
      return "You said the dread starts weeks early — so your plan starts before the airport, and the <a href='course.html'>21-day course</a> is genuinely your strongest move if you have the runway.";
    }
    if (level === "anxious") {
      return "You said you're properly anxious — this plan gives every phase a job, because an occupied mind has less bandwidth for alarm.";
    }
    return "You said you're uneasy but managing — this plan turns 'managing' into 'comfortable' by removing every surprise.";
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var flight = parseFlight(document.getElementById("pf-number").value);
    if (!flight) {
      SS.toast("That doesn't look like a flight number — try something like BA117 or UA904.");
      document.getElementById("pf-number").focus();
      return;
    }
    var input = {
      flight: flight,
      date: fmtDate(document.getElementById("pf-date").value),
      length: document.getElementById("pf-length").value,
      seat: document.getElementById("pf-seat").value,
      level: form.querySelector('input[name="pf-level"]:checked').value
    };
    var plan = buildPlan(input);
    renderPlan(plan, input);
    SS.store.set("flightPlan", { number: flight.code + flight.num, date: document.getElementById("pf-date").value || null, length: input.length });
  });

  function renderPlan(plan, input) {
    var out = document.getElementById("plan-output");
    out.classList.remove("hidden");

    var airlineNote = input.flight.airline
      ? "Your " + SS.esc(plan.crewName) + " crew does this route as a routine shift — for them, today is ordinary. Borrow their calm."
      : "We don't recognise the airline code " + SS.esc(input.flight.code) + " yet, but the plan below fits every commercial jet flight — the script of a flight is wonderfully universal.";

    out.innerHTML =
      '<div class="card" style="padding:2rem">' +
      '<div class="kicker-row no-print"><span class="pill pill--green">Plan ready — works offline once loaded</span>' +
      '<span><button class="btn btn--sm btn--ghost" id="plan-print">Print / save PDF</button></span></div>' +
      "<h2>" + SS.esc(plan.airlineLine) + SS.esc(plan.dateLine || "") + "</h2>" +
      '<p class="lede">' + levelIntro(input.level) + "</p>" +
      '<div class="callout callout--info" style="margin-bottom:2rem">' + airlineNote + "</div>" +
      '<div class="timeline">' +
      plan.steps.map(function (s) {
        return (
          '<div class="timeline__item">' +
          '<div class="timeline__phase">' + SS.esc(s.phase) + "</div>" +
          "<h4>" + SS.esc(s.title) + "</h4>" +
          '<p style="margin:0;color:var(--ink-soft)">' + s.body + "</p>" +
          "</div>"
        );
      }).join("") +
      "</div></div>" +
      '<div class="grid grid--3 no-print" style="margin-top:1.5rem">' +
      '<a class="card feature-card" href="panic-kit.html"><h3 style="font-size:1.05rem">Preload the Panic Kit</h3><p>One open on Wi-Fi = available at 36,000 ft.</p><span class="go">Open →</span></a>' +
      '<a class="card feature-card" href="turbulence.html"><h3 style="font-size:1.05rem">Check turbulence outlook</h3><p>Expected bumps are boring bumps.</p><span class="go">Check →</span></a>' +
      '<a class="card feature-card" href="relax.html"><h3 style="font-size:1.05rem">Queue calm audio</h3><p>Cabin-hum noise + breathing pacer.</p><span class="go">Listen →</span></a>' +
      "</div>";

    document.getElementById("plan-print").addEventListener("click", function () { window.print(); });
    out.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  /* Restore last plan teaser */
  var last = SS.store.get("flightPlan");
  if (last && last.number) {
    document.getElementById("pf-number").value = last.number;
  }
})();
