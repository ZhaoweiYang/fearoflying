/* SteadySkies — community wall (device-local in beta) */
(function () {
  "use strict";
  var SS = window.SS;

  var SEED = [
    { name: "Maya R.", tag: "First flight back", hearts: 214, when: "2d ago", body: "9 years of trains and excuses. Did the 21 days, made a plan for LH456, told the crew I was nervous (they were lovely, checked on me twice). The thrust-reduction dip came and I actually smiled because it was ON SCHEDULE. Cried at landing. Booking the return tomorrow." },
    { name: "Tom B.", tag: "Tip that worked", hearts: 168, when: "4d ago", body: "The 'barking dog' on A320s is a hydraulic pump. A PUMP. Twenty years I've dreaded that noise. Read the sound guide, heard it last week, laughed out loud. My seatmate thinks I'm weird. I'm free." },
    { name: "Priya S.", tag: "Turbulence win", hearts: 142, when: "1w ago", body: "Hit 'seatbelt-sign day' chop over the Bay of Biscay. Old me: claw the armrest for an hour. New me: belt on, long exhales, watched the crew keep pouring tea, narrated 'texture not trouble'. The wave peaked and passed in 10 minutes. I didn't enjoy it. But I rode it. That's the whole game." },
    { name: "Dan W.", tag: "Milestone", hearts: 97, when: "1w ago", body: "Rung 6 complete: sat in an airport for 30 minutes with a coffee and zero ticket, just watching the departures board tick over. Flights leaving like buses, completely unremarkable. Somehow that boring half hour did more than a year of telling myself statistics." },
    { name: "Ana G.", tag: "Need encouragement", hearts: 76, when: "2w ago", body: "Booked my first flight in 6 years for next month (a short one, on purpose). Doing the course, on day 9. The dread comes in waves at night. Tell me it's worth pushing through?" },
    { name: "Chris (yes, the captain)", tag: "Tip that worked", hearts: 301, when: "2w ago", body: "From the other side of the cockpit door: tell the crew. Truly. We pass it forward, the cabin crew check on you, and you can stop performing 'fine' for two hours. Half the battle is the performance." },
    { name: "Jo M.", tag: "Turbulence win", hearts: 88, when: "3w ago", body: "My therapist suggested I practise with the cabin simulator at level 3 while doing 4-7-8 breathing, ten minutes a day for two weeks. Real flight had REAL chop and my body just... did the trained thing. Boring is the new brave." },
    { name: "Sam K.", tag: "Milestone", hearts: 73, when: "3w ago", body: "Day 21 done. My day-1 note said 'flying = the one thing I can't do.' Today's note says 'flying = the thing I trained for.' Same person, three weeks apart. If you're on day 2 and skeptical: I was you." }
  ];

  var listEl = document.getElementById("post-list");
  if (!listEl) return;

  var local = SS.store.get("communityPosts", []);
  var liked = SS.store.get("communityLiked", []);

  var TAG_PILL = {
    "Milestone": "pill--green", "First flight back": "pill", "Turbulence win": "pill--amber",
    "Tip that worked": "pill--teal", "Need encouragement": "pill--rose"
  };
  var COLORS = ["#2f6fb2", "#2da596", "#e8a13d", "#d96c6c", "#7b6cd9", "#3f9d6f"];

  function initials(name) {
    return name.trim().split(/\s+/).map(function (w) { return w[0]; }).join("").slice(0, 2).toUpperCase() || "?";
  }

  function render() {
    var all = local.map(function (p, i) { return { p: p, key: "local-" + i, local: true }; })
      .concat(SEED.map(function (p, i) { return { p: p, key: "seed-" + i, local: false }; }));

    document.getElementById("post-count").textContent = all.length + " stories on the wall";

    listEl.innerHTML = all.map(function (item) {
      var p = item.p;
      var isLiked = liked.indexOf(item.key) !== -1;
      var hearts = (p.hearts || 0) + (isLiked ? 1 : 0);
      var color = COLORS[Math.abs(item.key.length + (p.name || "").length) % COLORS.length];
      return (
        '<article class="card post-card">' +
        '<div class="post-card__meta">' +
        '<span class="avatar" style="background:' + color + '">' + SS.esc(initials(p.name || "Anon")) + "</span>" +
        "<strong>" + SS.esc(p.name || "Anonymous") + "</strong>" +
        '<span class="pill ' + (TAG_PILL[p.tag] || "pill--outline") + '">' + SS.esc(p.tag) + "</span>" +
        "<span>· " + SS.esc(p.when || "just now") + "</span>" +
        (item.local ? '<span class="pill pill--outline">on this device</span>' : "") +
        "</div>" +
        "<p style=\"margin:0;color:var(--ink-soft)\">" + SS.esc(p.body) + "</p>" +
        '<div><button class="heart-btn' + (isLiked ? " is-liked" : "") + '" data-key="' + item.key + '" aria-pressed="' + isLiked + '">♥ ' + hearts + "</button></div>" +
        "</article>"
      );
    }).join("");
  }

  listEl.addEventListener("click", function (e) {
    var btn = e.target.closest(".heart-btn");
    if (!btn) return;
    var key = btn.getAttribute("data-key");
    var idx = liked.indexOf(key);
    if (idx === -1) liked.push(key); else liked.splice(idx, 1);
    SS.store.set("communityLiked", liked);
    render();
  });

  document.getElementById("post-form").addEventListener("submit", function (e) {
    e.preventDefault();
    var body = document.getElementById("post-body").value.trim();
    if (!body) return;
    local.unshift({
      name: document.getElementById("post-name").value.trim() || "Anonymous",
      tag: document.getElementById("post-tag").value,
      body: body,
      hearts: 0,
      when: "just now"
    });
    SS.store.set("communityPosts", local);
    document.getElementById("post-body").value = "";
    SS.toast("Posted to the wall. Someone a step behind you just felt less alone.");
    render();
  });

  render();
})();
