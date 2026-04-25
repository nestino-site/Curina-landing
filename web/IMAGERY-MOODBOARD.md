# Imagery decision (plan deliverable)

## Inventory (machine-readable)

See [`src/data/imagery-manifest.json`](src/data/imagery-manifest.json) for every asset in use: local paths, Unsplash URLs, source, license notes, and replacement priority.

## Direction

- Commission a one-day editorial still-life shoot (budget roughly €4–8k) **or**
- License 10–12 frames from [Trunk Archive](https://www.trunkarchive.com/) or similar.

## Mood references

- François Halard, Pieter Estersohn, *Cabana*, *Apartamento*: domestic scale, natural light, no faces to camera.
- Avoid: stock villas, infinity pools, smiling models, golden-hour clichés.

## Current implementation

- Hero still uses the abstract SVG linen-fold treatment (`HeroTexture`) beside the headline column.
- Mixed MVP imagery: AI-generated stills in `/public/editorial/` plus a small set of Unsplash interiors (see manifest). Replace with licensed stills before major partner launch if desired.
