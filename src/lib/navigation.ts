/** Estructura del menú efectivo devuelto por GET /auth/me. */
export type MenuItem = {
  id: string
  parent_id: string | null
  label: string
  icon: string | null
  route: string | null
  sort_order: number
  visible: boolean
  children: MenuItem[]
}

/** Solo se enlazan páginas ya implementadas en este frontend. */
const implementedRoutes = new Set(['/'])
export function implementedRoute(route: string | null): string | null {
  return route && implementedRoutes.has(route) ? route : null
}

export function visibleMenus(items: MenuItem[] | null | undefined): MenuItem[] {
  if (!Array.isArray(items)) return []
  return items.filter(item => item && item.visible === true && typeof item.label === 'string')
    .map(item => ({ ...item, children: visibleMenus(item.children) }))
    .sort((left, right) => (left.sort_order ?? 0) - (right.sort_order ?? 0) || left.label.localeCompare(right.label))
}
