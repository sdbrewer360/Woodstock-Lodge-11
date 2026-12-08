/* Quiz for Woodstock Lodge 11.
   Questions live in ../quiz.json. Nothing is sent to a server.
   Officers is the default: the JSON field is "officer", the query is ?officer=,
   and the best-score key is woodstock-lodge-11-quiz-best.
   Another section can set window.LODGE_QUIZ before this file loads, for example
   { itemKey: "tool", param: "tool", storageKey: "...", allLabel: "All tools",
     catalogFromJson: true }. Officer names must still match OFFICERS below. */
(function () {
  "use strict";

  var OFFICERS = [
    { name: "Worshipful Master", slug: "worshipful-master" },
    { name: "Senior Warden", slug: "senior-warden" },
    { name: "Junior Warden", slug: "junior-warden" },
    { name: "Treasurer", slug: "treasurer" },
    { name: "Secretary", slug: "secretary" },
    { name: "Chaplain", slug: "chaplain" },
    { name: "Senior Deacon", slug: "senior-deacon" },
    { name: "Junior Deacon", slug: "junior-deacon" },
    { name: "Senior Steward", slug: "senior-steward" },
    { name: "Junior Steward", slug: "junior-steward" },
    { name: "Director of Ceremonies", slug: "director-of-ceremonies" },
    { name: "Inner Guard", slug: "inner-guard" },
    { name: "Tyler", slug: "tyler" }
  ];

  var cfg = window.LODGE_QUIZ || {};
  var ITEM_KEY = cfg.itemKey || "officer";
  var PARAM = cfg.param || "officer";
  var STORAGE_KEY = cfg.storageKey || "woodstock-lodge-11-quiz-best";
  var ALL_LABEL = cfg.allLabel || "All officers";
  var UNKNOWN_MSG = cfg.unknownMessage || "No quiz matches that link. Choose an office below.";
  var catalogFromJson = !!cfg.catalogFromJson;
  var catalog = OFFICERS.slice();

  var ROUND_SIZE = 10;
  var BASE_TITLE = document.title;

  var questions = [];
  var round = [];
  var index = 0;
  var correctCount = 0;
  var scope = "all";
  var currentAnswers = [];

  var intro = document.getElementById("quiz-intro");
  var setup = document.getElementById("setup");
  var play = document.getElementById("play");
  var done = document.getElementById("done");
  var setupForm = document.getElementById("setup-form");
  var choiceHost = document.getElementById("quiz-choices") || document.getElementById("officer-choices");
  var setupBest = document.getElementById("setup-best");
  var loadError = document.getElementById("load-error");
  var startBtn = document.getElementById("start");
  var progress = document.getElementById("progress");
  var barFill = document.getElementById("bar-fill");
  var qOfficer = document.getElementById("q-officer");
  var qText = document.getElementById("q-text");
  var qHint = document.getElementById("q-hint");
  var choices = document.getElementById("choices");
  var answerForm = document.getElementById("answer-form");
  var needAnswer = document.getElementById("need-answer");
  var feedback = document.getElementById("feedback");
  var verdict = document.getElementById("verdict");
  var explanation = document.getElementById("explanation");
  var refLink = document.getElementById("ref-link");
  var submitBtn = document.getElementById("submit");
  var nextBtn = document.getElementById("next");
  var doneKicker = document.getElementById("done-kicker");
  var doneHeading = document.getElementById("done-heading");
  var scoreMain = document.getElementById("score-main");
  var bestLine = document.getElementById("best-line");
  var againBtn = document.getElementById("again");
  var changeBtn = document.getElementById("change");

  function bySlug(slug) {
    for (var i = 0; i < catalog.length; i++) {
      if (catalog[i].slug === slug) return catalog[i];
    }
    return null;
  }

  function slugFor(name) {
    for (var i = 0; i < catalog.length; i++) {
      if (catalog[i].name === name) return catalog[i].slug;
    }
    return String(name || "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
  }

  function shuffle(list) {
    var arr = list.slice();
    for (var i = arr.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    return arr;
  }

  function loadBest() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return {};
      var parsed = JSON.parse(raw);
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch (err) {
      return {};
    }
  }

  function recordBest(scopeKey, correct, total) {
    var all = loadBest();
    var prev = all[scopeKey];
    var had = !!(prev && typeof prev.correct === "number" && typeof prev.total === "number" && prev.total > 0);
    var better = !had || correct * prev.total > prev.correct * total;
    if (better) {
      all[scopeKey] = { correct: correct, total: total };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
      } catch (err) {
        /* Private mode and full storage can refuse writes. The round still scores. */
      }
    }
    return {
      best: better ? all[scopeKey] : prev,
      improved: better && had,
      first: better && !had
    };
  }

  function selectedScope() {
    var checked = setupForm.querySelector('input[name="scope"]:checked');
    return checked ? checked.value : "all";
  }

  function scopeLabel(scopeKey) {
    if (scopeKey === "all") return ALL_LABEL;
    var item = bySlug(scopeKey);
    return item ? item.name : ALL_LABEL;
  }

  function catalogFrom(data) {
    var seen = {};
    var list = [];
    data.forEach(function (q) {
      var name = q[ITEM_KEY];
      if (!name) return;
      var slug = q.slug || String(name).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
      if (seen[slug]) return;
      seen[slug] = true;
      list.push({ name: name, slug: slug });
    });
    return list;
  }

  function showSetupBest() {
    var key = selectedScope();
    var best = loadBest()[key];
    if (best && typeof best.correct === "number" && best.total) {
      setupBest.textContent = "Best score on this phone: " + best.correct + " of " + best.total + ".";
    } else {
      setupBest.textContent = "";
    }
  }

  function syncChoiceStyles(nodes) {
    nodes.forEach(function (item) {
      item.label.classList.toggle("is-selected", item.input.checked);
    });
  }

  function buildPicker() {
    var requested = "";
    try {
      requested = (new URLSearchParams(window.location.search).get(PARAM) || "").trim().toLowerCase();
    } catch (err) {
      requested = "";
    }

    var options = [{ name: ALL_LABEL, slug: "all" }].concat(catalog);
    var known = requested === "" || requested === "all" || bySlug(requested);
    if (requested && !known) {
      loadError.hidden = false;
      loadError.textContent = UNKNOWN_MSG;
    }

    options.forEach(function (option) {
      var id = "scope-" + option.slug;
      var label = document.createElement("label");
      label.className = "choice";
      label.htmlFor = id;
      var input = document.createElement("input");
      input.type = "radio";
      input.name = "scope";
      input.id = id;
      input.value = option.slug;
      if (option.slug === (known && requested && requested !== "all" ? requested : "all") && option.slug !== "all") {
        input.checked = true;
      }
      if (option.slug === "all" && (!requested || requested === "all" || !known)) {
        input.checked = true;
      }
      var text = document.createElement("span");
      text.className = "text";
      text.textContent = option.name;
      label.appendChild(input);
      label.appendChild(text);
      choiceHost.appendChild(label);
      input.addEventListener("change", function () {
        var labels = choiceHost.querySelectorAll(".choice");
        labels.forEach(function (node) {
          var box = node.querySelector("input");
          node.classList.toggle("is-selected", box.checked);
        });
        showSetupBest();
        writeScopeToUrl(selectedScope());
      });
    });

    var labels = choiceHost.querySelectorAll(".choice");
    labels.forEach(function (node) {
      var box = node.querySelector("input");
      node.classList.toggle("is-selected", box.checked);
    });
    showSetupBest();
  }

  function writeScopeToUrl(scopeKey) {
    try {
      var url = new URL(window.location.href);
      if (scopeKey === "all") url.searchParams.delete(PARAM);
      else url.searchParams.set(PARAM, scopeKey);
      history.replaceState(null, "", url);
    } catch (err) {
      /* Leave the address alone if the browser refuses. */
    }
  }

  function show(section) {
    setup.hidden = section !== "setup";
    play.hidden = section !== "play";
    done.hidden = section !== "done";
    if (intro) intro.hidden = section !== "setup";
    document.body.classList.toggle("quiz-setup", section === "setup");
  }

  function poolFor(scopeKey) {
    if (scopeKey === "all") return questions.slice();
    var item = bySlug(scopeKey);
    if (!item) return [];
    return questions.filter(function (q) {
      if (q.slug && item.slug) return q.slug === item.slug;
      return q[ITEM_KEY] === item.name;
    });
  }

  function startRound(scopeKey) {
    var pool = poolFor(scopeKey);
    if (!pool.length) {
      loadError.hidden = false;
      loadError.textContent = "No questions are available for that choice.";
      show("setup");
      return;
    }
    scope = scopeKey;
    round = shuffle(pool).slice(0, Math.min(ROUND_SIZE, pool.length)).map(function (q) {
      return {
        name: q[ITEM_KEY],
        slug: q.slug || slugFor(q[ITEM_KEY]),
        type: q.type,
        question: q.question,
        explanation: q.explanation,
        answers: shuffle(q.answers.map(function (a) {
          return { text: a.text, correct: !!a.correct };
        }))
      };
    });
    index = 0;
    correctCount = 0;
    writeScopeToUrl(scopeKey);
    show("play");
    renderQuestion();
  }

  function renderQuestion() {
    var q = round[index];
    progress.textContent = "Question " + (index + 1) + " of " + round.length;
    barFill.style.width = ((index + 1) / round.length) * 100 + "%";
    qOfficer.textContent = q.name;
    qText.textContent = q.question;
    qHint.textContent = q.type === "multi_choice" ? "Select all that apply." : "Choose one answer.";
    choices.setAttribute("role", q.type === "multi_choice" ? "group" : "radiogroup");
    document.title = "Question " + (index + 1) + " of " + round.length + " · " + BASE_TITLE;
    needAnswer.hidden = true;
    feedback.hidden = true;
    feedback.classList.remove("is-right", "is-wrong");
    submitBtn.hidden = false;
    nextBtn.hidden = true;
    nextBtn.textContent = index + 1 === round.length ? "See score" : "Next";
    choices.textContent = "";
    currentAnswers = [];

    var inputType = q.type === "multi_choice" ? "checkbox" : "radio";
    q.answers.forEach(function (answer, n) {
      var id = "choice-" + index + "-" + n;
      var label = document.createElement("label");
      label.className = "choice";
      var input = document.createElement("input");
      input.type = inputType;
      input.name = "answer";
      input.id = id;
      input.value = String(n);
      var text = document.createElement("span");
      text.className = "text";
      text.textContent = answer.text;
      var ok = document.createElement("span");
      ok.className = "mark ok";
      var bad = document.createElement("span");
      bad.className = "mark bad";
      label.appendChild(input);
      label.appendChild(text);
      label.appendChild(ok);
      label.appendChild(bad);
      choices.appendChild(label);
      var item = { text: answer.text, correct: answer.correct, input: input, label: label, ok: ok, bad: bad };
      currentAnswers.push(item);
      input.addEventListener("change", function () {
        syncChoiceStyles(currentAnswers);
        needAnswer.hidden = true;
      });
    });

    qText.focus();
  }

  function grade(event) {
    event.preventDefault();
    var any = currentAnswers.some(function (item) { return item.input.checked; });
    if (!any) {
      needAnswer.hidden = false;
      needAnswer.textContent = round[index].type === "multi_choice"
        ? "Select at least one answer."
        : "Choose an answer.";
      if (currentAnswers[0]) currentAnswers[0].input.focus();
      return;
    }

    var right = currentAnswers.every(function (item) {
      return item.input.checked === item.correct;
    });
    if (right) correctCount += 1;

    currentAnswers.forEach(function (item) {
      item.input.disabled = true;
      if (item.correct) {
        item.label.classList.add("is-correct");
        item.label.classList.remove("is-selected");
        item.ok.textContent = item.input.checked ? "Correct" : "Correct answer";
      } else if (item.input.checked) {
        item.label.classList.add("is-wrong");
        item.label.classList.remove("is-selected");
        item.bad.textContent = "Not correct";
      }
    });

    var q = round[index];
    verdict.textContent = right ? "Correct." : "Not quite.";
    explanation.textContent = q.explanation;
    feedback.classList.toggle("is-right", right);
    feedback.classList.toggle("is-wrong", !right);
    var slug = q.slug || slugFor(q.name);
    if (slug) {
      refLink.hidden = false;
      refLink.href = "../" + slug + "/";
      refLink.textContent = "Read the " + q.name + " reference";
    } else {
      refLink.hidden = true;
    }
    feedback.hidden = false;
    submitBtn.hidden = true;
    nextBtn.hidden = false;
    feedback.focus();
  }

  function showScore() {
    var result = recordBest(scope, correctCount, round.length);
    doneKicker.textContent = scopeLabel(scope);
    scoreMain.textContent = correctCount + " of " + round.length;
    if (result.first) {
      bestLine.textContent = "Saved on this phone as your best score.";
    } else if (result.improved) {
      bestLine.textContent = "New best score.";
    } else if (result.best) {
      bestLine.textContent = "Best score on this phone: " + result.best.correct + " of " + result.best.total + ".";
    } else {
      bestLine.textContent = "";
    }
    document.title = "Score " + correctCount + " of " + round.length + " · " + BASE_TITLE;
    show("done");
    doneHeading.focus();
  }

  function goNext() {
    if (index + 1 >= round.length) {
      showScore();
      return;
    }
    index += 1;
    renderQuestion();
  }

  setupForm.addEventListener("submit", function (event) {
    event.preventDefault();
    if (startBtn.disabled) return;
    startRound(selectedScope());
  });

  answerForm.addEventListener("submit", grade);
  nextBtn.addEventListener("click", goNext);

  againBtn.addEventListener("click", function () {
    startRound(scope);
  });

  changeBtn.addEventListener("click", function () {
    document.title = BASE_TITLE;
    showSetupBest();
    show("setup");
    var heading = document.getElementById("quiz-title");
    if (heading) heading.focus();
  });

  if (!catalogFromJson) buildPicker();

  var dataUrl = new URL("../quiz.json", window.location.href);
  fetch(dataUrl)
    .then(function (response) {
      if (!response.ok) throw new Error("Could not load questions");
      return response.json();
    })
    .then(function (data) {
      if (!Array.isArray(data) || !data.length) throw new Error("Question file is empty");
      questions = data;
      if (catalogFromJson) {
        catalog = catalogFrom(data);
        buildPicker();
      }
      startBtn.disabled = false;
    })
    .catch(function () {
      loadError.hidden = false;
      loadError.textContent = "The questions could not be loaded. Reload this page and try again.";
      startBtn.disabled = true;
    });

  show("setup");
})();
