// "Can you beat our model?": the reader sees a cartoon and two captions written by readers of the
// magazine, and guesses which one the crowd preferred. The pairs are drawn like the "confident pairs"
// of the notebook, so the score can be compared with our reward model. Data: assets/game/duels.json.
(function () {
  const ROUNDS = 10;
  const MODEL_SCORE = 7.5;      // the model is right on 75.1% of these pairs (notebook, section B.4.5)
  const game = document.getElementById("duel");
  if (!game) return;

  const el = (name) => game.querySelector(".game-" + name);
  const choices = Array.from(game.querySelectorAll(".game-choice"));
  const pick = (list) => list[Math.floor(Math.random() * list.length)];
  const shuffle = (list) => list.map((x) => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map((p) => p[1]);

  let cartoons = [], order = [], round = 0, score = 0, current = null;

  function showProgress() {
    el("progress").textContent = `Cartoon ${round + 1} of ${ROUNDS} · score ${score}`;
  }

  // Show one cartoon and one of its pairs, in a random order
  function showRound() {
    const cartoon = cartoons[order[round]];
    const pair = pick(cartoon.pairs);
    current = shuffle([{ ...pair.preferred, preferred: true }, { ...pair.other, preferred: false }]);
    showProgress();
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

  // Count the point and show the score of both captions
  function answer(i) {
    const right = current[i].preferred;
    if (right) score += 1;
    current.forEach((caption, j) => {
      choices[j].disabled = true;
      choices[j].classList.add(caption.preferred ? "is-preferred" : "is-other");
      choices[j].setAttribute("data-label",
        `${caption.preferred ? "Preferred by the crowd · " : ""}score ${caption.score.toFixed(2)}`);
    });
    el("feedback").textContent = right ? "Right: the crowd agrees with you." : "Wrong: the crowd preferred the other one.";
    showProgress();
    el("next").textContent = round + 1 < ROUNDS ? "Next cartoon" : "See my score";
    el("next").hidden = false;
  }

  function showResult() {
    el("progress").textContent = `You got ${score} out of ${ROUNDS}`;
    el("feedback").textContent = `On pairs like these, our model gets ${MODEL_SCORE} on average. `
      + (score > MODEL_SCORE ? "You beat it." : "It beat you.");
    ["cartoon", "question", "choices"].forEach((name) => { el(name).hidden = true; });
    el("next").textContent = "Play again";
    el("next").onclick = restart;
  }

  function next() {
    round += 1;
    if (round < ROUNDS) showRound(); else showResult();
  }

  function restart() {
    order = shuffle(cartoons.map((_, i) => i)).slice(0, ROUNDS);
    round = 0; score = 0;
    ["cartoon", "question", "choices"].forEach((name) => { el(name).hidden = false; });
    el("next").onclick = next;
    showRound();
  }

  choices.forEach((c, i) => c.addEventListener("click", () => answer(i)));
  fetch(game.dataset.rounds)
    .then((response) => response.json())
    .then((data) => { cartoons = data; restart(); })
    .catch(() => { el("feedback").textContent = "The game could not load."; });
})();
