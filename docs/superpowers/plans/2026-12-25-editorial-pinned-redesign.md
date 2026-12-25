# Editorial Anti-AI-Slop & Pinned 3D Hero Redesign Plan

**Goal:** Eliminate generic AI template patterns (repetitive rounded cards, icon-boxes, pill badges, decorative serif headings, raw bracketed placeholders) and transform the Hero into a living `260vh` pinned 3D architectural experience (`100dvh` sticky stage) with 3 scroll-driven camera chapters and real-time ambient life.

## Key Changes
1. **Typography & Tokens (`index.html`, `tokens.css`, `index.css`):** Single geometric/humanist family (`Plus Jakarta Sans`), architectural display scale (`tracking-[-0.03em]`), tabular numerals, hairline rules, zero decorative serif or badge clutter.
2. **Quiet Placeholder Rendering (`src/components/DraftText.tsx`):** Preserves `[PLACEHOLDER: ...]` verbatim inside `src/data/himatikaData.ts` while rendering unverified strings in the UI as understated dotted-underline editorial draft notes.
3. **Living 3D Scene & Curved 3-Beat Camera Spline (`camera3dMath.ts`, `UtyCampus3D.tsx`):**
   - Curved 3D camera arc across pinned scroll (`0 -> 0.5 -> 1`): Front Low-Angle Portico -> Lateral Wing & Roof Sweep -> Full Kampus 1 Aerial Masterplan.
   - Continuous ambient life while Hero is in viewport: real-time vertex wave on the `Merah Putih` flag, subtle breeze micro-sway on palm foliage, and gentle camera breathing drift (auto-paused offscreen and disabled under `prefers-reduced-motion`).
4. **Pinned 3D Hero (`HeroParallax.tsx`):** `260vh` scroll track pinning a `100dvh` stage with 3 clean typographic beats, vertical progress rail, and `"Lewati ↓"` accessible skip anchor.
5. **Editorial Lower Sections (`AboutSection`, `DivisionsSection`, `ProgramsSection`, `GallerySection`, `ContactFooter`):**
   - About: Magazine two-column spread with differential photo parallax, hairline stat ledger, large typographic Visi, and 2x2 hairline Misi grid.
   - Divisions: Interactive vertical index on left + crossfading detail stage on right.
   - Programs: Full-bleed deep UTY navy (`#081a33`) vertical program ledger + dynamic preview stage.
   - Gallery & Achievements: Varied-ratio asymmetric scroll-parallax photo strip + clean horizontal Academic Honor Ledger table.
