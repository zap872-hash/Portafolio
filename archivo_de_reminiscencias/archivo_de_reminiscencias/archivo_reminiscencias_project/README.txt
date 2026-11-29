ARCHIVO DE REMINISCENCIAS
Portafolio multipágina con HTML, CSS y JavaScript vanilla.

CÓMO ABRIR
Abre la carpeta del proyecto en Visual Studio Code y ejecuta index.html con Live Server.
Es necesario usar Live Server porque las páginas leen archivos JSON mediante fetch().

ESTRUCTURA
- index.html: página de inicio.
- ocs.html: archivo de personajes originales.
- gallery.html: galería de ilustraciones, arte conceptual y WIP.
- css/: hojas de estilo. Cada página conserva su CSS y base.css contiene los estilos generales.
- js/components.js: funciones reutilizables para tarjetas y ventanas superpuestas.
- js/data.js: capa central para leer los JSON y preparar la conexión futura con una API.
- js/index.js: programación de la página de inicio.
- js/ocs.js: programación del archivo de personajes.
- js/gallery.js: programación de la galería y sus filtros.
- data/site.json: nombre, logo y banner del sitio.
- data/characters.json: datos de los personajes.
- data/artworks.json: datos de las obras, incluyendo WIP.
- assets/: imágenes, texturas y marcadores de posición.

CÓMO FUNCIONA LA PROGRAMACIÓN
1. Cada HTML carga con defer primero components.js, después data.js y al final el JS de su página.
2. data.js crea el objeto global PortfolioData, igual que en el ejemplo de clase.
3. PortfolioData usa fetch() para obtener los datos de los archivos JSON.
4. Cada JS de página espera a DOMContentLoaded y llama los métodos de PortfolioData.
5. components.js contiene funciones reutilizables para crear tarjetas y abrir/cerrar ventanas superpuestas.
6. getFromAPI() queda preparado para sustituir la lectura de JSON por una API cuando se tenga un endpoint.

Para cambiar el contenido, edita los JSON de la carpeta data. No es necesario modificar el HTML para añadir personajes u obras.
