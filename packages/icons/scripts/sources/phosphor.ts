/**
 * Phosphor Icons, from @phosphor-icons/core: six weights of every icon, in
 * `assets/<weight>/<name>[-<weight>].svg`, and the icons' tags and
 * categories in its `icons` export.
 */

import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

import { npmPackage, origin } from './npm.ts';
import type { LoadedSource } from './types.ts';

const WEIGHTS = [
  'regular',
  'thin',
  'light',
  'bold',
  'fill',
  'duotone',
] as const;

interface PhosphorIcon {
  readonly name: string;
  readonly tags: readonly string[];
  readonly categories: readonly string[];
}

export async function loadPhosphor(): Promise<LoadedSource> {
  const pkg = npmPackage('@phosphor-icons/core');
  const { icons } = (await import(
    pathToFileURL(join(pkg.dir, 'dist/index.mjs')).href
  )) as { icons: readonly PhosphorIcon[] };
  const variants: Record<string, LoadedSource['variants'][string]> = {};
  for (const weight of WEIGHTS) {
    const suffix = weight === 'regular' ? '' : `-${weight}`;
    variants[weight] = icons.map((icon) => ({
      name: icon.name,
      svg: pkg.read(`assets/${weight}/${icon.name}${suffix}.svg`),
      // Phosphor's tags include markers such as "*new*".
      tags: icon.tags.filter((tag) => !tag.startsWith('*')),
      categories: icon.categories,
    }));
  }
  return {
    version: pkg.version,
    origin: origin(pkg),
    license: pkg.read('LICENSE'),
    variants,
  };
}
