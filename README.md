# Sitio web – Escuela de Buceo

Página de una sola hoja (HTML, CSS y JavaScript puros, sin instalar nada) con cinco secciones:
Inicio (qué es la escuela, quiénes somos, equipo, sitios), Cursos, Recursos, Calculadoras y Contacto.

## Archivos

| Archivo | Para qué sirve |
|---|---|
| `index.html` | Estructura de la página. Casi no hace falta tocarlo. |
| `js/datos.js` | **Todos los textos, cursos, equipo, recursos y datos de contacto.** Es el único archivo que necesitas editar. |
| `js/app.js` | Arma la página con los datos. No hace falta tocarlo. |
| `css/estilos.css` | Colores y diseño. Los colores se cambian arriba de todo, en `:root`. |
| `img/logo.svg` | Logo provisorio. Reemplázalo por el logo real con el mismo nombre. |

## Probarlo en tu computadora

Haz doble clic en `index.html`. Se abre en el navegador y funciona completo.

## Cambiar el logo

1. Guarda el logo real dentro de la carpeta `img/`.
2. Si es SVG, nómbralo `logo.svg` y reemplaza el actual. Listo.
3. Si es PNG o JPG, guárdalo como `img/logo.png` y en `index.html` cambia las tres apariciones de `img/logo.svg` por `img/logo.png`.

## Publicar en Vercel (gratis)

Opción simple, sin GitHub:

1. Entra a <https://vercel.com> y crea una cuenta.
2. En el panel elige **Add New → Project** y luego la pestaña para subir una carpeta (o arrastra la carpeta `escuela-buceo` completa a <https://vercel.com/new>).
3. Deja el "Framework Preset" en **Other**. No hay comando de build ni carpeta de salida.
4. Pulsa **Deploy**. En menos de un minuto tienes una dirección tipo `escuela-buceo.vercel.app`.

Opción recomendada para actualizar fácil, con GitHub:

1. Sube la carpeta a un repositorio de GitHub.
2. En Vercel elige **Add New → Project → Import** y selecciona ese repositorio.
3. Cada vez que cambies un archivo y lo subas a GitHub, Vercel vuelve a publicar solo.

Para usar un dominio propio (por ejemplo `tuescuela.cl`), en Vercel entra al proyecto → **Settings → Domains** y sigue las instrucciones.
