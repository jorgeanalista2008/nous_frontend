import { Avatar, Box, Card, CardContent, Typography } from '@mui/material'
import type { SessionUser } from '@/lib/auth'
// Estructura de encabezado adaptada de la página de perfil de Vuexy.
export function ProfileHeader({ user }: { user: SessionUser }) {
  const initial = user.full_name?.trim().charAt(0).toUpperCase() || 'U'
  return <Card><Box aria-hidden="true" sx={{ height: { xs: 100, md: 160 }, bgcolor: theme => theme.palette.mode === 'dark' ? '#202D40' : '#E8EDFF', borderBottom: '1px solid', borderColor: 'divider' }} /><CardContent sx={{ display: 'flex', alignItems: { xs: 'center', sm: 'end' }, flexDirection: { xs: 'column', sm: 'row' }, gap: 3, pt: 0, mt: -6, position: 'relative' }}><Avatar sx={{ width: 112, height: 112, border: '5px solid', borderColor: 'background.paper', borderRadius: 1, bgcolor: theme => theme.palette.mode === 'dark' ? '#263551' : '#E8EDFF', color: 'primary.main', fontSize: 42, fontWeight: 600 }}>{initial}</Avatar><Box sx={{ pb: { sm: 1 }, minWidth: 0, textAlign: { xs: 'center', sm: 'left' } }}><Typography variant="h5">{user.full_name}</Typography><Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>{user.role?.name}{user.branding?.company_name ? ` · ${user.branding.company_name}` : ''}</Typography></Box></CardContent></Card>
}
