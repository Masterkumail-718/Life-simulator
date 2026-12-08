# First Rain

A 40-second, first-person rain discovery for a portrait screen. Tap the window to begin. From 12 to 34 seconds, taps add ripples and play notes from a D major pentatonic scale. The sequence continues on its own and saves `firstRain=true` in local storage when the fade finishes. Replay starts the same sequence again.

## Run locally

Use Node.js 22.12 or later.

```sh
npm ci
npm run dev
```

Open [localhost:5173](http://localhost:5173) and tap the window.

## Open on an iPhone over Wi-Fi

1. Connect the iPhone and the computer to the same Wi-Fi network. Run `npm run dev -- --host 0.0.0.0`.
2. In Safari on the phone, open the **Network** URL Vite prints. For example, if the computer's Wi-Fi address is `192.168.1.42`, open `http://192.168.1.42:5173`. If the page times out, check that the computer's firewall allows the Vite port on the private network and that the Wi-Fi network permits devices to reach each other.
3. Hold the phone in portrait, tap the window, and listen for the first drop. Tap during the garden or dream, then wait for **Replay** and run it again. The first tap unlocks audio, including the brief room tone at the start.

## Production build

```sh
npm run build
npm run preview -- --host 0.0.0.0
```

Use the preview server's **Network** URL to check the production build on your phone. The build output is in `dist/`.

## Tune the scene and swap assets

Edit [src/config.ts](src/config.ts) to tune the timing, camera, rain, ripples, and audio levels. Replace the PNGs or M4As in [public/assets/first_rain](public/assets/first_rain) using the same filenames. Use AAC in the M4A container.

- Keep the seven background images at 1600 × 3400 and frame key content inside the central 1290 × 2796 area. `window_view` and `window_frame` share the same 1600 × 3400 registration with the room. The other background images share that canvas with the garden and dream.
- Preserve transparency and alignment when replacing sprites. The closed door starts at the left hinge of the 336 × 692 door and frame art. Keep both hand poses registered on the same 444 × 540 canvas. Their wrist exits at the lower-right edge.
- Keep the ambient and music files seamless for looping. Keep the six tap notes in one pentatonic scale and give notes and one-shot sounds a soft attack and tail.
