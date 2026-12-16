# Negocio y Fortuna — Versión 1.0.0

*Creado por Rafael · Desarrollado con Miki*

Juego web familiar, instalable desde el navegador (PWA) y jugable sin
conexión. **Fondo negro** en toda la interfaz, para ahorrar batería.
Monedas del juego, **sin valor real**: no se gana ni se pierde dinero de verdad.

## El bucle

Tu negocio produce monedas aunque no juegues. Tú decides: ¿las reinviertes
para que produzca más… o te las juegas en la fortuna? Esa decisión, repetida
cada día, es el juego.

1. **Entra con código de referido** (el de Rafael es `RAFAEL`) y empieza con
   **1.000 monedas**; sin código, con **500**. Tu propio código da 200
   monedas por cada jugador que entre gracias a ti.
2. **Toca la moneda grande** para ganar al instante: combos por tocar
   seguido, críticos x5 y energía que se recarga sola.
3. **Tu negocio produce en segundo plano** y se ve crecer: letrero con tu
   nombre, clientes, etapas y niveles. Recoge la caja y compra mejoras
   (paneles solares, empleados, expansión, automatización).
4. **Fortuna:** tragaperras animada, ruleta 0–12 y lotería de 3 números con
   premio acumulado.
5. **Duelos:** Don Fortuna a la ruleta con chat de pique, duelo de bingo y
   torneo relámpago contra la familia, con Don Fortuna en la final.
6. **Gente:** envía monedas a otros jugadores, pide préstamos con interés y
   plazo, devuelve a tiempo y cuida tu reputación. Sin banco: los préstamos
   son entre jugadores.
7. **Caja fuerte** con cantidad a escribir o botones rápidos
   (100/500/1.000/5.000/todo), **misiones diarias**, **racha de días**,
   **logros**, **eventos sorpresa** (cliente VIP, día de suerte, inspección,
   ladrones) y **estadísticas** de tu partida.

## Novedades de la versión 1.0.0

- 🎯 Misiones diarias con premios, racha de días y logros.
- 🏪 El negocio se ve crecer: letrero, clientes y etapas visuales.
- 🎱 Duelo de bingo y 🏆 torneo relámpago.
- 🌟 Eventos sorpresa sin frustrar.
- 🔐 Caja fuerte con cantidad a elegir (adiós guardar de 100 en 100).
- 🎲 Intro suavizada, sin animaciones mareantes.
- 📜 Tutorial, ✨ historial de novedades y ⚙️ ajustes de sonido, vibración
  y animaciones reducidas.
- 📱 PWA completa: manifest, service worker con caché versionada, icono e
  instalación desde el navegador; jugable sin conexión.

### Historial anterior

- **Prototipo 0.2:** tocar genera monedas con combos y energía, fondo negro,
  envíos y préstamos entre jugadores, caja fuerte, negocio más lento y Don
  Fortuna con más pique. (Feedback de Rafael: el duelo fue lo mejor.)
- **Prototipo 0.1:** negocio idle, código de referido 1.000/500,
  tragaperras, ruleta, lotería y primer duelo contra Don Fortuna.

## Qué es simulado en esta versión

Los otros jugadores, referidos, préstamos y envíos son **simulados en el
dispositivo** (localStorage), la lotería sortea acelerada cada 2 minutos y
los duelos son contra bots. La versión con servidor conectará cuentas,
referidos verificados, saldos compartidos, lotería diaria sincronizada a
hora fija, duelos contra familiares de verdad y anti-trampas. Las partidas
guardadas de la 0.2 se migran sin perder progreso.

## Publicación

Archivos listos para la raíz del repositorio (GitHub Pages):
`index.html`, `manifest.webmanifest`, `sw.js`, `icon.svg` y este `README.md`.
