/**
 * Tabler Icons, from @tabler/icons: outline icons, and filled versions of
 * some of them. `icons.json` has every icon's styles, category and tags.
 */

import { npmPackage, origin } from './npm.ts';
import type { LoadedSource, SourceIcon } from './types.ts';

interface TablerIcon {
  readonly name: string;
  readonly category?: string;
  readonly tags?: readonly (string | number)[];
  readonly styles: Partial<Record<'outline' | 'filled', unknown>>;
}

export function loadTabler(): LoadedSource {
  const pkg = npmPackage('@tabler/icons');
  const index = Object.values(
    JSON.parse(pkg.read('icons.json')) as Record<string, TablerIcon>,
  ).sort((a, b) => (a.name < b.name ? -1 : 1));
  const variant = (style: 'outline' | 'filled'): SourceIcon[] => {
    const icons = index.filter((icon) => icon.styles[style] !== undefined);
    const files = new Set(pkg.svgNames(`icons/${style}`));
    // Tabler publishes SVGs under old names as well as the indexed names.
    // Keep the renamed PencilRuler export that this package already shipped.
    if (
      style === 'outline' &&
      files.has('pencil-ruler') &&
      !icons.some((icon) => icon.name === 'pencil-ruler')
    ) {
      const tools = icons.find((icon) => icon.name === 'tools');
      if (tools) icons.push({ ...tools, name: 'pencil-ruler' });
    }
    return icons.map((icon) => {
      const path = `icons/${style}/${icon.name}.svg`;
      if (!files.has(icon.name))
        throw new Error(
          `@tabler/icons: ${path} is listed in icons.json but missing`,
        );
      return {
        name: icon.name,
        svg: pkg.read(path),
        tags: (icon.tags ?? []).map(String),
        categories: icon.category ? [icon.category] : [],
      };
    });
  };
  return {
    version: pkg.version,
    origin: origin(pkg),
    license: pkg.read('LICENSE'),
    variants: { outline: variant('outline'), filled: variant('filled') },
  };
}
