# `public/models/` — Hero Sculpt Drop Folder

Drop the generated Pixar collectible sculpt for **MOTE M2 — The Explorer** here as:

- `public/models/mote-m2.glb`

When `public/models/mote-m2.glb` is present, `src/mote/M2GlbLoader.js` automatically loads, normalizes (`height = 1.72`, feet grounded at `y = 0`), enhances PBR materials, injects live cosmic shimmer into the nebula head tendrils, belly galaxy, and starlight lantern, and seamlessly replaces the built-in M2 Explorer stand-in.

You can also test any `.glb` instantly without committing by dragging and dropping it onto the live preview (`https://nativesequence.github.io/mote/`) or clicking **Load .glb** in the top-right toolbar.
