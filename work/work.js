// Work page behaviour: game cards and detail dialog, filters, mobile menu,
// active nav, click-to-load embeds and back-to-top. Data comes from data.js.
(function () {
  const W = window.WORK;
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // ── media: a real cover, or a title card when no image exists ──
  function cover(game, cls = "") {
    if (game.img) {
      const pos = game.imgPos ? ` style="object-position:${esc(game.imgPos)}"` : "";
      return `<img class="${cls}" src="../assets/${esc(game.img)}" alt="${esc(game.title)} cover" loading="lazy"${pos}>`;
    }
    return `<div class="titlecard ${cls}" role="img" aria-label="${esc(game.title)}: no public screenshots"><b>${esc(game.studio)}</b><span>Screenshots not public</span></div>`;
  }

  // ── game cards, grouped ──
  function card(game) {
    const metric = game.metric ? `<span class="metric">${esc(game.metric[0])} ${esc(game.metric[1])}</span>` : "";
    const chips = game.tech.slice(0, 3).map((t) => `<li class="chip">${esc(t)}</li>`).join("");
    return `
      <button class="gcard" type="button" data-game="${esc(game.id)}" aria-haspopup="dialog">
        <div class="media">${cover(game)}</div>
        <div class="body">
          <span class="pill${game.group === "shipped" ? " live" : ""}">${esc(game.status)}</span>
          <h4>${esc(game.title)}</h4>
          <p class="meta">${esc(game.genre)} · ${esc(game.platform)}</p>
          ${metric}
          <ul class="chips">${chips}</ul>
          <span class="more">View details →</span>
        </div>
      </button>`;
  }

  $("#game-groups").innerHTML = W.groups.map((g) => {
    const games = W.games.filter((x) => x.group === g.id);
    return `
      <div class="game-group" data-group="${g.id}">
        <h3 class="sub-title">${esc(g.title)}</h3>
        <p class="sub-lede">${esc(g.text)}</p>
        <div class="game-grid">${games.map(card).join("")}</div>
      </div>`;
  }).join("");

  // ── filters ──
  $(".filters").addEventListener("click", (ev) => {
    const btn = ev.target.closest("button[data-filter]");
    if (!btn) return;
    const f = btn.dataset.filter;
    $$(".filters button").forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
    $$(".game-group").forEach((g) => { g.hidden = f !== "all" && g.dataset.group !== f; });
  });

  // ── detail dialog ──
  const dialog = $("#game-dialog");
  const byId = Object.fromEntries(W.games.map((g) => [g.id, g]));

  function detail(game) {
    const media = game.shots?.length
      ? `<div class="gallery">${game.shots.map((s, i) => `<img src="img/games/${esc(s)}.jpg" alt="${esc(game.title)} screenshot ${i + 1}" loading="lazy">`).join("")}</div>`
      : cover(game, "dlg-cover");
    const facts = [["Studio", game.studio], ["Period", game.period], ["Platform", game.platform], ["Status", game.status]]
      .filter(([, v]) => v)
      .map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("");
    const metric = game.metric ? `<div class="dlg-metric"><b>${esc(game.metric[0])}</b><span>${esc(game.metric[1])}</span></div>` : "";
    const built = game.contribution.length
      ? `<h4>What I built</h4><ul>${game.contribution.map((c) => `<li>${esc(c)}</li>`).join("")}</ul>` : "";
    const caseLink = game.caseStudy ? `<a class="btn btn-sm" href="#${esc(game.caseStudy)}" data-close>Read the case study</a>` : "";
    const links = game.links.map(([label, href]) => `<a class="btn btn-primary btn-sm" href="${esc(href)}" target="_blank" rel="noopener">${esc(label)} ↗</a>`).join("");
    const none = !game.links.length && !game.caseStudy ? `<span class="private-note">No public build or store page · demo on request</span>` : "";
    return `
      ${media}
      <dl class="facts">${facts}</dl>
      <p class="summary">${esc(game.summary)}</p>
      ${metric}
      ${built}
      <h4>Technology</h4>
      <ul class="chips">${game.tech.map((t) => `<li class="chip">${esc(t)}</li>`).join("")}</ul>
      <div class="dlg-links">${links}${caseLink}${none}</div>`;
  }

  $("#game-groups").addEventListener("click", (ev) => {
    const btn = ev.target.closest(".gcard");
    if (!btn) return;
    const game = byId[btn.dataset.game];
    $("#dlg-title").textContent = game.title;
    $("#dlg-body").innerHTML = detail(game);
    dialog.showModal();
    $("#dlg-body").scrollTop = 0;
  });
  $(".dlg-close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (ev) => {
    if (ev.target === dialog || ev.target.closest("[data-close]")) dialog.close(); // backdrop or case-study link
  });

  // ── mobile menu ──
  const menuBtn = $(".menu-btn");
  const nav = $("#nav");
  menuBtn.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(open));
  });
  nav.addEventListener("click", (ev) => {
    if (ev.target.closest("a")) { nav.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); }
  });

  // ── active nav item follows the section in view ──
  const links = Object.fromEntries($$(".nav a").map((a) => [a.getAttribute("href").slice(1), a]));
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      Object.values(links).forEach((a) => a.removeAttribute("aria-current"));
      links[e.target.id]?.setAttribute("aria-current", "true");
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  $$("[data-section]").forEach((s) => spy.observe(s));

  // ── embeds load only when asked (keeps the page light) ──
  $$(".embed").forEach((box) => {
    $(".poster", box).addEventListener("click", () => {
      box.innerHTML = `<iframe src="${esc(box.dataset.embed)}" title="${esc(box.dataset.title)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
    });
  });

  // ── back to top ──
  const toTop = $(".to-top");
  window.addEventListener("scroll", () => toTop.classList.toggle("show", window.scrollY > 900), { passive: true });
  toTop.addEventListener("click", () => window.scrollTo({ top: 0 }));
})();
