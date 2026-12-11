# Actualización web THOM SANG — SOMJ Technology (28/10/2026)

No se ha tocado nada del servidor (app.js, package.json, .env, rutas, formulario /send-email).

## Nuevo
- **public/projects.html**: página "Our Projects" con el proyecto Zafiro destacado, plantilla comentada para añadir proyectos, bloque "How We Work" y llamada a la acción.
- "Our Projects" añadido al menú y al footer de todas las páginas, y al sitemap.xml.
- **img/og-image.jpg**: imagen para compartir en redes (antes no existía).

## Corregido
- Párrafo "Our core values…" repetido 8 veces: se queda solo en index (About) y about (equipo); el resto con textos propios.
- Portada: los falsos "testimonios" pasan a "Featured Project" (Zafiro) con botón "View All Projects". Eliminado el texto de 2025.
- Contadores "Many / 2+" sustituidos por "6 Core Services / 24/7 Response Teams".
- Insignia "3 Years Experience" sustituida por "Since 2022" (no caduca).
- Erratas: Bulk Tank Cleaning, CCU Repairs, 24/7 Services, Block B, Sango Amadino, cargos unificados (CEO & Founder, Field Operations Manager).
- Título de plantilla "Construction And Renovation Solutions" → "Integrated Oil & Gas Support Services".
- Formularios con action="http://localhost:3000/…" → "/send-email".
- Footer unificado en las 9 páginas, con "Website maintained by SOMJ Technology".
- Iconos de redes sociales con enlace "#" retirados hasta tener las URLs reales.
- team.html: eliminadas las 5 tarjetas de relleno "Team Member / Engineer".
- 404: eliminada la referencia a un buscador inexistente.
- robots.txt: ya no bloquea /js/ y /lib/.

## Eliminado (no se usaba)
- 12 imágenes de stock sin uso, carpeta public/scss/ y lib/waypoints/links.php.
- Se conserva worker-8.jpg (foto de una persona real, no usada): confirmar con el cliente.

## Pendiente de datos del cliente
- URLs de redes sociales.
- Horario real (topbar dice L–V 09–21, otras partes dicen 24/7).
- Año de fundación (2022) y datos del proyecto Zafiro: año y servicios prestados.
- Fotos reales de proyectos → img/projects/ (usar nombres nuevos: las imágenes se cachean 30 días).
- Revisar textos de "How We Work" en projects.html.

## Actualización 2 — cuadrícula de proyectos
- projects.html: cuadrícula de tarjetas del mismo tamaño (imagen 3:2, título, cliente, lugar, fecha, descripción), filtros por servicio y orden del más nuevo al más antiguo.
- 6 tarjetas de EJEMPLO con las fotos de img/services/ y la etiqueta amarilla "SAMPLE". Sustituirlas por proyectos reales (o borrarlas) antes de publicar.
- Para publicar un proyecto: copiar un bloque `<!-- PROJECT n -->`, cambiar los datos, poner la foto en img/projects/ y borrar la línea `project-sample`. El filtro funciona con `data-category`.
- Estilos nuevos al final de css/style.css (sección "Projects page"), con los colores de la marca (rojo --secondary y azul oscuro --dark).

## Actualización 3 — cabeceras y enlaces
- Cabecera (carrusel de Home y banner de las demás páginas) con la misma altura en todas: 420–620 px en ordenador (65 % de la pantalla) y 420 px en móvil. La foto se recorta centrada arriba para que se vean las caras.
- Causa del tamaño distinto: el body es flex en columna (footer pegado abajo) y encogía los banners. Corregido con `body > * { flex-shrink: 0 }`.
- Enlace "Home" del breadcrumb y del copyright: de "/" a "index.html", para que funcione también abriendo los archivos en local o con Live Server.
- Texto de la página actual del breadcrumb, antes verde e ilegible, ahora en blanco suave.
- Comprobados los 48 enlaces y recursos internos de todas las páginas: todos responden bien.

## Actualización 4 — fotos reales en las cabeceras
- Nuevas fotos del cliente optimizadas (1920 px, ~300–480 KB) en img/hero/ con nombres nuevos (evita la caché de 30 días):
  - Home (carrusel de 3): hero-workshop.jpg (DSC_0005), hero-team-containers.jpg (DSC_0009), hero-safety-briefing.jpg (DSC_0013).
  - About: hero-team-containers.jpg · Services: hero-services-workshop.jpg (DSC_0001) · Projects: hero-lifting-beams.jpg (carrusel/DSC_0107).
  - Contact y resto de páginas: hero-safety-briefing.jpg (fondo por defecto de .page-header).
