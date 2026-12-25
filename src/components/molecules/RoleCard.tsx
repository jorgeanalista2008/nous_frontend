import { useLanguage } from '@/i18n/LanguageContext'
// Adaptado de plantilla_gs/src/views/apps/roles/RoleCards.tsx.
import { Avatar, AvatarGroup, Box, Button, Card, CardContent, Typography } from '@mui/material'

type Props = { name: string; description: string; users: Array<{ id: string; fullName: string }>; totalUsers: number; onEdit?: () => void }
export function RoleCard({ name, description, users, totalUsers, onEdit }: Props) {
  const { t: translate } = useLanguage()
  return <Card variant="outlined"><CardContent>
    <Box sx={{ mb: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <Typography variant="body2">{totalUsers === 1 ? translate("1 usuario") : translate('{count} usuarios', { count: totalUsers })}</Typography>
      <AvatarGroup max={4} sx={{ '& .MuiAvatar-root': { width: 32, height: 32, fontSize: '0.875rem' } }}>
        {users.map(user => <Avatar key={user.id} alt={user.fullName} sx={{ bgcolor: 'primary.main', color: 'primary.contrastText' }}>{user.fullName.trim().charAt(0).toUpperCase()}</Avatar>)}
      </AvatarGroup>
    </Box>
    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}><Box sx={{ display: 'flex', alignItems: 'flex-start', flexDirection: 'column' }}><Typography component="h2" variant="h6">{name}</Typography><Typography variant="body2" color="text.secondary">{description}</Typography></Box>{onEdit && <Button size="small" onClick={onEdit}>{translate("Editar")}</Button>}</Box>
  </CardContent></Card>
}
