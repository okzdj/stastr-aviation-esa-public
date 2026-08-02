# Prototype Asset Attribution

## Used

### Interactive Earth textures

- Earth surface basis: NASA Blue Marble imagery, distributed in the Three.js planet-texture examples — https://threejs.org/examples/textures/planets/earth_atmos_2048.jpg
- Night lights basis: NASA/NOAA Earth at Night imagery, distributed with three-globe — https://unpkg.com/three-globe/example/img/earth-night.jpg
- Cloud and specular layers: Three.js planet-texture examples — https://threejs.org/examples/textures/planets/
- Local files: `public/media/earth/*`.
- Use: draggable 3D globe with ambient and focused aviation routes.

### Focused-route aircraft model

- Source: Google Maps Platform 3D model example — https://storage.googleapis.com/gmp-maps-demos/p3d-map/assets/Airplane.glb
- Local file: `public/media/aircraft/route-airplane.glb`.
- Use: lightweight complete aircraft mesh on the selected inquiry route.

### City helicopter sightseeing footage

- Creator/source: Ali on Pexels — https://www.pexels.com/video/helicopters-flying-over-city-skyline-on-clear-day-32298295/
- License: Pexels free-use license.
- Local file: `public/media/pexels/helicopter-city-sightseeing.mp4`.
- Use: city-sightseeing helicopter chapter background.

### Model-specific private-jet quote media

- Source directory: https://virtualhangar.com/aircraft/n657at (Gulfstream G650ER), https://virtualhangar.com/aircraft/n550ga (Gulfstream G550), https://virtualhangar.com/aircraft/n165vt (Global 6000).
- Local files: `public/media/jet-quotes/*.jpg`.
- Use: prototype-only exterior and cabin reference imagery in the manual quote selector.
- Display rule: exterior images are shown complete inside a contained media frame; cabin images are labelled as model references, not the confirmed operating aircraft.
- Rights note: replace or clear these test images before public commercial deployment.

### Dubai skyline destination background

- Creator/source: David Rodrigo on Unsplash — https://unsplash.com/photos/aerial-view-of-city-buildings-during-night-time-Fr6zexbmjmc
- Local file: `public/media/destinations/dubai-skyline.jpg`.
- Use: destination arrival background with a slow camera-motion treatment.

### Shanghai and Guangzhou destination backgrounds

- Shanghai creator/source: jevens julian on Unsplash — https://unsplash.com/photos/shanghai-skyline-c_RmY97Fx74
- Guangzhou creator/source: Andy Wang on Unsplash — https://unsplash.com/photos/canton-tower-stands-tall-over-a-hazy-cityscape-and-river-kMzMK36LCeA
- Local files: `public/media/destinations/shanghai-skyline.jpg` and `guangzhou-skyline.jpg`.
- Use: interactive city-service cards with a subtle motion treatment.

### Beijing Badaling aerial demo

- Source: preserved local project `/Users/zhangdongjie/Documents/成熟项目/八达岭长城推广页/badaling-b2b-film-cloudbase-root`.
- Local copy: `public/badaling/`.
- Use: Beijing destination card and a direct link to the existing Badaling aerial-tour demonstration.

### Luxury SUV Traveling at Dusk

- Source: https://mixkit.co/free-stock-video/luxury-suv-traveling-at-dusk-35244/
- License: Mixkit Free License — https://mixkit.co/license/
- Local file: `public/media/mixkit/luxury-suv-dusk.mp4`
- Use: full-screen, muted road-transfer footage.

### Helicopter Take Off from the Field

- Source: https://mixkit.co/free-stock-video/helicopter-take-off-from-the-field-6926/
- License: Mixkit Free License — https://mixkit.co/license/
- Local file: `public/media/mixkit/helicopter-takeoff.mp4`
- Use: full-screen, muted helicopter transition footage.

### Small Private Jet Landing at the Airport

- Source: https://mixkit.co/free-stock-video/small-private-jet-landing-at-the-airport-6737/
- License: Mixkit Free License — https://mixkit.co/license/
- Local file: `public/media/mixkit/private-jet-landing.mp4`
- Use: full-screen, muted private-jet footage.

### Businesspeople in Private Jet

- Creator: RDNE Stock project
- Source: https://www.pexels.com/video/businesspeople-in-private-jet-5778848/
- License: Pexels License — https://www.pexels.com/license/
- Local derivative: `private-jet-service-pexels-5778848.mp4`
- Use: muted, cropped transition footage for VIP reception and cabin service.

### Luxury Private Jet on Tarmac at Dusk

- Creator: Joerg Mangelsen
- Source: https://www.pexels.com/video/luxury-private-jet-on-tarmac-at-dusk-34746862/
- License: Pexels License — https://www.pexels.com/license/
- Local derivative: `private-jet-dusk-pexels-34746862.mp4`
- Use: muted runway atmosphere behind the scroll-controlled three-dimensional jet.

## Evaluated but not bundled

### Low Poly Helicopter with animations

- Creator: KumaSousa
- Source: https://kumasousa.itch.io/low-poly-helicopter-with-animations
- License shown by creator: CC0.
- Rejection: download workflow is gated and the style is visibly below the premium target.

### Dassault Falcon 50

- Creator: archived / BlendSwap
- Source: https://blendswap.com/blend/8300
- License shown by source: CC0.
- Rejection: requires sign-in and conversion from Blender 2.6x; not appropriate for a self-contained first test.

The current journey uses the interactive globe, a simplified route aircraft marker, real model photography in contained frames, and local city backgrounds. The earlier procedural WebGL vehicle cutouts are no longer rendered.
