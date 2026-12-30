// Slot page behaviour: the playable demo and the maths lab.
(function ()
{
  const PAID_SPINS = 1000000;
  const LARGEST_SEED = 4294967296;

  function find(selector)
  {
    return document.querySelector(selector);
  }

  // ── playable demo: loads only when asked, because it is 5 MB ──
  const demoScreen = find("#demo-screen");
  const sceneButtons = [...document.querySelectorAll("[data-scene]")];

  function showScene(sceneName)
  {
    const frame = document.createElement("iframe");
    frame.src = `play/index.html?scene=${sceneName}`;
    frame.title = "SlotKit slot game demo";
    frame.allow = "autoplay; fullscreen";
    demoScreen.replaceChildren(frame);

    sceneButtons.forEach((button) =>
    {
      button.setAttribute("aria-pressed", String(button.dataset.scene === sceneName));
    });
  }

  sceneButtons.forEach((button) =>
  {
    button.addEventListener("click", () => showScene(button.dataset.scene));
  });
  find("#demo-start").addEventListener("click", () => showScene("bonus"));

  // ── maths lab ──
  const machineSelect = find("#lab-machine");
  const machineText = find("#lab-text");
  const runButton = find("#lab-run");
  const problemList = find("#lab-problems");
  const runLabel = runButton.textContent;
  const payoutWorker = new Worker("lab/payoutWorker.js");

  function showProblems(problems)
  {
    const items = problems.map((problem) =>
    {
      const item = document.createElement("li");
      item.textContent = problem;
      return item;
    });
    problemList.replaceChildren(...items);
    problemList.hidden = problems.length === 0;
  }

  function showNumbers(report)
  {
    const isMeasured = report.returnPercent !== undefined;
    const numberFormat = new Intl.NumberFormat("en");
    find("#lab-rtp").textContent = isMeasured ? `${report.returnPercent.toFixed(2)}%` : "–";
    find("#lab-hit").textContent = isMeasured ? `${report.hitPercent.toFixed(1)}%` : "–";
    find("#lab-paid").textContent = isMeasured ? numberFormat.format(report.paidSpins) : "–";
    find("#lab-free").textContent = isMeasured ? numberFormat.format(report.freeSpins) : "–";
    find("#lab-time").textContent = isMeasured ? `${(report.milliseconds / 1000).toFixed(2)} s` : "–";
  }

  function finishRun(report)
  {
    runButton.disabled = false;
    runButton.textContent = runLabel;
    showProblems(report.problems);
    showNumbers(report);
  }

  function runMachine()
  {
    runButton.disabled = true;
    runButton.textContent = "Playing…";
    payoutWorker.postMessage({
      machineText: machineText.value,
      paidSpins: PAID_SPINS,
      seed: Math.floor(Math.random() * LARGEST_SEED),
    });
  }

  async function loadMachine()
  {
    try
    {
      const response = await fetch(`lab/${machineSelect.value}.json`);
      if (!response.ok)
      {
        throw new Error(`status ${response.status}`);
      }
      machineText.value = await response.text();
      machineText.scrollTop = 0;
      showProblems([]);
      showNumbers({});
    }
    catch (error)
    {
      showProblems([`The machine file did not load (${error.message}). Reload the page to try again.`]);
    }
  }

  payoutWorker.addEventListener("message", (message) => finishRun(message.data));
  payoutWorker.addEventListener("error", () => finishRun({ problems: ["The simulator stopped. Reload the page to try again."] }));
  runButton.addEventListener("click", runMachine);
  machineSelect.addEventListener("change", loadMachine);
  find("#lab-reset").addEventListener("click", loadMachine);
  loadMachine();
}());
