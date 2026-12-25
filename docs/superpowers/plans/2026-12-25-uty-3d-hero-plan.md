# Realistic 3D Kampus 1 UTY Hero Upgrade Plan (Option A)

**Goal:** Replace the 2D cutout in `HeroParallax.tsx` with a real-time interactive 3D architectural model of **Kampus 1 UTY** modeled in Blender 4.5 (`public/models/uty-kampus1.glb`) and rendered at 60fps with `three` (`GLTFLoader`, ACES Filmic PBR lighting, soft shadows, transparent sky over behind-roof `HIMATIKA` typography, pointer 3D parallax, and scroll-driven drone fly-up).

## Architectural Elements (from 4 Drone & Front Reference Photos)
1. **Front Ceremonial Lawn & Driveway:** Emerald lawn with rounded stone curbs, 7 front flagpoles + central flagpole (`Merah Putih`), dark-stone `UNIVERSITAS TEKNOLOGI YOGYAKARTA` front low wall, and asphalt driveway loop.
2. **Central 3-Story Main Pavilion:** Dark charcoal ground colonnade, iconic projecting black arched portico with 3D orange-gold `UTY` sign and lower terracotta pyramid roof, 2nd–3rd floor warm-white facade with curved central bay & recessed reflective windows, and steep central terracotta pyramid roof + spire.
3. **Symmetrical Left & Right 3-Story Wings:** Ground underpass arches, 2nd–3rd floor corridor balconies & column grids, hipped terracotta roofs, and end-wing pyramid pavilions.
4. **Rear Campus Context (visible on Drone Scroll Fly-Up):** Inner green courtyard, curved crescent rear academic building with red cylindrical lattice rotunda crown, rear-right white-domed campus mosque, and stylized-realistic palm & canopy trees.

## Technical Guardrails
- Keep `.glb` file compact (< 1.5 MB) with shared PBR materials and clean low/mid-poly hard-surface geometry for instant load and locked 60fps.
- Pause WebGL render loop via `IntersectionObserver` when Hero scrolls out of view (0% background GPU drain).
- Respect `prefers-reduced-motion: reduce` (render crisp static architectural frame, disable camera motion) and fallback gracefully to `/images/uty-campus-cutout.png` if WebGL is unavailable.
