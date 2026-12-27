# sleepywear product and documentation site

<p align="center">
  <a href="https://github.com/sleepywear/sleepywear.github.io/actions/workflows/ci.yml"><img src="https://github.com/sleepywear/sleepywear.github.io/actions/workflows/ci.yml/badge.svg?branch=main" alt="Site build and browser tests" /></a>
  <a href="https://github.com/sleepywear/sleepywear.github.io/actions/workflows/pages.yml"><img src="https://github.com/sleepywear/sleepywear.github.io/actions/workflows/pages.yml/badge.svg?branch=main" alt="GitHub Pages deployment" /></a>
  <a href="https://sleepywear.vercel.app"><img src="https://img.shields.io/badge/docs-sleepywear.vercel.app-blue" alt="sleepywear guides" /></a>
</p>

Nextra + Next.js static export for [sleepywear](https://github.com/sleepywear), the iPhone app that reads an Oura ring over Bluetooth with no account and no server. Served at https://sleepywear.vercel.app and https://sleepywear.github.io/. Modeled on [seedypod.github.io](https://github.com/seedypod/seedypod.github.io) and [sleepypod.github.io](https://github.com/sleepypod/sleepypod.github.io).

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="public/media/ios-welcome-dark.png" />
    <img src="public/media/ios-welcome-light.png" width="29%" alt="sleepywear Welcome tab with sample data" />
  </picture>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="public/media/ios-sleep-dark.png" />
    <img src="public/media/ios-sleep-light.png" width="29%" alt="sleepywear Sleep tab with sample data" />
  </picture>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="public/media/ios-activity-dark.png" />
    <img src="public/media/ios-activity-light.png" width="29%" alt="sleepywear Activity tab with sample data" />
  </picture>
</p>

## Develop

Use Node 24 and pnpm 10.34.5.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

## Validate the production output

```sh
pnpm exec playwright install chromium
pnpm check
```

`pnpm check` verifies media, builds `out/` with its Pagefind index, checks TypeScript, and runs desktop and mobile browser tests (every route, every internal link and fragment, search, sidebar, theme-matched screenshots, the export column list, Mermaid, 404) against a static file server. Set `PORT` for `scripts/serve.mjs` and `SITE_URL` for Playwright if port 4173 is taken.

## Content sources

Every page is hand-written from [sleepywear/ios](https://github.com/sleepywear/ios) and cites the files it was written from, at commit `7a0c003378913cdf3271d701808a4a6bf43607af` on `main`. The methods pages come from its `docs/evidence.md`, `docs/stage-models.md` and `Sleepywear/Data/Sources.swift`; the export formats page also cites open-health at `8f616ec5bdf569e7faecbcefa2b8eff6f69ae2bc`. When the app changes, update the pages and their citations together.

## Media

`public/brand/` holds the sleepywear icon (favicon, and an apple-touch icon on the site's dark background) and the horizontal logo in light and dark variants, resized from the brand pack in sleepywear/ios `docs/brand/`.

`public/media/` holds real app screenshots from the app's sample-data mode (`-demo`) in an iPhone 17 Pro simulator, each in light and dark appearance, resized to 552x1200 with `sips -Z 1200`. `components/media.tsx` shows the variant matching the docs theme. They were captured from sleepywear/ios at `7a0c003378913cdf3271d701808a4a6bf43607af`; `capture/manifest.json` records the commit, launch arguments, method, dimensions and SHA-256 of each file, and `pnpm media:verify` checks them. To recapture, in a checkout of sleepywear/ios that has run `scripts/build-core.sh` and `xcodegen generate`:

```sh
IOS_DIR=/path/to/ios scripts/capture-ios.sh
```

It creates its own simulator, builds the app into it, captures every screen, rewrites the manifest, and deletes the simulator, so it never touches a simulator another session is using.

## CI and publishing

Pull requests run **Build and browser checks**. The Pages workflow repeats the checks and deploys `out/` to https://sleepywear.github.io/ on pushes to `main` (Settings → Pages → build source **GitHub Actions**). Vercel's `sleepywear` project builds the same static export from `main` for https://sleepywear.vercel.app.

After deployment, verify against production:

```sh
SITE_URL=https://sleepywear.vercel.app pnpm test
```

## Dependency patch

`patches/nextra-theme-docs@4.6.1.patch` marks the layout schema's `children` optional because Nextra removes it before validating the remaining theme props. This is the upstream [Nextra #5036](https://github.com/shuding/nextra/issues/5036) defect. pnpm applies the patch on every locked install; remove it once an upstream release fixes the schema.

## License

The site documents AGPL-3.0 software from sleepywear/ios; screenshots and brand assets originate from that repository. sleepywear is not affiliated with Oura; Oura is a trademark of Oura Health Oy.
