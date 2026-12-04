# ART_DIRECTION.md — Canonical Visual Specification

**Primary Visual Anchor**: [`docs/reference/MOTE.png`](docs/reference/MOTE.png) (plate `A 2` — **MOTE B: The Living Universe**).

Every sculptural, shader, color, lighting, and pose decision in Project MOTE must be measured directly against `docs/reference/MOTE.png`.

## 1. Silhouette & Proportions

- **Chibi-Celestial Scale**: Oversized domed translucent glass hood accounts for roughly **48–50%** of total character height (`y = 0` at feet soles to `y ≈ 2.42` at crown/halo).
- **Posture**: Gently grounded on two cute, slightly turned-out pale opalescent feet, torso delicately open with a subtle welcoming S-curve, arms outstretched outward-downward from flared glass sleeves revealing dainty 5-fingered pale lavender hands, head tilted affectionately (~6–8° toward viewer's right, slight chin-up curiosity).
- **Asymmetric Grace**: The translucent scalloped cloak parts cleanly down the front center (revealing the dark starry belly, golden solar orrery, and plump blown-glass thighs) and billows generously toward the viewer's left in undulating glass petal-lobes, accompanied by a fluttering upper translucent shawl fold behind the left arm.

## 2. Material & Optical Palette

| Surface | Optical Behavior | Canonical Color Range |
| --- | --- | --- |
| **Outer Hood & Scalloped Cloak** | Hand-blown thin-film iridescent glass / jellyfish gossamer. Nearly clear head-on (`alpha ~0.06–0.10`) so inner cosmic organs shine through crisply; luminous pearlescent Fresnel rims (`alpha ~0.65–0.92`) with crisp dual-softbox speculars and glowing caustic hem margins. | Opalescent rose-pearl (`#ffc7d6`), warm champagne-peach (`#ffdeb8`), soft lilac (`#d6c7ff`), whispering ice-aqua (`#b8e6ff`). |
| **Inner Cosmic Head, Torso & Thighs** | Dark blown-glass vessel containing a genuine 3D depth-parallax starfield and swirling nebula clouds illuminated internally by the belly solar core. | Abyssal midnight indigo (`#080513`), deep cosmic violet (`#181037`), nebula plum-magenta (`#4a1f5c`), warm golden core bounce (`#ffaa66`). |
| **Crescent Eyes & Cat-Smile** | High-contrast warm luminous emissive SDF shapes floating smoothly on the curved dark cosmic face with soft rose-peach bloom haloes. | Warm cream-white core (`HDR > 2.0`), peach-rose mid glow (`#ff9e96`), soft rose cheek blush. |
| **Hood Spiral Galaxy** | Tucked inside the upper-left glass dome, gently tilted toward the viewer. Bright golden-cream galactic nucleus spiraling outward into warm amber and cool icy sapphire-cyan arms with embedded pinpoint stars. | Cream-gold core (`#ffe8b8`), warm amber (`#e8a05c`), celestial ice-cyan (`#6ec6ff`). |
| **Halo Orbital System** | Sleek tilted pearlescent-violet metallic ring + whisper-thin intersecting golden orbital filament rising diagonally from lower-left to upper-right above the hood. Carries 3 glowing warm amber-gold translucent moons + 3 tiny pastel iridescent bead-moons (pink, ice-blue, gold) near the upper-right arc. | Translucent violet-silver ring (`#c8bce8`), glowing amber moons (`#ffcf86` / `#ff9a44`), pastel beads. |
| **Belly Solar Core & Orrery** | Centered inside the translucent cosmic torso: radiant pulsing peach-gold miniature sun + 4-point subtle starlight flare surrounded by two intersecting tilted slender golden orbital rings with orbiting golden micro-motes. | Star white-gold (`#ffeed2`), warm solar peach (`#ffaa64`), rose corona (`#e8707c`). |
| **Hands & Feet** | Soft porcelain-opalescent pale lavender with subtle satin sheen and warm blush undertones. | Porcelain lavender (`#e8dbe8`) with soft peach sheen (`#ffd8cc`). |

## 3. Lighting & Backdrop Philosophy

- **Default Atmosphere — `Atelier` (Canonical `MOTE.png` Look)**: Seamless photographic warm taupe-champagne studio cyclorama (`#8b7b74` upper sweep → `#b3a098` horizon → `#ccbcb4` floor) with soft natural contact shadow beneath MOTE's feet and subtle warm bounced glow. This neutral studio warmth gives MOTE's deep-indigo cosmic interior maximum sculptural contrast while letting the rose-champagne iridescent glass look genuinely physical.
- **Secondary Atmospheres**:
  - `Bone Gallery`: Things Unimagined museum limestone daylight (`#ebe5dc` → `#f3eee6`).
  - `Nocturne`: Deep twilight observatory (`#0c0a18` → `#251d36`) where MOTE acts as its own living celestial lantern.
- **Selective HDR Bloom**: Bloom threshold stays high (`~0.86` in light studios, `~0.72` in Nocturne) so only the luminous eyes, belly solar core, hood spiral galaxy, amber moons, and strongest glass specular glints bloom softly — never washing out the studio cyclorama.

## 4. Forbidden Visual Tropes

- No solid opaque plastic hood (the inner head and hood spiral galaxy MUST remain clearly legible through the glass).
- No flat billboarded eyes floating detached off the head surface.
- No neon-purple-on-black default UI dashboard or cluttering panels obscuring MOTE.
