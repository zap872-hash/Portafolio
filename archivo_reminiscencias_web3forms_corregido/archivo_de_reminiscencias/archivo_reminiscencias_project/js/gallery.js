document.addEventListener("DOMContentLoaded", async () => {
  const grid = document.querySelector("#art-grid");
  const filters = document.querySelector("#gallery-filters");
  const modal = document.querySelector("#content-modal");
  const content = document.querySelector("#modal-content");
  const kicker = document.querySelector("#modal-kicker");

  try {
    await PortfolioData.applySiteData();

    const artworks = await PortfolioData.getArtworks();

    function showArtworks(list) {
      grid.innerHTML = list
        .map(item => PortfolioComponents.createArtworkCard(item))
        .join("");
    }

    showArtworks(artworks);
    PortfolioComponents.setupModal(modal);

    grid.addEventListener("click", event => {
      const card = event.target.closest("[data-id]");

      if (!card) {
        return;
      }

      const artwork = artworks.find(item => item.id === card.dataset.id);

      if (artwork) {
        PortfolioComponents.openModal(modal, content, kicker, artwork);
      }
    });

    filters.addEventListener("click", event => {
      const button = event.target.closest("[data-filter]");

      if (!button) {
        return;
      }

      filters.querySelectorAll("button").forEach(item => {
        item.classList.remove("active");
      });

      button.classList.add("active");

      const filter = button.dataset.filter;

      if (filter === "all") {
        showArtworks(artworks);
      } else {
        const filteredArtworks = artworks.filter(item => item.category === filter);
        showArtworks(filteredArtworks);
      }
    });
  } catch (error) {
    console.error(error);
    grid.innerHTML = '<p class="loading">No se pudieron cargar las imágenes. Abre el proyecto con Live Server.</p>';
  }
});
