// Capa de datos: obtiene la información desde archivos JSON.
// Si después se conecta una API, los métodos de esta capa pueden cambiar sin modificar las páginas.
(() => {
  async function getJSON(path) {
    const response = await fetch(path);

    if (!response.ok) {
      throw new Error("No se pudo cargar " + path);
    }

    return await response.json();
  }

  window.PortfolioData = {
    getSite: () => getJSON("data/site.json"),
    getCharacters: () => getJSON("data/characters.json"),
    getArtworks: () => getJSON("data/artworks.json"),

    // Método preparado para conectar un servicio API real cuando se tenga su URL.
    getFromAPI: async (baseURL, endpoint) => {
      const response = await fetch(baseURL + endpoint);

      if (!response.ok) {
        throw new Error("La API respondió con un error.");
      }

      return await response.json();
    },

    // Carga la información general del sitio desde site.json.
    applySiteData: async () => {
      const site = await getJSON("data/site.json");
      const brandName = document.querySelector(".brand span");
      const brandLogo = document.querySelector(".brand img");
      const bannerImage = document.querySelector("[data-banner-image]");

      if (brandName && site.siteName) {
        brandName.textContent = site.siteName;
      }

      if (brandLogo && site.logo) {
        brandLogo.src = site.logo;
      }

      if (bannerImage && site.banner) {
        bannerImage.onerror = () => {
          bannerImage.onerror = null;
          bannerImage.src = "assets/banner-placeholder.svg";
        };
        bannerImage.src = site.banner;
      }
    }
  };
})();
