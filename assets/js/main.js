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
          <div class="hero__row">
            <h1 class="hero__name">${esc(SITE.name)}</h1>
            <div class="hero__links">
              ${(SITE.links || []).map((l) => `<a class="u-link" ${linkAttrs(l)}>${esc(l.label)}</a>`).join("")}
            </div>
          </div>
          <div class="hero__intro">${String(SITE.intro || "").split("\n").map((t) => `<p>${esc(t)}</p>`).join("")}</div>
        </div>`;
    }

    const res = document.querySelector("[data-resume]");
    if (res && SITE.resume) res.innerHTML = resumeHtml(SITE.resume);

    const sel = document.querySelector("[data-selected]");
    if (sel) {
      const featured = PROJECTS.filter((p) => p.featured);
      const card = (p, dup) => `
            <a class="s-card" href="${projectUrl(p)}"${dup ? ' aria-hidden="true" tabindex="-1"' : ""}>
              <img src="${esc(p.cover || p.thumbnail)}" alt="${dup ? "" : esc(p.title)}" loading="lazy" />
              <div class="s-card__caption">
                <p class="s-card__title">${esc(p.title)}</p>
                <p class="s-card__sub">${esc(p.subtitle)}</p>
              </div>
            </a>`;
      // 같은 카드 묶음을 두 번 이어 붙여 끊김 없이 계속 흐르게 합니다.
      const set = (dup) => `<div class="marquee__set">${featured.map((p) => card(p, dup)).join("")}</div>`;
      sel.innerHTML = `
        <div class="selected__head">
          <h2 class="selected__title">${esc(SITE.selectedWorksTitle)}</h2>
          <a class="u-link selected__all" href="works.html">${esc(SITE.viewAllLabel)}</a>
        </div>
        <div class="marquee">
          <div class="marquee__track" style="--marquee-duration:${Math.max(30, featured.length * (SITE.marqueeSecondsPerCard || 9))}s">
            ${set(false)}${set(true)}
          </div>
        </div>`;
    }
  }

  function resumeHtml(r) {
    const lines = (d) => (Array.isArray(d) ? d : d ? [d] : []).map((x) => `<p>${esc(x)}</p>`).join("");
    const item = (it) => `
      <li class="r-item">
        <div class="r-item__row"><p class="r-item__name">${esc(it.name)}</p>${it.date ? `<p class="r-item__meta">${esc(it.date)}</p>` : ""}</div>
        ${it.sub || it.role ? `<div class="r-item__row"><p class="r-item__sub">${esc(it.sub || "")}</p>${it.role ? `<p class="r-item__meta">${esc(it.role)}</p>` : ""}</div>` : ""}
        ${it.note ? `<p class="r-item__note">${esc(it.note)}</p>` : ""}
        ${it.desc ? `<div class="r-item__desc">${lines(it.desc)}</div>` : ""}
        ${(it.children || [])
          .map(
            (c) => `
          <div class="r-sub">
            <div class="r-item__row"><p class="r-sub__name">${esc(c.name)}</p>${c.role ? `<p class="r-item__meta">${esc(c.role)}</p>` : ""}</div>
            ${c.desc ? `<div class="r-item__desc">${lines(c.desc)}</div>` : ""}
          </div>`
          )
          .join("")}
      </li>`;
    const block = (b) => `
      <div class="r-block">
        <h3 class="r-block__title">${esc(b.title)}</h3>
        ${b.items ? `<ul class="r-list">${b.items.map(item).join("")}</ul>` : ""}
        ${
          b.skills
            ? `<div class="r-skills">${b.skills
                .map((g) => `<div class="r-skills__group"><p class="r-skills__level">${esc(g.level)}</p><ul>${g.list.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>`)
                .join("")}</div>`
            : ""
        }
      </div>`;
    return `
      <dl class="r-info">${(r.info || [])
        .map((i) => `<div><dt>${esc(i.label)}</dt><dd>${lines(i.lines)}</dd></div>`)
        .join("")}</dl>
      <div class="r-cols">${(r.columns || []).map((col) => `<div class="r-col">${col.map(block).join("")}</div>`).join("")}</div>`;
  }

  function renderWorks() {
    const grid = document.querySelector("[data-works]");
    if (!grid) return;
    grid.innerHTML = PROJECTS.filter((p) => !p.hidden).map(
      (p) => `
      <a class="w-card" href="${projectUrl(p)}">
        <div class="w-card__img"><img src="${esc(p.thumbnail)}" alt="${esc(p.title)}" loading="lazy" /></div>
        <p class="w-card__title">${esc(p.title)}</p>
        <p class="w-card__sub">${esc(p.subtitle)}</p>
        <p class="w-card__meta"><span>${esc(p.role)}</span><span class="dot">∙</span><span>${esc(p.period)}</span></p>
      </a>`
    ).join("");
  }

  const nl2br = (t) => esc(t).replace(/\n/g, "<br />").replace(/&lt;(\/?)b&gt;/g, "<$1b>");
  const paras = (b) => (Array.isArray(b) ? b : b ? [b] : []).map((t) => `<p>${nl2br(t)}</p>`).join("");

  function mediaEl(m, cls = "") {
    if (!m || (!m.src && !m.video)) {
      const ratio = (m && m.ratio) || `957 / ${Number(m && m.height) || 538}`;
      const bg = m && m.color ? `;background:${esc(m.color)}` : "";
      return `<div class="ph ${cls}" style="aspect-ratio:${esc(ratio)}${bg}"></div>`;
    }
    // video: m.video (mp4) 이 있으면 영상, m.src 는 포스터(첫 화면) 이미지
    const vsrc = m.video || (/\.(mp4|webm|mov)$/i.test(m.src) ? m.src : "");
    if (vsrc) {
      const poster = m.video && m.src ? ` poster="${esc(m.src)}"` : "";
      const pimg = m.video && m.src ? `<img class="vbox__poster" src="${esc(m.src)}" alt="" aria-hidden="true" />` : "";
      return `<span class="vbox${pimg ? "" : " is-playing"}"><video class="${cls}" src="${esc(vsrc)}"${poster} autoplay muted loop playsinline webkit-playsinline preload="auto" disablepictureinpicture disableremoteplayback></video>${pimg}</span>`;
    }
    return `<img class="${cls}" src="${esc(m.src)}" alt="${esc(m.alt || "")}" loading="lazy" />`;
  }

  function renderBlock(b) {
    // 섹션 중간에 들어가는 텍스트 묶음: { text: { label, heading, body, stack } }
    if (b.text) return textBlock(b.text, " p-text--inline");
    if (b.grid) {
      const tpl = b.template ? `grid-template-columns:${esc(b.template)};` : `--cols:${b.cols || b.grid.length};`;
      const fig = (m) =>
        `<figure>${b.ratio ? `<div class="b-ratio" style="aspect-ratio:${esc(b.ratio)}">${mediaEl(m)}</div>` : mediaEl(m)}${
          m.caption ? `<figcaption>${nl2br(m.caption)}</figcaption>` : ""
        }</figure>`;
      const cls = `b-grid${b.ratio ? " b-grid--fixed" : ""}${b.grid.some((m) => m.caption) ? " b-grid--cap" : ""}${b.rounded ? " is-rounded" : ""}`;
      const al = b.align ? `align-items:${b.align === "bottom" ? "end" : b.align === "center" ? "center" : "start"};` : "";
      const mt = b.mt ? `margin-top:${esc(b.mt)};` : "";
      return `<div class="${cls}" style="${tpl}${al}${mt}">${b.grid
        .map(fig)
        .join("")}</div>`;
    }
    if (b.stagger) {
      return `<div class="b-stagger">${b.stagger.map((m) => `<figure>${mediaEl(m)}</figure>`).join("")}</div>`;
    }
    if (b.statement) {
      const st = b.statement;
      return `<div class="b-statement" style="background-image:url('${esc(st.bg)}')">
        <div class="b-statement__inner"><h3>${nl2br(st.heading)}</h3>${paras(st.body)}</div></div>`;
    }
    if (b.swatches) {
      return `<ul class="b-swatches" style="--n:${b.swatches.length}">${b.swatches
        .map((c) => `<li><span style="background:${esc(c.hex)}"></span><b>${esc(c.name)}</b><em>${esc(c.hex)}</em></li>`)
        .join("")}</ul>`;
    }
    const mw = b.maxWidth ? ` style="max-width:${esc(b.maxWidth)};margin-left:auto;margin-right:auto"` : "";
    const lk = b.link
      ? b.link.href
        ? `<a class="b-link-btn" href="${esc(b.link.href)}" target="_blank" rel="noopener"${b.link.bg ? ` style="--btn-bg:${esc(b.link.bg)};--btn-fg:${esc(b.link.color || "#fff")};--btn-hover:${esc(b.link.hover || b.link.bg)}"` : ""}>${esc(b.link.label)}</a>`
        : `<a class="b-link-btn" aria-disabled="true">${esc(b.link.label)}</a>`
      : "";
    return `<figure class="b-image${b.rounded ? " is-rounded" : ""}${b.link ? " has-link" : ""}"${mw}>${mediaEl(b)}${lk}${b.caption ? `<figcaption>${nl2br(b.caption)}</figcaption>` : ""}</figure>`;
  }

  function renderSection(sec) {
    const hasText = sec.label || sec.heading || sec.body || sec.tags;
    return `<section class="p-section reveal">
      ${hasText ? textBlock(sec) : ""}
      ${(sec.media || []).map(renderBlock).join("")}
    </section>`;
  }

  function renderProject() {
    const root = document.querySelector("[data-project]");
    if (!root) return;
    const slug = new URLSearchParams(location.search).get("p");
    const p = PROJECTS.find((x) => x.slug === slug) || PROJECTS[0];
    if (!p) return;
    const d = p.detail || {};
    const meta = d.meta || [
      { label: "Date", value: p.period },
      { label: "Project member", value: p.role },
    ];
    document.title = `${p.title} — ${SITE.name || ""}`;
    root.innerHTML = `
      <aside class="p-back-wrap"><a class="p-back" href="works.html">← All projects</a></aside>
      <article class="p-main">
        <figure class="p-hero">${mediaEl(d.hero ? { src: d.hero, alt: p.title } : { height: 538 })}</figure>
        <header class="p-header${d.description ? "" : " p-header--compact"}">
          <div class="p-header__intro">
            <div class="p-titles">
              <h1 class="p-title">${esc(p.title)}</h1>
              <p class="p-subtitle">${esc(d.subtitle || p.subtitle)}</p>
            </div>
            ${d.description ? `<p class="p-desc">${nl2br(d.description)}</p>` : ""}
            ${meta.some((m) => m.intro) ? `<dl class="p-meta p-meta--intro">${metaHtml(meta.filter((m) => m.intro))}</dl>` : ""}
          </div>
          <dl class="p-meta">${metaHtml(meta.filter((m) => !m.intro))}</dl>
        </header>
        ${(d.sections || []).map(renderSection).join("")}
        <nav class="p-next">${nextLink(p)}</nav>
      </article>`;
    setupReveal();
    setupAutoplay();
  }

  // 정보 항목: full(한 줄 전체), intro(왼쪽 소개 아래), note(작은 보조 설명), href(링크)
  function metaHtml(list) {
    return list
      .map(
        (m) =>
          `<div${m.full ? ' class="is-full"' : ""}><dt>${esc(m.label)}</dt><dd>${
            m.href
              ? `<a class="u-link p-meta__link" href="${esc(m.href)}" target="_blank" rel="noopener noreferrer">${nl2br(m.value)}</a>`
              : nl2br(m.value)
          }${m.note ? `<span class="p-meta__note">${nl2br(m.note)}</span>` : ""}${m.links ? `<span class="p-meta__links">${m.links.map((l) => `<a class="u-link p-meta__link" href="${esc(l.href)}" target="_blank" rel="noopener noreferrer">${esc(l.label)}</a>`).join("")}</span>` : ""}</dd></div>`
      )
      .join("");
  }

  function textBlock(sec, extra = "") {
    const gap = sec.stack && sec.gap !== undefined ? ` style="gap:${Number(sec.gap)}px"` : "";
    return `<div class="p-text${sec.stack ? " p-text--stack" : ""}${extra}"${gap}>
      <div class="p-text__head">
        ${sec.label ? `<p class="p-label">${esc(sec.label)}</p>` : ""}
        ${sec.heading ? `<h2 class="p-heading">${nl2br(sec.heading)}</h2>` : ""}
      </div>
      <div class="p-text__body">
        ${paras(sec.body)}
        ${sec.tags ? `<p class="p-tags">${sec.tags.map(esc).join(" ")}</p>` : ""}
      </div>
    </div>`;
  }

  function nextLink(p) {
    const i = PROJECTS.indexOf(p);
    const n = PROJECTS[(i + 1) % PROJECTS.length];
    if (!n || n === p) return "";
    return `<a href="${projectUrl(n)}"><span>Next project</span><strong>${esc(n.title)} →</strong></a>`;
  }

  // iOS Safari: muted 속성을 프로퍼티로도 지정하고 직접 play() — 실패 시 첫 터치/스크롤 때 다시 시도
  function setupAutoplay() {
    const vids = [...document.querySelectorAll("video")];
    if (!vids.length) return;
    const tryPlay = (v) => {
      v.muted = true;
      v.defaultMuted = true;
      v.playsInline = true;
      const p = v.play();
      if (p && p.catch) p.catch(() => {});
    };
    vids.forEach((v) => {
      v.setAttribute("muted", "");
      // 실제로 재생되기 시작하면 포스터를 걷어냄 (재생 차단 시엔 포스터가 남아 기본 재생 버튼이 보이지 않음)
      const box = v.closest(".vbox");
      if (box) {
        const on = () => box.classList.add("is-playing");
        v.addEventListener("playing", on);
        v.addEventListener("timeupdate", () => v.currentTime > 0 && on(), { once: true });
      }
      tryPlay(v);
      v.addEventListener("pause", () => { if (!document.hidden) tryPlay(v); });
    });
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && tryPlay(e.target)), { threshold: 0.1 });
      vids.forEach((v) => io.observe(v));
    }
    const kick = () => vids.forEach(tryPlay);
    ["touchstart", "pointerdown", "keydown", "wheel", "scroll", "click"].forEach((ev) => window.addEventListener(ev, kick, { passive: true, once: true }));
    document.addEventListener("visibilitychange", () => { if (!document.hidden) kick(); });
  }

  function setupReveal() {
    const els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      els.forEach((e) => e.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((en) => en.isIntersecting && (en.target.classList.add("is-in"), io.unobserve(en.target))),
      { rootMargin: "0px 0px -8% 0px" }
    );
    els.forEach((e) => io.observe(e));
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
