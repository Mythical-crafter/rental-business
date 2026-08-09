(function () {
  const cfg = window.KITLANE || {};
  const email = cfg.email || "wjbreytenbach01@gmail.com";
  const wa = (cfg.whatsapp || "27728511957").replace(/\D/g, "");

  const FIELD_LABELS = {
    name: "Name",
    phone: "Phone / WhatsApp",
    email: "Email",
    contact: "Contact",
    friend_name: "Friend's name",
    referral_code: "Referral code",
    message: "Notes",
    equipment: "Equipment",
    hire_datetime: "Hire date & time",
    return_datetime: "Return date & time",
    hire_date: "Hire date",
    hire_time: "Hire time",
    return_date: "Return date",
    return_time: "Return time",
    region: "Region",
    charge: "Charge",
    channel: "Prefer",
    interest: "Interested in",
    item: "Suggested item",
  };

  const SKIP_EMAIL_FIELDS = new Set([
    "hire_date",
    "hire_time",
    "return_date",
    "return_time",
  ]);

  function formatRand(amount) {
    return `R${Number(amount).toLocaleString("en-ZA")}`;
  }

  function renderPriceLists() {
    const catalog = window.KITLANE_PRICES || {};
    document.querySelectorAll("[data-price-list]").forEach((list) => {
      const slug = list.getAttribute("data-price-list");
      const item = catalog[slug];
      if (!item) return;
      list.innerHTML = `
        <li><span>Per hour</span><span>${formatRand(item.perHour)}</span></li>
        <li><span>Per full day</span><span>${formatRand(item.fullDay)}</span></li>
        <li><span>Per weekend (Sat–Sun)</span><span>${formatRand(item.weekend)}</span></li>
      `;
    });
  }

  renderPriceLists();

  function waLink(text) {
    return `https://wa.me/${wa}?text=${encodeURIComponent(text)}`;
  }

  function mailLink(subject, body) {
    // Build manually so spaces stay readable (not "Kitlane+referral+signup")
    let href = `mailto:${email}`;
    const parts = [];
    if (subject) parts.push(`subject=${encodeURIComponent(subject)}`);
    if (body) parts.push(`body=${encodeURIComponent(body)}`);
    if (parts.length) href += `?${parts.join("&")}`;
    return href;
  }

  document.querySelectorAll("[data-wa]").forEach((el) => {
    const text = (el.getAttribute("data-wa") || "").trim();
    if (!text) return;
    el.setAttribute("href", waLink(text));
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener noreferrer");
  });

  document.querySelectorAll("[data-email]").forEach((el) => {
    const subject = el.getAttribute("data-email-subject") || "Kitlane enquiry";
    // Only prefill a body when the link sets data-email-body
    const body = el.getAttribute("data-email-body") || "";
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

  const referralForm = document.querySelector('form[data-kitlane-form] input[name="form_type"][value="referral"]')
    ?.closest("form");
  const referralOutput = document.getElementById("referral-code-output");
  const referralField = document.getElementById("referral-code-field");
  const referralDisplay = document.getElementById("referral-code-display");
  const referralHint = document.getElementById("referral-copy-hint");
  const generateBtn = document.getElementById("generate-referral");
  const copyBtn = document.getElementById("copy-referral");
  const registerBtn = document.getElementById("register-referral");
  const referralWhatsApp = document.getElementById("referral-whatsapp");
  let referralCopied = false;

  function referralDetailsComplete() {
    if (!referralForm) return false;
    const name = referralForm.querySelector('[name="name"]')?.value.trim();
    const phone = referralForm.querySelector('[name="phone"]')?.value.trim();
    const mail = referralForm.querySelector('[name="email"]')?.value.trim();
    return Boolean(name && phone && mail);
  }

  function syncReferralActions() {
    const ready = referralCopied && referralDetailsComplete();
    if (registerBtn) registerBtn.disabled = !ready;
    if (referralWhatsApp) referralWhatsApp.disabled = !ready;
  }

  function buildReferralWhatsAppMessage() {
    if (!referralForm || !referralField) return "";
    const data = new FormData(referralForm);
    const code = String(data.get("referral_code") || "").trim();
    const name = String(data.get("name") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const mail = String(data.get("email") || "").trim();
    const friend = String(data.get("friend_name") || "").trim();
    const notes = String(data.get("message") || "").trim();

    const lines = [
      "Hi Kitlane — please register my referral for R10 off my next rental.",
      "",
      `Referral code: ${code}`,
      `Name: ${name}`,
      `Phone / WhatsApp: ${phone}`,
      `Email: ${mail}`,
    ];
    if (friend) lines.push(`Friend's name: ${friend}`);
    if (notes) lines.push(`Notes: ${notes}`);
    return lines.join("\n");
  }

  if (generateBtn && referralField) {
    generateBtn.addEventListener("click", () => {
      const code = randomCode();
      referralField.value = code;
      referralCopied = false;
      syncReferralActions();

      if (referralDisplay) referralDisplay.textContent = code;
      if (referralOutput) referralOutput.classList.add("is-visible");
      if (copyBtn) {
        copyBtn.disabled = false;
        copyBtn.textContent = "Copy code";
      }
      if (referralHint) {
        referralHint.textContent =
          "Copy this code next — then fill your details to unlock Email / WhatsApp.";
      }
    });
  }

  if (copyBtn && referralField) {
    copyBtn.addEventListener("click", async () => {
      const code = referralField.value.trim();
      if (!code) return;

      try {
        await navigator.clipboard.writeText(code);
      } catch (err) {
        const temp = document.createElement("textarea");
        temp.value = code;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand("copy");
        temp.remove();
      }

      referralCopied = true;
      copyBtn.textContent = "Copied";
      if (referralHint) {
        referralHint.textContent =
          "Code copied. Fill in your details below, then use Email or WhatsApp.";
      }
      syncReferralActions();
    });
  }

  if (referralForm) {
    referralForm.addEventListener("input", syncReferralActions);
    referralForm.addEventListener("change", syncReferralActions);
  }

  if (referralWhatsApp) {
    referralWhatsApp.addEventListener("click", () => {
      const status = referralForm?.querySelector(".form-status");
      if (!referralCopied || !referralDetailsComplete()) {
        if (status) {
          status.textContent =
            "Generate and copy your code, and fill in name, phone, and email first.";
          status.className = "form-status is-visible err";
        }
        return;
      }
      window.open(waLink(buildReferralWhatsAppMessage()), "_blank", "noopener,noreferrer");
      if (status) {
        status.textContent = "Opening WhatsApp…";
        status.className = "form-status is-visible ok";
      }
    });
  }

  syncReferralActions();

  function formatFormEmail(data) {
    const type = String(data.get("form_type") || "enquiry");
    const name = String(data.get("name") || "").trim();

    const subjectMap = {
      referral: "Kitlane referral signup",
      booking: "Kitlane booking request",
      notify: "Kitlane notify-me signup",
      recommend: "Kitlane item suggestion",
    };

    const subject =
      String(data.get("_subject") || "").trim() ||
      subjectMap[type] ||
      `Kitlane ${type}`;

    const introMap = {
      referral: "I'd like to register a referral code.",
      booking: "I'd like to submit a hire inquiry.",
      notify: "Please add me to the notify list.",
      recommend: "I'd like to suggest an item for hire.",
    };

    const lines = [`Hi Kitlane,`, ``, introMap[type] || "New website message.", ``];

    data.forEach((value, key) => {
      if (key === "_subject" || key === "form_type" || SKIP_EMAIL_FIELDS.has(key)) return;
      let text = String(value).trim();
      if (!text) return;
      if (key === "hire_datetime" || key === "return_datetime") {
        text = text.replace("T", " ");
      }
      const label = FIELD_LABELS[key] || key.replace(/_/g, " ");
      lines.push(`${label}: ${text}`);
    });

    lines.push(``, `Thanks,`, name || "Website visitor");
    return { subject, body: lines.join("\n") };
  }

  const HIRE_OPEN_MINUTES = 7 * 60; // 07:00
  const HIRE_CLOSE_MINUTES = 17 * 60; // 17:00
  const MAX_BOOKING_MONTHS = 3;
  const TIME_STEP_MINUTES = 30;

  function pad2(n) {
    return String(n).padStart(2, "0");
  }

  function toDateInputValue(date) {
    return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`;
  }

  function minutesOfDay(date) {
    return date.getHours() * 60 + date.getMinutes();
  }

  function allBusinessTimes() {
    const times = [];
    for (let m = HIRE_OPEN_MINUTES; m <= HIRE_CLOSE_MINUTES; m += TIME_STEP_MINUTES) {
      times.push(`${pad2(Math.floor(m / 60))}:${pad2(m % 60)}`);
    }
    return times;
  }

  function earliestHireDate() {
    const date = new Date();
    const mins = minutesOfDay(date);
    if (mins > HIRE_CLOSE_MINUTES) {
      date.setDate(date.getDate() + 1);
      date.setHours(7, 0, 0, 0);
      return date;
    }
    if (mins < HIRE_OPEN_MINUTES) {
      date.setHours(7, 0, 0, 0);
      return date;
    }
    return date;
  }

  function latestBookingDate() {
    const date = new Date();
    date.setMonth(date.getMonth() + MAX_BOOKING_MONTHS);
    date.setHours(17, 0, 0, 0);
    return date;
  }

  function combineDateAndTime(dateValue, timeValue) {
    if (!dateValue || !timeValue) return null;
    const date = new Date(`${dateValue}T${timeValue}:00`);
    return Number.isNaN(date.getTime()) ? null : date;
  }

  function fillTimeSelect(select, allowedTimes, selectedValue) {
    select.innerHTML = "";
    const placeholder = document.createElement("option");
    placeholder.value = "";
    placeholder.disabled = true;
    placeholder.textContent = "Select time (07:00–17:00)";
    select.appendChild(placeholder);

    allowedTimes.forEach((time) => {
      const option = document.createElement("option");
      option.value = time;
      option.textContent = time;
      select.appendChild(option);
    });

    if (selectedValue && allowedTimes.includes(selectedValue)) {
      select.value = selectedValue;
    } else {
      placeholder.selected = true;
    }
  }

  function allowedTimesForDate(dateValue, { afterDate = null } = {}) {
    const times = allBusinessTimes();
    if (!dateValue) return times;

    const today = toDateInputValue(new Date());
    const now = new Date();

    return times.filter((time) => {
      const slot = combineDateAndTime(dateValue, time);
      if (!slot) return false;
      if (dateValue === today && slot <= now) return false;
      if (afterDate && slot <= afterDate) return false;
      return true;
    });
  }

  function syncHireReturnHidden(form) {
    const hireDate = form.querySelector('[name="hire_date"]');
    const hireTime = form.querySelector('[name="hire_time"]');
    const returnDate = form.querySelector('[name="return_date"]');
    const returnTime = form.querySelector('[name="return_time"]');
    const hireHidden = form.querySelector('[name="hire_datetime"]');
    const returnHidden = form.querySelector('[name="return_datetime"]');
    if (!hireDate || !hireTime || !returnDate || !returnTime || !hireHidden || !returnHidden) {
      return;
    }

    hireHidden.value =
      hireDate.value && hireTime.value ? `${hireDate.value}T${hireTime.value}` : "";
    returnHidden.value =
      returnDate.value && returnTime.value ? `${returnDate.value}T${returnTime.value}` : "";
  }

  function validateHireReturn(form, { showStatus = true } = {}) {
    const hireDateInput = form.querySelector('[name="hire_date"]');
    const hireTimeInput = form.querySelector('[name="hire_time"]');
    const returnDateInput = form.querySelector('[name="return_date"]');
    const returnTimeInput = form.querySelector('[name="return_time"]');
    if (!hireDateInput || !hireTimeInput || !returnDateInput || !returnTimeInput) return true;

    const status = form.querySelector(".form-status");
    const now = new Date();
    const latest = latestBookingDate();

    syncHireReturnHidden(form);
    const hireDate = combineDateAndTime(hireDateInput.value, hireTimeInput.value);
    const returnDate = combineDateAndTime(returnDateInput.value, returnTimeInput.value);

    [hireDateInput, hireTimeInput, returnDateInput, returnTimeInput].forEach((el) => {
      el.setCustomValidity("");
    });

    if (hireDateInput.value && hireTimeInput.value && hireDate) {
      if (hireDate < now) {
        hireTimeInput.setCustomValidity(
          "Hire date & time can’t be in the past. Please choose a future slot."
        );
      } else if (hireDate > latest) {
        hireDateInput.setCustomValidity(
          "Bookings can only be made up to 3 months in advance."
        );
      }
    }

    if (returnDateInput.value && returnTimeInput.value && returnDate) {
      if (returnDate > latest) {
        returnDateInput.setCustomValidity(
          "Return date can’t be more than 3 months from today."
        );
      } else if (hireDate && returnDate <= hireDate) {
        returnTimeInput.setCustomValidity(
          "Return date & time must be after the hire date & time."
        );
      }
    }

    const ok = [hireDateInput, hireTimeInput, returnDateInput, returnTimeInput].every((el) =>
      el.checkValidity()
    );

    if (!ok && showStatus && status) {
      status.textContent =
        hireDateInput.validationMessage ||
        hireTimeInput.validationMessage ||
        returnDateInput.validationMessage ||
        returnTimeInput.validationMessage ||
        "Please check your hire and return date & time.";
      status.className = "form-status is-visible err";
    }
    return ok;
  }

  function setupHireReturnFields(form) {
    const hireDateInput = form.querySelector('[name="hire_date"]');
    const hireTimeInput = form.querySelector('[name="hire_time"]');
    const returnDateInput = form.querySelector('[name="return_date"]');
    const returnTimeInput = form.querySelector('[name="return_time"]');
    if (!hireDateInput || !hireTimeInput || !returnDateInput || !returnTimeInput) return;

    const refresh = () => {
      const minDate = toDateInputValue(earliestHireDate());
      const maxDate = toDateInputValue(latestBookingDate());
      hireDateInput.min = minDate;
      hireDateInput.max = maxDate;
      returnDateInput.min = hireDateInput.value || minDate;
      returnDateInput.max = maxDate;

      const hireSelected = hireTimeInput.value;
      fillTimeSelect(
        hireTimeInput,
        allowedTimesForDate(hireDateInput.value),
        hireSelected
      );

      const hireDate = combineDateAndTime(hireDateInput.value, hireTimeInput.value);
      const returnSelected = returnTimeInput.value;
      fillTimeSelect(
        returnTimeInput,
        allowedTimesForDate(returnDateInput.value, { afterDate: hireDate }),
        returnSelected
      );

      if (
        returnDateInput.value &&
        hireDateInput.value &&
        returnDateInput.value < hireDateInput.value
      ) {
        returnDateInput.value = "";
        fillTimeSelect(returnTimeInput, allowedTimesForDate(""), "");
      }

      syncHireReturnHidden(form);
      validateHireReturn(form, { showStatus: false });
    };

    fillTimeSelect(hireTimeInput, allBusinessTimes(), "");
    fillTimeSelect(returnTimeInput, allBusinessTimes(), "");
    refresh();

    [hireDateInput, hireTimeInput, returnDateInput, returnTimeInput].forEach((el) => {
      el.addEventListener("change", refresh);
      el.addEventListener("input", refresh);
    });

    setInterval(refresh, 60000);
  }

  function submitForm(form) {
    const status = form.querySelector(".form-status");
    const data = new FormData(form);
    const type = String(data.get("form_type") || "");

    if (type === "referral") {
      const code = String(data.get("referral_code") || "").trim();
      if (!code || !referralCopied) {
        if (status) {
          status.textContent =
            "Please generate your code and click Copy code before registering.";
          status.className = "form-status is-visible err";
        }
        return;
      }
    }

    if (!validateHireReturn(form) || !form.reportValidity()) {
      return;
    }

    const { subject, body } = formatFormEmail(data);
    window.location.href = mailLink(subject, body);

    if (status) {
      status.textContent =
        "Opening your email app… If nothing opens, use WhatsApp or email us directly.";
      status.className = "form-status is-visible ok";
    }
  }

  function openBookingWhatsApp(form) {
    const status = form.querySelector(".form-status");
    if (!validateHireReturn(form) || !form.reportValidity()) {
      if (status && !status.classList.contains("is-visible")) {
        status.textContent = "Please fill in all required fields before WhatsApp.";
        status.className = "form-status is-visible err";
      }
      return;
    }

    const { body } = formatFormEmail(new FormData(form));
    window.open(waLink(body), "_blank", "noopener,noreferrer");

    if (status) {
      status.textContent = "Opening WhatsApp with your inquiry…";
      status.className = "form-status is-visible ok";
    }
  }

  document.querySelectorAll("form[data-kitlane-form]").forEach((form) => {
    setupHireReturnFields(form);
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      submitForm(form);
    });
  });

  document.querySelectorAll("[data-booking-whatsapp]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const form = btn.closest("form");
      if (form) openBookingWhatsApp(form);
    });
  });

  document.querySelectorAll("[data-recommend-whatsapp]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const form = btn.closest("form");
      const status = form?.querySelector(".form-status");
      if (!form || !form.reportValidity()) {
        if (status) {
          status.textContent = "Please fill in the required fields before WhatsApp.";
          status.className = "form-status is-visible err";
        }
        return;
      }

      const data = new FormData(form);
      const lines = [
        "Hi Kitlane — please add this to your rental list:",
        "",
        `Name: ${String(data.get("name") || "").trim()}`,
        `Contact: ${String(data.get("contact") || "").trim()}`,
        `Item: ${String(data.get("item") || "").trim()}`,
      ];
      const reason = String(data.get("message") || "").trim();
      if (reason) lines.push(`Why I'd rent it: ${reason}`);

      window.open(waLink(lines.join("\n")), "_blank", "noopener,noreferrer");
      if (status) {
        status.textContent = "Opening WhatsApp with your suggestion…";
        status.className = "form-status is-visible ok";
      }
    });
  });

  function setupNotifyForm(form) {
    const channel = form.querySelector('[name="channel"]');
    const emailInput = form.querySelector('[name="email"]');
    const phoneInput = form.querySelector('[name="phone"]');
    const emailReq = form.querySelector("#notify-email-req");
    const phoneReq = form.querySelector("#notify-phone-req");
    if (!channel || !emailInput || !phoneInput) return;

    const syncNotifyRequirements = () => {
      const prefer = channel.value;
      const emailNeeded = prefer === "email" || prefer === "both";
      const phoneNeeded = prefer === "whatsapp" || prefer === "both";

      emailInput.required = emailNeeded;
      phoneInput.required = phoneNeeded;
      emailInput.setCustomValidity("");
      phoneInput.setCustomValidity("");

      if (emailReq) emailReq.textContent = emailNeeded ? "*" : " (optional)";
      if (phoneReq) phoneReq.textContent = phoneNeeded ? "*" : " (optional)";
    };

    channel.addEventListener("change", syncNotifyRequirements);
    syncNotifyRequirements();
  }

  document.querySelectorAll("form[data-notify-form]").forEach(setupNotifyForm);

  document.querySelectorAll("[data-notify-whatsapp]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const form = btn.closest("form");
      const status = form?.querySelector(".form-status");
      if (!form || !form.reportValidity()) {
        if (status) {
          status.textContent = "Please fill in the required fields before WhatsApp.";
          status.className = "form-status is-visible err";
        }
        return;
      }

      const data = new FormData(form);
      const lines = [
        "Hi Kitlane — please add me to the notify list.",
        "",
        `Name: ${String(data.get("name") || "").trim()}`,
        `Prefer: ${String(data.get("channel") || "").trim()}`,
      ];
      const mail = String(data.get("email") || "").trim();
      const phone = String(data.get("phone") || "").trim();
      const interest = String(data.get("interest") || "").trim();
      if (mail) lines.push(`Email: ${mail}`);
      if (phone) lines.push(`Phone / WhatsApp: ${phone}`);
      if (interest) lines.push(`Interested in: ${interest}`);

      window.open(waLink(lines.join("\n")), "_blank", "noopener,noreferrer");
      if (status) {
        status.textContent = "Opening WhatsApp with your signup…";
        status.className = "form-status is-visible ok";
      }
    });
  });
})();

