/**
 * Resolves relative public asset paths against Vite's BASE_URL while
 * leaving absolute http(s) and mailto URLs untouched.
 */
export function resolveAssetUrl(path) {
  if (!path) return ''
  if (/^(https?:|mailto:|#)/i.test(path)) return path
  const base = import.meta.env.BASE_URL || '/'
  const cleanPath = path.replace(/^\/+/, '')
  return `${base}${cleanPath}`
}
