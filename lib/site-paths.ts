/** Prefixes public assets when the site is published from a GitHub Pages project URL. */
export const siteBasePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function assetPath(path: string) {
  return `${siteBasePath}${path}`;
}
