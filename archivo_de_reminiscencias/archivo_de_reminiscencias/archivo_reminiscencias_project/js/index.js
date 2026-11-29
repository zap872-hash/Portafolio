document.addEventListener("DOMContentLoaded", async () => {
  try {
    await PortfolioData.applySiteData();
  } catch (error) {
    console.error("No se pudieron cargar los datos generales del sitio:", error);
  }
});
