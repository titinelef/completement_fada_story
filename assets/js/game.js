// "Human or machine?": the reader sees a cartoon and two captions,
// one written by a reader (among the 5 best of the contest) and one by an AI model
// (FunSearch-lite), and guesses which one a human wrote. Data: assets/game/rounds.json.
(function () {
  const ROUNDS = 10;
  const game = document.getElementById("game");
  if (!game) return;

  const el = (name) => game.querySelector(".game-" + name);
  const choices = Array.from(game.querySelectorAll(".game-choice"));
  const pick = (list) => list[Math.floor(Math.random() * list.length)];
  const shuffle = (list) => list.map((x) => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map((p) => p[1]);

  let cartoons = [], order = [], round = 0, score = 0, current = null;

  function showRound() {
    const cartoon = cartoons[order[round]];
    const machine = pick(cartoon.machine);
    const human = { text: pick(cartoon.human), model: null };
    current = shuffle([human, machine]);        // random left/right
    el("progress").textContent = `Cartoon ${round + 1} of ${ROUNDS} · score ${score}`;
    el("image").src = game.dataset.cartoons + cartoon.contest_id + ".jpg";
    el("image").alt = cartoon.description || `Cartoon of contest ${cartoon.contest_id}`;
    el("contest").textContent = `Cartoon of contest ${cartoon.contest_id}`;
    current.forEach((caption, i) => {
      choices[i].textContent = `“${caption.text}”`;
      choices[i].disabled = false;
      choices[i].className = "game-choice";
      choices[i].removeAttribute("data-label");
    });
    el("feedback").textContent = "";
    el("next").hidden = true;
  }

  function answer(i) {
    const right = current[i].model === null;
    if (right) score += 1;
    current.forEach((caption, j) => {
      choices[j].disabled = true;
      choices[j].classList.add(caption.model === null ? "is-human" : "is-machine");
      choices[j].setAttribute("data-label", caption.model === null
        ? "Written by a reader (top 5 of the contest)"
        : `Written by an AI: ${caption.model}`);
    });
    choices[i].classList.add("is-picked");
    el("feedback").textContent = right ? "Right: a human wrote it." : "Fooled: that one came from a machine.";
    el("progress").textContent = `Cartoon ${round + 1} of ${ROUNDS} · score ${score}`;
    el("next").textContent = round + 1 < ROUNDS ? "Next cartoon" : "See my score";
    el("next").hidden = false;
  }

  function next() {
    round += 1;
    if (round < ROUNDS) return showRound();
    el("progress").textContent = `Final score: ${score} out of ${ROUNDS}`;
    el("feedback").textContent = score >= 8 ? "Hard to fool. The machines are not there yet, for you."
      : score >= 5 ? "Better than a coin toss, but the machines got you a few times."
      : "The machines fooled you more often than not.";
    el("cartoon").hidden = true;
    choices.forEach((c) => { c.hidden = true; });
    el("question").hidden = true;
    el("next").textContent = "Play again";
    el("next").onclick = restart;
  }

  function restart() {
    const snowmen = cartoons.findIndex((cartoon) => cartoon.contest_id === 691);   // the cartoon of the story comes first
    const others = shuffle(cartoons.map((_, i) => i).filter((i) => i !== snowmen));
    order = (snowmen >= 0 ? [snowmen, ...others] : others).slice(0, ROUNDS);
    round = 0; score = 0;
    choices.forEach((c) => { c.hidden = false; });
    el("cartoon").hidden = false;
    el("question").hidden = false;
    el("next").onclick = next;
    showRound();
  }

  choices.forEach((c, i) => c.addEventListener("click", () => answer(i)));
  fetch(game.dataset.rounds)
    .then((response) => response.json())
    .then((data) => { cartoons = data; restart(); })
    .catch(() => { el("feedback").textContent = "The game could not load."; });
})();
