import { base } from '$app/paths';

export function siteAsset(path: string): string {
  return path.startsWith('/') && !path.startsWith('//') ? `${base}${path}` : path;
}
