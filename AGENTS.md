# Site instructions

- sleepywear/ios is the source of truth. Pin source references to an ios commit when documenting behaviour, and never describe behaviour the code doesn't have.
- Preserve real product screenshots. Do not draw or fabricate app UI. Capture from the app's sample-data mode with `scripts/capture-ios.sh`, which records each file in `capture/manifest.json`.
- Media source commits, dimensions, methods and SHA-256 checksums live in `capture/manifest.json`; `pnpm media:verify` checks them.
- Run `pnpm check` before publishing. It verifies media, the static export, types, routes, links and fragments, search, theme-matched screenshots and responsive overflow.
- Pages deploys from `main`; pull requests must pass `Build and browser checks`.
- Write `sleepywear` in lowercase everywhere in authored copy, including headings, metadata and alt text.
- sleepywear is not affiliated with Oura. Keep that statement on the home page, the docs footer and the About page.
