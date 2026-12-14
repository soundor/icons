export function pageUrl(path: string): string {
  return new URL(`${path.replace(/\/$/, '')}/`, 'https://icons.soundor.dev')
    .href;
}
