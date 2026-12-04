/* 화면 렌더링 스크립트 — 내용 수정은 config.js / projects.js 에서 하세요. */
(function () {
  const SITE = window.SITE || {};
  const PROJECTS = window.PROJECTS || [];

  const esc = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // 이메일 링크: Apple 기기(iPhone·iPad·Mac)·Android → 기본 메일 앱(mailto),
  // Windows 등 그 외 PC → Gmail 작성 창을 새 탭으로 엽니다.
  const ua = navigator.userAgent || "";
  const plat = (navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || "";
  const isApple = /Mac|iPhone|iPad|iPod/i.test(plat) || /iPhone|iPad|iPod|Macintosh/i.test(ua);
  const isAndroid = /Android/i.test(ua);
  const useNativeMail = isApple || isAndroid;

  function resolveLink(l) {
    const url = String(l.url || "");
    if (/^mailto:/i.test(url) && !useNativeMail) {
      const to = url.replace(/^mailto:/i, "").split("?")[0];
      return { url: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(to)}`, newTab: true };
    }
    return { url, newTab: /^mailto:/i.test(url) ? false : l.newTab };
  }

  const linkAttrs = (l) => {
    const r = resolveLink(l);
    return `href="${esc(r.url)}"` + (r.newTab ? ' target="_blank" rel="noopener noreferrer"' : "");
  };

  const projectUrl = (p) => `project.html?p=${encodeURIComponent(p.slug)}`;

  function renderHeader() {
    const el = document.querySelector("[data-header]");
    if (!el) return;
    const page = document.body.dataset.page;
    el.innerHTML = `
      <nav class="nav" aria-label="Main">
        ${(SITE.nav || [])
          .map((n) => {
            const active =
              (page === "home" && n.url === "index.html") ||
              ((page === "works" || page === "project") && n.url === "works.html");
            return `<a ${linkAttrs(n)}${active ? ' aria-current="page"' : ""}>${esc(n.label)}</a>`;
          })
          .join("")}
      </nav>`;
  }

  function renderHome() {
    const hero = document.querySelector("[data-hero]");
    if (hero) {
      hero.innerHTML = `
        <div class="hero__photo">
          <img src="${esc(SITE.profileImage)}" alt="${esc(SITE.name)}" />
        </div>
        <div class="hero__text">
          <p class="hero__greeting">${esc(SITE.greeting)}</p>
          <h1 class="hero__name">${esc(SITE.name)}</h1>
          <p class="hero__intro">${esc(SITE.intro)}</p>
          <div class="hero__links">
            ${(SITE.links || []).map((l) => `<a class="u-link" ${linkAttrs(l)}>${esc(l.label)}</a>`).join("")}
          </div>
        </div>`;
    }

    const sel = document.querySelector("[data-selected]");
    if (sel) {
      const featured = PROJECTS.filter((p) => p.featured);
      sel.innerHTML = `
        <div class="selected__aside">
          <h2 class="selected__title">${esc(SITE.selectedWorksTitle)}</h2>
          <a class="u-link selected__all" href="works.html">${esc(SITE.viewAllLabel)}</a>
        </div>
        <div class="selected__grid">
          ${featured
            .map(
              (p) => `
            <a class="s-card" href="${projectUrl(p)}">
              <img src="${esc(p.cover || p.thumbnail)}" alt="${esc(p.title)}" loading="lazy" />
              <div class="s-card__caption">
                <p class="s-card__title">${esc(p.title)}</p>
                <p class="s-card__sub">${esc(p.subtitle)}</p>
              </div>
            </a>`
            )
            .join("")}
        </div>`;
    }
  }

  function renderWorks() {
    const grid = document.querySelector("[data-works]");
    if (!grid) return;
    grid.innerHTML = PROJECTS.map(
      (p) => `
      <a class="w-card" href="${projectUrl(p)}">
        <div class="w-card__img"><img src="${esc(p.thumbnail)}" alt="${esc(p.title)}" loading="lazy" /></div>
        <p class="w-card__title">${esc(p.title)}</p>
        <p class="w-card__sub">${esc(p.subtitle)}</p>
        <p class="w-card__meta"><span>${esc(p.role)}</span><span class="dot">∙</span><span>${esc(p.period)}</span></p>
      </a>`
    ).join("");
  }

  function renderBlock(b) {
    if (!b.src) return `<div class="p-block p-block--empty" style="aspect-ratio:957 / ${Number(b.height) || 540}"></div>`;
    if (/\.(mp4|webm|mov)$/i.test(b.src)) {
      return `<video class="p-block" src="${esc(b.src)}" autoplay muted loop playsinline></video>`;
    }
    return `<img class="p-block" src="${esc(b.src)}" alt="${esc(b.alt || "")}" loading="lazy" />`;
  }

  function renderProject() {
    const root = document.querySelector("[data-project]");
    if (!root) return;
    const slug = new URLSearchParams(location.search).get("p");
    const p = PROJECTS.find((x) => x.slug === slug) || PROJECTS[0];
    if (!p) return;
    const d = p.detail || {};
    document.title = `${p.title} — ${SITE.name || ""}`;
    root.innerHTML = `
      <aside class="p-aside">
        <div class="p-aside__inner">
          <a class="p-back" href="works.html">← All projects</a>
          <h1 class="p-title">${esc(p.title)}</h1>
          <p class="p-tagline">${esc(d.tagline ?? p.subtitle)}</p>
          ${d.description ? `<p class="p-desc">${esc(d.description)}</p>` : ""}
          ${
            d.info && d.info.length
              ? `<dl class="p-info">${d.info
                  .map((i) => `<div><dt>${esc(i.label)}</dt><dd>${esc(i.value)}</dd></div>`)
                  .join("")}</dl>`
              : ""
          }
        </div>
      </aside>
      <div class="p-content">
        ${(d.blocks || []).map(renderBlock).join("")}
      </div>`;
  }

  if (SITE.siteTitle && document.body.dataset.page !== "project") {
    const page = document.body.dataset.page;
    document.title = page === "works" ? `Works — ${SITE.name}` : SITE.siteTitle;
  }
  renderHeader();
  renderHome();
  renderWorks();
  renderProject();
})();
