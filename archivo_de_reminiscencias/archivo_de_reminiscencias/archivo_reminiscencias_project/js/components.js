// Componentes reutilizables del sitio: tarjetas, ventanas superpuestas y cierre del modal.
(() => {
  function createCharacterCard(item) {
    return `
      <button class="oc-card" data-id="${item.id}">
        <img src="${item.image}" alt="${item.alt}" loading="lazy">
        <strong>${item.name}</strong>
        <span>${item.story}</span>
      </button>
    `;
  }

  function createArtworkCard(item) {
    return `
      <button class="art-card" data-id="${item.id}" data-category="${item.category}">
        <img src="${item.image}" alt="${item.alt}" loading="lazy">
        <span class="art-info">
          <strong>${item.title}</strong>
          <span>${item.categoryLabel}</span>
        </span>
      </button>
    `;
  }

  function createModal(item) {
    const title = item.name || item.title;
    const meta = item.categoryLabel || item.story || item.category || "ARCHIVO DEL PORTAFOLIO";

    return `
      <div class="modal-detail">
        <img src="${item.image}" alt="${item.alt}">
        <div>
          <p class="modal-meta">${meta}</p>
          <h2 id="modal-title">${title}</h2>
          <p>${item.description || ""}</p>
          ${item.details ? `<p>${item.details}</p>` : ""}
          ${item.tags ? `<div class="tag-list">${item.tags.map(tag => `<span>${tag}</span>`).join("")}</div>` : ""}
        </div>
      </div>
    `;
  }

  function openModal(modal, content, kicker, item) {
    kicker.textContent = "VISTA PREVIA / " + (item.name || item.title);
    content.innerHTML = createModal(item);
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    document.getElementById("modal-close").focus();
  }

  function closeModal(modal) {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function setupModal(modal) {
    document.addEventListener("click", event => {
      if (event.target.id === "modal-close" || event.target === modal) {
        closeModal(modal);
      }
    });

    document.addEventListener("keydown", event => {
      if (event.key === "Escape" && modal.classList.contains("is-open")) {
        closeModal(modal);
      }
    });
  }

  window.PortfolioComponents = {
    createCharacterCard,
    createArtworkCard,
    createModal,
    openModal,
    closeModal,
    setupModal
  };
})();
