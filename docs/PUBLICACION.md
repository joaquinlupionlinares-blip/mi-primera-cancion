# Publicación

**Publicada el 18-12-2026:** https://joaquinlupionlinares-blip.github.io/mi-primera-cancion/
(repositorio público `joaquinlupionlinares-blip/mi-primera-cancion`; la rama `gh-pages` contiene solo la carpeta `app/`).

La app es un sitio estático: todo lo que hay que publicar está en la carpeta `app/`, unos 28 MB.
No hace falta servidor, base de datos, cuentas ni tarjeta. Sí hace falta **HTTPS**, porque sin él el móvil no deja usar el micrófono.

## Opción elegida: GitHub Pages (gratis)

Ventajas: gratis, sin tarjeta, con HTTPS automático, y la cuenta de GitHub ya está iniciada en este equipo.
Condición: el repositorio tiene que ser **público**, y la dirección incluye el nombre de usuario de GitHub (`https://<usuario>.github.io/mi-primera-cancion/`).

Pasos seguidos (desde `D:\Mi_Primera_Cancion`). La rama `gh-pages`, al subirse, activó Pages sola:

```sh
gh repo create mi-primera-cancion --public --source . --remote origin
git push -u origin desarrollo
# publicar solo la carpeta app/ en la rama gh-pages
git subtree split --prefix app -b gh-pages
git push origin gh-pages
```

Para comprobar el estado: `gh api repos/{owner}/mi-primera-cancion/pages`.
La primera publicación tarda uno o dos minutos.

**Para actualizar:** hacer commit en `desarrollo` y después:

```sh
git subtree split --prefix app -b gh-pages
git push origin gh-pages
```

`subtree split` añade los commits nuevos encima de los anteriores, así que basta un push normal, sin forzar.
Si se cambia el código de la app, sube también `VERSION` en `app/sw.js`.

Los commits usan la dirección privada de GitHub (`…@users.noreply.github.com`), configurada solo en este repositorio, para no publicar el correo personal.

## Alternativas gratuitas
- **Cloudflare Pages** o **Netlify:** permiten arrastrar la carpeta `app/` en su web. Piden crear una cuenta, pero no tarjeta.
- **Probar sin publicar:** con `npm run serve` y el móvil en la misma wifi se puede abrir la app, pero por `http://` el móvil **no** deja usar el micrófono. Sirve solo para ver las pantallas.

## Qué hay que saber
- Los proyectos se guardan **en cada móvil** (IndexedDB). Publicar una versión nueva no los borra. Sí los borra borrar los datos del sitio en el navegador.
- El service worker (`app/sw.js`) guarda la app para usarla sin conexión. Si se cambia el código, conviene subir el nombre de caché (`mpc-v1` → `mpc-v2`) para que los móviles cojan la versión nueva.
- Licencias: los sonidos de la app son CC0 (VSCO 2) y CC BY 3.0 (Salamander, FluidR3). Los créditos obligatorios están en `app/creditos.html`, enlazado desde la sección «Para mayores». Detalle en [RECURSOS_Y_LICENCIAS.md](RECURSOS_Y_LICENCIAS.md).
