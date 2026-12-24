import { DataTableHead } from '@/components/molecules/DataTableHead'
import { StatusBadge } from '@/components/atoms/StatusBadge'
import { RoleCard } from '@/components/molecules/RoleCard'
import { Box, Chip, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography } from '@mui/material'

export type AccessOverview = {
  users: Array<{ id: string; fullName: string; email: string; active: boolean; role: { id: string; name: string } }>
  roles: Array<{ id: string; name: string; description: string | null; isSystem: boolean; level: number; _count: { users: number } }>
  permissions: Array<{ id: string; code: string; module: string; description: string | null }>
  menus: Array<{ id: string; label: string; route: string | null; active: boolean }>
  rolePermissions: Array<{ roleId: string; permissionId: string; canRead: boolean; canWrite: boolean; canDelete: boolean }>
}
function Empty({ text, columns = 3 }: { text: string; columns?: number }) { return <TableRow><TableCell colSpan={columns}>{text}</TableCell></TableRow> }
export function UserTable({ data }: { data: AccessOverview['users'] }) {
  return <TableContainer component={Paper} variant="outlined"><Table><DataTableHead columns={[{ label: 'Usuario' }, { label: 'Rol' }, { label: 'Estado' }]} /><TableBody>{data.length ? data.map(user => <TableRow key={user.id}><TableCell><Typography fontWeight={600}>{user.fullName}</Typography><Typography variant="body2" color="text.secondary">{user.email}</Typography></TableCell><TableCell>{user.role.name}</TableCell><TableCell><StatusBadge active={user.active} /></TableCell></TableRow>) : <Empty text="No hay usuarios registrados." />}</TableBody></Table></TableContainer>
}
export function RoleCards({ data, users }: { data: AccessOverview['roles']; users: AccessOverview['users'] }) {
  return <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', lg: 'repeat(3, 1fr)' }, gap: 3 }}>{data.length ? data.map(role => <RoleCard key={role.id} name={role.name} description={role.description || (role.isSystem ? 'Rol del sistema' : 'Rol de empresa')} users={users.filter(user => user.role.id === role.id).slice(0, 4)} totalUsers={role._count.users} />) : <Typography color="text.secondary">No hay roles registrados.</Typography>}</Box>
}
export function PermissionTable({ data, assignments, roleId }: { data: AccessOverview['permissions']; assignments: AccessOverview['rolePermissions']; roleId: string }) {
  const map = new Map(assignments.filter(item => item.roleId === roleId).map(item => [item.permissionId, item]))
  return <TableContainer component={Paper} variant="outlined"><Table><DataTableHead columns={[{ label: 'Permiso' }, { label: 'Leer' }, { label: 'Escribir' }, { label: 'Eliminar' }]} /><TableBody>{data.length ? data.map(item => { const permission = map.get(item.id); return <TableRow key={item.id}><TableCell><Typography fontWeight={600}>{item.module}</Typography><Typography variant="body2" color="text.secondary">{item.description || item.code}</Typography></TableCell><TableCell>{permission?.canRead ? 'Sí' : '—'}</TableCell><TableCell>{permission?.canWrite ? 'Sí' : '—'}</TableCell><TableCell>{permission?.canDelete ? 'Sí' : '—'}</TableCell></TableRow> }) : <Empty text="No hay permisos configurados." columns={4} />}</TableBody></Table></TableContainer>
}
export function MenuTable({ data }: { data: AccessOverview['menus'] }) {
  return <TableContainer component={Paper} variant="outlined"><Table><DataTableHead columns={[{ label: 'Menú' }, { label: 'Ruta' }, { label: 'Estado' }]} /><TableBody>{data.length ? data.map(item => <TableRow key={item.id}><TableCell>{item.label}</TableCell><TableCell>{item.route || '—'}</TableCell><TableCell><StatusBadge active={item.active} /></TableCell></TableRow>) : <Empty text="No hay menús configurados." />}</TableBody></Table></TableContainer>
}
