// Renders the LinkedIn-style profile page from window.CONTENT (content.js).
(function () {
  const C = window.CONTENT;
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const initials = (s) => s.split(/\s+/).filter((w) => /^[A-Za-z0-9]/.test(w)).slice(0, 2).map((w) => w[0].toUpperCase()).join("");
  const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const fmtDate = (d) => { const m = /^(\d{2})\.(\d{4})$/.exec(d); return m ? `${MONTHS[+m[1] - 1]} ${m[2]}` : d === "PRESENT" ? "Present" : d; };
  const byTitle = Object.fromEntries(C.projects.map((p) => [p.title, p]));

  // header and profile card
  document.querySelectorAll(".cv-link").forEach((a) => (a.href = C.cv));
  $("cover").style.setProperty("--cover-img", `url("${C.cover}")`);
  $("avatar").src = C.photo; $("avatar").alt = C.name;
  $("name").textContent = C.name;
  $("headline").textContent = C.headline || C.role;
  $("location").textContent = C.location;
  $("statline").textContent = C.statline || C.stats.map((s) => `${s.n} ${s.l}`).join(" · ");
  $("mail-btn").href = `mailto:${C.email}`;
  const openTo = "Senior Unity, slot and casino game, full-stack, prototype and multiplayer roles. Open to relocating (Dubai / UAE and worldwide) or remote; available immediately.";
  $("open-to").innerHTML = `<b>Open to work</b>${esc(openTo)}`;

  // about
  $("about-text").innerHTML = (C.about || [C.tagline]).map((p) => `<p>${esc(p)}</p>`).join("");

  // featured: showreel + featured projects
  const r = C.showreel;
  if (r) {
    $("reel").src = r.src; $("reel").poster = r.poster;
    $("reel-title").textContent = r.title; $("reel-text").textContent = r.text;
  } else { document.querySelector(".reel").remove(); }
  const renderCards = (titles) => (titles || []).map((title) => byTitle[title]).filter(Boolean).map((p) => {
    const href = p.links?.[0]?.href || "#projects";
    const ext = href.startsWith("http") ? ' target="_blank" rel="noopener"' : "";
    return `<a class="feat" href="${esc(href)}"${ext}>${p.img ? `<img src="${esc(p.img)}" alt="" loading="lazy">` : ""}<div><b>${esc(p.title)}</b><span>${esc(p.text)}</span></div></a>`;
  }).join("");
  $("feat-row").innerHTML = renderCards(C.featured);

  // slot and casino games
  $("slot-text").textContent = C.slots.text;
  $("slot-points").innerHTML = C.slots.points.map((point) => `<li><b>${esc(point.title)}</b> ${esc(point.text)}</li>`).join("");
  $("slot-row").innerHTML = renderCards(C.slots.games);
  $("slot-more").href = C.slots.page;

  // experience, newest first
  $("exp").innerHTML = [...C.experience].reverse().map((e) => `
    <li><div class="logo">${esc(initials(e.company))}</div><div>
      <h3>${esc(e.role)}</h3>
      <p class="sub">${e.link ? `<a href="${esc(e.link)}" target="_blank" rel="noopener">${esc(e.company)}</a>` : esc(e.company)}</p>
      <p class="dates">${esc(fmtDate(e.from))} – ${esc(fmtDate(e.to))} · ${esc(e.place)}</p>
      <ul>${e.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
    </div></li>`).join("");

  // projects with direction filter
  const dirs = [{ id: "all", title: "All" }, ...C.layers.map((l) => ({ id: l.id, title: l.name }))];
  let current = "all";
  const renderChips = () => {
    $("chips").innerHTML = dirs.map((d) => {
      const n = d.id === "all" ? C.projects.length : C.projects.filter((p) => p.layer === d.id).length;
      return `<button class="chip" role="tab" aria-selected="${d.id === current}" data-dir="${d.id}">${esc(d.title)} (${n})</button>`;
    }).join("");
  };
  const renderProjects = () => {
    const list = C.projects.filter((p) => current === "all" || p.layer === current);
    $("proj-grid").innerHTML = list.map((p) => `
      <article class="proj">
        <div class="img" ${p.img ? `style="background-image:url('${esc(p.img)}');background-position:${esc(p.imgPos || "center")}"` : ""}>${p.img ? "" : esc(initials(p.title))}</div>
        <div class="body">
          <h3>${esc(p.title)}</h3>
          <p>${esc(p.text)}</p>
          <div class="tags">${(p.tags || []).map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>
          ${p.links?.length ? `<div class="plinks">${p.links.map((l) => `<a href="${esc(l.href)}" target="_blank" rel="noopener">${esc(l.label.charAt(0) + l.label.slice(1).toLowerCase())}</a>`).join("")}</div>` : ""}
        </div>
      </article>`).join("");
  };
  $("chips").addEventListener("click", (ev) => {
    const b = ev.target.closest(".chip"); if (!b) return;
    current = b.dataset.dir; renderChips(); renderProjects();
  });
  renderChips(); renderProjects();

  // skills
  const groups = [...C.layers.map((l) => [l.name, l.stack]), ...(C.aiSkills ? [["AI-first engineering", C.aiSkills]] : [])];
  $("skill-groups").innerHTML = groups.map(([g, items]) =>
    `<div class="sk"><h3>${esc(g)}</h3><div class="pills">${items.map((i) => `<span class="pill">${esc(i)}</span>`).join("")}</div></div>`).join("");

  // education
  $("edu").innerHTML = C.education.map((e) => `
    <li><div class="logo">${esc(initials(e.title))}</div><div>
      <h3>${esc(e.title)}</h3><p class="sub">${esc(e.place)}</p><p class="dates">${esc(e.year)}</p><p class="muted">${esc(e.details)}</p>
    </div></li>`).join("");

  // side: contact links and talks
  $("links").innerHTML = [
    `<li><span>Email</span><a href="mailto:${esc(C.email)}">${esc(C.email)}</a></li>`,
    ...C.links.map((l) => `<li><span>${esc(l.label)}</span><a href="${esc(l.href)}" target="_blank" rel="noopener">${esc(l.value)}</a></li>`),
    `<li><span>Resume</span><a href="${esc(C.cv)}" download="Abhinandan_Dharmadhikari_Resume.pdf">Download PDF</a></li>`,
  ].join("");
  $("talks").innerHTML = (C.talks || []).map((t) => `<div class="talk"><b>${esc(t.title)}</b><span class="muted">${esc(t.place)} · ${esc(t.year)}</span></div>`).join("");

  // arcade: itch.io embeds load only when picked
  $("arc-list").innerHTML = (C.arcade || []).map((g, i) =>
    `<button type="button" aria-pressed="false" data-i="${i}"><img src="${esc(g.img)}" alt=""><div><b>${esc(g.title)}</b><span>${esc(g.genre)}</span></div></button>`).join("");
  $("arc-list").addEventListener("click", (ev) => {
    const b = ev.target.closest("button"); if (!b) return;
    const g = C.arcade[+b.dataset.i];
    $("arc-list").querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", x === b));
    $("arc-screen").innerHTML = `<iframe src="https://itch.io/embed-upload/${esc(g.upload)}?color=111111" allow="autoplay; fullscreen; gamepad" allowfullscreen title="${esc(g.title)}"></iframe>`;
  });

  $("foot").textContent = `© ${new Date().getFullYear()} ${C.name}`;
})();
