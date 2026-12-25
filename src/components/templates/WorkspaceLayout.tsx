import { useLanguage } from '@/i18n/LanguageContext'
import { useState, type ReactNode } from 'react'
import { Box, Drawer, IconButton, Typography } from '@mui/material'
import { Sidebar } from '@/components/organisms/Sidebar'
import { TemplateIcon } from '@/components/atoms/TemplateIcon'
import { UserMenu } from '@/components/molecules/UserMenu'
import { LanguageButton } from '@/components/molecules/LanguageButton'
import { ThemeModeButton } from '@/components/molecules/ThemeModeButton'
import { FeatureSearch } from '@/components/organisms/FeatureSearch'
import type { MenuItem } from '@/lib/navigation'
import type { SessionUser } from '@/lib/auth'

type Props = { children: ReactNode; menus?: MenuItem[]; platformAdmin?: boolean; currentPage?: string; title?: string; user?: SessionUser | null }
export function WorkspaceLayout({ children, menus, platformAdmin = false, currentPage = '/', title = 'Inicio', user }: Props) {
  const { t: translate } = useLanguage()
  const [menuOpen, setMenuOpen] = useState(false); const [collapsed, setCollapsed] = useState(false)
  const branding = platformAdmin ? undefined : user?.branding
  return <Box className="workspace" sx={{ gridTemplateColumns: { xs: '1fr', md: (collapsed ? '76px' : '260px') + ' minmax(0, 1fr)' } }}>
    <Box sx={{ display: { xs: 'none', md: 'block' } }}><Sidebar menus={menus} platformAdmin={platformAdmin} currentPage={currentPage} branding={branding} collapsed={collapsed} /></Box>
    <Drawer open={menuOpen} onClose={() => setMenuOpen(false)} sx={{ display: { xs: 'block', md: 'none' } }}><Sidebar menus={menus} platformAdmin={platformAdmin} currentPage={currentPage} branding={branding} onNavigate={() => setMenuOpen(false)} /></Drawer>
    <Box className="workspace-main">
      <Box component="header" sx={{ minHeight: 68, px: { xs: 2, md: 3 }, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2, position: 'sticky', top: 0, zIndex: 10, bgcolor: 'background.paper', borderBottom: '1px solid', borderColor: 'divider' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: .5, md: 1.5 }, minWidth: 0 }}><IconButton onClick={() => setMenuOpen(true)} aria-label={translate("Abrir menú")} aria-expanded={menuOpen} sx={{ display: { xs: 'inline-flex', md: 'none' } }}><TemplateIcon name="menu" /></IconButton><IconButton onClick={() => setCollapsed(!collapsed)} aria-label={collapsed ? translate("Expandir navegación") : translate("Contraer navegación")} aria-expanded={!collapsed} sx={{ display: { xs: 'none', md: 'inline-flex' } }}><TemplateIcon name="menu" /></IconButton><Typography variant="body2" fontWeight={700} sx={{ display: { xs: 'none', lg: 'block' }, whiteSpace: 'nowrap' }}>{translate(title)}</Typography><FeatureSearch menus={menus} platformAdmin={platformAdmin} /></Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}><LanguageButton />{user && <ThemeModeButton />}{user && <UserMenu user={user} />}</Box>
      </Box>
      <Box component="main" sx={{ px: { xs: 2, md: 3, lg: 4 }, pt: { xs: 3, md: 4 }, pb: 6, maxWidth: 1600, mx: 'auto', width: '100%' }}>{children}</Box>
    </Box>
  </Box>
}
