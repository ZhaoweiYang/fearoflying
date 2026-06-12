/* SteadySkies — sounds & sensations decoder */
(function () {
  "use strict";
  var SS = window.SS;

  var PHASES = ["All", "At the gate", "Taxi", "Takeoff", "Climb", "Cruise", "Descent", "Landing"];

  var ITEMS = [
    { phase: "At the gate", kind: "Sound", title: "Barking dog / sawing under the floor", hear: "A rhythmic 'woof-woof-woof' or saw-like grinding from below, mostly on Airbus A320-family jets, at the gate and during taxi.", means: "The Power Transfer Unit (PTU), a hydraulic pump that balances pressure between systems when one engine is off. Airbus pilots call it 'the dog'. It is doing its job loudly, which is the only thing wrong with it.", note: "So famous it has its own fan pages. If you hear the dog, you're on a healthy A320." },
    { phase: "At the gate", kind: "Sensation", title: "Cabin suddenly hot or stuffy before pushback", hear: "Air feels still and warm while boarding finishes.", means: "Air conditioning is briefly running on a smaller power source (APU or ground cart) while the engines are off. The moment engines start, full air conditioning returns.", note: "Open your overhead vent — and expect cool air within minutes of engine start." },
    { phase: "At the gate", kind: "Sound", title: "Lights flicker / screens reboot", hear: "Cabin lights blink off and on; entertainment screens restart.", means: "The aircraft switching between ground power, APU, and engine power. It's an electrical handover, planned and scripted.", note: "Same as your laptop switching from charger to battery — a non-event." },
    { phase: "At the gate", kind: "Sound", title: "Thump when the door closes", hear: "A firm mechanical thunk, sometimes with a pressure feel in your ears.", means: "The door seating into its seal. Aircraft doors are plug-type: cabin pressure pushes them more tightly shut in flight — they physically cannot blow open at altitude.", note: "That thump is the sound of a very good design choice from the 1950s that's been standard ever since." },
    { phase: "Taxi", kind: "Sound", title: "Whirring under the wings before takeoff", hear: "An electric whine in stages, with a slight rumble.", means: "Flaps extending to takeoff position — the wing growing bigger to produce more lift at low speed. You'll see the trailing edge of the wing slide back and down.", note: "Pilots confirm flap setting at least twice in checklists before every takeoff." },
    { phase: "Taxi", kind: "Sensation", title: "Bumpy, lurching taxi", hear: "Squeaks, jolts, swaying on the way to the runway.", means: "Taxiways are concrete with seams, and the aircraft is a tall vehicle on flexible struts moving at bicycle speed. None of it involves the wings or engines.", note: "Worst ride of the flight is often the taxi. The sky is smoother than the ground." },
    { phase: "Takeoff", kind: "Sound", title: "Engines roar to full power", hear: "A building, loud, steady roar; the cabin vibrates slightly; you're pressed into the seat.", means: "Takeoff thrust — the engines at their happiest, most-monitored setting. The press-back is plain acceleration, the same force as a sports car, pointed down a runway twice as long as needed.", note: "Pilots monitor every engine parameter on screens during this phase; any anomaly means a calm, practised stop on the remaining runway." },
    { phase: "Takeoff", kind: "Sound", title: "Rhythmic thumps during the roll", hear: "tk-tk-tk-tk as you accelerate.", means: "Runway centreline lights and concrete seams under the nosewheel. The crew is literally driving down the painted line.", note: "A sign of precision, not a problem." },
    { phase: "Takeoff", kind: "Sound", title: "Thunk and rumble right after liftoff", hear: "A mechanical clunk under the floor, sometimes a brief grinding hum, 5–15 seconds after the wheels leave.", means: "Landing gear retracting into the bays and the doors closing over it. The wheels are still spinning as they tuck in, which adds the rumble.", note: "One of the most asked-about sounds in aviation — and one of the most routine." },
    { phase: "Takeoff", kind: "Sensation", title: "The 'falling' feeling 30–60 seconds after takeoff", hear: "Engines suddenly quieter, nose lowers, your stomach reports 'we're sinking!'", means: "Thrust reduction: takeoff power is more than needed, so at a set altitude (often ~1,500 ft) pilots reduce to climb power and accelerate, lowering the nose slightly. The aircraft is still climbing — your inner ear just notices the *change*, not the direction.", note: "Scripted into every single departure. Once you expect it, it becomes a milestone: 'there's the power cut — right on time.'" },
    { phase: "Climb", kind: "Sound", title: "Ding! (one chime)", hear: "A single ding shortly into the climb.", means: "Usually the 10,000 ft signal — crew can start non-safety duties and use the interphone — or a passenger pressing the call button. Crew-to-crew calls also ding.", note: "Chimes are the crew's office phone, not an alarm system. Alarms in the cockpit sound nothing like the cabin dings." },
    { phase: "Climb", kind: "Sensation", title: "Steep turns after departure", hear: "The aircraft banks; the window fills with ground; you feel slightly heavy.", means: "Standard departure routing — every airport has published turn-by-turn departure paths to keep traffic organized and noise away from neighbourhoods. Banks are typically 15–25°, though they look like 45° from inside.", note: "The aircraft can bank far beyond this with ease; passenger comfort is the limiting factor, not capability." },
    { phase: "Climb", kind: "Sensation", title: "Ears popping / blocked", hear: "Pressure, muffled hearing, tiny squeaks in your ears.", means: "Cabin pressure adjusting gently to its cruise setting (about the pressure of a mountain town at 6–8,000 ft). Your middle ear equalizes through swallowing.", note: "Gum, yawning, or a pinched-nose gentle blow (Valsalva) all work. Babies cry on planes mostly because they don't know these tricks." },
    { phase: "Climb", kind: "Sound", title: "Engine note rising and falling in steps", hear: "Power seems to surge slightly, settle, surge again during the climb.", means: "Air traffic control assigns climbs in steps — climb, level briefly, climb again — to thread you between other flights. Each level-off needs less power than climbing; the engine note follows.", note: "You're hearing traffic management, the sky's version of light controls turning green in sequence." },
    { phase: "Cruise", kind: "Sound", title: "Sudden engine quiet at cruise", hear: "The background roar drops noticeably once the climb ends.", means: "Top of climb: the aircraft levels off and the engines settle to a relaxed cruise setting — like a car reaching the motorway and easing off the accelerator.", note: "Quiet engines at cruise = arrived at altitude, everything on plan." },
    { phase: "Cruise", kind: "Sensation", title: "Bumps with no clouds in sight", hear: "Clear-air turbulence: ripples or jolts out of a blue sky.", means: "Invisible currents where airmasses meet — often near jet streams. Uncomfortable, fully expected by the crew (they get reports from aircraft ahead), and not a structural concern whatsoever.", note: "This is why the belt-on-when-seated habit exists. Belt on = the entire genuine risk handled. See the full turbulence explainer." },
    { phase: "Cruise", kind: "Sound", title: "Ding-dong patterns mid-flight", hear: "Two-tone chimes now and then.", means: "Interphone calls between crew stations ('can you bring more chicken meals forward'), seatbelt sign switching, or a call button. Different airlines use different chime 'languages', all mundane.", note: "If you hear chimes and the crew keeps pouring drinks: it was coffee logistics." },
    { phase: "Cruise", kind: "Sensation", title: "The wing is bouncing / flexing", hear: "Wingtip visibly rising and falling, especially in chop.", means: "Wings are engineered to flex — test rigs bend them to extremes (versions of this are on video) before certification. Flexing absorbs bumps; a rigid wing would make the ride harsher and the structure weaker.", note: "Pilot saying: 'If the wings aren't flexing, check that you're still on the plane.'" },
    { phase: "Cruise", kind: "Sound", title: "Whooshing or howling near doors", hear: "A faint wind noise around exits at cruise.", means: "Air rushing along the fuselage at 850 km/h finding the tiny steps around door seals. The seal itself is held shut by cabin pressure with tonnes of force.", note: "Noise ≠ leak. The pressurization system continuously maintains cabin pressure with large margins." },
    { phase: "Descent", kind: "Sound", title: "Engines go almost silent", hear: "A marked hush; the nose dips gently; descent begins.", means: "Top of descent: engines to near-idle, gliding down a planned 'staircase' to the airport. Jets descend this way on every flight — it saves fuel and is the calmest part of the operation.", note: "An airliner at idle from cruise altitude can glide well over 100 km. The quiet is efficiency, not absence." },
    { phase: "Descent", kind: "Sensation", title: "Floaty stomach dips during descent", hear: "Brief lightness, like a gentle rollercoaster crest.", means: "Small, planned pitch and power changes as the aircraft follows its descent steps and slows down. Your vestibular system amplifies every change at altitude.", note: "Measure it: hold a water bottle level and watch how little the surface actually moves." },
    { phase: "Descent", kind: "Sound", title: "Repeated whirring and new rumbles on approach", hear: "Electric whines in stages, then a louder clunk + steady rumble ~5–10 minutes before landing.", means: "Flaps extending step by step (the whine) and landing gear locking down (the clunk; the rumble is the gear standing in the airflow — drag is intentional, helping the aircraft slow).", note: "Three green lights confirm gear locked — pilots verbally confirm them on every approach." },
    { phase: "Landing", kind: "Sensation", title: "A firm — even hard — touchdown", hear: "A solid thump; sometimes a small skip.", means: "Often deliberate: planting the wheels firmly gives the tires immediate grip for braking, the correct technique on wet or short runways. A 'greaser' landing is style points, not safety points.", note: "Pilots grade landings by 'in the touchdown zone, on speed, on centreline' — firmness isn't on the scorecard." },
    { phase: "Landing", kind: "Sound", title: "Sudden roar right after touchdown", hear: "Engines roar up again while you're pressed gently forward; flap panels rise on the wing.", means: "Reverse thrust redirecting engine air forward to help brake, plus spoilers rising to settle weight onto the wheels. The press-forward is the brakes working as designed.", note: "The roar lasts ~15 seconds and ends as you slow to taxi speed. It's the sound of stopping comfortably early." },
    { phase: "Landing", kind: "Sound", title: "Powering up and climbing away instead of landing", hear: "Engines surge near the runway; the aircraft climbs and the gear comes up.", means: "A go-around: the crew or tower chose to retry the approach — spacing, wind shift, runway not fully clear, or the approach a touch off perfect. Fuel is planned for it; it's flown to a practised procedure.", note: "Pilots treat go-arounds as good decision-making, not failures. Statistically you'll see one every few hundred flights." }
  ];

  var list = document.getElementById("snd-list");
  if (!list) return;

  var phaseTabs = document.getElementById("snd-phases");
  var search = document.getElementById("snd-search");
  var countEl = document.getElementById("snd-count");
  var activePhase = "All";

  phaseTabs.innerHTML = PHASES.map(function (p, i) {
    return '<button type="button"' + (i === 0 ? ' class="is-active"' : "") + ' data-phase="' + p + '">' + p + "</button>";
  }).join("");

  phaseTabs.addEventListener("click", function (e) {
    var btn = e.target.closest("button");
    if (!btn) return;
    activePhase = btn.getAttribute("data-phase");
    phaseTabs.querySelectorAll("button").forEach(function (b) { b.classList.toggle("is-active", b === btn); });
    render();
  });

  search.addEventListener("input", render);

  var KIND_PILL = { Sound: "pill", Sensation: "pill--teal" };

  function render() {
    var q = search.value.trim().toLowerCase();
    var items = ITEMS.filter(function (it) {
      if (activePhase !== "All" && it.phase !== activePhase) return false;
      if (!q) return true;
      return (it.title + " " + it.hear + " " + it.means + " " + it.note + " " + it.phase).toLowerCase().indexOf(q) !== -1;
    });

    countEl.textContent = items.length === ITEMS.length
      ? ITEMS.length + " entries — the complete script of a normal flight"
      : items.length + " match" + (items.length === 1 ? "" : "es");

    list.innerHTML = items.map(function (it) {
      return (
        '<article class="card">' +
        '<div style="display:flex;gap:0.5rem;flex-wrap:wrap;margin-bottom:0.7rem">' +
        '<span class="pill pill--outline">' + SS.esc(it.phase) + "</span>" +
        '<span class="pill ' + (KIND_PILL[it.kind] || "pill") + '">' + SS.esc(it.kind) + "</span>" +
        "</div>" +
        "<h3>" + SS.esc(it.title) + "</h3>" +
        '<p class="small" style="color:var(--ink-soft)"><strong>You notice:</strong> ' + SS.esc(it.hear) + "</p>" +
        '<p class="small" style="color:var(--ink-soft)"><strong>It actually is:</strong> ' + SS.esc(it.means) + "</p>" +
        '<p class="small muted" style="margin:0"><strong>Pilot’s note:</strong> ' + SS.esc(it.note) + "</p>" +
        "</article>"
      );
    }).join("") || '<p class="muted">Nothing matches that — try a simpler word like "ding" or "bump".</p>';
  }

  render();
})();
