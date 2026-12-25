import { alpha } from '@mui/material/styles'
// Adaptado de layouts/components/shared-components/UserDropdown de la plantilla.
import { useState } from 'react'
import { useRouter } from 'next/router'
import { Avatar, Box, Divider, IconButton, ListItemIcon, Menu, MenuItem, Typography } from '@mui/material'
import { TemplateIcon } from '@/components/atoms/TemplateIcon'
import type { SessionUser } from '@/lib/auth'

export function UserMenu({ user }: { user: SessionUser }) {
  const router = useRouter(); const [anchor, setAnchor] = useState<null | HTMLElement>(null); const [error, setError] = useState(''); const [busy, setBusy] = useState(false)
  async function logout() {
    setBusy(true); setError('')
    try { const response = await fetch('/api/auth/logout', { method: 'POST' }); if (!response.ok) throw new Error(); await router.replace('/login') }
    catch { setError('No se pudo cerrar la sesión. Inténtalo de nuevo.') } finally { setBusy(false) }
  }
  return <><IconButton aria-label="Abrir menú de usuario" aria-controls={anchor ? 'user-menu' : undefined} aria-haspopup="menu" aria-expanded={Boolean(anchor)} onClick={event => setAnchor(event.currentTarget)} sx={{ p: 0 }}><Avatar sx={{ width: 40, height: 40, bgcolor: theme => alpha(theme.palette.secondary.main, .14), color: 'text.primary', fontSize: 16, fontWeight: 600 }}>{user.full_name?.trim().charAt(0).toUpperCase() || 'U'}</Avatar><Box component="span" sx={{ position: 'absolute', right: 0, bottom: 0, width: 10, height: 10, borderRadius: '50%', bgcolor: '#56ca00', border: '2px solid #f4f5fa' }} /></IconButton>
    <Menu id="user-menu" anchorEl={anchor} open={Boolean(anchor)} onClose={() => setAnchor(null)} anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }} transformOrigin={{ vertical: 'top', horizontal: 'right' }} PaperProps={{ sx: { mt: 2, width: 260 } }}>
      <Box sx={{ px: 2.5, py: 1.5 }}><Typography fontWeight={600} variant="body2">{user.full_name}</Typography><Typography variant="caption" color="text.secondary">{user.email}</Typography><Typography variant="caption" display="block" color="text.secondary">{user.role?.name}</Typography></Box><Divider />
      {error && <Typography color="error" variant="caption" sx={{ display: 'block', px: 2, pt: 1 }}>{error}</Typography>}
      <MenuItem onClick={logout} disabled={busy}><ListItemIcon><TemplateIcon name="logout" fontSize="small" /></ListItemIcon>{busy ? 'Cerrando…' : 'Cerrar sesión'}</MenuItem>
    </Menu>
  </>
}
