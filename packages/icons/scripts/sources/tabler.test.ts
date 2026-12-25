import { expect, test, vi } from 'vitest';

import { npmPackage } from './npm';
import { loadTabler } from './tabler';

vi.mock('./npm', async (importOriginal) => ({
  ...(await importOriginal<typeof import('./npm')>()),
  npmPackage: vi.fn(),
}));

function mockTabler(outlineFiles: string[]) {
  vi.mocked(npmPackage).mockReturnValue({
    dir: '',
    name: '@tabler/icons',
    version: '3.61.0',
    svgNames: (path) => (path === 'icons/outline' ? outlineFiles : []),
    read: (path) =>
      path === 'icons.json'
        ? JSON.stringify({
            tools: {
              name: 'tools',
              tags: ['pencil'],
              category: 'Design',
              styles: { outline: {} },
            },
          })
        : path,
  });
}

test('keeps the previously exported PencilRuler and skips other unindexed SVGs', () => {
  mockTabler(['legacy', 'pencil-ruler', 'tools']);

  expect(loadTabler().variants.outline).toEqual([
    {
      name: 'tools',
      svg: 'icons/outline/tools.svg',
      tags: ['pencil'],
      categories: ['Design'],
    },
    {
      name: 'pencil-ruler',
      svg: 'icons/outline/pencil-ruler.svg',
      tags: ['pencil'],
      categories: ['Design'],
    },
  ]);
});

test('reports the path of a missing indexed SVG', () => {
  mockTabler(['legacy']);

  expect(() => loadTabler()).toThrow('icons/outline/tools.svg is listed');
});
