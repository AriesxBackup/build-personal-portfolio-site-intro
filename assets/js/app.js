(function () {
  "use strict";

  const data = window.PORTFOLIO;
  if (!data) return;

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  function el(tag, attrs = {}, children = []) {
    const node = document.createElement(tag);
    Object.entries(attrs).forEach(([key, value]) => {
      if (value === undefined || value === null) return;
      if (key === "text") node.textContent = value;
      else if (key.startsWith("on")) node.addEventListener(key.slice(2), value);
      else node.setAttribute(key, value);
    });
    (Array.isArray(children) ? children : [children]).forEach((child) => {
      if (child === null || child === undefined) return;
      node.append(child.nodeType ? child : document.createTextNode(String(child)));
    });
    return node;
  }

  function text(selector, value) {
    const node = $(selector);
    if (node && value) node.textContent = value;
  }

  function srcset(image) {
    return (image.widths || [640, 1280])
      .map((width) => `${image.base}-${width}.webp ${width}w`)
      .join(", ");
  }

  function picture(image, options = {}) {
    const avif = image.avif || `${image.base}-${(image.widths || [640, 1280]).slice(-1)[0]}.avif`;
    const fallback = `${image.base}-${(image.widths || [640, 1280]).slice(-1)[0]}.webp`;
    const img = el("img", {
      src: options.src || fallback,
      alt: image.alt || "",
      width: image.w,
      height: image.h,
      loading: options.loading || "lazy",
      decoding: "async",
      fetchpriority: options.fetchpriority,
    });
    if (options.id) img.id = options.id;
    return el("picture", {}, [
      el("source", { type: "image/avif", srcset: avif }),
      el("source", {
        type: "image/webp",
        srcset: srcset(image),
        sizes: options.sizes || "(min-width: 900px) 45vw, 92vw",
      }),
      img,
    ]);
  }

  /* ---------------- hero ---------------- */
  if (data.hero) {
    const hero = data.hero;
    text("#hero-eyebrow", hero.eyebrow);
    text("#hero-title .hero-title__lead", hero.lead);
    text("#hero-title .hero-title__accent", hero.accent);
    text("#hero-intro", hero.intro);
    text("#hero-sticker span:last-child", hero.sticker);
    text("#hero-caption", hero.caption);

    const primary = $("#hero-primary");
    if (primary) {
      primary.textContent = hero.primary.label;
      primary.href = hero.primary.href;
    }
    const secondary = $("#hero-secondary");
    if (secondary) {
      secondary.textContent = hero.secondary.label;
      secondary.href = hero.secondary.href;
    }

    const plate = $(".hero-plate");
    if (plate) {
      const current = $("picture", plate);
      if (current && hero.image) current.replaceWith(picture(hero.image, { fetchpriority: "high", sizes: "(min-width: 900px) 38vw, 92vw" }));
    }
  }

  /* ---------------- work ---------------- */
  const grid = $("#work-grid");
  const projects = (data.work && data.work.projects) || [];
  if (data.work) {
    text("#work-eyebrow", data.work.eyebrow);
    text("#work-title", data.work.title);
    text("#work-note", data.work.note);
  }

  function projectCard(project, index) {
    const media = el("div", { class: "project-media is-loading" }, [
      picture(project.cover, {
        loading: index < 2 ? "eager" : "lazy",
        sizes: "(min-width: 900px) 42vw, 92vw",
      }),
      el("span", { class: "view-tag", "aria-hidden": "true" }, [
        document.createTextNode("View series"),
        el("span", { text: "↗" }),
      ]),
    ]);

    const img = $("img", media);
    const clear = () => media.classList.remove("is-loading");
    if (img) {
      if (img.complete) clear();
      img.addEventListener("load", clear, { once: true });
      img.addEventListener(
        "error",
        () => {
          clear();
          img.remove();
          media.append(el("div", { class: "img-fallback", text: `Image unavailable — ${project.title}` }));
        },
        { once: true }
      );
    }

    const count = project.frames ? project.frames.length : 0;
    const card = el(
      "a",
      {
        class: "project-card",
        href: `series/${project.slug}.html`,
        "aria-label": `${project.title} — ${project.place}, ${project.year}. View series.`,
      },
      [
        media,
        el("div", { class: "project-info" }, [
          el("h3", { class: "project-title", text: project.title }),
          el("p", { class: "project-meta", text: `${project.year} · ${project.place}` }),
        ]),
        el("p", { class: "project-summary", text: project.summary }),
        el("p", { class: "project-count", text: `${count} frames` }),
      ]
    );

    return el("article", { class: index % 2 === 1 ? "project project--offset" : "project" }, [card]);
  }

  if (grid) {
    if (projects.length) {
      grid.append(...projects.map(projectCard));
    } else if (data.work.empty) {
      grid.hidden = true;
      const empty = $("#work-empty");
      if (empty) empty.hidden = false;
      text("#work-empty-title", data.work.empty.title);
      text("#work-empty-body", data.work.empty.body);
      const cta = $("#work-empty-cta");
      if (cta) {
        cta.href = data.work.empty.cta.href;
        cta.textContent = data.work.empty.cta.label;
      }
    }
  }

  /* ---------------- about ---------------- */
  if (data.about) {
    const about = data.about;
    text("#about-eyebrow", about.eyebrow);
    text("#about-title", about.title);
    text("#about-caption", about.caption);
    text("#about-note span:last-child", about.note);

    const body = $("#about-body");
    if (body) body.replaceChildren(...about.body.map((para) => el("p", { text: para })));

    const plate = $(".about-plate");
    if (plate && about.image) {
      const current = $("picture", plate);
      if (current) current.replaceWith(picture(about.image, { sizes: "(min-width: 900px) 30vw, 88vw" }));
    }

    const stats = $("#about-stats");
    if (stats) {
      stats.replaceChildren(
        ...about.stats.map((stat) =>
          el("div", { class: "stat" }, [
            el("dd", { class: "stat-value", text: stat.value }),
            el("dt", { class: "stat-label", text: stat.label }),
          ])
        )
      );
    }
  }

  /* ---------------- contact ---------------- */
  if (data.contact) {
    const contact = data.contact;
    text("#contact-eyebrow", contact.eyebrow);
    text("#contact-title", contact.title);
    text("#contact-body", contact.body);
    text("#contact-availability span:last-child", contact.availability);

    const email = $("#contact-email");
    if (email && data.person) {
      email.href = `mailto:${data.person.email}`;
      email.textContent = data.person.email;
    }

    const links = $("#contact-links");
    if (links && data.person) {
      links.replaceChildren(
        ...data.person.profiles.map((profile) =>
          el("li", {}, [
            el(
              "a",
              { class: "social-link", href: profile.url, rel: "me noopener", target: "_blank" },
              [
                el("span", { class: "social-label", text: profile.label }),
                el("span", { class: "social-handle", text: profile.handle }),
              ]
            ),
          ])
        )
      );
    }

    if (window.Enquiry) {
      const form = $("#enquiry-form");
      if (form) {
        window.Enquiry.init(form, {
          email: data.person.email,
          endpoint: contact.form.endpoint,
          subject: contact.form.subject,
          status: $("#enquiry-status"),
          messages: {
            success: contact.form.success,
            sent: contact.form.sent,
            error: contact.form.error,
          },
        });
      }
    }
  }

  /* ---------------- footer ---------------- */
  if (data.footer) {
    text("#footer-location", data.footer.location);
    text("#footer-note", data.footer.note);
  }

  const creditsList = $("#credits-list");
  if (creditsList) {
    const seen = new Set();
    const entries = [];
    const add = (image, series) => {
      if (!image || !image.credit || seen.has(image.base)) return;
      seen.add(image.base);
      entries.push({ ...image, series });
    };
    projects.forEach((project) => project.frames.forEach((frame) => add(frame, project.title)));
    if (data.hero) add(data.hero.image, "Hero");
    if (data.about) add(data.about.image, "About");
    if (data.footer) text("#credits-note", data.footer.note);
    creditsList.replaceChildren(
      ...entries.map((entry) =>
        el("li", {}, [
          el("span", { text: `${entry.credit} — ` }),
          el(
            "a",
            { href: entry.source, rel: "noopener", target: "_blank", text: entry.licence },
            []
          ),
          el("span", { text: ` (${entry.series})` }),
        ])
      )
    );
  }

  /* ---------------- menu ---------------- */
  const toggle = $(".menu-toggle");
  const mobileNav = $("#mobile-nav");
  if (toggle && mobileNav) {
    const close = () => {
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open menu");
      mobileNav.hidden = true;
      document.body.classList.remove("menu-open");
    };
    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") === "true";
      if (open) return close();
      toggle.setAttribute("aria-expanded", "true");
      toggle.setAttribute("aria-label", "Close menu");
      mobileNav.hidden = false;
      document.body.classList.add("menu-open");
    });
    $$("a", mobileNav).forEach((link) => link.addEventListener("click", close));
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") close();
    });
  }

  const header = $(".site-header");
  if (header) {
    const onScroll = () => header.classList.toggle("is-stuck", window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  const year = $("#year");
  if (year) year.textContent = new Date().getFullYear();
})();