- Nuevos títulos en el carrusel: "A TEAM YOU CAN TRUST" y "SAFETY IN EVERY OPERATION".
- El encuadre de cada foto se ajusta con object-position / background-position en cada página.

## Actualización 5 — proyectos reales
- projects.html: eliminadas las 6 tarjetas SAMPLE. 8 proyectos reales con fotos del cliente (img/projects/, recortadas a 3:2, 50–160 KB), cliente "Confidential client" y ubicación Malabo:
  ISO Tank Container Cleaning (oct 2026) · Diesel Engine Overhaul (sep 2026) · Lifting Beams Repair & Repainting (ago 2026) · Helipad Construction (ene 2026) · Crawler Crane Track Repair (nov 2025) · Steel Frame Welding & Fabrication (ago 2024) · Metal Recycling Containers Repair (ago 2024) · Cargo Truck Container Repair (jul 2024).
- Fechas tomadas de las fotos (EXIF / nombre de WhatsApp): confirmar con el cliente.
- Proyecto destacado (projects.html y portada): Helipad Construction.
- Filtros: Offshore Support · Tank Cleaning · Mechanical Repairs · Welding & Fabrication · Construction.
- Marca de agua "Infinix AI CAMERA" eliminada por recorte.
- service.html: foto real de fumigación en Pest Control (img/services/pest-control-fumigation.jpg).
- PENDIENTE: confirmar si se puede nombrar a GEPetrol / Petrofac (tarjeta Zafiro en projects.html y textos de about/feature/testimonial).
- PENDIENTE: decidir si se añaden como servicios Welding & Fabrication, Mechanical Repairs y Construction.

## Actualización 6 — nuevos servicios (opción A: 9 servicios, 3×3)
- service.html: 3 servicios nuevos con fotos reales (img/services/, 600×400), colocados en primera posición:
  Welding, Fabrication & Painting · Mechanical Repairs · CCU Handling & Logistics.
- Todas las fotos de servicios con la misma proporción 3:2 (CSS .service-item > img).
- Contadores "6 Core Services" → "9 Core Services" (index, feature, testimonial).
- Datos estructurados (JSON-LD) de index.html: 9 servicios.
- Construction NO se añadió como servicio (solo existe el proyecto del helipuerto): confirmar con el cliente.

## Actualización 7 — web bilingüe EN / ES
- Botón EN | ES en el menú de todas las páginas.
- js/i18n.js: diccionario con todas las traducciones (sin API, sin coste, sin servicios externos).
- Primera visita: español si el navegador está en español; si no, inglés. La elección se recuerda al cambiar de página.
- Traduce textos, título de la pestaña, placeholders del formulario y los mensajes de envío del formulario (js/main.js usa window.i18nT).
- Para añadir un texto nuevo: copiar el texto inglés exacto del HTML y añadir una línea "English": "Español" en el diccionario ES de js/i18n.js.
- Nota SEO: Google indexa la versión en inglés (el HTML); el español se muestra al visitante con JavaScript.

## Actualización 3 — equipo "Our Expert Workers" (10/11/2026, a petición del cliente)
- about.html: retiradas las tarjetas de Martin Angel Edu (Lawyer & HR), Ernesto Ekube Molache (Senior Safety Officer) y la antigua de Constancio Maho Collins (worker-6.jpg).
- Yolanda Isabel Thompson: cargo corregido a "HSE Manager" (ES: Responsable de HSE).
- La foto worker-7.jpg es de Constancio Maho Collins: tarjeta corregida a "Workshop Manager and Company Technical Representative" (ES: Jefe de Taller y representante técnico de la empresa). Jose Elembo Wilasi ya no aparece.
- js/i18n.js: añadidas las traducciones de los dos cargos nuevos.
- worker-2, worker-3 y worker-6.jpg quedan sin uso (no se han borrado).

