(() => {
  "use strict";

  const emailJsEndpoint = "https://api.emailjs.com/api/v1.0/email/send";
  const emailJsConfig = {
    serviceId: "service_1wiorz8",
    templateId: "template_r86o81z",
    publicKey: "xoasD62tlFRxFuR1d",
  };

  const menuButton = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");

  if (menuButton && navLinks) {
    menuButton.addEventListener("click", () => {
      const isOpen = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!isOpen));
      menuButton.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
      navLinks.classList.toggle("open", !isOpen);
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Open navigation");
      });
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
        navLinks.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Open navigation");
        menuButton.focus();
      }
    });
  }

  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  const form = document.getElementById("contact-form");
  const status = document.getElementById("form-status");
  if (form && status) {
    const submitButton = form.querySelector('button[type="submit"]');
    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;

      const data = new FormData(form);
      const templateParams = {
        name: String(data.get("name") || "").trim(),
        email: String(data.get("email") || "").trim(),
        service: String(data.get("service") || "").trim(),
        message: String(data.get("message") || "").trim(),
      };

      if (submitButton) submitButton.disabled = true;
      status.textContent = "Sending your message…";

      try {
        const response = await fetch(emailJsEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            service_id: emailJsConfig.serviceId,
            template_id: emailJsConfig.templateId,
            user_id: emailJsConfig.publicKey,
            template_params: templateParams,
          }),
        });

        if (!response.ok) {
          const errorDetails = await response.text();
          console.error(`EmailJS returned ${response.status}: ${errorDetails}`);
          status.textContent = "We couldn't send your message. Please try again or email hello@binyaqeen.com.";
          return;
        }

        form.reset();
        status.textContent = "Your message was sent. Thank you for getting in touch.";
      } catch (error) {
        console.error("EmailJS request failed:", error);
        status.textContent = "We couldn't send your message. Check your connection and try again, or email hello@binyaqeen.com.";
      } finally {
        if (submitButton) submitButton.disabled = false;
      }
    });
  }
})();
