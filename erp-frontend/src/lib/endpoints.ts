export const BASE = process.env.NEXT_PUBLIC_API_URL!;

export function apiPath(path: string) {
  const p = path.startsWith('/api') ? path : '/api' + (path.startsWith('/') ? '' : '/') + path;
  return `${BASE}${p}`;
}
