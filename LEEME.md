# ROPE Skate & Rock — Guía del sitio web

Sitio estático armado con identidad propia de **ROPE Skate & Rock**, siguiendo el manual integral de marca, el tono urbano argentino de [Investiga/ROPE - EXPLICADO PARA AGENTE.pdf](Resources/Investiga/ROPE%20-%20EXPLICADO%20PARA%20AGENTE.pdf), la retícula de [EJEMPLO ROPE WEB.pdf](Resources/EJEMPLO%20ROPE%20WEB.pdf), el compromiso social del **15%** por compra para alimento, agua, abrigos y mantas para perros de la calle y el carrusel vertical (`9:16`) por capas de opacidad en `Gallery`.

---

## Qué incluye este paquete

- `index.html` — Sitio completo navegable y bilingüe (**ES / EN**) con **Modo Día / Modo Noche**, CSP estricta (`'self'` + `'sha256-...'`), precarga de fuentes locales y datos estructurados JSON-LD (`ClothingStore`).
- `css/styles.css` — `@font-face` locales (`font-display: swap`), tokens Día/Noche, utilidades sin estilos inline, retícula responsive y contraste WCAG AA verificado.
- `js/main.js` — Guardia `no-js`/`js`, Lenis conectado a ScrollTrigger, cambio ES/EN, Modo Noche/Día, carrusel **Shuvit** en capas de opacidad (`9:16`), acordeón accesible, barra móvil fija, WhatsApp prellenado y física de trucos de skate (**Ollie**, **Kickflip**, **Shuvit**, **50-50 Grind** y **Drop-In**).
- `fonts/` — Tipografías autohospedadas en `.woff2` (`Barlow Condensed` 700/800 y `Space Grotesk` 400/500/700) sin depender de CDNs externos.
- `vendor/` — Copias locales fijadas sin `@latest` (`gsap 3.13.0`, `ScrollTrigger`, `SplitText`, `lenis 1.3.11` limpio sin `sourceMappingURL` huérfano).
- `img/` — Imágenes WebP responsivas (`260w`, `320w`, `420w`, `480w`, `720w`, `900w`), `favicon.svg`, `apple-touch-icon.png` (180x180) y `og.jpg` (1200x630); `favicon.ico` vive en la raíz.
- `robots.txt`, `sitemap.xml`, `.well-known/security.txt`, `_headers`, `.gitattributes`, `.nojekyll` y `.gitignore` — Higiene de publicación (`https://gabisalasok.github.io/Rope/`), exclusión de `Resources/` (~50 MB de originales), cabeceras de seguridad/caché para Netlify/Cloudflare y RFC 9116.
- `direccion-de-arte.html` — Muestra visual de la Etapa 2 (referencia interna; excluida del despliegue por `.gitignore`).

---

## Estadísticas medidas (Google Lighthouse local sobre HTTP — 21 de diciembre de 2026)

| Métrica | Celular | Escritorio |
|---|---|---|
| **Performance** | **100** | **100** |
| **Accessibility** | **100** | **100** |
| **Best Practices** | **100** | **100** |
| **SEO** | **100** | **100** |
| **Agentic Browsing** | **100** | **100** |
| FCP / LCP / TBT / CLS | `0.9 s / 1.7 s / 20 ms / 0` | `0.4 s / 0.4 s / 0 ms / 0.001` |
| `csp-xss`, `image-delivery-insight`, `valid-source-maps`, `label-content-name-mismatch` | **Todos en verde (1.0)** | **Todos en verde (1.0)** |

---

## Capa de ciberseguridad y PageSpeed aplicada

- **Content Security Policy (CSP) estricta:** `<meta http-equiv="Content-Security-Policy">` con `default-src 'self'; script-src 'self' 'sha256-...'` (únicamente el hash exacto del script guardia `no-js`/`js`, sin `'unsafe-inline'` ni `'unsafe-eval'`), `style-src 'self'` (cero atributos `style="..."` inline en `index.html`), `img-src 'self' data:`, `font-src 'self'`, `connect-src 'self'`, `object-src 'none'`, `base-uri 'self'`, `form-action 'none'` y `upgrade-insecure-requests`.
- **Archivos locales sin SRI bloqueante:** Los estilos y scripts locales en `vendor/`, `css/` y `js/` cargan desde el mismo origen (`'self'`) sin atributos `integrity="sha384-..."` para que abrir `index.html` directo por `file:///` funcione perfecto en Opera, Chrome y Edge (muchos navegadores bloquean SRI en archivos locales `file:///` por falta de cabeceras CORS). Si más adelante agregás algún script externo en un CDN, ahí sí corresponde poner SRI.
- **Control de origen, enlaces e higiene técnica:** `<meta name="referrer" content="strict-origin-when-cross-origin">`, `rel="noopener noreferrer"` en enlaces `target="_blank"`, `.well-known/security.txt` (RFC 9116) y remoción de `//# sourceMappingURL=lenis.min.js.map` en `vendor/lenis.min.js` para evitar 404 en auditorías de Best Practices.
- **Rendimiento y accesibilidad (PageSpeed / Agentic):** Fuentes `.woff2` e imagen hero principal precargadas (`fetchpriority="high"`), `srcset` + `sizes` + `decoding="async"` en imágenes para reducir transferencia móvil, `aria-labelledby` en cada sección, `label-content-name-mismatch` corregido en el botón `ES / EN` y `robots.txt`.
- **Nota para hosting propio o Cloudflare:** Si publicás en GitHub Pages ya tenés HTTPS/HSTS (`max-age=31556952`). Cabeceras HTTP exclusivas de servidor como `X-Frame-Options` / `frame-ancestors`, `X-Content-Type-Options: nosniff` o `Permissions-Policy` se agregan si conectás dominio detrás de Cloudflare, Netlify (`_headers`) o Nginx.

---

## Pendientes antes de publicar

Revisá estos marcadores visibles en amarillo dentro de `index.html`, `js/main.js` y `.well-known/security.txt`:

1. **`[WHATSAPP REAL]`** — Reemplazar en `index.html` (`#contacto`), en `.well-known/security.txt` (`[WHATSAPP O CORREO REAL]`) y completar `const WA_NUMBER = '549...'` al principio de `js/main.js` con tu número con código de país (sin `+` ni espacios) para que los botones de **"Encargar prenda"** abran directo tu chat con el modelo elegido prellenado. Si modificás `js/main.js` o `css/styles.css`, recordá subir `?v=20261221a`.
2. **`[INSTAGRAM REAL]`** — Colocar tu `@usuario` y enlace real en `#contacto`.

## Por validar

- **Precios y regla de 2 prendas:** Prendas publicadas a **$30.000** (stock real: 20 u.) con regla transparente de **2 prendas por $50.000** en Formosa o **2 por $60.000 con envío incluido** (sin tachados ni descuentos simulados).
- **Nombres de prendas en Ropa:** Los archivos [Rope Bomber Black.webp](Resources/Rope%20Bomber%20Black.webp) y [Rope Bomber White.webp](Resources/Rope%20Bomber%20White.webp) quedaron como **Remera Tag Negra** y **Remera Tag Blanca**.

---

## Cómo actualizar estilos o scripts

Si editás `css/styles.css` o `js/main.js`, guardá con saltos `LF` y subí el parámetro de caché en `index.html` (`?v=20261221a` → `?v=20261222a`).
