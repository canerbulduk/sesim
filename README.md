# Sesim

A Turkish picture communication board for people who cannot speak. It runs in the browser on a tablet, says each sentence aloud and works offline once added to the home screen.

There is no build step: the site is these files. Photos, voice recordings and the sentence history stay on the device and are never uploaded.

When you change a file, raise the number in `CACHE` in `sw.js` so installed tablets pick up the new version.

Pictures: mostly [OpenMoji](https://openmoji.org), CC BY-SA 4.0. Speech: generated with [Piper](https://github.com/rhasspy/piper), Turkish voices "fettah" and "fahrettin" (dataset CC0).
