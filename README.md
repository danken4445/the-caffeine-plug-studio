# The Caffeine Plug — Mobile Pubmat Studio

Mobile-first PWA studio for creating brand-locked promotional graphics for **The Caffeine Plug** directly from a phone or desktop browser, deployed on Cloudflare Pages with a built-in free Cloudflare Workers AI copy writer.

**Live App:** https://the-caffeine-plug-studio.pages.dev/

## Features

- **11 Pubmat Templates:** `screenprint`, `taped-street`, `lookbook-tcp`, `halo-arch`, `zine-throwie`, `editorial-thread`, `brutalist-hud`, `split-telemetry`, `cafe-spotlight`, `script-editorial`, and `bold-script` — each supporting **4:5 Feed** (`1080×1350`) and **9:16 Story** (`1080×1920`).
- **DOM Auto-Fit Engine:** Automatically scales headlines, badges, and stickers inside their layout bounds to prevent text clipping or overlapping across presets and custom edits.
- **19 Categorized Copy Presets:** Filterable across `ROLLOUT`, `WEATHER`, `DRINKS`, and `CULTURE`, with a **Keep My Uploaded Photo & Style (Swap Text Only)** toggle enabled by default.
- **Free AI Copy Writer (`POST /api/generate-copy`):** Cloudflare Pages Function powered by Cloudflare Workers AI (`@cf/meta/llama-3.3-70b-instruct-fp8-fast` with automatic fallbacks) that turns plain English or Taglish prompts into template-sized, pure-English, brand-compliant copy and captions.
- **Camera Roll Upload & Direct PNG Export:** Load photos straight from mobile gallery, adjust zoom/pan/rotation/filter, and export full-resolution `1080×1350` or `1080×1920` PNG files.
- **Mobile PWA:** Installable to iOS/Android home screens via `manifest.json`.

## Project Structure

```text
.
├── index.html                  # Mobile Pubmat Studio PWA (UI, 11 templates, auto-fit, presets, exporter)
├── manifest.json               # Web App Manifest for home-screen install
├── wrangler.toml               # Cloudflare Pages config with Workers AI binding ([ai])
├── functions/
│   └── api/
│       └── generate-copy.js    # Cloudflare Pages Function for Workers AI copy generation
└── assets/                     # Brand stickers, mascot, and curated B-roll/drink photography
```

## Deployment

Deploy directly to Cloudflare Pages from this directory:

```bash
npx wrangler pages deploy "." --project-name the-caffeine-plug-studio --branch main
```
