(() => {
  const C = window.CONTENT;
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => [...document.querySelectorAll(s)];
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const ext = (href, label, cls = "") => `<a class="${cls}" href="${esc(href)}" target="_blank" rel="noopener">${esc(label)}</a>`;
  const BRANDS = { mpl: "MPL", github: "GitHub", "google play": "Google Play", gumroad: "Gumroad" };
  const nice = (s) => (s.charAt(0) + s.slice(1).toLowerCase()).replace(/\b(mpl|github|google play|gumroad)\b/gi, (w) => BRANDS[w.toLowerCase()]);
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ── identity ── */
  $("#name").textContent = C.name;
  $("#role").textContent = C.role;
  $("#photo").src = C.photo;
  $("#photo").alt = C.name;
  $("#tagline").textContent = C.tagline;
  $("#where").textContent = C.location;
  $("#stats").innerHTML = C.stats.map((s) => `<li><b>${esc(s.n)}</b><span>${esc(s.l.toLowerCase())}</span></li>`).join("");
  $$(".cv").forEach((a) => { a.href = C.cv; a.download = C.name.replace(/\s+/g, "_") + "_Resume.pdf"; });

  /* ── layers ── */
  const shortText = (t) => t.length > 190 ? t.slice(0, t.lastIndexOf(" ", 180)) + "…" : t;
  const card = (p) => {
    const long = p.text.length > 190;
    const links = (p.links || []).map((l) => ext(l.href, nice(l.label) + " ↗")).join("");
    return `<article class="card${p.img ? "" : " noimg"}">
      ${p.img ? `<img src="${esc(p.img)}" alt="" loading="lazy" style="object-position:${esc(p.imgPos || "center")}">` : ""}
      <div class="body">
        <h3>${esc(p.title)}</h3>
        ${long ? `<details><summary>${esc(shortText(p.text))} <u>more</u></summary><p>${esc(p.text)}</p></details>` : `<p>${esc(p.text)}</p>`}
        <p class="tags">${p.tags.map(esc).join(" · ")}</p>
        <p class="links">${links || (p.source === "private" ? "<span>Private repo · ask for a demo</span>" : "")}</p>
      </div>
    </article>`;
  };

  // client layer is long, so it is split into groups
  const clientGroups = [
    ["Shipped at studios", (p) => p.source === "work"],
    ["My games", (p) => p.source === "itch"],
    ["Source, prototypes and experiments", (p) => p.source === "github" || p.source === "private"],
  ];

  $("#layers").innerHTML = C.layers.map((l, i) => {
    const mine = C.projects.filter((p) => p.layer === l.id);
    const grid = (list) => `<div class="grid">${list.map(card).join("")}</div>`;
    const body = l.id === "client"
      ? clientGroups.map(([t, f], g) => {
          const list = mine.filter(f);
          const head = `<h4>${t} <small>${list.length}</small></h4>`;
          return g === 2 ? `<details class="fold"><summary>${head}</summary>${grid(list)}</details>` : head + grid(list) + (g === 1 ? `<div class="arcade" id="arcade"></div>` : "");
        }).join("")
      : grid(mine);
    return `<section class="layer" id="${l.id}" data-l="${l.id}">
      <div class="layer-head">
        <p class="num">Layer ${i + 1} of ${C.layers.length} · ${esc(l.name)}</p>
        <h2>${esc(l.title)}</h2>
        <p>${esc(l.text)}</p>
        <ul class="stack">${l.stack.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>
      </div>
      <div class="layer-body">${body}</div>
    </section>`;
  }).join("");

  /* ── playable arcade (itch.io embeds load only on request) ── */
  const arcade = $("#arcade");
  let current = 0;
  const showGame = (i, play) => {
    current = i;
    const g = C.arcade[i];
    arcade.querySelector(".screen").innerHTML = play
      ? `<iframe src="https://itch.io/embed-upload/${esc(g.upload)}?color=14161a" allow="autoplay; fullscreen; gamepad" allowfullscreen title="${esc(g.title)}"></iframe>`
      : `<img src="${esc(g.img)}" alt=""><button type="button" class="btn solid" data-play>▶ Play ${esc(g.title)}</button>`;
    arcade.querySelector(".open").innerHTML = ext(g.page, `Open ${g.title} on itch.io ↗`) + (play ? ` <button type="button" class="btn" data-stop>■ Stop</button>` : "");
    arcade.querySelectorAll("[data-game]").forEach((b, k) => b.setAttribute("aria-pressed", k === i));
  };
  arcade.innerHTML = `<h4>Play one here</h4><div class="chips">${C.arcade.map((g, i) => `<button type="button" data-game="${i}">${esc(g.title)}</button>`).join("")}</div><div class="screen"></div><p class="open"></p>`;
  arcade.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.dataset.game !== undefined) showGame(+b.dataset.game, false);
    else showGame(current, "play" in b.dataset);
  });
  showGame(0, false);

  /* ── full index ── */
  const names = Object.fromEntries(C.layers.map((l) => [l.id, l.name]));
  let filter = "all";
  const renderIndex = () => {
    $("#filters").innerHTML = [["all", "All"], ...C.layers.map((l) => [l.id, l.name])].map(([id, n]) =>
      `<button type="button" data-f="${id}" aria-pressed="${filter === id}">${esc(n)} <small>${id === "all" ? C.projects.length : C.projects.filter((p) => p.layer === id).length}</small></button>`).join("");
    $("#table").innerHTML = C.projects.filter((p) => filter === "all" || p.layer === filter).map((p) =>
      `<div class="tr" data-l="${p.layer}"><b>${esc(p.title)}</b><span>${esc(names[p.layer])}</span><span>${p.tags.slice(0, 3).map(esc).join(" · ")}</span>${p.links && p.links[0] ? ext(p.links[0].href, "Open ↗") : "<span></span>"}</div>`).join("");
  };
  $("#filters").addEventListener("click", (e) => {
    const b = e.target.closest("[data-f]");
    if (!b) return;
    filter = b.dataset.f;
    renderIndex();
    $(`[data-f="${filter}"]`).focus();
  });
  renderIndex();

  /* ── career ── */
  $("#gitlog").innerHTML = [...C.experience].reverse().map((x) => `
    <li class="${x.to === "PRESENT" ? "head" : ""}">
      <time>${esc(x.from)} → ${esc(x.to.toLowerCase())}</time>
      <div><h3>${x.link ? ext(x.link, x.company + " ↗") : esc(x.company)}</h3>
      <p>${esc(x.role)}${x.place ? " · " + esc(x.place) : ""}</p>
      <ul>${(x.points || []).map((p) => `<li>${esc(p)}</li>`).join("")}</ul></div>
    </li>`).join("");
  $("#talks").innerHTML = C.talks.map((t) => `<p><b>${esc(t.title)}</b><br><small>${esc(t.place)}${t.place.includes(t.year) ? "" : " · " + esc(t.year)}</small><br>${esc(t.text)}</p>`).join("");
  $("#edu").innerHTML = C.education.map((e) => `<p><b>${esc(e.title)}</b><br><small>${esc(e.year)} · ${esc(e.place)}</small></p>`).join("");
  $("#langs").textContent = "English (fluent), Hindi (native), Marathi (native), Kannada (conversational)";

  /* ── contact ── */
  $("#links").innerHTML = [{ label: "Email", value: C.email, href: "mailto:" + C.email }, ...C.links].map((l) =>
    `<div><dt>${esc(l.label)}</dt><dd><a href="${esc(l.href)}"${l.href.startsWith("mailto:") ? "" : ' target="_blank" rel="noopener"'}>${esc(l.value)}</a></dd></div>`).join("");
  $("#copy").addEventListener("click", async (e) => {
    try { await navigator.clipboard.writeText(C.email); e.target.textContent = "Copied ✓"; }
    catch { e.target.textContent = C.email; }
    setTimeout(() => (e.target.textContent = "Copy email"), 2000);
  });
  $("#bless").innerHTML = C.blessings.length ? `<p>With the blessings of</p><div>${C.blessings.map((b) => `<figure><img src="${esc(b.img)}" alt="${esc(b.name)}" loading="lazy">${b.name ? `<figcaption>${esc(b.name)}</figcaption>` : ""}</figure>`).join("")}</div>` : "";
  $("#foot").textContent = `© ${new Date().getFullYear()} ${C.name}`;

  /* ── the request simulation ── */
  const PLATES = [
    ["client", "Client", "Unity"], ["network", "Network", "WebSocket"], ["server", "Server", "Node.js"], ["data", "Data", "PostgreSQL"],
  ];
  $("#plates").innerHTML = PLATES.map(([id, n, t]) => `<li data-p="${id}"><b>${n}</b><span>${t}</span><i></i></li>`).join("");
  const wait = (ms) => new Promise((r) => setTimeout(r, calm ? 0 : ms));
  let wallet = 100, request = 0, busy = false;

  const hop = async (plate, text, kind = "") => {
    $$("#plates li").forEach((li) => li.classList.toggle("on", li.dataset.p === plate));
    const li = document.createElement("li");
    li.className = kind;
    li.textContent = `${plate.padEnd(7)} ${text}`;
    $("#log").append(li);
    $("#log").scrollTop = 1e6;
    await wait(520);
  };

  async function run() {
    if (busy) return;
    busy = true;
    $("#tap").disabled = true;
    $("#log").innerHTML = "";
    const cheat = $("#cheat").checked, lossy = $("#lossy").checked;
    const id = "req-" + String(++request).padStart(3, "0");
    const score = cheat ? 999999 : 1200;
    $("#verdict").className = "";
    $("#verdict").textContent = "In flight…";

    await hop("client", `claim ${id}, score=${score}`);
    await hop("network", "send over socket");
    if (lossy) {
      await hop("network", "no reply, retry same id", "warn");
    }
    await hop("server", "check the token, replay the score");
    if (cheat) {
      await hop("server", "score does not match: rejected", "bad");
      await hop("client", "show server state, wallet unchanged");
      $("#verdict").className = "bad";
      $("#verdict").textContent = "Rejected: the server owns the truth";
    } else {
      await hop("data", `credit +50 once, key=${id}`);
      wallet += 50;
      $("#wallet").textContent = wallet;
      if (lossy) await hop("data", "retry arrives: key exists, skipped", "warn");
      await hop("client", `confirmed, wallet=${wallet}`, "good");
      $("#verdict").className = "good";
      $("#verdict").textContent = lossy ? "Sent twice, credited once" : "Accepted";
    }
    $$("#plates li").forEach((li) => li.classList.remove("on"));
    $("#tap").disabled = false;
    busy = false;
  }
  $("#tap").addEventListener("click", run);

  /* ── highlight the layer you are in ── */
  const sections = $$("main > section[id], .layer");
  let queued = false;
  const spy = () => {
    queued = false;
    let cur = sections[0];
    for (const s of sections) if (s.getBoundingClientRect().top < innerHeight * 0.4) cur = s;
    $$(".top nav a").forEach((a) => {
      const on = a.getAttribute("href") === "#" + cur.id;
      a.classList.toggle("active", on);
      if (on) {
        const nav = a.parentElement;
        if (nav.scrollWidth > nav.clientWidth) nav.scrollLeft = a.offsetLeft - nav.offsetLeft - 20;
      }
    });
  };
  addEventListener("scroll", () => { if (!queued) { queued = true; requestAnimationFrame(spy); } }, { passive: true });
  spy();

  // content is rendered by script, so jump to a deep link after it exists
  if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
})();
