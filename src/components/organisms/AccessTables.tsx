import { moduleLabel } from '@/i18n/modules'
import { useLanguage } from '@/i18n/LanguageContext'
import { DataTableHead } from '@/components/molecules/DataTableHead'
import { StatusBadge } from '@/components/atoms/StatusBadge'
import { RoleCard } from '@/components/molecules/RoleCard'
import { Box, Button, Chip, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography } from '@mui/material'

import type { AccessOverview } from '@/lib/access'
export type { AccessOverview } from '@/lib/access'

function Empty({ text, columns = 3 }: { text: string; columns?: number }) { return <TableRow><TableCell colSpan={columns}>{text}</TableCell></TableRow> }
export function UserTable({ data, roles, onEdit, onViewAccess }: { data: AccessOverview['users']; roles: AccessOverview['roles']; onEdit: (user: AccessOverview['users'][number]) => void; onViewAccess: (user: AccessOverview['users'][number]) => void }) {
  const { t: translate } = useLanguage()
  return <TableContainer component={Paper} variant="outlined"><Table><DataTableHead columns={[{ label: translate("Usuario") }, { label: translate("Rol") }, { label: translate("Estado") }, { label: translate("Acciones"), align: 'right' }]} /><TableBody>{data.length ? data.map(user => <TableRow key={user.id}><TableCell><Typography fontWeight={600}>{user.fullName}</Typography><Typography variant="body2" color="text.secondary">{user.email}</Typography></TableCell><TableCell>{user.role.name}</TableCell><TableCell><StatusBadge active={user.active} /></TableCell><TableCell align="right"><Button size="small" onClick={() => onViewAccess(user)}>{translate("Ver permisos")}</Button>{roles.some(role => role.id === user.role.id && !role.isSystem && role.level < 80) ? <Button size="small" onClick={() => onEdit(user)}>{translate("Editar")}</Button> : <Typography variant="body2" color="text.secondary">{translate("Rol protegido")}</Typography>}</TableCell></TableRow>) : <Empty text={translate("No hay usuarios registrados.")} columns={4} />}</TableBody></Table></TableContainer>
}
export function RoleCards({ data, users, onEdit }: { data: AccessOverview['roles']; users: AccessOverview['users']; onEdit: (role: AccessOverview['roles'][number]) => void }) {
  const { t: translate } = useLanguage()
  return <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', lg: 'repeat(3, 1fr)' }, gap: 3 }}>{data.length ? data.map(role => <RoleCard key={role.id} name={role.name} description={role.description || (role.isSystem ? translate("Rol del sistema") : translate("Rol de empresa"))} users={users.filter(user => user.role.id === role.id).slice(0, 4)} totalUsers={role._count.users} onEdit={!role.isSystem && role.level < 80 ? () => onEdit(role) : undefined} />) : <Typography color="text.secondary">{translate("No hay roles registrados.")}</Typography>}</Box>
}
export function PermissionTable({ data, assignments, roleId, onEdit }: { data: AccessOverview['permissions']; assignments: AccessOverview['rolePermissions']; roleId: string; onEdit?: (permission: AccessOverview['permissions'][number]) => void }) {
  const { t: translate } = useLanguage()
  const map = new Map(assignments.filter(item => item.roleId === roleId).map(item => [item.permissionId, item]))
  return <TableContainer component={Paper} variant="outlined"><Table><DataTableHead columns={[{ label: translate("Permiso") }, { label: translate("Leer") }, { label: translate("Escribir") }, { label: translate("Eliminar") }, ...(onEdit ? [{ label: translate("Acciones"), align: 'right' as const }] : [])]} /><TableBody>{data.length ? data.map(item => { const permission = map.get(item.id); return <TableRow key={item.id}><TableCell><Typography fontWeight={600}>{moduleLabel(item.module, translate)}</Typography><Typography variant="body2" color="text.secondary">{translate(item.description || item.code)}</Typography></TableCell><TableCell>{permission && !permission.deletedAt && permission.canRead ? translate("Sí") : '—'}</TableCell><TableCell>{permission && !permission.deletedAt && permission.canWrite ? translate("Sí") : '—'}</TableCell><TableCell>{permission && !permission.deletedAt && permission.canDelete ? translate("Sí") : '—'}</TableCell>{onEdit && <TableCell align="right"><Button size="small" onClick={() => onEdit(item)}>{translate("Configurar")}</Button></TableCell>}</TableRow> }) : <Empty text={translate("No hay permisos configurados.")} columns={onEdit ? 5 : 4} />}</TableBody></Table></TableContainer>
}
export function MenuTable({ data }: { data: AccessOverview['menus'] }) {
  const { t: translate } = useLanguage()
  return <TableContainer component={Paper} variant="outlined"><Table><DataTableHead columns={[{ label: translate('Menú') }, { label: translate('Ruta') }, { label: translate("Estado") }]} /><TableBody>{data.length ? data.map(item => <TableRow key={item.id}><TableCell>{item.label}</TableCell><TableCell>{item.route || '—'}</TableCell><TableCell><StatusBadge active={item.active} /></TableCell></TableRow>) : <Empty text={translate("No hay menús configurados.")} />}</TableBody></Table></TableContainer>
}