## Actualización 5 — foto del proyecto de motor diésel (27/11/2026)
- projects.html: la tarjeta "Diesel Engine Overhaul / Revisión completa de motor diésel" usa ahora img/projects/engine-overhaul-v2.jpg (piezas desmontadas, sin personas). La foto anterior mostraba a un trabajador sin casco, contraria al mensaje de seguridad.
- engine-overhaul.jpg queda sin uso (no se ha borrado). Nombre nuevo para evitar la caché de 30 días de las imágenes.

## Actualización 6 — fichas de proyectos con antes / después (03/12/2026)
- Fotos del cliente (carpeta PERFIL) optimizadas en img/projects/<proyecto>/: before.jpg, after.jpg, step-N.jpg y card.jpg (600x400).
- Nueva ventana de ficha (js/projects-gallery.js): comparador antes / después con deslizador, galería del proceso, datos del proyecto y botón "Solicitar presupuesto". Funciona en móvil y en ES / EN.
- 10 proyectos nuevos: CCU Repairs & Repainting, Crawler Crane Frames Sandblasting, Electric Motor Rewinding, Underwater Sea Chest Cleaning, Building Facade Cleaning (Rope Access), Office Fumigation, Aluminium Pipe Welding on Board, Electromechanical Support on Vessels, Blind Flange Fabrication, Warehouse Roof Repair.
- Helipuerto y orugas de grúa: añadido su antes / después. Botón "View Before & After" en el proyecto destacado.
- Nuevo filtro "Facility Services". Textos en español añadidos a js/i18n.js.
- Pendiente de confirmar con el cliente: fechas (tomadas de las fotos), lugar de la limpieza submarina, si el helipuerto fue construcción o rehabilitación (las fotos muestran limpieza y repintado), y permiso para mostrar la foto de fumigación con el logotipo de la OMS (no se ha publicado).
- No publicadas: fotos del personal (PERFIL/*.JPG sueltas), "transporte" y "equipment and operator" (matrículas visibles; mejor para una futura sección de flota y equipos).

## Corrección 07/12/2026 — caché de estilos
- Tras publicar las fichas, la ventana del proyecto se veía sin formato (fotos a tamaño real y barra horizontal): los navegadores seguían usando el style.css antiguo guardado en caché (7 días), porque las páginas lo pedían como ?v=20261110.
- Versión de css/style.css, js/i18n.js y js/main.js cambiada a ?v=20261207 en las 10 páginas.
- Regla: cada vez que se cambie un CSS o JS, subir el número ?v= en todas las páginas que lo cargan.

## Actualización 7 — nuevo proyecto destacado: limpieza de tanques (09/12/2026)
Petición del cliente: el proyecto principal pasa a ser la limpieza de tanques. Su equipo de comunicación confirma que no hay fotos de antes/después.
- **Nuevo proyecto `tank-cleaning`** («Bulk Tank Cleaning on a Supply Vessel», agosto de 2024):
  - galería de 5 fotos en `img/projects/tank-cleaning/` (card.jpg, featured.jpg, step-1 a step-5);
  - tarjeta en la cuadrícula, filtro «Offshore Support»;
  - textos en español en `i18n.js`.
- **Proyecto destacado:**
  - `projects.html`: limpieza de tanques. Crawler Crane Frames queda en la cuadrícula;
  - `index.html`: el bloque «Featured Project» de la portada seguía mostrando el helipuerto (error). Ahora muestra la limpieza de tanques y enlaza a Proyectos.
- **Crawler Crane Frames:** nueva foto «antes» (`before.jpg`), la del chorreado que indicó el cliente.
  - Las fotos antes/después llevan ahora `?v=` desde `projects-gallery.js` (propiedad `v` de cada proyecto), para saltar la caché de imágenes de 30 días.
- **Versiones:** `i18n.js?v=20261209` en las 10 páginas y `projects-gallery.js?v=20261209`.
- **Por confirmar con el cliente:** lugar exacto y descripción del trabajo del tanque. Los textos actuales son provisionales, deducidos de las fotos.

## Actualización 8 — año de fundación 2023 (11/12/2026)
Petición del cliente: la empresa opera desde 2023, no desde 2022.
- Insignia «Since 2022» → «Since 2023»: `index.html` (2 bloques), `about.html` y `feature.html`.
- «Operating since 2022» → «Operating since 2023» en `feature.html`, con su traducción en `i18n.js` («Operando desde 2023»).
- Datos para Google: `foundingDate` = 2023 en `index.html`.
- `i18n.js?v=20261211` en las 10 páginas.
