(function () {
  "use strict";

  const data = window.PORTFOLIO;
  const slug = window.SERIES_SLUG;
  if (!data || !slug) return;

  const projects = data.work.projects;
  const index = projects.findIndex((project) => project.slug === slug);
  if (index === -1) return;

  const project = projects[index];
  const ROOT = "../";
  const $ = (selector, root = document) => root.querySelector(selector);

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

  function local(image) {
    return {
      ...image,
      base: ROOT + image.base,
      avif: image.avif ? ROOT + image.avif : undefined,
    };
  }

  function picture(image, options = {}) {
    const widths = image.widths || [640, 1280];
    const fallback = `${image.base}-${widths[widths.length - 1]}.webp`;
    const avif = image.avif || `${image.base}-${widths[widths.length - 1]}.avif`;
    return el("picture", {}, [
      el("source", { type: "image/avif", srcset: avif }),
      el("source", {
        type: "image/webp",
        srcset: widths.map((width) => `${image.base}-${width}.webp ${width}w`).join(", "),
        sizes: options.sizes || "(min-width: 820px) 46vw, 92vw",
      }),
      el("img", {
        src: fallback,
        alt: image.alt || "",
        width: image.w,
        height: image.h,
        loading: options.loading || "lazy",
        decoding: "async",
      }),
    ]);
  }

  document.title = `${project.title} — ${data.person.name}`;
  const description = $('meta[name="description"]');
  if (description) {
    description.setAttribute(
      "content",
      `${project.title}, ${project.place}, ${project.year}. ${project.summary}`
    );
  }

  /* ---------------- head ---------------- */
  const head = $("#series-head");
  head.append(
    el("a", { class: "back-link", href: `${ROOT}index.html#work` }, [
      el("span", { "aria-hidden": "true", text: "←" }),
      document.createTextNode(" " + data.seriesPage.back),
    ]),
    el("p", { class: "eyebrow", text: project.place }),
    el("h1", { class: "series-title", text: project.title }),
    el("div", { class: "series-meta" }, [
      el("span", { text: project.year }),
      el("span", { text: `${project.frames.length} frames` }),
      el("span", { text: project.summary }),
    ]),
    el(
      "div",
      { class: "series-statement" },
      project.statement.map((paragraph, i) =>
        el("div", {}, [el("p", { text: paragraph, class: i === 0 ? "lead" : "" })])
      )
    )
  );

  /* ---------------- frames ---------------- */
  const frames = $("#series-frames");
  if (frames) {
    frames.replaceChildren(
      ...project.frames.map((frame) =>
        el("figure", { class: "frame" }, [
          picture(local(frame)),
          el("figcaption", {}, [
            el("span", { text: frame.caption }),
            el("a", {
              href: frame.source,
              rel: "noopener",
              target: "_blank",
              title: `${frame.credit} — ${frame.licence}`,
              text: `© ${frame.credit}`,
            }),
          ]),
        ])
      )
    );
  }

  /* ---------------- print enquiry ---------------- */
  const sizes = $("#print-sizes");
  if (sizes) {
    sizes.replaceChildren(
      ...project.print.sizes.map((size) => {
        const [label, price] = size.split(" — ");
        return el("li", {}, [
          el("span", { text: label }),
          el("strong", { text: price }),
        ]);
      })
    );
  }
  const printIntro = $("#print-intro");
  if (printIntro) printIntro.textContent = data.seriesPage.printIntro;
  const printNote = $("#print-note");
  if (printNote) printNote.textContent = project.print.note;
  const creditsTitle = $("#series-credits-title");
  if (creditsTitle) creditsTitle.textContent = data.seriesPage.creditsTitle;

  const form = $("#print-form");
  if (form && window.Enquiry) {
    form.dataset.series = project.title;
    const label = $("#print-message-label");
    if (label) label.textContent = "Which frame, and what size?";
    const message = form.elements.message;
    if (message) {
      message.placeholder = `e.g. "${project.frames[0].caption}" at 50 × 70 cm`;
    }
    window.Enquiry.init(form, {
      email: data.person.email,
      endpoint: data.contact.form.endpoint,
      subject: "Print enquiry",
      status: $("#print-status"),
      messages: {
        success: data.contact.form.success,
        sent: data.contact.form.sent,
        error: data.contact.form.error,
      },
    });
  }

  /* ---------------- next / previous ---------------- */
  const nav = $("#series-nav");
  if (nav) {
    const prev = projects[(index - 1 + projects.length) % projects.length];
    const next = projects[(index + 1) % projects.length];
    nav.replaceChildren(
      el("a", { href: `${prev.slug}.html` }, [
        el("span", { class: "nav-label", text: `← ${data.seriesPage.previous}` }),
        el("span", { class: "nav-title", text: prev.title }),
      ]),
      el("a", { href: `${next.slug}.html`, class: "next" }, [
        el("span", { class: "nav-label", text: `${data.seriesPage.next} →` }),
        el("span", { class: "nav-title", text: next.title }),
      ])
    );
  }

  /* ---------------- credits ---------------- */
  const credits = $("#series-credits-list");
  if (credits) {
    credits.replaceChildren(
      ...project.frames.map((frame) =>
        el("li", {}, [
          el("span", { text: `${frame.caption} — ${frame.credit}, ` }),
          el("a", { href: frame.source, rel: "noopener", target: "_blank", text: frame.licence }),
        ])
      )
    );
  }

  const year = $("#year");
  if (year) year.textContent = new Date().getFullYear();

  /* ---------------- menu ---------------- */
  const toggle = $(".menu-toggle");
  const mobileNav = $("#mobile-nav");
  if (toggle && mobileNav) {
    const close = () => {
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open menu");
      mobileNav.hidden = true;
    };
    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") === "true";
      if (open) return close();
      toggle.setAttribute("aria-expanded", "true");
      toggle.setAttribute("aria-label", "Close menu");
      mobileNav.hidden = false;
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") close();
    });
  }
})();
