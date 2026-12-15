// Work page behaviour: game cards and detail dialog, filters, slides, mobile menu,
// active nav, click-to-load embeds and back-to-top. Data comes from data.js.
(function ()
{
  const work = window.WORK;
  const htmlEscapes = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };

  function find(selector, root = document)
  {
    return root.querySelector(selector);
  }

  function findAll(selector, root = document)
  {
    return [...root.querySelectorAll(selector)];
  }

  function escapeHtml(value)
  {
    return String(value ?? "").replace(/[&<>"']/g, (character) => htmlEscapes[character]);
  }

  // ── media: a real cover, or a title card when no image exists ──
  function cover(game, className = "")
  {
    if (!game.img)
    {
      return `<div class="titlecard ${className}" role="img" aria-label="${escapeHtml(game.title)}: no public screenshots"><b>${escapeHtml(game.studio)}</b><span>Screenshots not public</span></div>`;
    }

    let position = "";
    if (game.imgPos)
    {
      position = ` style="object-position:${escapeHtml(game.imgPos)}"`;
    }

    return `<img class="${className}" src="../assets/${escapeHtml(game.img)}" alt="${escapeHtml(game.title)} cover" loading="lazy"${position}>`;
  }

  function chipList(technologies)
  {
    return technologies.map((technology) => `<li class="chip">${escapeHtml(technology)}</li>`).join("");
  }

  // ── game cards, grouped ──
  function card(game)
  {
    let metric = "";
    if (game.metric)
    {
      metric = `<span class="metric">${escapeHtml(game.metric[0])} ${escapeHtml(game.metric[1])}</span>`;
    }

    let pillClass = "pill";
    if (game.group === "shipped")
    {
      pillClass = "pill live";
    }

    return `
      <button class="gcard" type="button" data-game="${escapeHtml(game.id)}" aria-haspopup="dialog">
        <div class="media">${cover(game)}</div>
        <div class="body">
          <span class="${pillClass}">${escapeHtml(game.status)}</span>
          <h4>${escapeHtml(game.title)}</h4>
          <p class="meta">${escapeHtml(game.genre)} · ${escapeHtml(game.platform)}</p>
          ${metric}
          <ul class="chips">${chipList(game.tech.slice(0, 3))}</ul>
          <span class="more">View details →</span>
        </div>
      </button>`;
  }

  function gameGroup(group)
  {
    const games = work.games.filter((game) => game.group === group.id);
    return `
      <div class="game-group" data-group="${group.id}">
        <h3 class="sub-title">${escapeHtml(group.title)}</h3>
        <p class="sub-lede">${escapeHtml(group.text)}</p>
        <div class="game-grid">${games.map(card).join("")}</div>
      </div>`;
  }

  find("#game-groups").innerHTML = work.groups.map(gameGroup).join("");

  // ── filters ──
  find(".filters").addEventListener("click", (clickEvent) =>
  {
    const pressed = clickEvent.target.closest("button[data-filter]");
    if (!pressed)
    {
      return;
    }

    const filter = pressed.dataset.filter;
    findAll(".filters button").forEach((button) =>
    {
      button.setAttribute("aria-pressed", String(button === pressed));
    });
    findAll(".game-group").forEach((group) =>
    {
      group.hidden = filter !== "all" && group.dataset.group !== filter;
    });
  });

  // ── detail dialog ──
  const dialog = find("#game-dialog");
  const gamesById = Object.fromEntries(work.games.map((game) => [game.id, game]));

  function detailMedia(game)
  {
    if (!game.shots?.length)
    {
      return cover(game, "dlg-cover");
    }

    const images = game.shots.map((shot, shotIndex) =>
      `<img src="img/games/${escapeHtml(shot)}.jpg" alt="${escapeHtml(game.title)} screenshot ${shotIndex + 1}" loading="lazy">`);
    return `<div class="strip gallery" aria-label="${escapeHtml(game.title)} screenshots">${images.join("")}</div>`;
  }

  function detailFacts(game)
  {
    const facts = [["Studio", game.studio], ["Period", game.period], ["Platform", game.platform], ["Status", game.status]];
    return facts
      .filter(([, value]) => value)
      .map(([label, value]) => `<div><dt>${label}</dt><dd>${escapeHtml(value)}</dd></div>`)
      .join("");
  }

  function detailLinks(game)
  {
    const links = game.links.map(([label, href]) =>
      `<a class="btn btn-primary btn-sm" href="${escapeHtml(href)}" target="_blank" rel="noopener">${escapeHtml(label)} ↗</a>`).join("");

    let caseLink = "";
    if (game.caseStudy)
    {
      caseLink = `<a class="btn btn-sm" href="#${escapeHtml(game.caseStudy)}" data-close>Read the case study</a>`;
    }

    let privateNote = "";
    if (!game.links.length && !game.caseStudy)
    {
      privateNote = `<span class="private-note">No public build or store page · demo on request</span>`;
    }

    return links + caseLink + privateNote;
  }

  function detail(game)
  {
    let metric = "";
    if (game.metric)
    {
      metric = `<div class="dlg-metric"><b>${escapeHtml(game.metric[0])}</b><span>${escapeHtml(game.metric[1])}</span></div>`;
    }

    let built = "";
    if (game.contribution.length)
    {
      const points = game.contribution.map((point) => `<li>${escapeHtml(point)}</li>`).join("");
      built = `<h4>What I built</h4><ul>${points}</ul>`;
    }

    return `
      ${detailMedia(game)}
      <dl class="facts">${detailFacts(game)}</dl>
      <p class="summary">${escapeHtml(game.summary)}</p>
      ${metric}
      ${built}
      <h4>Technology</h4>
      <ul class="chips">${chipList(game.tech)}</ul>
      <div class="dlg-links">${detailLinks(game)}</div>`;
  }

  find("#game-groups").addEventListener("click", (clickEvent) =>
  {
    const gameCard = clickEvent.target.closest(".gcard");
    if (!gameCard)
    {
      return;
    }

    openGame(gameCard.dataset.game);
  });

  function openDialog(title, bodyHtml)
  {
    find("#dlg-title").textContent = title;
    find("#dlg-body").innerHTML = bodyHtml;
    findAll("#dlg-body .strip").forEach(slider);
    if (!dialog.open)
    {
      dialog.showModal();
    }

    find("#dlg-body").scrollTop = 0;
  }

  function openGame(gameId)
  {
    const game = gamesById[gameId];
    openDialog(game.title, detail(game));
  }

  find(".dlg-close").addEventListener("click", () =>
  {
    dialog.close();
  });

  // Closes on the backdrop or the case-study link
  dialog.addEventListener("click", (clickEvent) =>
  {
    if (clickEvent.target === dialog || clickEvent.target.closest("[data-close]"))
    {
      dialog.close();
      return;
    }

    // "Used in" on a design item opens that game's details
    const gameLink = clickEvent.target.closest("[data-open-game]");
    if (gameLink)
    {
      openGame(gameLink.dataset.openGame);
    }
  });

  // ── design and visual work ──
  const designById = Object.fromEntries(work.design.map((item) => [item.id, item]));

  function designCard(item)
  {
    return `
      <button class="gcard dcard" type="button" data-design="${escapeHtml(item.id)}" aria-haspopup="dialog">
        <div class="media"><img src="img/design/${escapeHtml(item.cover)}.jpg" alt="${escapeHtml(item.title)}" loading="lazy"></div>
        <div class="body">
          <span class="pill">${escapeHtml(item.category)}</span>
          <h4>${escapeHtml(item.title)}</h4>
          <p class="meta">${escapeHtml(item.tool)} · ${item.images.length} images</p>
          <span class="more">View the set →</span>
        </div>
      </button>`;
  }

  function designImages(item)
  {
    const slides = item.images.map(([file, caption]) =>
      `<figure><img src="img/design/${escapeHtml(file)}.jpg" alt="${escapeHtml(caption)}" loading="lazy"><figcaption>${escapeHtml(caption)}</figcaption></figure>`);
    return `<div class="strip gallery" aria-label="${escapeHtml(item.title)} images">${slides.join("")}</div>`;
  }

  function designDetail(item)
  {
    const steps = item.process.map((step) => `<li>${escapeHtml(step)}</li>`).join("");
    const game = gamesById[item.game];

    let note = "";
    if (item.note)
    {
      note = `<p class="private-note">${escapeHtml(item.note)}</p>`;
    }

    return `
      ${designImages(item)}
      <dl class="facts">
        <div><dt>Made with</dt><dd>${escapeHtml(item.tool)}</dd></div>
        <div><dt>Type</dt><dd>${escapeHtml(item.category)}</dd></div>
        <div><dt>Used in</dt><dd>${escapeHtml(game.title)}</dd></div>
      </dl>
      <p class="summary">${escapeHtml(item.summary)}</p>
      <h4>How it was made</h4>
      <ul>${steps}</ul>
      ${note}
      <div class="dlg-links"><button class="btn btn-sm" type="button" data-open-game="${escapeHtml(game.id)}">See ${escapeHtml(game.title)} →</button></div>`;
  }

  find("#design-grid").innerHTML = work.design.map(designCard).join("");

  find("#design-grid").addEventListener("click", (clickEvent) =>
  {
    const designButton = clickEvent.target.closest(".dcard");
    if (!designButton)
    {
      return;
    }

    const item = designById[designButton.dataset.design];
    openDialog(item.title, designDetail(item));
  });

  // ── public source code ──
  function repoItem(repo)
  {
    const url = "https://github.com/abhinandand91-debug/" + repo.name;
    return `<li><a href="${escapeHtml(url)}" target="_blank" rel="noopener"><b>${escapeHtml(repo.name)}</b><span>${escapeHtml(repo.text)}</span><i>GitHub ↗</i></a></li>`;
  }

  find("#repo-list").innerHTML = work.code.map(repoItem).join("");

  // ── gameplay screenshots: one from each game in turn, so the first screen shows variety ──
  function gameplaySlides()
  {
    const gamesWithShots = work.games.filter((game) => game.shots?.length);
    const longest = Math.max(...gamesWithShots.map((game) => game.shots.length));
    const slides = [];
    for (let round = 0; round < longest; round++)
    {
      gamesWithShots.forEach((game) =>
      {
        const shot = game.shots[round];
        if (shot)
        {
          slides.push(`<figure><img src="img/games/${escapeHtml(shot)}.jpg" alt="${escapeHtml(game.title)} gameplay" loading="lazy"><figcaption>${escapeHtml(game.title)}</figcaption></figure>`);
        }
      });
    }

    return slides.join("");
  }

  find("#gameplay-strip").innerHTML = gameplaySlides();

  // ── slides: arrows, counter and arrow keys over a swipeable strip ──
  function slider(strip)
  {
    if (strip.dataset.ready)
    {
      return;
    }

    strip.dataset.ready = "1";
    strip.tabIndex = 0;
    const frame = document.createElement("div");
    frame.className = "slides";
    strip.before(frame);
    frame.append(strip);
    frame.insertAdjacentHTML("beforeend",
      `<button class="slide-btn prev" type="button" aria-label="Previous screenshot">‹</button>` +
      `<button class="slide-btn next" type="button" aria-label="Next screenshot">›</button>` +
      `<span class="slide-count" aria-live="polite"></span>`);
    const previousButton = find(".prev", frame);
    const nextButton = find(".next", frame);
    const counter = find(".slide-count", frame);

    function slides()
    {
      return [...strip.children];
    }

    function currentIndex()
    {
      let current = 0;
      slides().forEach((slide, slideIndex) =>
      {
        if (slide.offsetLeft <= strip.scrollLeft + 4)
        {
          current = slideIndex;
        }
      });
      return current;
    }

    function atEnd()
    {
      return strip.scrollLeft + strip.clientWidth >= strip.scrollWidth - 4;
    }

    function update()
    {
      const total = slides().length;
      let shown = currentIndex() + 1;
      if (atEnd())
      {
        shown = total;
      }

      counter.textContent = `${shown} / ${total}`;
      previousButton.disabled = strip.scrollLeft <= 4;
      nextButton.disabled = atEnd();
    }

    function move(step)
    {
      const allSlides = slides();
      const target = Math.min(allSlides.length - 1, Math.max(0, currentIndex() + step));
      strip.scrollTo({ left: allSlides[target].offsetLeft, behavior: "smooth" });
    }

    previousButton.addEventListener("click", () =>
    {
      move(-1);
    });
    nextButton.addEventListener("click", () =>
    {
      move(1);
    });
    strip.addEventListener("keydown", (keyEvent) =>
    {
      if (keyEvent.key === "ArrowRight")
      {
        keyEvent.preventDefault();
        move(1);
      }

      if (keyEvent.key === "ArrowLeft")
      {
        keyEvent.preventDefault();
        move(-1);
      }
    });
    strip.addEventListener("scroll", () =>
    {
      requestAnimationFrame(update);
    }, { passive: true });
    strip.addEventListener("load", update, true);
    window.addEventListener("resize", update);
    update();
  }

  findAll(".strip").forEach(slider);

  // ── whole covers: the image fits, a blurred copy fills the frame ──
  findAll(".mosaic figure, .gcard .media").forEach((frame) =>
  {
    const image = find("img", frame);
    if (!image)
    {
      return;
    }

    const backdrop = image.cloneNode();
    backdrop.className = "backdrop";
    backdrop.alt = "";
    backdrop.setAttribute("aria-hidden", "true");
    frame.prepend(backdrop);
  });

  // ── mobile menu ──
  const menuButton = find(".menu-btn");
  const nav = find("#nav");
  menuButton.addEventListener("click", () =>
  {
    const open = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(open));
  });
  nav.addEventListener("click", (clickEvent) =>
  {
    if (clickEvent.target.closest("a"))
    {
      nav.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
    }
  });

  // ── active nav item follows the section in view ──
  const navLinks = Object.fromEntries(findAll(".nav a").map((link) => [link.getAttribute("href").slice(1), link]));
  const sectionWatcher = new IntersectionObserver((entries) =>
  {
    entries.forEach((entry) =>
    {
      if (!entry.isIntersecting)
      {
        return;
      }

      Object.values(navLinks).forEach((link) =>
      {
        link.removeAttribute("aria-current");
      });
      navLinks[entry.target.id]?.setAttribute("aria-current", "true");
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  findAll("[data-section]").forEach((section) =>
  {
    sectionWatcher.observe(section);
  });

  // ── embeds load only when asked (keeps the page light) ──
  findAll(".embed").forEach((embed) =>
  {
    find(".poster", embed).addEventListener("click", () =>
    {
      embed.innerHTML = `<iframe src="${escapeHtml(embed.dataset.embed)}" title="${escapeHtml(embed.dataset.title)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
    });
  });

  // ── back to top ──
  const toTop = find(".to-top");
  window.addEventListener("scroll", () =>
  {
    toTop.classList.toggle("show", window.scrollY > 900);
  }, { passive: true });
  toTop.addEventListener("click", () =>
  {
    window.scrollTo({ top: 0 });
  });
})();
