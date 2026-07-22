/*
 * Kardiologie Chantzaras — shared interactions
 * DEMO CONFIG: replace all values in CLINIC_DATA before publication.
 */
const CLINIC_DATA = {
  phoneDisplay: "+373 22 000 000",
  phoneHref: "+37322000000",
  whatsapp: "37322000000",
  email: "programari@kardiologiechantzaras.md",
  address: "str. Exemplu 10, Chișinău",
  schedule: "Lun–Vin 08:00–18:00 · Sâm 09:00–14:00"
};

const ICON_PATHS = {
  heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8Z"/><path d="M3.8 13h4l1.6-3 2.3 6 1.8-3H20"/>',
  activity: '<path d="M3 12h4l2-7 4 14 2-7h6"/>',
  scan: '<path d="M4 7V5a1 1 0 0 1 1-1h2M17 4h2a1 1 0 0 1 1 1v2M20 17v2a1 1 0 0 1-1 1h-2M7 20H5a1 1 0 0 1-1-1v-2"/><circle cx="12" cy="12" r="3"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  gauge: '<path d="M5.6 18a8 8 0 1 1 12.8 0"/><path d="m12 14 3.5-4.5"/><path d="M8 18h8"/>',
  trend: '<path d="M4 17 10 11l4 4 6-8"/><path d="M15 7h5v5"/>',
  user: '<circle cx="12" cy="8" r="3"/><path d="M6 20c.6-3.2 2.6-5 6-5s5.4 1.8 6 5"/><path d="M18 4v4M16 6h4"/>',
  star: '<path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9Z"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  message: '<path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4Z"/><path d="M8 10h8M8 14h5"/>',
  refresh: '<path d="M20 7v5h-5"/><path d="M4 17v-5h5"/><path d="M6.1 8a7 7 0 0 1 11.7-2L20 8M4 16l2.2 2a7 7 0 0 0 11.7-2"/>',
  phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.5c1 .4 1.9.6 2.9.7a2 2 0 0 1 1.7 2Z"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  pin: '<path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
  'shield-check': '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/><path d="m9 16 2 2 4-4"/>',
  clipboard: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4.5V3h6v1.5M8 10h8M8 14h6"/>',
  send: '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',
  'calendar-check': '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18M8 16l2 2 5-5"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>'
};

ICON_PATHS["message-circle"] = ICON_PATHS.message;
ICON_PATHS.compass = '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5Z"/>';
ICON_PATHS.target = '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>';
ICON_PATHS["arrow-up"] = '<path d="m6 15 6-6 6 6"/>';

const ICON_SYMBOLS = { "♡": "heart", "⌁": "activity", "◉": "scan", "◷": "clock", "↟": "gauge", "↗": "trend", "◎": "user", "☆": "star", "✓": "check", "◌": "message", "∞": "refresh", "☎": "phone", "✉": "mail", "⌖": "pin" };

document.addEventListener("DOMContentLoaded", () => {
  populateClinicData();
  enhanceInterface();
  hydrateIcons();
  initPageMotion();
  initHeader();
  initFilters();
  initAccordions();
  initDoctorModal();
  initForms();
  initReveal();
  initScrollProgress();
  initBackToTop();
  document.querySelectorAll("[data-year]").forEach((el) => { el.textContent = new Date().getFullYear(); });
});

function enhanceInterface() {
  const clinicIcons = { phone: "phone", address: "pin", schedule: "clock" };
  document.querySelectorAll(".topbar-meta > [data-clinic]").forEach((element) => {
    const name = clinicIcons[element.dataset.clinic];
    if (!name || element.querySelector(".topbar-leading-icon")) return;
    const icon = document.createElement("span");
    icon.className = "topbar-leading-icon";
    icon.dataset.icon = name;
    element.prepend(icon);
  });

  document.querySelectorAll('a.btn-primary[href*="programare"]').forEach((button) => {
    if (button.querySelector("[data-icon]")) return;
    const icon = document.createElement("span");
    icon.dataset.icon = "calendar";
    icon.setAttribute("aria-hidden", "true");
    button.prepend(icon);
  });

  document.querySelectorAll(".mobile-appointment").forEach((button) => {
    button.textContent = "";
    button.dataset.icon = "calendar";
  });

  const backToTop = document.querySelector(".back-to-top");
  if (backToTop) {
    backToTop.textContent = "";
    backToTop.dataset.icon = "arrow-up";
  }
}

function hydrateIcons() {
  document.querySelectorAll("[data-icon], .icon-box, .topbar-item > span:first-child").forEach((element) => {
    const name = element.dataset.icon || ICON_SYMBOLS[element.textContent.trim()];
    if (!name || !ICON_PATHS[name]) return;
    element.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">${ICON_PATHS[name]}</svg>`;
    if (!element.matches("a, button")) element.setAttribute("aria-hidden", "true");
  });
}

function initPageMotion() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  document.body.classList.add("motion-enhanced");
  requestAnimationFrame(() => requestAnimationFrame(() => document.body.classList.add("is-loaded")));
}

