/**
 * Lucide, from lucide-static: one SVG per icon. `icon-nodes.json` lists the
 * current icons. Import names we previously shipped also remain available
 * when upstream moves them to aliases.
 */

import { npmPackage, origin } from './npm.ts';
import type { LoadedSource } from './types.ts';

/** Icons previously indexed by Lucide and exported by this package. */
const LEGACY_NAMES = {
  accessibility: 'person-wheelchair-mobility',
  bike: 'person-cycling',
  'link-2': 'link-horizontal',
  'link-2-off': 'link-horizontal-off',
  'navigation-2': 'navigation-vertical',
  'navigation-2-off': 'navigation-vertical-off',
  'person-standing': 'person-arms-spread',
  'square-split-horizontal': 'square-axis-vertical',
  'square-split-vertical': 'square-axis-horizontal',
  unlink: 'link-broken',
  'unlink-2': 'link-horizontal-broken',
};

export function loadLucide(): LoadedSource {
  const pkg = npmPackage('lucide-static');
  const index = new Set(
    Object.keys(
      JSON.parse(pkg.read('icon-nodes.json')) as Record<string, unknown>,
    ),
  );
  const files = new Set(pkg.svgNames('icons'));
  const tags = JSON.parse(pkg.read('tags.json')) as Record<string, string[]>;
  const names = new Map([...index].map((name) => [name, name]));
  for (const [name, target] of Object.entries(LEGACY_NAMES)) {
    if (!index.has(name) && index.has(target) && files.has(name))
      names.set(name, target);
  }
  return {
    version: pkg.version,
    origin: origin(pkg),
    license: pkg.read('LICENSE'),
    variants: {
      default: [...names]
        .sort(([a], [b]) => (a < b ? -1 : 1))
        .map(([name, target]) => ({
          name,
          svg: pkg.read(`icons/${name}.svg`),
          tags: tags[name] ?? tags[target] ?? [],
        })),
    },
  };
}
