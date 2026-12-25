import { useState, type ReactNode } from 'react'
import { Box, Drawer, IconButton, Typography } from '@mui/material'
import { Sidebar } from '@/components/organisms/Sidebar'
import { TemplateIcon } from '@/components/atoms/TemplateIcon'
import { UserMenu } from '@/components/molecules/UserMenu'
import type { MenuItem } from '@/lib/navigation'
import type { SessionUser } from '@/lib/auth'

type Props = { children: ReactNode; menus?: MenuItem[]; platformAdmin?: boolean; currentPage?: string; title?: string; user?: SessionUser | null }
export function WorkspaceLayout({ children, menus, platformAdmin = false, currentPage = '/', title = 'Inicio', user }: Props) {
  const [menuOpen, setMenuOpen] = useState(false)
  return <Box className="workspace">
    <Box sx={{ display: { xs: 'none', md: 'block' } }}><Sidebar menus={menus} platformAdmin={platformAdmin} currentPage={currentPage} branding={user?.branding} /></Box>
    <Drawer open={menuOpen} onClose={() => setMenuOpen(false)} sx={{ display: { xs: 'block', md: 'none' } }}><Sidebar menus={menus} platformAdmin={platformAdmin} currentPage={currentPage} branding={user?.branding} onNavigate={() => setMenuOpen(false)} /></Drawer>
    <Box className="workspace-main">
      <Box component="header" sx={{ height: 64, px: { xs: 2, md: 3 }, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2, position: 'sticky', top: 0, zIndex: 10, bgcolor: 'background.default' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}><IconButton onClick={() => setMenuOpen(true)} aria-label="Abrir menú" aria-expanded={menuOpen} sx={{ display: { xs: 'inline-flex', md: 'none' } }}><TemplateIcon name="menu" /></IconButton><Typography variant="body2" color="text.secondary">{title}</Typography></Box>
        {user && <UserMenu user={user} />}
      </Box>
      <Box component="main" sx={{ px: { xs: 2, md: 3 }, pt: 3, pb: 6, maxWidth: 1440, mx: 'auto', width: '100%' }}>{children}</Box>
    </Box>
  </Box>
}
