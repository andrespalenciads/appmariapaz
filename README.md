# 🦄 Maríapaz English

App web gratuita para reforzar inglés (transición → primero), con Robi, un robot amigo que la guía.

- 👋 **Bienvenida** cada vez que se abre: “Hello, Maríapaz!” con voz.
- 📺 **Buddy TV**: TODOS los videos del canal [@buddy_es](https://www.youtube.com/@buddy_es/videos) (lista del canal, siempre actualizada) + 14 videos de Buddy ubicados por tema.
- 🎵 32 canciones de otros canales que complementan los temas sin video de Buddy.
- 🎤 **Say it** y **Repite y escucha tu voz**: graba lo que dice, le reproduce su voz y luego la de Robi para comparar (y evalúa la pronunciación si el navegador lo permite).
- 24 temas, 10 juegos, 50 verbos, plan de 12 semanas, estrellas y stickers. Funciona en tablet, celular y PC, y se instala como app.

## 📁 Archivos (TODOS se suben a GitHub)

```
mariapaz-english/
├── index.html            ← página principal
├── manifest.webmanifest  ← permite instalarla como app en la tablet
├── sw.js                 ← la hace abrir rápido / sin internet
├── .nojekyll             ← necesario para GitHub Pages
├── css/styles.css        ← diseño
├── js/data.js            ← CONTENIDO: canciones, temas, verbos, plan (aquí editas)
├── js/app.js             ← lógica de juegos y pantallas
└── icons/                ← íconos de la app
```

> Sube el **contenido** de la carpeta `mariapaz-english` (index.html debe quedar en la raíz del repositorio).

## 🚀 Publicar gratis

### Opción A — GitHub Pages (la más sencilla)
1. Entra a github.com → **New repository** → nombre: `mariapaz-english` → Public → Create.
2. Toca **uploading an existing file**, arrastra TODOS los archivos y carpetas de `mariapaz-english` → **Commit changes**.
3. Ve a **Settings → Pages** → Source: *Deploy from a branch* → Branch: `main` / `(root)` → Save.
4. En 1–2 minutos queda en: `https://TU-USUARIO.github.io/mariapaz-english/`

### Opción B — Cloudflare Pages (conectado a GitHub)
1. dash.cloudflare.com → **Workers & Pages → Create → Pages → Connect to Git**.
2. Elige el repositorio `mariapaz-english`.
3. Framework preset: **None** · Build command: *(vacío)* · Output directory: `/`
4. **Save and Deploy** → queda en `https://mariapaz-english.pages.dev`. Cada cambio en GitHub se publica solo.

## 📱 Instalar en la tablet
Abre el link en Chrome (Android) o Safari (iPad) → menú ⋮ / Compartir → **Agregar a pantalla de inicio**.

## 📺 Enviar canciones al Smart TV
1. Tablet y TV en el mismo Wi-Fi, con la app YouTube en ambos.
2. En la app toca **📺 Ver en el TV** (una canción) o **📺 Enviar toda la lista al TV**.
3. Se abre YouTube en la tablet → toca el ícono **Transmitir** → elige el TV.
4. Si no aparece el TV: YouTube del TV → Configuración → *Vincular con código de TV*, y en la tablet YouTube → Configuración → *Ver en TV* → ingresar código.

## ✏️ Agregar o cambiar canciones
Abre `js/data.js` y en `SONGS` copia una línea:
```js
{ id: "ID_DEL_VIDEO", t: "Título", ch: "Canal", topics: ["animales"] },
```
El `id` es lo que va después de `v=` en el link de YouTube (`youtube.com/watch?v=`**`GoSq-yZcJ-4`**).
Los `topics` posibles: saludos, info, alfabeto, numeros, colores, figuras, cuerpo, familia, animales, alimentos, colegio, casa, ropa, emociones, verbos, rutina, clima, tiempo, ubicacion, descripciones, preguntas, instrucciones, lectura, escritura.

Después de cambiar archivos, sube la nueva versión a GitHub. Si la tablet sigue mostrando la versión vieja, sube el número de `mpz-english-v2` (por ejemplo a `v3`) en `sw.js`.

## 🤖 Videos de Buddy
- En `js/data.js` → `BUDDY.uploads` está la lista completa del canal (se actualiza sola cuando Buddy sube videos).
- Los videos de Buddy por tema son las líneas de `SONGS` con `buddy: true`. Para agregar otro: copia una línea y cambia el `id`.

## 🎤 Grabación de voz
- Funciona solo con la app publicada (https). La primera vez la tablet pide permiso del micrófono: toca **Permitir**.
- La grabación se queda en la tablet; no se guarda ni se envía a ningún lado.
- Si la evaluación automática falla en la tablet, en **Para papás → Say it** elige “Solo grabar y escuchar su voz”.

## ⚠️ Notas
- Los videos **no se ven si abres index.html con doble clic** (YouTube bloquea videos en archivos locales). Se ven al publicar, o probando en el PC con `python -m http.server` dentro de la carpeta y abriendo `http://localhost:8000`.
- La voz en inglés usa la del dispositivo (Android/iPad la traen). El juego **🎤 Dilo** aparece solo donde el navegador soporta reconocimiento de voz (Chrome en Android sí).
- El progreso (estrellas, días) se guarda en cada dispositivo.
- Los videos son de sus canales (Super Simple Songs, The Singing Walrus, Dream English, KidsTV123, etc.); la app solo los embebe desde YouTube.
