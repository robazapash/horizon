# Prueba inicial de WebGPU

Esta página es una prueba aislada de la API WebGPU del navegador. No modifica ni compila todavía el motor Rust de Horizon.

## Qué comprueba

- Que el navegador exponga `navigator.gpu`.
- Que se pueda solicitar un adaptador y crear un dispositivo.
- Que un lienzo `canvas` obtenga un contexto `webgpu`.
- Que se pueda enviar un primer fotograma a la GPU.

## Cómo abrirla

Debe servirse desde un contexto seguro (HTTPS o localhost). Para probarla desde GitHub, habilita GitHub Pages para el repositorio y publica el contenido de esta carpeta mediante un workflow o una configuración de Pages que apunte a ella.

Una vez publicada, abre la URL con Chrome. El mensaje de estado indicará si WebGPU pudo inicializarse.

## Siguiente fase

Cuando esta prueba funcione, añadiremos la compilación WebAssembly y empezaremos a adaptar la capa de plataforma de Horizon. Esta prueba por sí sola no demuestra que el juego completo compile para navegador.
