// Servicios del proyecto.
// Centraliza la comunicación con servicios externos para que la interfaz
// no dependa directamente de la implementación de Web3Forms.

const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";

// IMPORTANTE: reemplaza únicamente este valor por la Access Key de tu formulario.
// Web3Forms indica que la Access Key puede utilizarse del lado del cliente.
const WEB3FORMS_ACCESS_KEY = "65666d87-bfdc-400c-8ae0-f7b335ee4728";

async function getJSON(path) {
  const response = await fetch(path);
  if (!response.ok) throw new Error("No se pudo cargar " + path);
  return await response.json();
}

async function getCharacters() {
  return await getJSON("./data/characters.json");
}

async function getArtworks() {
  return await getJSON("./data/artworks.json");
}

async function getProjects() {
  return await getJSON("./data/projects.json");
}

async function getFromAPI(baseURL, endpoint) {
  const response = await fetch(baseURL + endpoint);
  if (!response.ok) throw new Error("La API respondió con un error.");
  return await response.json();
}

async function getSite() {
  return await getJSON("./data/site.json");
}

/**
 * Envía el formulario de contacto a Web3Forms.
 *
 * Se usa FormData porque Web3Forms acepta directamente este formato y así
 * también se envía el token generado por hCaptcha (h-captcha-response).
 */
async function submitContactForm(form) {
  if (!(form instanceof HTMLFormElement)) {
    throw new Error("El formulario de contacto no es válido.");
  }

  if (!WEB3FORMS_ACCESS_KEY || WEB3FORMS_ACCESS_KEY === "YOUR_WEB3FORMS_ACCESS_KEY") {
    throw new Error("Falta configurar la Access Key de Web3Forms.");
  }

  const data = new FormData(form);

  // La Access Key queda controlada por el servicio para no duplicarla
  // en distintos archivos HTML.
  data.set("access_key", WEB3FORMS_ACCESS_KEY);

  // Protección adicional gratuita de Web3Forms.
  // El checkbox permanece oculto mediante CSS.
  if (!data.has("botcheck")) {
    data.append("botcheck", "");
  }

  const response = await fetch(WEB3FORMS_ENDPOINT, {
    method: "POST",
    body: data,
    headers: {
      Accept: "application/json"
    }
  });

  const result = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(
      result?.message ||
      result?.body?.message ||
      `Web3Forms respondió con el código ${response.status}.`
    );
  }

  // Web3Forms puede devolver la información del mensaje dentro de body
  // dependiendo de la respuesta de la API.
  const success = result?.success === true || result?.body?.success === true;

  if (!success) {
    throw new Error(
      result?.message ||
      result?.body?.message ||
      "Web3Forms no pudo procesar el formulario."
    );
  }

  return result;
}

async function applySiteData() {
  const site = await getSite();
  const brandName = document.querySelector(".brand span");
  const brandLogo = document.querySelector(".brand img");
  const bannerImage = document.querySelector("[data-banner-image]");

  if (brandName && site.siteName) brandName.textContent = site.siteName;
  if (brandLogo && site.logo) brandLogo.src = site.logo;

  if (bannerImage && site.banner) {
    bannerImage.onerror = () => {
      bannerImage.onerror = null;
      bannerImage.src = "assets/banner-placeholder.svg";
    };
    bannerImage.src = site.banner;
  }
}

window.PortfolioServices = {
  getJSON,
  getCharacters,
  getArtworks,
  getProjects,
  getFromAPI,
  getSite,
  applySiteData,
  submitContactForm
};