function populateClinicData() {
  const values = {
    phone: CLINIC_DATA.phoneDisplay,
    email: CLINIC_DATA.email,
    address: CLINIC_DATA.address,
    schedule: CLINIC_DATA.schedule
  };
  document.querySelectorAll("[data-clinic]").forEach((el) => {
    const key = el.dataset.clinic;
    if (values[key]) el.textContent = values[key];
    if (key === "phone" && el.tagName === "A") el.href = `tel:${CLINIC_DATA.phoneHref}`;
    if (key === "email" && el.tagName === "A") el.href = `mailto:${CLINIC_DATA.email}`;
  });
}

function initHeader() {
  const header = document.querySelector(".site-header");
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  if (!header) return;

  const updateHeader = () => header.classList.toggle("scrolled", window.scrollY > 16);
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  if (!toggle || !nav) return;
  const closeMenu = (returnFocus = false) => {
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Deschide meniul");
    nav.classList.remove("open");
    document.body.classList.remove("menu-open");
    if (returnFocus) toggle.focus();
  };
  toggle.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!open));
    toggle.setAttribute("aria-label", open ? "Deschide meniul" : "Închide meniul");
    nav.classList.toggle("open", !open);
    document.body.classList.toggle("menu-open", !open);
    if (!open) requestAnimationFrame(() => nav.querySelector("a")?.focus());
  });
  nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => closeMenu(false)));
  document.addEventListener("keydown", (event) => { if (event.key === "Escape" && nav.classList.contains("open")) closeMenu(true); });
  window.addEventListener("resize", () => { if (window.innerWidth > 992) closeMenu(false); });
}

function initFilters() {
  document.querySelectorAll("[data-filter-group]").forEach((group) => {
    const targetSelector = group.dataset.filterTarget;
    const items = document.querySelectorAll(targetSelector || "[data-filter-item]");
    group.querySelectorAll("[data-filter]").forEach((button) => {
      button.addEventListener("click", () => {
        const filter = button.dataset.filter;
        group.querySelectorAll("[data-filter]").forEach((item) => {
          item.classList.toggle("active", item === button);
          item.setAttribute("aria-pressed", String(item === button));
        });
        items.forEach((item) => {
          const categories = (item.dataset.category || "").split(" ");
          item.classList.toggle("is-hidden", filter !== "all" && !categories.includes(filter));
        });
      });
    });
  });
}

function initAccordions() {
  document.querySelectorAll(".faq-question").forEach((button) => {
    button.addEventListener("click", () => {
      const panel = document.getElementById(button.getAttribute("aria-controls"));
      if (!panel) return;
      const expanded = button.getAttribute("aria-expanded") === "true";
      document.querySelectorAll(".faq-question[aria-expanded='true']").forEach((openButton) => {
        if (openButton !== button) {
          openButton.setAttribute("aria-expanded", "false");
          const openPanel = document.getElementById(openButton.getAttribute("aria-controls"));
          if (openPanel) openPanel.style.maxHeight = null;
        }
      });
      button.setAttribute("aria-expanded", String(!expanded));
      panel.style.maxHeight = expanded ? null : `${panel.scrollHeight}px`;
    });
  });
}

function initDoctorModal() {
  const modal = document.querySelector("#doctor-modal");
  if (!modal) return;
  const dialog = modal.querySelector(".modal-dialog");
  const closeButton = modal.querySelector(".modal-close");
  let trigger = null;

  const close = () => {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    if (trigger) trigger.focus();
  };
  const open = (button) => {
    trigger = button;
    modal.querySelector("[data-modal-name]").textContent = button.dataset.name || "Specialist";
    modal.querySelector("[data-modal-role]").textContent = button.dataset.role || "Cardiologie";
    modal.querySelector("[data-modal-description]").textContent = button.dataset.description || "Profil demonstrativ.";
    modal.querySelector("[data-modal-details]").textContent = button.dataset.details || "Datele profesionale vor fi completate înainte de publicare.";
    const image = modal.querySelector("[data-modal-image]");
    image.src = button.dataset.image || "assets/images/doctor-01.jpg";
    image.alt = `Portret ${button.dataset.name || "specialist"}`;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    closeButton.focus();
  };
  document.querySelectorAll("[data-open-profile]").forEach((button) => button.addEventListener("click", () => open(button)));
  closeButton.addEventListener("click", close);
  modal.querySelector(".modal-backdrop").addEventListener("click", close);
  document.addEventListener("keydown", (event) => {
    if (!modal.classList.contains("open")) return;
    if (event.key === "Escape") close();
    if (event.key === "Tab") trapFocus(event, dialog);
  });
}

function trapFocus(event, container) {
  const focusable = [...container.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])')];
  if (!focusable.length) return;
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
  if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
}

