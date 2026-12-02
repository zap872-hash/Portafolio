INTEGRACIÓN DE WEB3FORMS — ARCHIVO DE REMINISCENCIAS

Archivos modificados para el requisito del formulario:

1. index.html
   - Añade el enlace "Contacto ↗" junto a las redes sociales.
   - Abre el formulario dentro de una ventana modal.
   - El formulario usa action/method de Web3Forms como respaldo.
   - Incluye hCaptcha y honeypot de Web3Forms.

2. js/services.js
   - Añade el servicio submitContactForm().
   - Centraliza el endpoint y la Access Key de Web3Forms.
   - Envía el formulario mediante fetch + FormData.
   - Valida la respuesta de Web3Forms.

3. js/index.js
   - Controla la apertura/cierre de la ventana de contacto.
   - Valida los campos y el token hCaptcha antes del envío.
   - Llama al servicio submitContactForm().
   - Muestra estados de envío, éxito y error.
   - Reinicia el formulario y hCaptcha después de un envío exitoso.

CONFIGURACIÓN OBLIGATORIA

En js/services.js busca:

const WEB3FORMS_ACCESS_KEY = "YOUR_WEB3FORMS_ACCESS_KEY";

Reemplaza YOUR_WEB3FORMS_ACCESS_KEY por la Access Key que te entregue Web3Forms.

Después, en el panel de Web3Forms, activa hCaptcha para el formulario.
La integración gratuita de Web3Forms utiliza hCaptcha sin que tengas que crear
una cuenta aparte en hCaptcha.

SEGURIDAD GRATUITA INCLUIDA

- hCaptcha de Web3Forms.
- Honeypot botcheck.
- Validación de campos en el navegador.
- Validación del token hCaptcha antes del POST.
- Validación de la respuesta de la API.
- Envío directo desde el navegador a Web3Forms; no se necesita backend.

IMPORTANTE

Web3Forms documenta que su API debe consumirse desde el cliente para el uso
normal del servicio gratuito. No se debe crear un backend/proxy propio para
este envío.
