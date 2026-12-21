# OLAN Portfolio — Architecture

## Design movement
Archive editorial minimalism with a hidden-game layer: restrained black-and-white document UI on the main page, with dark red-purple EBOOK gradients reserved for the visual artifact areas.

## Core principles
- Preserve the existing one-page scroll narrative.
- Keep secret interactions discoverable only through deliberate exploration.
- Use lightweight browser-native APIs and avoid a framework or backend for client-only state.
- Make mobile controls as usable as desktop controls.

## Implementation
- `index.html` owns the static page structure, achievement dialog, secret screens, and the hidden Gallery Plus(+) section.
- `styles.css` owns responsive layout, dialog/overlay presentation, and the EBOOK-style visual system.
- `script.js` renders media, handles lazy loading, and manages achievement state with `localStorage` under one versioned key.
- `gameover-alt.mp4` is served from public Manus storage and is loaded only when the death-logo secret is triggered.

## Interaction flow
- The header achievement button toggles an accessible status dialog.
- ATTENTION! links share a consecutive-click counter; any other actionable control resets it. Three valid clicks show the one-time bored-spam screen, save the state, and reload.
- The footer end logo opens the death-logo video screen once. The video `ended` event saves the state and reloads.
- On every load, the two persisted flags are rendered in the dialog and both flags reveal Gallery Plus(+).
