document.addEventListener("DOMContentLoaded", async () => {
  const grid = document.querySelector("#oc-grid");
  const modal = document.querySelector("#content-modal");
  const content = document.querySelector("#modal-content");
  const kicker = document.querySelector("#modal-kicker");

  try {
    await PortfolioData.applySiteData();

    const characters = await PortfolioData.getCharacters();

    grid.innerHTML = characters
      .map(item => PortfolioComponents.createCharacterCard(item))
      .join("");

    PortfolioComponents.setupModal(modal);

    grid.addEventListener("click", event => {
      const card = event.target.closest("[data-id]");

      if (!card) {
        return;
      }

      const character = characters.find(item => item.id === card.dataset.id);

      if (character) {
        PortfolioComponents.openModal(modal, content, kicker, character);
      }
    });
  } catch (error) {
    console.error(error);
    grid.innerHTML = '<p class="loading">No se pudieron cargar los personajes. Abre el proyecto con Live Server.</p>';
  }
});
