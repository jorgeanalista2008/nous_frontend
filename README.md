# Nous Frontend

Interfaz administrativa de Nous con Next.js, TypeScript y Material UI. La composición y las ilustraciones de autenticación proceden de `plantilla_gs`.

## Desarrollo con Docker

Primero iniciar el backend y su red Docker desde el repositorio `nous_backend`. Después:

```sh
docker compose up --build
```

Abrir http://localhost:3001. Para detener el frontend: `docker compose down`. El servidor Next.js se comunica con el backend por la red Docker `nous-backend_nous_network`.

## Autenticación

El inicio y cierre de sesión usan la API real del backend. El token se guarda en una cookie HttpOnly, de mismo sitio y con expiración; las páginas protegidas consultan `/auth/me` antes de mostrar datos. El acceso detecta la empresa mediante las credenciales; si estas coinciden en varias empresas, permite seleccionar una después de validarlas. El registro público y la recuperación automática no están disponibles en el backend; las páginas indican el procedimiento actual.

## Organización

Los componentes se organizan en `atoms`, `molecules`, `organisms` y `templates`. Las rutas están en `src/pages`; la lógica del servidor de autenticación está en `src/lib` y `src/pages/api`.

## Menú y permisos

El menú usa el árbol visible que devuelve `GET /auth/me` para la sesión. Los enlaces solo se activan para páginas ya implementadas; las demás entradas se muestran como pendientes. Si no existen asignaciones se muestra un estado vacío. La autorización de cada operación sigue siendo responsabilidad del backend.

Para validar el filtrado y las rutas: `docker compose run --rm --no-deps frontend node --test test/navigation.test.cjs`.

## Avance del proyecto

Consulta [Avance de desarrollo](docs/AVANCE_DESARROLLO.md) para conocer las pantallas implementadas y sus límites actuales.
