/* SteadySkies — breathing pacer component.
   Usage: SS.breathing.mount(container, { pattern: "478" }) */
(function () {
  "use strict";
  var SS = (window.SS = window.SS || {});

  var PATTERNS = {
    box: { label: "Box breathing · 4-4-4-4", steps: [["Breathe in", 4, 1], ["Hold", 4, 1], ["Breathe out", 4, 0.72], ["Hold", 4, 0.72]] },
    "478": { label: "4-7-8 calming breath", steps: [["Breathe in", 4, 1], ["Hold", 7, 1], ["Breathe out slowly", 8, 0.72]] },
    coherent: { label: "Coherent breathing · 5-5", steps: [["Breathe in", 5, 1], ["Breathe out", 5, 0.72]] }
  };

  function mount(container, opts) {
    opts = opts || {};
    var patternKey = opts.pattern || "478";
    var running = false;
    var timer = null;
    var stepIndex = 0;
    var secondsLeft = 0;
    var cycles = 0;

    container.innerHTML =
      '<div class="choice-row" role="radiogroup" aria-label="Breathing pattern" data-role="patterns"></div>' +
      '<div class="breath-stage">' +
      '<div class="breath-circle" data-role="circle"><span data-role="count"></span></div>' +
      '<div class="breath-label" data-role="label">Press start, then follow the circle.</div>' +
      '<div><button class="btn btn--primary" data-role="toggle">Start breathing</button></div>' +
      '<p class="small muted" data-role="cycles"></p>' +
      "</div>";

    var patternsEl = container.querySelector('[data-role="patterns"]');
    var circle = container.querySelector('[data-role="circle"]');
    var count = container.querySelector('[data-role="count"]');
    var label = container.querySelector('[data-role="label"]');
    var toggle = container.querySelector('[data-role="toggle"]');
    var cyclesEl = container.querySelector('[data-role="cycles"]');

    var uid = "bp" + Math.random().toString(36).slice(2, 7);
    patternsEl.innerHTML = Object.keys(PATTERNS).map(function (key, i) {
      var id = uid + key;
      return (
        '<input type="radio" name="' + uid + '" id="' + id + '" value="' + key + '"' + (key === patternKey ? " checked" : "") + ">" +
        '<label for="' + id + '">' + PATTERNS[key].label + "</label>"
      );
    }).join("");

    patternsEl.addEventListener("change", function (e) {
      patternKey = e.target.value;
      if (running) { stop(); start(); }
    });

    function setCircle(scale, seconds) {
      circle.style.transitionDuration = seconds + "s";
      circle.style.transform = "scale(" + scale + ")";
    }

    function runStep() {
      var steps = PATTERNS[patternKey].steps;
      var step = steps[stepIndex % steps.length];
      label.textContent = step[0];
      secondsLeft = step[1];
      count.textContent = secondsLeft;
      setCircle(step[2], step[1]);

      timer = setInterval(function () {
        secondsLeft--;
        if (secondsLeft <= 0) {
          clearInterval(timer);
          stepIndex++;
          if (stepIndex % steps.length === 0) {
            cycles++;
            cyclesEl.textContent = cycles + (cycles === 1 ? " cycle done" : " cycles done") + " — keep going as long as it feels good.";
          }
          runStep();
        } else {
          count.textContent = secondsLeft;
        }
      }, 1000);
    }

    function start() {
      running = true;
      stepIndex = 0;
      toggle.textContent = "Pause";
      toggle.classList.remove("btn--primary");
      toggle.classList.add("btn--ghost");
      runStep();
    }

    function stop() {
      running = false;
      clearInterval(timer);
      toggle.textContent = "Start breathing";
      toggle.classList.add("btn--primary");
      toggle.classList.remove("btn--ghost");
      label.textContent = "Paused. Press start when you're ready.";
      count.textContent = "";
      setCircle(0.72, 1);
    }

    toggle.addEventListener("click", function () { running ? stop() : start(); });
    window.addEventListener("pagehide", function () { clearInterval(timer); });

    return { start: start, stop: stop };
  }

  SS.breathing = { mount: mount, patterns: PATTERNS };
})();
