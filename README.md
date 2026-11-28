<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/brand/soundor-icons-logo-on-dark.svg">
  <img alt="Soundor Icons" src="assets/brand/soundor-icons-logo.svg" height="64">
</picture>

Lucide, Tabler, Phosphor, Heroicons, and Material Symbols for
[Soundor](https://soundor.dev) audio plugin UIs and the browser: 43,938 icons
in 19 collection styles, from one package.

Each icon has two implementations behind the same import. A plugin built with
the Soundor CLI draws it with Soundor's native SVG (`@soundor/react/svg`), for
VST3 and the web runtime; any other bundler gets React DOM `<svg>`. Both draw
the same generated geometry.

[Website](https://icons.soundor.dev) · [Documentation](https://icons.soundor.dev/docs) · [npm](https://www.npmjs.com/package/@soundor/icons)

[![Verify](https://github.com/soundor/icons/actions/workflows/verify.yml/badge.svg)](https://github.com/soundor/icons/actions/workflows/verify.yml)

## Features

- **Five open-source collections.** Icons from a pinned release of each
  collection, under their upstream names in PascalCase (`player-play` →
  `PlayerPlay`).
- **One import, two renderers.** The package's `soundor` export condition
  picks Soundor's native SVG in a Soundor build and React DOM elsewhere, at
  build time.
- **Only what you import.** A bundle holds only the icons it imports, in
  Soundor and in Vite builds alike.
- **Consistent props.** Every icon takes `size`, `width`, `height`, `color`,
  `opacity`, and `label`, and stroked styles take `strokeWidth`.
- **An icon browser.** Search, preview, and copy icons at
  [icons.soundor.dev](https://icons.soundor.dev).

### Collections

| Collection       | Subpaths                                                                                | License    |
| ---------------- | --------------------------------------------------------------------------------------- | ---------- |
| Lucide           | `lucide`                                                                                | ISC, MIT   |
| Tabler           | `tabler`, `tabler/filled`                                                               | MIT        |
| Phosphor         | `phosphor`, `phosphor/thin`, `/light`, `/bold`, `/fill`, `/duotone`                     | MIT        |
| Heroicons        | `heroicons`, `heroicons/solid`, `/mini`, `/micro`                                       | MIT        |
| Material Symbols | `material`, `material/filled`, `/rounded`, `/rounded/filled`, `/sharp`, `/sharp/filled` | Apache-2.0 |

The icons are the work of their upstream projects, which do not endorse
Soundor Icons; Soundor Icons converts and packages them.

## Getting Started

In a [Soundor project](https://soundor.dev/docs/getting-started) or a browser
app, with pnpm or npm (Yarn and bun are not supported):

```sh
pnpm add @soundor/icons
```

It needs React 19.3, and `@soundor/react` 0.21 in a Soundor plugin.

```tsx
import { Pause, Play } from '@soundor/icons/lucide';
import { Gear } from '@soundor/icons/phosphor';
import { render, View } from '@soundor/react';

render(
  <View style={{ flexDirection: 'row', gap: 8, backgroundColor: '#0e0f12' }}>
    <Play size={24} color="#f2f4f7" />
    <Pause size={24} color="#f2f4f7" />
    <Gear size={24} color="#f2f4f7" label="Settings" />
  </View>,
);
```

## Documentation

Guides and the API reference are at
[icons.soundor.dev](https://icons.soundor.dev/docs). Start with:

- [Getting started](https://icons.soundor.dev/docs): install and draw your first icons.
- [Collections](https://icons.soundor.dev/docs/collections): subpaths, styles, names, and what is not included.
- [Icon props](https://icons.soundor.dev/docs/props): size, color, labels, and stroke width.
- [Soundor and the browser](https://icons.soundor.dev/docs/renderers): how an import resolves, what Soundor draws, and what is tested.
- [Bundle size](https://icons.soundor.dev/docs/tree-shaking): how a bundle keeps only the icons it imports.
- [Licensing](https://icons.soundor.dev/docs/licensing): the license of each collection.

## Development

Use Node.js 24 (exact version in [`.nvmrc`](.nvmrc)) with Corepack, which
provides the pnpm version pinned in [`package.json`](package.json). The
website's tests run in Chromium. Only `pnpm test:integration`, which builds a
plugin with the Soundor CLI, needs Rust stable with the
`wasm32-unknown-unknown` target.

```sh
corepack enable
pnpm install --frozen-lockfile
pnpm --filter @soundor/icons-website exec playwright install chromium
pnpm check          # format, lint, build, and every test but the Soundor integration
pnpm dev            # the icon browser and docs, on the URL Vite prints
```

The repository has four parts:

- [`packages/icons`](packages/icons): `@soundor/icons`, with its two renderers (`src/`), the generator (`scripts/`), the generated icons (`generated/`), and their licenses (`licenses/`).
- [`apps/website`](apps/website): the icon browser and documentation, built with Fumadocs on TanStack Start and Vite.
- [`tests/soundor-consumer`](tests/soundor-consumer) and [`tests/browser-consumer`](tests/browser-consumer): the same imports built with `soundor build web` and with Vite.
- [`assets/brand`](assets/brand): the Soundor Icons logo, under its own [notice](assets/brand/LICENSE.md).

The package's build generates the icons from the pinned upstream sources;
[CONTRIBUTING.md](CONTRIBUTING.md) covers the generator, updating or adding a
collection, the tests, and releases.

## Contributing

Contributions, bug reports, and ideas are welcome. Open an
[issue](https://github.com/soundor/icons/issues) to discuss a change before a
large pull request, and read [CONTRIBUTING.md](CONTRIBUTING.md).

## Ecosystem

| Project                                                     | Description                                                              |
| ----------------------------------------------------------- | ------------------------------------------------------------------------ |
| [Soundor](https://github.com/soundor/soundor)               | A framework for building audio plugins with React, TypeScript, and Rust. |
| [Soundor Components](https://github.com/soundor/components) | A UI component library designed for audio applications.                  |
| **Soundor Icons**                                           | Open-source icon collections for Soundor applications.                   |
| [Soundor Orbit](https://github.com/soundor/orbit)           | A three-voice stereo delay.                                              |
| [Soundor Prism](https://github.com/soundor/prism)           | A parametric equalizer with real-time spectrum analysis.                 |

## License & Branding

Soundor Icons' own code is [MIT licensed](LICENSE). The icons stay under their
upstream licenses: ISC and MIT (Lucide), MIT (Tabler, Phosphor, Heroicons),
and Apache-2.0 (Material Symbols). The build writes their full texts into the
package's `licenses/` and `THIRD_PARTY_NOTICES.md`, which are published with
it; see [Licensing](https://icons.soundor.dev/docs/licensing) for each
collection's copyright and version.

The Soundor name and the Soundor Icons logos, unlike the icons, are not part of
the software license: the logo files in [`assets/brand`](assets/brand) have
their own [notice](assets/brand/LICENSE.md). You are free to build and sell
plugins, open source or proprietary, with Soundor Icons, and to say they are
built with Soundor; please don't present them as official Soundor releases.
See [BRANDING.md](BRANDING.md), the
[Soundor Brand Guidelines](https://soundor.dev/brand), and the
[Privacy Policy](https://soundor.dev/privacy).
