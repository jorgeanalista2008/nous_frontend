import { useLanguage } from '@/i18n/LanguageContext'
import { useState } from 'react'
import { Box, ButtonBase, Collapse, Typography } from '@mui/material'
import type { CompanyBranding } from '@/lib/auth'
import { Brand } from '@/components/atoms/Brand'
import { NavigationItem } from '@/components/molecules/NavigationItem'
import { implementedRoute, visibleMenus, type MenuItem } from '@/lib/navigation'

type BranchProps = { item: MenuItem; depth: number; collapsed?: boolean; onNavigate?: () => void }
function MenuBranch({ item, depth, collapsed = false, onNavigate }: BranchProps) {
  const { t: translate } = useLanguage()
  const [open, setOpen] = useState(true)
  const route = implementedRoute(item.route)
  if (item.children.length === 0) return <NavigationItem label={translate(item.label)} href={route ?? undefined} disabled={!route} depth={depth} collapsed={collapsed} onNavigate={onNavigate} />
  return <Box>
    <ButtonBase onClick={() => setOpen(!open)} aria-expanded={open} aria-label={collapsed ? translate(item.label) : undefined} title={collapsed ? translate(item.label) : undefined} sx={{ width: '100%', borderRadius: 1, justifyContent: collapsed ? 'center' : 'space-between', textAlign: 'left', pl: collapsed ? 1 : 2 + depth * 2, pr: 1.5, py: 1.15 }}>
      {!collapsed && <Typography variant="body2" fontWeight={600}>{translate(item.label)}</Typography>}<Box component="span" aria-hidden="true">{open ? '−' : '+'}</Box>
    </ButtonBase>
    <Collapse in={open}>
      {route && <NavigationItem label={translate('Ver {item}', { item: translate(item.label) })} href={route} depth={depth + 1} collapsed={collapsed} onNavigate={onNavigate} />}
      {item.children.map(child => <MenuBranch key={child.id} item={child} depth={depth + 1} collapsed={collapsed} onNavigate={onNavigate} />)}
    </Collapse>
  </Box>
}

type Props = { menus?: MenuItem[]; onNavigate?: () => void; platformAdmin?: boolean; currentPage?: string; branding?: CompanyBranding; collapsed?: boolean }
export function Sidebar({ menus, onNavigate, platformAdmin = false, currentPage = '/', branding, collapsed = false }: Props) {
  const { t: translate } = useLanguage()
  const items = visibleMenus(menus)
  return <Box component="aside" className="sidebar" sx={{ bgcolor: 'background.paper', borderRight: '1px solid', borderColor: 'divider', px: 1.5, pt: 2, pb: 3, width: collapsed ? 76 : 260, minHeight: '100vh', position: { md: 'sticky' }, top: 0, maxHeight: { md: '100vh' }, overflowY: 'auto' }}>
    <Box sx={{ px: collapsed ? 0 : 1.5, display: 'flex', justifyContent: collapsed ? 'center' : 'flex-start' }}><Brand branding={branding} compact={collapsed} /></Box>
    {!collapsed && <Typography variant="overline" component="p" sx={{ color: 'text.secondary', mt: 4, mb: 1, px: 2, letterSpacing: '.08em', fontSize: 10, fontWeight: 700 }}>{translate("Espacio de trabajo")}</Typography>}
    <Box component="nav" aria-label={translate("Navegación principal")} sx={{ mt: collapsed ? 4 : 0 }}>
      <NavigationItem label={translate("Inicio")} icon="view-dashboard-outline" href="/" active={currentPage === '/'} onNavigate={onNavigate} collapsed={collapsed} />
      {platformAdmin && <>{!collapsed && <Typography variant="overline" component="p" sx={{ color: 'text.secondary', mt: 3, mb: 1, px: 2, letterSpacing: '.08em', fontSize: 10, fontWeight: 700 }}>{translate("Plataforma")}</Typography>}<NavigationItem label={translate("Empresas")} icon="domain" href="/platform/companies" active={currentPage === '/platform/companies'} onNavigate={onNavigate} collapsed={collapsed} /><NavigationItem label={translate("Licencias")} icon="check-circle-outline" href="/platform/licenses" active={currentPage === '/platform/licenses'} onNavigate={onNavigate} collapsed={collapsed} /><NavigationItem label={translate("Usuarios y accesos")} icon="shield-account-outline" href="/platform/access" active={currentPage === '/platform/access'} onNavigate={onNavigate} collapsed={collapsed} /></>}
      {items.map(item => <MenuBranch key={item.id} item={item} depth={0} collapsed={collapsed} onNavigate={onNavigate} />)}
    </Box>
  </Box>
}
