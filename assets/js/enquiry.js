/* Enquiry form — shared by the home page and the series pages.
 *
 * With `endpoint` set (Formspree, Netlify Forms, your own worker), the form
 * POSTs JSON and reports the result. With no endpoint it falls back to a
 * pre-filled mailto: message, which works on any static host.
 */
(function () {
  "use strict";

  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;

  function fieldOf(input) {
    return input.closest(".field");
  }

  function setError(input, message) {
    const field = fieldOf(input);
    if (!field) return;
    field.classList.toggle("field--error", Boolean(message));
    let hint = field.querySelector(".field-error");
    if (!message) {
      if (hint) hint.remove();
      input.removeAttribute("aria-invalid");
      return;
    }
    input.setAttribute("aria-invalid", "true");
    if (!hint) {
      hint = document.createElement("p");
      hint.className = "field-error";
      field.append(hint);
    }
    hint.textContent = message;
  }

  function validate(form) {
    const first = [];
    const name = form.elements.name;
    const email = form.elements.email;
    const message = form.elements.message;

    setError(name, "");
    setError(email, "");
    setError(message, "");

    if (!name.value.trim()) {
      setError(name, "Please tell me your name.");
      first.push(name);
    }
    if (!email.value.trim()) {
      setError(email, "Please add an email address.");
      first.push(email);
    } else if (!EMAIL_RE.test(email.value.trim())) {
      setError(email, "That email address looks incomplete.");
      first.push(email);
    }
    if (!message.value.trim()) {
      setError(message, "Please write a line or two about the work.");
      first.push(message);
    }
    if (first.length) first[0].focus();
    return first.length === 0;
  }

  function payload(form) {
    const data = {
      name: form.elements.name.value.trim(),
      email: form.elements.email.value.trim(),
      kind: form.elements.kind ? form.elements.kind.value : "",
      message: form.elements.message.value.trim(),
    };
    if (form.dataset.series) data.series = form.dataset.series;
    return data;
  }

  function mailto(email, subject, body) {
    const href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = href;
  }

  function init(form, options) {
    if (!form) return;
    const status = options.status || form.querySelector(".form-status");
    const submit = form.querySelector('button[type="submit"]');
    const opts = Object.assign({ email: "", endpoint: "", subject: "Website enquiry" }, options);

    form.addEventListener("submit", async (event) => {
      event.preventDefault();

      if (form.elements.company && form.elements.company.value) {
        if (status) status.textContent = opts.messages.sent;
        return;
      }
      if (!validate(form)) {
        if (status) status.textContent = "";
        return;
      }

      const data = payload(form);
      const subject = data.series
        ? `${opts.subject} — ${data.series}`
        : opts.subject;
      const body = `${data.message}\n\n${data.name}\n${data.email}${data.kind ? `\n${data.kind}` : ""}`;

      if (status) status.textContent = "";

      if (!opts.endpoint) {
        if (status) status.textContent = opts.messages.success;
        mailto(opts.email, subject, body);
        return;
      }

      if (submit) submit.disabled = true;
      try {
        const response = await fetch(opts.endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ ...data, subject }),
        });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        form.reset();
        if (status) status.textContent = opts.messages.sent;
      } catch (error) {
        if (status) {
          status.innerHTML = "";
          status.append(document.createTextNode(`${opts.messages.error} `));
          const link = document.createElement("a");
          link.href = `mailto:${opts.email}`;
          link.textContent = opts.email;
          status.append(link);
        }
      } finally {
        if (submit) submit.disabled = false;
      }
    });

    form.addEventListener("input", (event) => {
      if (event.target.matches("input, textarea")) setError(event.target, "");
    });
  }

  window.Enquiry = { init };
})();
