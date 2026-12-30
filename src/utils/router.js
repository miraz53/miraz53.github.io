/**
 * Clean Multi-Page History + Hash Routing Helpers
 * ---------------------------------------------------------------------------
 * Produces real .html URLs (e.g. /portfolio/sylhet-eca-mouza.html) that exist
 * statically in dist/ for HTTP 200 direct loads, while remaining backwards-
 * compatible with legacy #/... hash URLs.
 */

const ROUTE_EVENT = 'portfolio-navigate'

export function routeToHref(routePath) {
  const base = import.meta.env.BASE_URL || '/'
  const clean = (routePath || '/').replace(/^#/, '').replace(/\/+$/, '') || '/'
  if (clean === '/') return base
  const withoutLeading = clean.replace(/^\/+/, '').replace(/\.html$/i, '')
  return `${base}${withoutLeading}.html`
}

export function parseCurrentRoute(validRoutes) {
  // 1. Support legacy #/... hash URLs seamlessly
  const hash = window.location.hash
  if (hash && hash.startsWith('#/')) {
    const rawHash = hash.slice(2).trim().replace(/\.html$/i, '').replace(/\/+$/, '')
    return resolvePath(rawHash ? `/${rawHash}` : '/', validRoutes)
  }

  // 2. Parse real pathname (stripping base and trailing .html)
  const base = import.meta.env.BASE_URL || '/'
  let path = window.location.pathname || '/'
  if (base !== '/' && path.startsWith(base)) {
    path = '/' + path.slice(base.length)
  }
  path = path.replace(/\/index\.html$/i, '/').replace(/\.html$/i, '').replace(/\/+$/, '') || '/'
  return resolvePath(path, validRoutes)
}

function resolvePath(rawPath, validRoutes) {
  const clean = rawPath.replace(/^\/+/, '')
  const lower = clean.toLowerCase()

  if (!lower || lower === 'home' || lower === 'index') {
    return { route: 'home', slug: null, raw: '/' }
  }

  if (lower.startsWith('projects/')) {
    const slug = clean.slice('projects/'.length)
    return { route: 'project-detail', slug, raw: `/projects/${slug}` }
  }

  if (lower.startsWith('portfolio/')) {
    const slug = clean.slice('portfolio/'.length)
    return { route: 'portfolio-detail', slug, raw: `/portfolio/${slug}` }
  }

  if (validRoutes.includes(lower)) {
    return { route: lower, slug: null, raw: `/${lower}` }
  }

  return { route: 'notfound', slug: null, raw: `/${clean}` }
}

export function navigateTo(routePath, event) {
  if (event) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
      return
    }
    event.preventDefault()
  }

  const targetHref = routeToHref(routePath)
  if (window.location.pathname !== targetHref || window.location.hash) {
    window.history.pushState({}, '', targetHref)
  }
  window.dispatchEvent(new Event(ROUTE_EVENT))
  window.scrollTo({ top: 0, behavior: 'auto' })
}

export function subscribeNavigation(callback) {
  window.addEventListener('popstate', callback)
  window.addEventListener('hashchange', callback)
  window.addEventListener(ROUTE_EVENT, callback)
  return () => {
    window.removeEventListener('popstate', callback)
    window.removeEventListener('hashchange', callback)
    window.removeEventListener(ROUTE_EVENT, callback)
  }
}
