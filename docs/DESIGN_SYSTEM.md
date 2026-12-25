# Sistema visual de NOUS

NOUS es la identidad base de la plataforma y del superadministrador. La sesión de cada empresa conserva su identidad configurada; Grupo Solsumed es la primera empresa de la plataforma, sin alterar sus datos ni su configuración.

## Fundamentos

- Marca: NOUS. Eslogan: Inteligencia sin límites.
- Tipografía: Manrope variable, pesos 400 a 800; fuente local con licencia OFL en `public/fonts/Manrope-OFL.txt`.
- Color base: azul eléctrico `#1936F5`; carbón `#0A0A0A`.
- Claro: fondo `#F5F6F8`, superficie `#FFFFFF`, texto `#0A0A0A`, gris secundario `#64748B` y borde `#E2E8F0`. Sobre el fondo humo se usa el gris `#5A6A80` para aumentar el contraste.
- Estados: éxito `#16A34A`, advertencia `#D97706`, error `#DC2626`.
- Oscuro: fondo `#0D1420`, superficie `#172131`, texto `#F8FAFC`, texto secundario `#C1CDDD` y borde `#344257`. El azul de acción se aclara cuando es necesario para mantener el contraste.
- La escala de espaciado usa múltiplos de 4 px. Radios: 6 px para controles, 8 px para tarjetas y 10 px para diálogos. Elevaciones y transiciones son discretas.
- Los importes y cifras tabulares usan números de ancho uniforme.

Los valores se centralizan en `src/theme/tokens.ts` y se aplican mediante el tema MUI de `src/theme/index.ts`. No definir colores de marca aislados en componentes nuevos. Las personalizaciones de empresa se resuelven en el tema, sin modificar los tokens base.

## Componentes y composición

La estructura mantiene Atomic Design: átomos para controles e iconos, moléculas para conjuntos reutilizables y organismos para navegación, formularios y paneles. MUI provee los controles compartidos y sus estados; los átomos de iconos adaptan Lucide a la interfaz existente. El buscador agrupa únicamente destinos disponibles para la sesión, admite teclado y se adapta a móvil.

No añadir indicadores, gráficos ni capacidades de inteligencia artificial con datos inventados. La interfaz debe reflejar únicamente las funciones y datos disponibles.

## Idioma y accesibilidad

El español es el idioma inicial y el usuario puede elegir inglés desde el selector; la preferencia se conserva localmente en el navegador. Las cadenas de interfaz se centralizan en `src/i18n/en.json`; los nombres y descripciones que introduce cada empresa se muestran tal como fueron guardados. Los mensajes que no tienen traducción disponible conservan el texto recibido. Al agregar una etiqueta, incorporarla al catálogo y comprobar ambos idiomas.

Conservar nombres accesibles, navegación por teclado, foco visible, estructura adaptable y la preferencia de movimiento reducido. Comprobar el contraste de cualquier color configurado por una empresa para cada estado de interacción: sus colores son datos variables y no garantizan por sí solos la conformidad WCAG.

## Activos de marca

El isotipo modular de NOUS se reproduce como vector en el átomo `Brand`, a partir de la imagen de referencia proporcionada. En superficies oscuras se utiliza una variante clara para conservar la legibilidad. Cuando se disponga del archivo vectorial original de la marca, debe sustituirse esta reproducción por el activo oficial. Los logos cargados por las empresas siguen perteneciendo a su identidad. No incorporar el logo de Grupo Solsumed como identidad global de NOUS.
