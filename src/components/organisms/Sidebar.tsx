import { useState } from 'react'
import { Box, ButtonBase, Collapse, Typography } from '@mui/material'
import type { CompanyBranding } from '@/lib/auth'
import { Brand } from '@/components/atoms/Brand'
import { NavigationItem } from '@/components/molecules/NavigationItem'
import { implementedRoute, visibleMenus, type MenuItem } from '@/lib/navigation'

type BranchProps = { item: MenuItem; depth: number; onNavigate?: () => void }
function MenuBranch({ item, depth, onNavigate }: BranchProps) {
  const [open, setOpen] = useState(true)
  const route = implementedRoute(item.route)
  if (item.children.length === 0) return <NavigationItem label={item.label} href={route ?? undefined} disabled={!route} depth={depth} onNavigate={onNavigate} />
  return <Box>
    <ButtonBase onClick={() => setOpen(!open)} aria-expanded={open} sx={{ width: '100%', borderRadius: 1, justifyContent: 'space-between', textAlign: 'left', pl: 1.75 + depth * 2, pr: 1.5, py: 1.15 }}>
      <Typography variant="body2" fontWeight={600}>{item.label}</Typography><Box component="span" aria-hidden="true">{open ? '−' : '+'}</Box>
    </ButtonBase>
    <Collapse in={open}>
      {route && <NavigationItem label={`Ver ${item.label}`} href={route} depth={depth + 1} onNavigate={onNavigate} />}
      {item.children.map(child => <MenuBranch key={child.id} item={child} depth={depth + 1} onNavigate={onNavigate} />)}
    </Collapse>
  </Box>
}

type Props = { menus?: MenuItem[]; onNavigate?: () => void; platformAdmin?: boolean; currentPage?: string; branding?: CompanyBranding }
export function Sidebar({ menus, onNavigate, platformAdmin = false, currentPage = '/', branding }: Props) {
  const items = visibleMenus(menus)
  return <Box component="aside" className="sidebar" sx={{ bgcolor: 'background.default', pt: 3, pr: 1, pb: 3, width: 260, minHeight: '100vh' }}>
    <Box sx={{ px: 3 }}><Brand branding={branding} /></Box>
    <Typography variant="overline" component="p" sx={{ color: 'text.secondary', mt: 5, mb: 1, px: 3, letterSpacing: '.1em' }}>Espacio de trabajo</Typography>
    <Box component="nav" aria-label="Navegación principal">
      <NavigationItem label="Inicio" icon="view-dashboard-outline" href="/" active={currentPage === "/"} onNavigate={onNavigate} />
      {platformAdmin && <><Typography variant="overline" component="p" sx={{ color: "text.secondary", mt: 3, mb: 1, px: 3, letterSpacing: ".1em" }}>Plataforma</Typography><NavigationItem label="Empresas" icon="domain" href="/platform/companies" active={currentPage === "/platform/companies"} onNavigate={onNavigate} /><NavigationItem label="Licencias" icon="check-circle-outline" href="/platform/licenses" active={currentPage === "/platform/licenses"} onNavigate={onNavigate} /><NavigationItem label="Usuarios y accesos" icon="shield-account-outline" href="/platform/access" active={currentPage === "/platform/access"} onNavigate={onNavigate} /></>}
      {items.map(item => <MenuBranch key={item.id} item={item} depth={0} onNavigate={onNavigate} />)}
      
    </Box>
  </Box>
}
