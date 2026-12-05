/**
 * Gettotheworld (GTW) - Universal Navigation, Mega Menu & Quotation Controller
 */

// Global GTW Configuration
const GTW_CONFIG = {
  phone: "2347039758698",
  whatsappNumber: "2347039758698",
  email: "hello@gettotheworld.com"
};

document.addEventListener("DOMContentLoaded", function () {
  initUniversalHeader();
  initQuoteForm();
});

/**
 * Universal Header & Mega Menu Controller
 */
function initUniversalHeader() {
  const burgerBtn = document.getElementById("gtwBurgerBtn") || document.getElementById("burgerBtn") || document.getElementById("bg");
  const navMenu = document.getElementById("gtwNavMenu") || document.getElementById("menu") || document.getElementById("navLinks");
  const servicesTrigger = document.getElementById("gtwServicesTrigger");
  const dropdownWrapper = servicesTrigger ? servicesTrigger.closest(".gtw-dropdown-wrapper") : null;
  const megaMenu = document.getElementById("gtwMegaMenu");

  // 1. Mobile Hamburger Menu Toggle
  if (burgerBtn && navMenu) {
    burgerBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      const isOpen = navMenu.classList.toggle("open");
      burgerBtn.classList.toggle("open", isOpen);
      burgerBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });
  }

  // 2. Services Dropdown Trigger (Click support for touch & keyboard)
  if (servicesTrigger && dropdownWrapper) {
    servicesTrigger.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      const isOpen = dropdownWrapper.classList.toggle("open");
      servicesTrigger.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });
  }

  // 3. Close menus on Outside Click
  document.addEventListener("click", function (e) {
    if (navMenu && !navMenu.contains(e.target) && burgerBtn && !burgerBtn.contains(e.target)) {
      navMenu.classList.remove("open");
      if (burgerBtn) {
        burgerBtn.classList.remove("open");
        burgerBtn.setAttribute("aria-expanded", "false");
      }
    }

    if (dropdownWrapper && !dropdownWrapper.contains(e.target)) {
      dropdownWrapper.classList.remove("open");
      if (servicesTrigger) {
        servicesTrigger.setAttribute("aria-expanded", "false");
      }
    }
  });

  // 4. Close menus on Escape Key
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      if (dropdownWrapper) {
        dropdownWrapper.classList.remove("open");
        if (servicesTrigger) servicesTrigger.setAttribute("aria-expanded", "false");
      }
      if (navMenu) {
        navMenu.classList.remove("open");
        if (burgerBtn) {
          burgerBtn.classList.remove("open");
          burgerBtn.setAttribute("aria-expanded", "false");
        }
      }
    }
  });
}

/**
 * Interactive Quotation Builder Controller
 */
function initQuoteForm() {
  const quoteForm = document.getElementById("quoteBuilderForm");
  if (!quoteForm) return;

  // WhatsApp Submission
  const btnSendWA = document.getElementById("btnSendWA");
  if (btnSendWA) {
    btnSendWA.addEventListener("click", function (e) {
      e.preventDefault();
      sendQuoteViaWhatsApp(quoteForm);
    });
  }

  // Email Submission
  const btnSendEmail = document.getElementById("btnSendEmail");
  if (btnSendEmail) {
    btnSendEmail.addEventListener("click", function (e) {
      e.preventDefault();
      sendQuoteViaEmail(quoteForm);
    });
  }
}

/**
 * Extract quote form data and generate formatted message
 */
function getFormData(form) {
  const service = form.querySelector('[name="service"]')?.value || "Creative Service";
  const name = form.querySelector('[name="name"]')?.value || "Client";
  const company = form.querySelector('[name="company"]')?.value || "Not specified";
  const email = form.querySelector('[name="email"]')?.value || "Not specified";
  
  // Package radio selection or scope
  const selectedTier = form.querySelector('input[name="selectedPackage"]:checked')?.value;
  const scope = selectedTier || form.querySelector('[name="scope"]')?.value || "Custom Scope";
  
  const budget = form.querySelector('[name="budget"]')?.value || "To be discussed";
  const timeline = form.querySelector('[name="timeline"]')?.value || "Flexible";
  const notes = form.querySelector('[name="notes"]')?.value || "No additional notes";

  return { service, name, company, email, scope, budget, timeline, notes };
}

/**
 * Send quotation request via WhatsApp
 */
function sendQuoteViaWhatsApp(form) {
  const data = getFormData(form);

  const text = 
    `*QUOTATION REQUEST - GETTOTHEWORLD*\n` +
    `--------------------------------------\n` +
    `*Service:* ${data.service}\n` +
    `*Client Name:* ${data.name}\n` +
    `*Company / Brand:* ${data.company}\n` +
    `*Email:* ${data.email}\n` +
    `*Project Scope / Tier:* ${data.scope}\n` +
    `*Estimated Budget:* ${data.budget}\n` +
    `*Desired Timeline:* ${data.timeline}\n` +
    `*Project Details:* ${data.notes}\n` +
    `--------------------------------------\n` +
    `Sent from gettotheworld.com quotation portal.`;

  const waUrl = `https://wa.me/${GTW_CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
  window.open(waUrl, "_blank", "noopener,noreferrer");
}

/**
 * Send quotation request via Email (mailto)
 */
function sendQuoteViaEmail(form) {
  const data = getFormData(form);

  const subject = `Quotation Request: ${data.service} - ${data.company} (${data.name})`;
  const body = 
    `Hello Gettotheworld Creative Team,\n\n` +
    `I would like to request an official quotation for ${data.service}.\n\n` +
    `PROJECT SPECIFICATIONS:\n` +
    `- Client Name: ${data.name}\n` +
    `- Company / Brand: ${data.company}\n` +
    `- Email Address: ${data.email}\n` +
    `- Selected Package / Scope: ${data.scope}\n` +
    `- Estimated Budget Range: ${data.budget}\n` +
    `- Delivery Timeline Target: ${data.timeline}\n\n` +
    `PROJECT BRIEF & OBJECTIVES:\n` +
    `${data.notes}\n\n` +
    `Looking forward to receiving your estimate and proposal.\n\n` +
    `Best regards,\n` +
    `${data.name}\n` +
    `${data.company}`;

  const mailtoUrl = `mailto:${GTW_CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  window.location.href = mailtoUrl;
}

/**
 * Quick Package Quote Request Trigger
 */
function requestPackageQuote(serviceName, packageName, estimatedPrice) {
  const confirmType = confirm(
    `Request Quotation for "${packageName}" (${serviceName})?\n\nClick [OK] to send via WhatsApp, or [Cancel] to send via Email.`
  );

  const textWA = 
    `*QUOTATION REQUEST - ${serviceName.toUpperCase()}*\n` +
    `*Selected Package:* ${packageName} (${estimatedPrice})\n\n` +
    `Hi Gettotheworld! I am interested in this package. Please provide a formal quotation and timeline for our brand.`;

  if (confirmType) {
    const waUrl = `https://wa.me/${GTW_CONFIG.whatsappNumber}?text=${encodeURIComponent(textWA)}`;
    window.open(waUrl, "_blank", "noopener,noreferrer");
  } else {
    const subject = `Quotation Request: ${serviceName} - ${packageName}`;
    const body = 
      `Hello Gettotheworld Team,\n\n` +
      `I would like to request a formal quotation for the "${packageName}" package under ${serviceName} (${estimatedPrice}).\n\n` +
      `Please let me know your earliest availability for an onboarding call and quotation review.\n\n` +
      `Thank you!`;
    window.location.href = `mailto:${GTW_CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }
}
