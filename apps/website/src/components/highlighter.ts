import { createShikiHighlighter } from 'fumadocs-core/highlight/shiki';
import { createHighlighterCore } from 'shiki/core';
import { createJavaScriptRegexEngine } from 'shiki/engine/javascript';

// TSX and the site's two themes only: the full highlighter would ship every
// language shiki knows.
export const tsxHighlighter = createShikiHighlighter(
  () =>
    createHighlighterCore({
      langs: [import('shiki/langs/tsx.mjs')],
      themes: [
        import('shiki/themes/github-light.mjs'),
        import('shiki/themes/github-dark.mjs'),
      ],
      engine: createJavaScriptRegexEngine(),
    }),
  { themes: { light: 'github-light', dark: 'github-dark' } },
);
