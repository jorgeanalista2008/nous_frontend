import { useLanguage } from '@/i18n/LanguageContext'
import { alpha } from '@mui/material/styles'
// Adaptado de layouts/components/shared-components/UserDropdown de la plantilla.
import { useState } from 'react'
import { useRouter } from 'next/router'
import Link from 'next/link'
import { ActionIcon } from '@/components/atoms/ActionIcon'
import { Avatar, Box, Divider, IconButton, ListItemIcon, Menu, MenuItem, Typography } from '@mui/material'
import { TemplateIcon } from '@/components/atoms/TemplateIcon'
import type { SessionUser } from '@/lib/auth'

export function UserMenu({ user }: { user: SessionUser }) {
  const { t: translate } = useLanguage()
  const router = useRouter(); const [anchor, setAnchor] = useState<null | HTMLElement>(null); const [error, setError] = useState(''); const [busy, setBusy] = useState(false)
  async function logout() {
    setBusy(true); setError('')
    try { const response = await fetch('/api/auth/logout', { method: 'POST' }); if (!response.ok) throw new Error(); await router.replace('/login') }
    catch { setError('No se pudo cerrar la sesión. Inténtalo de nuevo.') } finally { setBusy(false) }
  }
  return <><IconButton aria-label={translate("Abrir menú de usuario")} aria-controls={anchor ? 'user-menu' : undefined} aria-haspopup="menu" aria-expanded={Boolean(anchor)} onClick={event => setAnchor(event.currentTarget)} sx={{ p: 0 }}><Avatar sx={{ width: 40, height: 40, bgcolor: theme => alpha(theme.palette.secondary.main, .14), color: 'text.primary', fontSize: 16, fontWeight: 600 }}>{user.full_name?.trim().charAt(0).toUpperCase() || 'U'}</Avatar><Box component="span" sx={{ position: 'absolute', right: 0, bottom: 0, width: 10, height: 10, borderRadius: '50%', bgcolor: 'success.main', border: '2px solid', borderColor: 'background.default' }} /></IconButton>
    <Menu id="user-menu" anchorEl={anchor} open={Boolean(anchor)} onClose={() => setAnchor(null)} anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }} transformOrigin={{ vertical: 'top', horizontal: 'right' }} PaperProps={{ sx: { mt: 2, width: 260 } }}>
      <Box sx={{ px: 2.5, py: 1.5, display: 'flex', alignItems: 'center', gap: 1.5 }}><Avatar sx={{ width: 40, height: 40, bgcolor: theme => alpha(theme.palette.primary.main, .15), color: 'primary.main' }}>{user.full_name?.trim().charAt(0).toUpperCase() || 'U'}</Avatar><Box sx={{ minWidth: 0 }}><Typography fontWeight={600} variant="body2" noWrap>{user.full_name}</Typography><Typography variant="caption" display="block" color="text.secondary">{user.role?.name}</Typography></Box></Box><Divider /><MenuItem component={Link} href="/profile" onClick={() => setAnchor(null)}><ListItemIcon><TemplateIcon name="account-outline" fontSize="small" /></ListItemIcon>{translate("Mi perfil")}</MenuItem><MenuItem component={Link} href="/settings" onClick={() => setAnchor(null)}><ListItemIcon><ActionIcon name="settings" fontSize="small" /></ListItemIcon>{translate("Configuración")}</MenuItem><Divider />
      {error && <Typography color="error" variant="caption" sx={{ display: 'block', px: 2, pt: 1 }}>{translate(error)}</Typography>}
      <MenuItem onClick={logout} disabled={busy}><ListItemIcon><TemplateIcon name="logout" fontSize="small" /></ListItemIcon>{busy ? translate("Cerrando…") : translate("Cerrar sesión")}</MenuItem>
    </Menu>
  </>
}
