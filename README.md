# 🏝️ Isla de las Estrellas ⭐

**Versión 2.0.0** · Creado por Rafael · Desarrollado con Miki

Juego web de tablero, familiar y por turnos, pensado para jugar desde el celular.
Se puede instalar desde el navegador (PWA) y no necesita servidor propio:
todo es estático y el multiplayer funciona de navegador a navegador.

## Cómo se juega

- **Objetivo:** ser la primera persona en conseguir **4 estrellas ⭐**.
  Si se completan 30 rondas, gana quien tenga más estrellas (en empate, más monedas).
- En tu turno tiras el dado 🎲 y avanzas por las 28 casillas de la isla.
  Si sacas un **6**, tiras otra vez.
- Ganas monedas 🪙 en casillas de monedas, tesoros 💎 y al pasar por la salida (+6).
- En la **tienda** ⭐ compras una estrella por 12 monedas o un fragmento ✨ por 6
  (3 fragmentos forman una estrella). También hay fragmentos sueltos en el tablero.
- En el **mercado** 🛒 compras escudos 🛡️ (te protegen de trampas) y amuletos 🍀
  (+1 moneda extra en casillas de monedas).
- Las **cartas de evento** 🃏 te hacen elegir entre arriesgar o ir a lo seguro.
- Hay atajos 🚀⛵, olas 🌊 que te regresan y trampas 🕳️🌋 que te quitan monedas.
- Al terminar hay clasificación y botón de **revancha**.

## Modos de juego

- **Solo contra bots:** 1 persona + 1 a 3 bots con IA sencilla. Funciona sin
  conexión después de la primera visita (service worker).
- **Multiplayer (2 a 4):** una persona crea la sala y comparte el **código de
  6 caracteres** o el **enlace** (`?sala=CODIGO`). Los demás se unen desde su
  celular. El anfitrión puede añadir bots para completar la mesa. Incluye
  **chat en tiempo real** con mensajes rápidos. Si alguien se desconecta, un
  bot toma su lugar para que la partida continúe.

## Cómo funciona el multiplayer

Usa [PeerJS](https://peerjs.com/) (WebRTC) con su broker cloud gratuito solo
para la señalización inicial; después los navegadores se conectan directamente
entre sí (P2P). El anfitrión es la autoridad del estado del juego y lo
sincroniza a todos los invitados. Por eso el multiplayer necesita internet y
que el anfitrión mantenga la sala abierta; si el anfitrión se desconecta, la
partida se interrumpe para los invitados.

## Publicar en GitHub Pages

Copia estos archivos a la **raíz del repositorio** (reemplazando el contenido
anterior) y haz commit/push:

- `index.html` — el juego completo (HTML + CSS + JS en un solo archivo)
- `manifest.webmanifest` — datos de la app instalable
- `sw.js` — service worker (instalación y modo solo sin conexión)
- `icon.svg` — icono de la app

Con GitHub Pages activado en la rama principal, el juego queda en
`https://<usuario>.github.io/<repo>/`. No requiere claves ni configuración.

## Novedades

### Versión 2.0.0
- 🎬 Presentación cinematográfica al entrar (pantalla negra, dados cargando,
  título animado, descripción e invitación a jugar; se puede saltar tocando y
  es breve si entras con enlace de sala `?sala=CODIGO`).
- 🎲 Dado 3D que gira con suspenso y ficha que camina casilla a casilla
  (también en atajos, olas y el mapa del tesoro), sincronizado para todos
  los jugadores de la sala. Casilla destino que brilla, efectos de monedas
  y estrellas, confeti al ganar y bots que «piensan» un instante.
- 🏝️ Tablero más grande y cercano, con texturas, olas animadas y zoom suave
  mientras la ficha se mueve.
- 🔊 Sonidos con WebAudio (dado, pasos, monedas, estrella, victoria) y botón
  de silencio. Se respeta `prefers-reduced-motion`.
- 📜 Tutorial «Cómo jugar» y modal de «Novedades» con el historial.
- 🏆 Salón de la fama y contador de partidas/jugadores guardados en
  `localStorage` de cada dispositivo (el ranking público global requiere un
  backend; el código deja `StatsStore` listo para conectarlo).
- 💾 El nombre se recuerda entre visitas; sin nombre entras como «Jugador».
- Caché del service worker actualizada (`isla-estrellas-v2.0.0`) para que los
  jugadores reciban la actualización.

### Versión 1.0.0
- 🏝️ Lanzamiento: tablero de 28 casillas, salas multiplayer con código y
  chat, modo solo contra bots e instalación como app (PWA).
