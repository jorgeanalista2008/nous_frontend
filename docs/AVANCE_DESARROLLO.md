# Avance de desarrollo del frontend

Nous usa Next.js, TypeScript y Material UI. La interfaz toma como referencia la plantilla Vuexy adquirida para el proyecto. Los componentes se organizan con Atomic Design en átomos, moléculas, organismos y plantillas; las páginas coordinan esas piezas y las llamadas al backend. Esta organización facilita reutilizar controles y decisiones de acceso por funcionalidad y acción; el backend valida siempre la autorización efectiva.

## Inicio de sesión y espacio de trabajo

El usuario inicia sesión con correo y contraseña sin introducir el identificador de empresa. Si las credenciales coinciden en varias empresas, puede seleccionar la correspondiente. La sesión se mantiene en una cookie HttpOnly y las rutas protegidas consultan al backend. El menú muestra las opciones disponibles para la sesión.

## Navegación y cuenta

El buscador del encabezado localiza las páginas disponibles para la sesión y se abre también con Ctrl+/. El menú de usuario da acceso al perfil, la configuración y el cierre de sesión. El perfil presenta los datos reales de la cuenta; el modo claro u oscuro se guarda por usuario en el navegador.

## Administración de plataforma

- **Empresas:** listado y administración de empresas y sus administradores. Desde «Datos y marca» se mantienen datos fiscales y de contacto, colores y logo; la marca de la empresa se aplica después de iniciar sesión.
- **Licencias:** administración de planes y asignaciones, suspensión y reactivación manual, consulta del historial y avisos de vencimiento. Las funcionalidades incluidas son descriptivas y todavía no restringen módulos.
- **Usuarios, roles y permisos:** creación y edición de usuarios con roles propios, cambio de estado y contraseña, administración de roles, configuración de permisos por rol y consulta de la matriz individual y por módulo, y gestión de excepciones individuales o herencia para usuarios de cada empresa. El backend protege los roles de sistema y restringe permisos sensibles. Los administradores de sistema se gestionan desde Empresas.
- **Factory:** formulario para la configuración individual por empresa; guardar los datos no comprueba la conexión.

## Idiomas y monedas

La aplicación debe ser multilenguaje y multimoneda, con USD como moneda base. La interfaz actual está en español; la selección de idiomas, las traducciones y los flujos completos de visualización y conversión de monedas están pendientes. Los requisitos transversales se registran en el repositorio `nous_backend`.

## Desarrollo con contenedores

Inicia primero el backend con PostgreSQL y luego ejecuta `docker compose up --build` desde este repositorio. La interfaz local está disponible en `http://localhost:3001` y utiliza la red Docker compartida con el backend. Las instrucciones generales están en el [README](../README.md) y las reglas de plataforma en la documentación del repositorio `nous_backend`.

## Verificación y límites actuales

Se ha comprobado la compilación del frontend y los flujos de identidad y aislamiento por empresa con datos de prueba. Los formularios dependen de las autorizaciones y operaciones implementadas en el backend. El registro público, la recuperación automática de contraseña y el bloqueo de módulos por funcionalidades del plan no están disponibles actualmente.
