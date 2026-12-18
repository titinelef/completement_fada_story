// The moving picture of contest 691 (section "The Critics"), like a photograph that moves in a newspaper. One dot per
// caption: the dots print the cartoon, then line up by score, then the scarf jokes light up. It plays by itself when
// it is on the screen; the reader can pause it or choose a step. Data: assets/story/crowd.json and the cartoon.
// Also the reader's own vote in the opening, shown again in the conclusion.
// Without JavaScript or data, the page shows the text of the steps and nothing else.
(function () {
  // ---------- The reader's vote ----------
  // Five captions, three buttons each. The votes of the crowd appear when all five have an answer, or with "skip".
  const ballot = document.getElementById("ballot"), you = document.getElementById("vote-you");
  if (ballot && you) {
    const items = Array.from(ballot.querySelectorAll("li")), message = ballot.querySelector(".vote-message"), skip = ballot.querySelector(".ballot-skip");
    const words = { no: "not funny", some: "somewhat funny", yes: "funny" };
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const wait = (time) => new Promise((done) => setTimeout(done, calm ? 0 : time));
    // The captions glide together to their place in the crowd's ranking, the best one on top.
    const rank = () => {
      const from = items.map((item) => item.getBoundingClientRect().top);
      items.sort((a, b) => a.dataset.rank - b.dataset.rank).forEach((item, i) => { item.style.zIndex = items.length - i; });
      const before = new Map(Array.from(ballot.querySelectorAll("li")).map((item, i) => [item, from[i]]));
      ballot.querySelector("ol").append(...items);
      if (calm) return;
      items.forEach((item) => item.animate(
        [{ transform: `translateY(${before.get(item) - item.getBoundingClientRect().top}px)` }, { transform: "none" }],
        { duration: 1700, easing: "cubic-bezier(.45, .05, .25, 1)" }));
    };
    const voted = () => items.filter((item) => item.dataset.mine);
    let done = false;
    const reveal = async () => {                          // first the captions move, then the votes appear, the winner last
      if (done) return;
      done = true;
      const mine = voted();
      mine.forEach((item) => { item.querySelector(".ballot-mine").textContent = " · you said " + words[item.dataset.mine]; });
      ballot.querySelector(".vote-question").textContent = "The crowd’s ranking";
      skip.style.visibility = "hidden";
      message.textContent = "";
      if (mine.length === items.length) {
        const said = (place) => words[items.find((item) => item.dataset.rank === place).dataset.mine];
        you.querySelector("dd").textContent = "The crowd’s favourite: " + said("1") + ". The editors’ choice: " + said("86") + ".";
        you.hidden = false;
      }
      ballot.scrollIntoView({ behavior: calm ? "auto" : "smooth", block: "start" });
      await wait(750);
      rank();
      await wait(2000);
      ballot.classList.add("is-ranked");
      for (const item of items.slice().reverse()) {
        item.classList.add("is-shown");
        if (!calm) item.querySelector(".split-bar").animate([{ clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0)" }], { duration: 1000, easing: "cubic-bezier(.3, 0, .2, 1)" });
        await wait(420);
      }
      const same = mine.filter((item) => item.dataset.mine === item.dataset.most).length;
      if (mine.length === items.length) message.textContent = "You gave the crowd’s most common answer for " + same + " of the 5 captions.";
    };
    ballot.classList.add("is-open");
    ballot.querySelectorAll("[hidden]").forEach((part) => { part.hidden = false; });
    message.textContent = "Vote on all five to see the results.";
    skip.addEventListener("click", reveal);
    items.forEach((item) => item.querySelectorAll("button").forEach((button) => button.addEventListener("click", () => {
      if (done) return;
      item.dataset.mine = button.dataset.vote;
      item.querySelectorAll("button").forEach((other) => other.setAttribute("aria-pressed", String(other === button)));
      const left = items.length - voted().length;
      if (left) message.textContent = left === 1 ? "One caption to go." : left + " captions to go.";
      else reveal();
    })));
  }

  // ---------- The moving picture ----------
  const crowd = document.getElementById("crowd");
  if (!crowd || !window.IntersectionObserver || !window.ResizeObserver || !window.fetch) return;
  const find = (selector) => crowd.querySelector(selector), all = (selector) => Array.from(crowd.querySelectorAll(selector));
  const canvas = find("canvas"), pen = canvas.getContext("2d"), tip = find(".crowd-tip"), toggle = find(".crowd-toggle");
  const tags = all(".crowd-tag"), steps = all(".crowd-step"), picks = all(".crowd-pick");
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const INK = "#111111", RED = "#8c3a45", GREY = "#cbc7bb", PINK = "#cfa3a8";
  const SECONDS = 6;                                // how long each step stays on the screen
  const EDITORS = 85, MARGIN = 14;                  // position of the editors' pick (86th), empty border in pixels
  const number = (n) => n.toLocaleString("en-US");
  const place = (i) => {                            // 1st, 2nd, 3rd, 11th, 6,752nd
    const n = i + 1, teen = n % 100 > 10 && n % 100 < 14;
    return number(n) + (teen ? "th" : { 1: "st", 2: "nd", 3: "rd" }[n % 10] || "th");
  };

  let rows = [], flakes = [], picture = [], pitch = 0, ratio = 1, prints = [], spots = [], jokes = [];
  let width = 0, height = 0, scene = 0, elapsed = 0, playing = !still, visible = false, running = false;
  let last = 0, clock = 0, hover = -1;
  let printed = 0, lined = 0, glow = [0, 0, 0];  // progress (0 to 1): picture printed, dots lined up, then scarves, jokes, editors

  // The cartoon as printed dots: a tilted grid, as fine as possible with exactly one dot per caption.
  function engrave(image, count) {
    const cut = 0.05, w = 480, full = image.naturalWidth, high = image.naturalHeight;   // without the white border
    const h = Math.round(w * high / full), sheet = document.createElement("canvas");
    sheet.width = w; sheet.height = h; ratio = w / h;
    const ink = sheet.getContext("2d", { willReadFrequently: true });
    ink.fillStyle = "#fff"; ink.fillRect(0, 0, w, h);
    ink.drawImage(image, full * cut, high * cut, full * (1 - 2 * cut), high * (1 - 2 * cut), 0, 0, w, h);
    const pixels = ink.getImageData(0, 0, w, h).data;
    const inside = (value, most) => Math.max(0, Math.min(most - 1, Math.round(value)));
    const pixel = (x, y) => 1 - pixels[4 * (inside(y, h) * w + inside(x, w))] / 255;
    const around = (x, y, reach) => { let sum = 0; for (let k = 0; k < 8; k++) sum += pixel(x + reach * Math.cos(k * Math.PI / 4), y + reach * Math.sin(k * Math.PI / 4)); return sum / 8; };
    const dark = (x, y) => {                        // how dark the cartoon is here, with sharper outlines
      const near = (pixel(x, y) + 2 * around(x, y, 1.5)) / 3;
      return Math.max(0, Math.min(1, Math.pow(Math.max(0, near + 1.1 * (near - around(x, y, 9))), 1.25)));
    };
    const grid = (size) => {
      const dots = [], c = Math.SQRT1_2, reach = Math.ceil((w + h) / size);
      for (let a = -reach; a <= reach; a++) for (let b = -reach; b <= reach; b++) {
        const x = w / 2 + (a - b) * size * c, y = h / 2 + (a + b) * size * c;
        if (x < 0 || y < 0 || x >= w || y >= h) continue;
        const d = dark(x, y);
        if (d > 0.05) dots.push([x / w, y / h, d]);
      }
      return dots;
    };
    let fine = 2, coarse = 12;
    for (let k = 0; k < 16; k++) { const middle = (fine + coarse) / 2; if (grid(middle).length >= count) fine = middle; else coarse = middle; }
    pitch = fine / w;
    return grid(fine).sort((a, b) => b[2] - a[2]).slice(0, count);   // the few palest dots too many are dropped
  }

  // Place the dots like the words of a page, the best caption first. A better score gives a larger dot.
  function lineUp() {
    const fill = (unit) => {
      const lines = []; let line = [], used = 0, total = 0;
      rows.forEach((row, i) => {
        const size = unit * (0.25 + row[1] - 1);
        if (line.length && used + size > width) { lines.push([line, used]); total += line[0][1]; line = []; used = 0; }
        line.push([i, size]); used += size;
      });
      lines.push([line, used]);
      return [lines, total + line[0][1]];
    };
    let low = 1, high = 200;                        // the largest unit that still fits in the height
    for (let k = 0; k < 24; k++) { const middle = (low + high) / 2; if (fill(middle)[1] <= height) low = middle; else high = middle; }
    let top = MARGIN;
    fill(low)[0].forEach(([line, used], k, lines) => {
      const gap = k < lines.length - 1 ? (width - used) / line.length : 0, tall = line[0][1];
      let left = MARGIN;
      line.forEach(([i, size]) => { spots[i] = [left + (size + gap) / 2, top + tall / 2, size * 0.41]; left += size + gap; });
      top += tall;
    });
  }

  function layout() {
    const box = canvas.getBoundingClientRect(), sharp = window.devicePixelRatio || 1;
    if (!box.width) return;
    width = box.width - 2 * MARGIN; height = box.height - 2 * MARGIN;
    canvas.width = box.width * sharp; canvas.height = box.height * sharp;
    pen.setTransform(sharp, 0, 0, sharp, 0, 0);
    const wide = Math.min(width, height * ratio), tall = wide / ratio;
    const left = MARGIN + (width - wide) / 2, top = MARGIN + (height - tall) / 2;
    prints = flakes.map((flake) => { const [x, y, d] = picture[flake.cell]; return [left + x * wide, top + y * tall, wide * pitch * 0.66 * Math.sqrt(d)]; });
    lineUp(); label(); draw(); start();
  }

  // ---------- Drawing ----------
  const ease = (t) => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t));
  function where(i) {
    const flake = flakes[i], k = ease((lined - flake.wait) / 0.55);
    if (k === 1) return spots[i];
    let [x, y, r] = prints[i];
    x += Math.sin(clock * 1.1 + y * 0.03) * 1.3;    // the picture is never quite still
    y += Math.cos(clock * 0.9 + x * 0.025) * 1.1;
    const p = ease((printed - flake.wait) / 0.55);
    if (p < 1) {                                    // the dots come down like snow and print the picture
      const snowX = MARGIN + flake.x * width, snowY = MARGIN + ((flake.y + clock * flake.speed) % 1) * height;
      x = snowX + (x - snowX) * p; y = snowY + (y - snowY) * p; r = flake.r + (r - flake.r) * p;
    }
    if (k > 0) {                                    // then they fall again, and land on their line
      const [a, b, s] = spots[i], air = Math.sin(Math.PI * k);
      x += (a - x) * k + Math.sin(flake.turn + k * 5) * air * 14; y += (b - y) * k + air * flake.drop * (1 - y / (height + 2 * MARGIN)); r += (s - r) * k;
    }
    return [x, y, r];
  }
  function dot(x, y, r, color, alpha) {
    if (alpha <= 0) return;
    pen.globalAlpha = alpha; pen.fillStyle = color;
    pen.beginPath(); pen.arc(x, y, Math.max(r, 0.3), 0, 2 * Math.PI); pen.fill();
  }
  function ring(x, y, r) {
    pen.globalAlpha = 1; pen.strokeStyle = INK; pen.lineWidth = 2;
    pen.beginPath(); pen.arc(x, y, r, 0, 2 * Math.PI); pen.stroke();
  }
  function draw() {
    if (!spots.length) return;
    const [scarves, same, editors] = glow;
    pen.clearRect(0, 0, width + 2 * MARGIN, height + 2 * MARGIN);
    for (let layer = 0; layer < 3; layer++) {       // the red dots last, so that nothing covers them
      rows.forEach((row, i) => {
        if (row[3] !== layer) return;
        const [x, y, r] = where(i), bold = Math.min(1, 0.4 + (row[1] - 1) * 1.1);   // good captions are darker too
        dot(x, y, r, INK, (0.9 + (bold - 0.9) * lined) * (1 - scarves));
        if (!scarves) return;
        if (layer === 0) dot(x, y, r, GREY, scarves);
        else if (layer === 1) { dot(x, y, r + scarves * 0.6, RED, scarves * (1 - same)); dot(x, y, r, PINK, same); }
        else dot(x, y, Math.max(r + scarves * 0.6, same * 4) + same * 0.7 * Math.sin(clock * 2.2 + i), RED, scarves);   // alive
      });
    }
    if (editors) ring(spots[EDITORS][0], spots[EDITORS][1], spots[EDITORS][2] + 4 + 14 * (1 - editors));
    if (hover >= 0) ring(spots[hover][0], spots[hover][1], spots[hover][2] + 4);
    pen.globalAlpha = 1;
  }

  function frame(now) {
    const step = Math.max(0, Math.min(0.05, (now - last) / 1000));
    const toward = (value, target, speed) => (still ? target : value < target ? Math.min(target, value + step * speed) : Math.max(target, value - step * speed));
    const line = scene > 0 ? 1 : 0, lights = [scene > 1, scene > 2, scene > 3].map(Number);
    last = now;
    if (!still) clock += step;
    printed = toward(printed, 1, 0.75);
    lined = toward(lined, line, 0.75);
    glow = glow.map((value, k) => toward(value, lights[k], 2));
    draw();
    crowd.classList.toggle("is-lined", lined > 0.95);
    if (playing && hover < 0) {
      elapsed += step;
      if (elapsed >= SECONDS) show((scene + 1) % steps.length);
    }
    picks[scene].style.setProperty("--done", playing ? Math.min(1, elapsed / SECONDS) : 1);
    const moving = printed < 1 || lined !== line || glow.some((value, k) => value !== lights[k]);
    if (visible && (moving || playing)) requestAnimationFrame(frame); else running = false;
  }
  function start() { if (!running && visible && rows.length) { running = true; last = performance.now(); requestAnimationFrame(frame); } }

  // ---------- Steps, play and pause ----------
  function show(n) {
    scene = n; elapsed = 0; leave();
    steps.forEach((step, k) => step.classList.toggle("is-on", k === n));
    picks.forEach((pick, k) => { if (k === n) pick.setAttribute("aria-current", "step"); else pick.removeAttribute("aria-current"); });
    label(); start();
  }
  function play(on) {
    playing = on;
    toggle.textContent = on ? "Pause" : "Play";
    find(".crowd-side").setAttribute("aria-live", on ? "off" : "polite");   // a screen reader is not interrupted at each step
    start();
  }

  // ---------- Labels: a few captions written on the picture ----------
  function write(box, i, title, on) {
    box.classList.toggle("is-on", on);
    if (!on) return;
    box.querySelector("b").textContent = title;
    box.querySelector("i").textContent = rows[i][0] || "(text not shown)";
    const [x, y, r] = spots[i], w = box.offsetWidth, h = box.offsetHeight, away = r + 8;
    box.style.left = Math.max(4, Math.min(width + 2 * MARGIN - w - 4, x + away)) + "px";
    box.style.top = (y + away + h > height + 2 * MARGIN ? y - h - away : y + away) + "px";
  }
  function label() {
    if (!spots.length) return;
    const worst = jokes[jokes.length - 1];
    write(tags[0], 0, "1st: the crowd’s favourite", scene === 1 || scene === 3);
    write(tags[1], worst, place(worst), scene === 3);
    write(tags[2], EDITORS, "86th: the editors’ pick", scene === 4);
  }
  function point(event) {
    const box = canvas.getBoundingClientRect(), x = event.clientX - box.left, y = event.clientY - box.top;
    let best = -1, nearest = 10;
    if (lined === 1 && scene > 0) {
      const look = (i, bonus) => { const d = Math.hypot(spots[i][0] - x, spots[i][1] - y) - spots[i][2] - bonus; if (d < nearest) { nearest = d; best = i; } };
      rows.forEach((row, i) => look(i, scene > 2 && row[3] === 2 ? 5 : 0));   // the red dots are easier to catch
    }
    if (best === hover) return;
    if (best < 0) return leave();
    hover = best;
    crowd.classList.add("is-reading");
    write(tip, best, `${place(best)} · score ${rows[best][1].toFixed(2)} · ${number(rows[best][2])} votes`, true);
    draw(); start();
  }
  function leave() { hover = -1; tip.classList.remove("is-on"); crowd.classList.remove("is-reading"); if (!running) draw(); }

  // ---------- Start ----------
  const captions = fetch(crowd.dataset.captions).then((answer) => { if (!answer.ok) throw new Error(answer.status); return answer.json(); });
  const cartoon = new Promise((done, fail) => { const image = new Image(); image.onload = () => done(image); image.onerror = fail; image.src = crowd.dataset.cartoon; });
  Promise.all([captions, cartoon]).then(([data, image]) => {
    rows = data;
    picture = engrave(image, rows.length);
    let seed = 1; const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const cells = rows.map((row, i) => i);          // which caption prints which dot of the picture: at random
    for (let i = cells.length - 1; i > 0; i--) { const j = Math.floor(random() * (i + 1)); [cells[i], cells[j]] = [cells[j], cells[i]]; }
    flakes = rows.map((row, i) => ({ cell: cells[i], x: random(), y: random(), speed: 0.02 + random() * 0.05, turn: random() * 6.28, wait: random() * 0.45, r: 0.8 + random(), drop: 30 + random() * 90 }));
    jokes = rows.map((row, i) => (row[3] === 2 ? i : -1)).filter((i) => i >= 0);
    const body = find(".crowd-versions tbody");
    jokes.forEach((i) => {
      const line = document.createElement("tr");
      [number(i + 1), rows[i][0], number(rows[i][2])].forEach((text) => { const cell = document.createElement("td"); cell.textContent = text; line.append(cell); });
      body.append(line);
    });
    crowd.classList.add("is-live");                 // only now does the picture take its place in the page
    if (still) printed = 1;
    picks.forEach((pick, k) => pick.addEventListener("click", () => { play(false); show(k); }));
    toggle.addEventListener("click", () => play(!playing));
    find(".crowd-replay").addEventListener("click", () => {   // start again: print the picture, then step 1
      printed = still ? 1 : 0; lined = 0; glow = [0, 0, 0]; clock = 0;
      show(0); play(!still);
    });
    canvas.addEventListener("pointermove", point);
    canvas.addEventListener("pointerdown", point);
    canvas.addEventListener("pointerleave", leave);
    new ResizeObserver(layout).observe(canvas);
    new IntersectionObserver((seen) => { visible = seen[seen.length - 1].isIntersecting; start(); }, { threshold: 0.4 }).observe(canvas);
    play(playing); show(0);
  }).catch(() => crowd.classList.remove("is-live"));
})();
