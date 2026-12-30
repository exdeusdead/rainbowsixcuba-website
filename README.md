# Rainbow Six CUBA Website

V21 restores the V16 functional layout and uses a historical set of raster
WebP images for the home and module views. Their presence in project history
documents restoration only; image authorship and external license status have
not been independently verified. Do not describe them as official Ubisoft art.

The bilingual product views at `/plans.html` show Hub, Companion and Season. The implementation is quote-only. Spanish and English are included in the base scope; additional languages are quoted separately.

## V21 Changes

- V16 layout preserved.
- Companion Extension removed from the main module grid.
- Companion is now treated as a Statistics sub-tool.
- Each main module uses a matching Hero + Card pair.
- Cards are derived from the same hero composition to preserve visual continuity.
- Contextual module visuals restored/improved:
  - Community
  - Events
  - Competitive
  - Statistics
  - Coaches
  - Partners
  - Collaborators
  - Incoming
- `dist` and `node_modules` are generated; the tracked `package-lock.json` pins the build dependency tree.

## Asset Standard

Every future section must follow this structure:

```text
public/assets/backgrounds/vXX-section-hero.webp
public/assets/backgrounds/vXX-section-card.webp
```

The hero is the master image. The card is the same visual composition resized/cropped for the module button. The current V21/V19 files are historical raster assets; check [the visual provenance record](docs/VISUAL-PROVENANCE.md) before reusing or adding imagery.

Never reuse a low-resolution card image as a hero background. The active hub
uses the historical compositions documented in
[the visual provenance record](docs/VISUAL-PROVENANCE.md). Text belongs in the
HTML/React layer, not baked into an image. Do not add imagery with unknown
source or usage rights, or present existing project images as official game art.

## Deploy

Cloudflare Pages:

- Build command: `npm ci && npm run build`
- Output directory: `dist`
- Recommended Node: 20+

## Internal pricing references

The historical package amounts in [the internal brief](docs/CGC-COMMERCIAL-BRIEF.md) are unpublished planning references. The [market assumptions](docs/market-assumptions.md) record scope ranges and dependencies for a future quote. Neither document sets an approved price for building the product or for community access, memberships or events.

## V21
- Uses historical raster WebP scenes for each main module; authorship and external rights are not independently verified.
- Cards reuse the same coherent scene as the hero, while HTML supplies the localized title and description.
- Renames Coaches Verificados to Coaching, Partners Verificados to Alianzas, and Próximamente to En Progreso.
- Companion remains inside Statistics, not as a main home module.



