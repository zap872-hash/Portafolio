document.addEventListener("DOMContentLoaded", async () => {
  try {
    await PortfolioData.applySiteData();
  } catch (error) {
    console.error("No se pudieron cargar los datos generales del sitio:", error);
  }

  setupContactModal();
});

function setupContactModal() {
  const form = document.getElementById("contact-form");
  const status = document.getElementById("contact-status");
  const submitButton = form?.querySelector(".contact-submit");
  const contactModal = document.getElementById("contact-modal");
  const contactOpen = document.getElementById("contact-open");
  const contactClose = document.getElementById("contact-modal-close");

  if (!form || !status || !submitButton || !contactModal || !contactOpen || !contactClose) {
    return;
  }

  const openContactModal = () => {
    contactModal.classList.add("is-open");
    contactModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    setTimeout(() => document.getElementById("contact-name")?.focus(), 50);
  };

  const closeContactModal = () => {
    contactModal.classList.remove("is-open");
    contactModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  contactOpen.addEventListener("click", (event) => {
    event.preventDefault();
    openContactModal();
  });

  contactClose.addEventListener("click", closeContactModal);

  contactModal.addEventListener("click", (event) => {
    if (event.target === contactModal) {
      closeContactModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && contactModal.classList.contains("is-open")) {
      closeContactModal();
    }
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    clearContactStatus(status);

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    // Web3Forms/hCaptcha crea este textarea dentro del formulario.
    const captchaResponse = form.querySelector('textarea[name="h-captcha-response"]');

    if (!captchaResponse || !captchaResponse.value.trim()) {
      showContactStatus(status, "☠ VERIFICA EL CAPTCHA ANTES DE ENVIAR.", "error");
      return;
    }

    setSubmitState(submitButton, true);
    showContactStatus(status, "ENVIANDO MENSAJE...", "loading");

    try {
      await PortfolioServices.submitContactForm(form);

      showContactStatus(
        status,
        "✓ MENSAJE ENVIADO. GRACIAS POR ESCRIBIR.",
        "success"
      );

      form.reset();

      // Reinicia el captcha para que el formulario pueda volver a utilizarse.
      if (window.hcaptcha) {
        window.hcaptcha.reset();
      }
    } catch (error) {
      console.error("Error al enviar el formulario:", error);
      showContactStatus(
        status,
        `☠ ${error.message || "NO SE PUDO ENVIAR EL MENSAJE."}`,
        "error"
      );
    } finally {
      setSubmitState(submitButton, false);
    }
  });
}

function setSubmitState(button, isLoading) {
  button.disabled = isLoading;
  button.querySelector("span:first-child").textContent =
    isLoading ? "ENVIANDO..." : "ENVIAR MENSAJE";
}

function clearContactStatus(status) {
  status.textContent = "";
  status.className = "contact-status";
}

function showContactStatus(status, message, type) {
  status.textContent = message;
  status.className = `contact-status is-${type}`;
}
