# HEPH · Elysium edition

A Next.js App Router recreation of [hephfleet.tech](https://www.hephfleet.tech/), targeting **Kinetiq Elysium, chain 99901**. Preserves the reference's typography, industrial themes, page layouts, stone textures, procedural Three.js geometry, particles, shadows, scrolling narrative, and swarm cursor presentation.

## Run

```sh
npm install
npm run dev
```

Open http://127.0.0.1:3000. On Windows PowerShell with restricted script execution, use `npm.cmd` in place of `npm`.

```sh
npm run build       # generates the static production site in out/
npm test            # verifies exported routes, internal links, assets, and chain conversion
npm start           # serves out/ at http://127.0.0.1:3000
```

## Structure

- `src/app/` — App Router layout, homepage, concrete static page routes, metadata, and 404.
- `src/components/` — wallet connection, 31-theme picker, calculator, map, pilot form, architecture disclosure, swarm, and procedural 3D scene.
- `src/content/pages.json` — editable reference-derived markup for 22 routes, rendered as React elements on the server. Interactive sections are replaced with purpose-built React components in `ReferencePage.tsx`.
- `src/styles/reference.css` — preserved reference design tokens, themes, layouts, and responsive rules.
- `src/styles/app.css` — interaction and accessibility styling.
- `src/lib/network.ts` — centralized Elysium configuration and deployment placeholders.
- `.openai/hosting.json` — static Sites deployment configuration.

## Implemented interactions

Theme selection and persistence, responsive navigation, EIP-1193 browser-wallet connection and network switching, calculator tier/size/subscription controls, interactive machine clusters and rotating globe with filters and keyboard-accessible selection, native architecture disclosure, card tilt, scroll reveals, four-stage 3D transformation, swarm pause/replay, clipboard controls, documentation language controls, and a validated pilot brief download.

## Integration boundary

This is a UI/UX fork. The official $MECHRA token address is `0xB1BB14B077690995cDcA7EE3886f15415A72ad52` on Elysium. Fleet registry, staking, and burn contracts remain unconfigured. The original chain's contract addresses and verified-activity claims are not reused as Elysium deployments. Map nodes and passports are illustrative/reference data. Staking, burn tracking, fleet operations, partner submissions, and memory anchoring require actual deployment addresses and services. The pilot form downloads a local JSON brief; it does not submit an application. Wallet actions request an account/network connection only and never initiate a transaction or message signature. The homepage and token page publish the owner-supplied token address with clipboard and explorer controls.

The original protocol copy, pricing, USDG examples, and proposed architecture are retained as design content, not confirmation of Elysium integrations. Confirm stablecoin support, launch venue, RPC/explorer endpoints, and deployment parameters before enabling production services. Override the public development RPC with `NEXT_PUBLIC_ELYSIUM_RPC_URL` at build time when needed.

## Source and validation notes

Inspected the public homepage, linked primary pages, nested documentation/passports, public styles, and procedural scene implementation. The original 3D asset is generated from box geometry and canvas textures; it does not use a downloadable GLB. The recreated scene is bundled locally and makes no calls to the reference site's application backend. Google Fonts supplies the original Big Shoulders Display, Geist, and Geist Mono typography.

The ignored `reference/` directory contains the downloaded inspection material. `scripts/prepare-reference.mjs` and `scripts/port-scene.mjs` document the conversion; they are not required for normal development or production builds. Source attribution does not establish a license to the original branding or content; retain appropriate permission for your intended use.

Windows static exports include a postbuild normalization for Next.js prefetch filenames; browser navigation is checked against the exported payloads.

Site identity: **mechra.xyz**. Token ticker: **$MECHRA**. X: https://x.com/mechra_ai. Brand metadata is centralized in `src/content/brand.json`.
