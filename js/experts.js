/* SteadySkies — expert Q&A */
(function () {
  "use strict";
  var SS = window.SS;

  var QA = [
    { who: "pilot", q: "What are the pilots actually doing during the flight? It feels like nobody's flying.",
      a: "We're flying — just at a higher level than hands-on-the-wheel. The autopilot holds the path we command; we manage it: monitoring fuel, weather ahead, traffic, and constantly updating 'if X happened right now, we'd do Y'. Every 30 minutes or so we're talking to a new air traffic controller who is also watching us. Think of it less like a driver on a long highway and more like two chess players who also have a powered exoskeleton. The boring truth: most of my job is making sure nothing surprising ever happens — and it almost never does." },
    { who: "pilot", q: "What happens if an engine fails over the ocean?",
      a: "We practise this every six months in the simulator, and the aircraft is designed around it. A twin-jet climbs, cruises, and lands perfectly well on one engine — certification requires it. Over oceans we fly routes that always keep us within range of a diversion airport (the rules are called ETOPS). If it happened: we'd fly the procedure, tell ATC, divert, land, and you'd be rebooked and mildly annoyed about your connection. Engine failures are roughly a once-per-several-careers event, and they're the most rehearsed event in our training." },
    { who: "pilot", q: "Be honest: does turbulence ever scare you?",
      a: "Honestly — no, and I know how that sounds. After 14,000 hours, turbulence registers the way potholes register to a bus driver: an annoyance with my coffee, occasionally a reason to change lanes (altitude). What I actually do in chop: ask other aircraft how the ride is ahead, request a smoother level, slow slightly, switch the sign on. What I'm not doing is worrying about the aircraft, because I've seen what wings survive in certification tests, and it's not within an order of magnitude of any chop I've ever flown." },
    { who: "pilot", q: "Why do the engines go quiet right after takeoff? It feels like we're falling.",
      a: "That moment has a name — thrust reduction — and a schedule: typically around 1,000–1,500 ft. Takeoff uses more power than the climb needs, so we pull back to climb thrust and lower the nose a few degrees to accelerate. Quieter engines + shallower deck angle = your inner ear screams 'sinking!' while the altimeter shows us steadily climbing. It happens on essentially every airline departure in the world. Once you expect it, it flips from alarm to milestone: 'thrust reduction, right on time, all normal.'" },
    { who: "pilot", q: "Could a door open mid-flight? I sit there staring at the handle.",
      a: "No — and not because of locks, because of physics. Cabin doors are plug-type: they're bigger than their frames and seal from the inside, so the several tonnes of cabin pressure push them shut. At cruise, opening one would require lifting roughly the weight of a car against that pressure, inward, which no human can do. The handle you're staring at works at the gate, where pressure is equal. In the air, the door is the most secure thing on the aircraft — held by the very pressure keeping you comfortable." },
    { who: "pilot", q: "What's the deal with go-arounds? We aborted a landing once and I've never recovered.",
      a: "I understand why it felt dramatic: sudden power, climbing, gear up — your brain heard 'emergency'. From the cockpit it's the opposite: a go-around is us declining an approach that isn't perfect (spacing behind another aircraft, late runway change, gusty wind at the threshold) and taking a practised lap to do it properly. We brief one before every single approach, fuel is planned for it, and tower expects them. The crew that goes around is the crew you want — they have standards and use them." },
    { who: "therapist", q: "Can a panic attack actually hurt me? Heart attack, fainting, 'losing my mind'?",
      a: "No, no, and no — and these are the most important 'no's in this whole site. Panic is adrenaline: it raises heart rate and blood pressure, which feels awful but is the same state as hard exercise; hearts handle it routinely. Fainting requires a blood-pressure drop — the opposite of panic — which is why panic fainting is vanishingly rare. And nobody 'loses their mind' from a panic attack; you stay you, just very uncomfortable. Panic is a wave with a built-in ceiling: it peaks within minutes and recedes because adrenaline literally runs out. Your job isn't to stop the wave — it's to breathe slow and let it pass through. It always does." },
    { who: "therapist", q: "Why am I scared of flying but fine driving, when driving is more dangerous?",
      a: "Because fear isn't calibrated by statistics — it's calibrated by control, familiarity, and imaginability. Driving feels safe because your hands are on the wheel (control), you do it daily (familiarity), and crashes feel survivable (imaginability). Flying inverts all three. This mismatch isn't stupidity; it's the standard-issue human risk algorithm, which was built for predators, not probability. The fix isn't shaming yourself with statistics — it's giving your gut the same familiarity with flying that it has with driving. That's literally what exposure training is." },
    { who: "therapist", q: "Is avoiding flying really that bad? I just take trains now.",
      a: "Avoidance is the most natural move and the most expensive one. Each avoided flight buys a hit of relief — and that relief trains your brain that the plane was a genuine danger you escaped. The fear doesn't just persist; it compounds, and often generalizes (motorways, elevators, crowds). The reverse also compounds: every completed exposure — even listening to cabin sounds on your sofa — is evidence deposited against the fear. You don't have to book a flight tomorrow. You do have to stop the avoidance spiral somewhere. Rung 1 is a video." },
    { who: "therapist", q: "What should I actually do at the first wave of panic in my seat?",
      a: "In order: (1) Don't fight the wave — resistance is fuel; say 'okay, here's the wave, it has a ceiling'. (2) Exhale long: in 4, out 8, repeat — the exhale is wired to your calming system and the heart must follow it. (3) Ground: 5 things you see, 4 you touch, 3 you hear — senses pull you out of imagined futures. (4) Cross-examine: 'what's the boring explanation?' (you've studied them). (5) If you want support, press the call button — crews handle this weekly and a glass of water plus a kind word is powerful medicine. People who allow the wobble wobble less. That paradox is the whole game." },
    { who: "therapist", q: "Do alcohol or sedatives help? One drink really does take the edge off.",
      a: "Short answer: they cost more than they pay. Alcohol and sedatives blunt the moment, but they (a) impersonate anxiety symptoms later — dehydration, rebound jitters, weird sleep, (b) block the learning: a calm flight your brain attributes to wine teaches it nothing about planes, so the fear arrives intact next time, and (c) escalate — the dose that worked creeps up. If you're white-knuckling your first flights back, talk to your doctor about options rather than self-prescribing at the airport bar. But aim to fly 'clean' as soon as you can: those are the flights that actually retrain you." },
    { who: "therapist", q: "How do I handle the weeks of dread BEFORE the flight? The flight is almost easier.",
      a: "Anticipatory anxiety is real and often the worst part — your brain rehearsing catastrophe daily without the corrective of an actual smooth landing. Three moves: (1) Schedule the worry: 10 minutes a day, on paper, then closed — worry expands to fill unstructured time. (2) Replace rehearsal of catastrophe with rehearsal of procedure: run your Flight Calm Plan instead, which satisfies the brain's need to 'prepare' with something useful. (3) Bring the flight closer on your terms: daily exposure reps (sounds, videos) drain the dread of its novelty. Dread is the fear of an unknown; make it known." },
    { who: "pilot", q: "Those dings during the flight — I count them and panic at three.",
      a: "Let me give you the decoder: most chime systems are just our office phone. One ding is usually a passenger call button or a crew station calling another; high-low patterns are interphone calls ('bring two more chicken meals forward'); a ding at 10,000 ft tells the crew they can resume normal duties. Every airline's pattern differs slightly, but none of them are alarms — cockpit alerts are entirely separate systems you'd never mistake for a doorbell. Count chimes if you enjoy it, but what they're announcing is logistics, almost always involving beverages." },
    { who: "therapist", q: "My fear started AFTER years of flying fine. Why now?",
      a: "This is incredibly common and weirdly reassuring once you understand it. Fear of flying often arrives in the 30s–40s, frequently after a life change: new baby, loss, health scare, a stressful year. The plane didn't change — your brain's stakes did. More responsibility means a more protective alarm system, and it picks flying because flying combines all the alarm triggers (no control, no exit, altitude) in one room. It's not a sign of decline or of secret danger you finally noticed. It's a protective brain doing too good a job — and it untrains exactly the same way any phobia does." }
  ];

  var list = document.getElementById("exp-list");
  if (!list) return;

  var who = "all";
  var tabs = document.getElementById("exp-tabs");
  tabs.addEventListener("click", function (e) {
    var btn = e.target.closest("button");
    if (!btn) return;
    who = btn.getAttribute("data-who");
    tabs.querySelectorAll("button").forEach(function (b) { b.classList.toggle("is-active", b === btn); });
    render();
  });

  function render() {
    var items = QA.filter(function (x) { return who === "all" || x.who === who; });
    list.innerHTML = items.map(function (x) {
      var byline = x.who === "pilot"
        ? '<span class="pill">✈ Capt. Maddox</span>'
        : '<span class="pill pill--teal">🧠 Dr. Sun</span>';
      return (
        '<details class="accordion">' +
        "<summary>" + byline + " <span>" + SS.esc(x.q) + "</span></summary>" +
        '<div class="accordion__body"><p>' + SS.esc(x.a) + "</p></div>" +
        "</details>"
      );
    }).join("");
  }

  document.getElementById("exp-form").addEventListener("submit", function (e) {
    e.preventDefault();
    var q = document.getElementById("exp-q").value.trim();
    if (!q) return;
    var inbox = SS.store.get("questionInbox", []);
    inbox.push({ q: q, who: this.querySelector('input[name="exp-who"]:checked').value, at: new Date().toISOString() });
    SS.store.set("questionInbox", inbox);
    document.getElementById("exp-q").value = "";
    SS.toast("Question saved — answers go out in the monthly batch. Good question, by the way.");
  });

  render();
})();
