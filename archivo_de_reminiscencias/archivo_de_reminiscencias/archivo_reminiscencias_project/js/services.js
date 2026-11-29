// Capa de datos: por ahora consume JSON local. La estructura permite cambiar a API después.
export async function getJSON(path){
  const response = await fetch(path);
  if(!response.ok) throw new Error("No se pudo cargar " + path);
  return await response.json();
}
export async function getCharacters(){ return await getJSON("./data/characters.json"); }
export async function getArtworks(){ return await getJSON("./data/artworks.json"); }
export async function getProjects(){ return await getJSON("./data/projects.json"); }
// Método preparado para conectar un servicio API real cuando se tenga su URL.
export async function getFromAPI(baseURL, endpoint){
  const response = await fetch(baseURL + endpoint);
  if(!response.ok) throw new Error("La API respondió con un error.");
  return await response.json();
}


export async function getSite(){ return await getJSON("./data/site.json"); }

// Aplica los datos del sitio en cualquier página: nombre, logo y banner desde site.json.
export async function applySiteData(){
  const site = await getSite();
  const brandName = document.querySelector(".brand span");
  const brandLogo = document.querySelector(".brand img");
  const bannerImage = document.querySelector("[data-banner-image]");

  if(brandName && site.siteName) brandName.textContent = site.siteName;
  if(brandLogo && site.logo) brandLogo.src = site.logo;

  if(bannerImage && site.banner){
    bannerImage.onerror = () => {
      bannerImage.onerror = null;
      bannerImage.src = "assets/banner-placeholder.svg";
    };
    bannerImage.src = site.banner;
  }
}