function initForms() {
  document.querySelectorAll("[data-appointment-form]").forEach((form) => {
    form.querySelectorAll("input, select, textarea").forEach((field) => {
      if (field.type === "radio") return;
      field.addEventListener("blur", () => {
        if (field.required || field.value) validateField(field);
      });
      ["input", "change"].forEach((eventName) => field.addEventListener(eventName, () => {
        if (field.getAttribute("aria-invalid") === "true") validateField(field);
      }));
    });
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!validateForm(form)) return;
      const data = new FormData(form);
      const subject = encodeURIComponent("Solicitare programare — website Kardiologie Chantzaras");
      const body = encodeURIComponent(buildMessage(data));
      showFormStatus(form, "Datele au fost validate. Se deschide aplicația de email pentru ca dvs. să confirmați și să trimiteți solicitarea.");
      window.location.href = `mailto:${CLINIC_DATA.email}?subject=${subject}&body=${body}`;
    });
  });

  document.querySelectorAll("[data-whatsapp-form]").forEach((button) => {
    button.addEventListener("click", () => {
      const form = button.closest("form");
      if (!form || !validateForm(form)) return;
      const text = encodeURIComponent(buildMessage(new FormData(form)));
      showFormStatus(form, "Datele au fost validate. Se deschide WhatsApp pentru ca dvs. să confirmați și să trimiteți mesajul.");
      window.open(`https://wa.me/${CLINIC_DATA.whatsapp}?text=${text}`, "_blank", "noopener,noreferrer");
    });
  });
}

function validateForm(form) {
  let valid = true;
  let firstInvalid = null;
  form.querySelectorAll("[required], input[type='email'], input[type='tel']").forEach((field) => {
    if (!validateField(field)) {
      valid = false;
      if (!firstInvalid) firstInvalid = field;
    }
  });
  if (firstInvalid) firstInvalid.focus();
  return valid;
}

function validateField(field) {
  const wrapper = field.closest(".field") || field.closest(".consent");
  const error = wrapper?.querySelector(".error-text");
  const value = field.value?.trim() || "";
  let message = "";
  if (field.type === "checkbox" && field.required && !field.checked) message = "Este necesar acordul pentru prelucrarea datelor.";
  else if (field.required && !value) message = "Completați acest câmp.";
  else if (field.type === "email" && value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) message = "Introduceți o adresă de email validă.";
  else if (field.name === "telefon" && value && value.replace(/\D/g, "").length < 8) message = "Introduceți un număr de telefon valid.";
  wrapper?.classList.toggle("has-error", Boolean(message));
  field.setAttribute("aria-invalid", String(Boolean(message)));
  if (error) error.textContent = message;
  return !message;
}

function buildMessage(data) {
  const entries = [
    ["Nume", data.get("nume")], ["Telefon", data.get("telefon")], ["Email", data.get("email")],
    ["Serviciu", data.get("serviciu")], ["Specialist", data.get("specialist")], ["Interval preferat", data.get("interval")],
    ["Contact preferat", data.get("contact")], ["Mesaj", data.get("mesaj")]
  ].filter(([, value]) => value);
  return `Bună ziua,\n\nDoresc să solicit o programare.\n\n${entries.map(([label, value]) => `${label}: ${value}`).join("\n")}\n\nVă rog să mă contactați pentru confirmare.`;
}

function showFormStatus(form, message) {
  const status = form.querySelector(".form-status");
  if (!status) return;
  status.textContent = message;
  status.classList.add("visible");
}

function initReveal() {
  document.querySelectorAll(".facility, .faq-item, .related-card, .contact-item, .package-card, .recommended-doctor").forEach((item) => item.classList.add("reveal"));
  const items = document.querySelectorAll(".reveal");
  document.querySelectorAll(".cards-grid, .doctor-grid, .feature-grid, .testimonial-grid, .advantages, .process-grid, .values-grid, .facility-grid, .package-grid, .related-grid, .contact-stack, .faq-list").forEach((group) => {
    [...group.children].forEach((item, index) => {
      item.style.setProperty("--reveal-delay", `${Math.min(index * 75, 300)}ms`);
      if (group.classList.contains("process-grid")) item.style.setProperty("--step", index);
    });
  });
  if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    items.forEach((item) => item.classList.add("visible"));
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add("visible"); observer.unobserve(entry.target); }
    });
  }, { threshold: .12, rootMargin: "0px 0px -30px" });
  items.forEach((item) => observer.observe(item));
}

function initScrollProgress() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const progress = document.createElement("div");
  progress.className = "scroll-progress";
  progress.setAttribute("aria-hidden", "true");
  document.body.append(progress);
  let ticking = false;
  const update = () => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = scrollable > 0 ? Math.min(window.scrollY / scrollable, 1) : 0;
    progress.style.transform = `scaleX(${ratio})`;
    ticking = false;
  };
  const requestUpdate = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(update);
  };
  update();
  window.addEventListener("scroll", requestUpdate, { passive: true });
  window.addEventListener("resize", requestUpdate);
}

function initBackToTop() {
  const button = document.querySelector(".back-to-top");
  if (!button) return;
  const update = () => button.classList.toggle("visible", window.scrollY > 600);
  update();
  window.addEventListener("scroll", update, { passive: true });
  button.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
}
