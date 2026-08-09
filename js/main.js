(function () {
  const cfg = window.KITLANE || {};
  const email = cfg.email || "wjbreytenbach01@gmail.com";
  const wa = (cfg.whatsapp || "27728511957").replace(/\D/g, "");

  function waLink(text) {
    return `https://wa.me/${wa}?text=${encodeURIComponent(text)}`;
  }

  function mailLink(subject, body) {
    const q = new URLSearchParams();
    if (subject) q.set("subject", subject);
    if (body) q.set("body", body);
    return `mailto:${email}?${q.toString()}`;
  }

  document.querySelectorAll("[data-wa]").forEach((el) => {
    const text =
      el.getAttribute("data-wa") ||
      `Hi Kitlane — I'd like to ask about renting the ${cfg.equipment?.shortName || "equipment"}.`;
    el.setAttribute("href", waLink(text));
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener noreferrer");
  });

  document.querySelectorAll("[data-email]").forEach((el) => {
    const subject =
      el.getAttribute("data-email-subject") ||
      `Kitlane rental enquiry — ${cfg.equipment?.name || "equipment"}`;
    const body =
      el.getAttribute("data-email-body") ||
      `Hi Kitlane,\n\nI'd like to rent the ${cfg.equipment?.name || "equipment"}.\n\nPreferred dates:\nPickup/delivery:\nName:\nPhone:\n\nThanks`;
    el.setAttribute("href", mailLink(subject, body));
  });

  function randomCode() {
    const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    let out = "KL-";
    for (let i = 0; i < 6; i += 1) {
      out += alphabet[Math.floor(Math.random() * alphabet.length)];
    }
    return out;
  }

  const referralOutput = document.getElementById("referral-code-output");
  const referralField = document.getElementById("referral-code-field");
  const generateBtn = document.getElementById("generate-referral");

  if (generateBtn && referralField) {
    generateBtn.addEventListener("click", () => {
      const code = randomCode();
      referralField.value = code;
      if (referralOutput) {
        referralOutput.querySelector("code").textContent = code;
        referralOutput.classList.add("is-visible");
      }
    });
  }

  async function submitForm(form) {
    const status = form.querySelector(".form-status");
    const endpoint = cfg.formspreeEndpoint;
    const data = new FormData(form);

    if (!endpoint) {
      const type = data.get("form_type") || "enquiry";
      const subject = `Kitlane ${type} — ${data.get("name") || "website"}`;
      const lines = [];
      data.forEach((value, key) => {
        lines.push(`${key}: ${value}`);
      });
      window.location.href = mailLink(subject, lines.join("\n"));
      if (status) {
        status.textContent =
          "Opening your email app… If nothing opens, email us directly or use WhatsApp.";
        status.className = "form-status is-visible ok";
      }
      return;
    }

    try {
      const res = await fetch(endpoint, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });

      if (!res.ok) throw new Error("Form submit failed");

      form.reset();
      if (status) {
        status.textContent = "Thanks — we got your message and will reply soon.";
        status.className = "form-status is-visible ok";
      }
    } catch (err) {
      if (status) {
        status.textContent =
          "Could not send the form. Please try WhatsApp or email instead.";
        status.className = "form-status is-visible err";
      }
    }
  }

  document.querySelectorAll("form[data-kitlane-form]").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      submitForm(form);
    });
  });
})();
