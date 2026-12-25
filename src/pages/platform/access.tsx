import { useLanguage } from '@/i18n/LanguageContext'
import Head from 'next/head'
import type { GetServerSideProps } from 'next'
import { useRouter } from 'next/router'
import { useState } from 'react'
import { Alert, Box, Button, MenuItem, Tab, Tabs, TextField, Typography } from '@mui/material'
import { UserAccessDialog } from '@/components/organisms/UserAccessDialog'
import { CompanyUserDrawer } from '@/components/organisms/CompanyUserDrawer'
import { RolePermissionDialog } from '@/components/organisms/RolePermissionDialog'
import { RoleFormDialog } from '@/components/organisms/RoleFormDialog'
import { WorkspaceLayout } from '@/components/templates/WorkspaceLayout'
import { AccessTableHeader } from '@/components/molecules/AccessTableHeader'
import { SectionHeading } from '@/components/molecules/SectionHeading'
import { MenuTable, PermissionTable, RoleCards, UserTable, type AccessOverview } from '@/components/organisms/AccessTables'
import { backendUrl, cookieName, currentUser, type SessionUser } from '@/lib/auth'
import { getCompanies, type Company } from '@/lib/platform'

type Props = { user: SessionUser | null; companies: Company[]; selected: string; overview: AccessOverview | null; error?: string; forbidden?: boolean }
export const getServerSideProps: GetServerSideProps<Props> = async ({ req, res, query }) => {
  res.setHeader('Cache-Control', 'no-store')
  const token = req.cookies[cookieName]
  if (!token) return { redirect: { destination: '/login', permanent: false } }
  try {
    const user = await currentUser(token)
    if (!user) return { redirect: { destination: '/login', permanent: false } }
    const platform = await getCompanies(token)
    if (platform.status === 401) return { redirect: { destination: '/login', permanent: false } }
    if (platform.status !== 200) { res.statusCode = 403; return { props: { user, companies: [], selected: '', overview: null, forbidden: true } } }
    const requested = typeof query.company === 'string' ? query.company : ''
    const selected = platform.companies.some(item => item.id === requested) ? requested : ''
    if (!selected) return { props: { user, companies: platform.companies, selected: '', overview: null } }
    const response = await fetch(backendUrl(`/tenant/${selected}/access-overview`), { headers: { Authorization: `Bearer ${token}` }, cache: 'no-store' })
    if (!response.ok) return { props: { user, companies: platform.companies, selected, overview: null, error: 'No se pudo consultar el acceso de esta empresa.' } }
    const body = await response.json()
    return { props: { user, companies: platform.companies, selected, overview: body.data } }
  } catch { res.statusCode = 503; return { props: { user: null, companies: [], selected: '', overview: null, error: 'No se pudo conectar con el servidor.' } } }
}
export default function Access({ user, companies, selected, overview, error, forbidden }: Props) {
  const { t: translate } = useLanguage()
  const router = useRouter(); const [viewingUser, setViewingUser] = useState<AccessOverview['users'][number] | null>(null); const [creatingUser, setCreatingUser] = useState(false); const [editingUser, setEditingUser] = useState<AccessOverview['users'][number] | null>(null); const [tab, setTab] = useState(0); const [roleId, setRoleId] = useState(''); const [search, setSearch] = useState(''); const [creatingRole, setCreatingRole] = useState(false); const [editingRole, setEditingRole] = useState<AccessOverview['roles'][number] | null>(null); const [editingPermission, setEditingPermission] = useState<AccessOverview['permissions'][number] | null>(null); const [notice, setNotice] = useState('')
  const term = search.trim().toLocaleLowerCase()
  const role = overview?.roles.some(item => item.id === roleId) ? roleId : overview?.roles[0]?.id || ''
  const selectedRole = overview?.roles.find(item => item.id === role)
  return <><Head><title>{translate("Accesos | Nous")}</title></Head><WorkspaceLayout user={user} menus={user?.menus} platformAdmin={!forbidden && !!user} currentPage="/platform/access" title={translate("Accesos")}>
    {forbidden ? <Alert severity="error">{translate("No tienes acceso a la administración de plataforma.")}</Alert> : <>
      <SectionHeading eyebrow={translate("ADMINISTRACIÓN DE PLATAFORMA")} title={translate("Usuarios y accesos")} description={translate("Consulta los usuarios, roles, permisos y menús de cada empresa.")} />
      <TextField select label={translate("Empresa")} value={selected} onChange={event => { setRoleId(''); setViewingUser(null); setNotice(''); void router.push(event.target.value ? `/platform/access?company=${encodeURIComponent(event.target.value)}` : '/platform/access') }} sx={{ mt: 4, mb: 3, width: { xs: '100%', sm: 360 } }}><MenuItem value="">{translate("Selecciona una empresa")}</MenuItem>{companies.map(company => <MenuItem key={company.id} value={company.id}>{company.name}</MenuItem>)}</TextField>
      {error && <Alert severity="error" sx={{ mb: 2 }}>{translate(error)}</Alert>}
      {!selected && <Typography color="text.secondary">{translate("Selecciona una empresa para consultar su configuración.")}</Typography>}
      {overview && <><Alert severity="info" sx={{ mb: 3 }}>{translate("Puedes administrar usuarios y roles propios y configurar sus permisos. Los administradores y roles protegidos se gestionan desde Empresas.")}</Alert><Tabs value={tab} onChange={(_event, value: number) => { setTab(value); setSearch('') }} variant="scrollable" scrollButtons="auto" sx={{ mb: 3 }} aria-label={translate("Secciones de acceso")}><Tab label={translate("Usuarios")} /><Tab label={translate("Roles")} /><Tab label={translate("Permisos por rol")} /><Tab label={translate("Menús")} /></Tabs>{notice && <Alert severity="success" onClose={() => setNotice('')} sx={{ mb: 2 }}>{translate(notice)}</Alert>}{tab === 0 && <Button variant="contained" onClick={() => { setEditingUser(null); setCreatingUser(true) }} sx={{ mb: 2 }}>{translate("Añadir usuario")}</Button>}{viewingUser && <UserAccessDialog key={`${selected}:${viewingUser.id}`} companyId={selected} userId={viewingUser.id} onClose={() => setViewingUser(null)} />}{(creatingUser || editingUser) && <CompanyUserDrawer key={editingUser?.id || selected} companyId={selected} companyName={companies.find(company => company.id === selected)?.name || ''} user={editingUser} roles={overview.roles} onClose={() => { setCreatingUser(false); setEditingUser(null) }} onSaved={() => { setNotice(editingUser ? "Usuario actualizado correctamente." : "Usuario creado correctamente."); setCreatingUser(false); setEditingUser(null); setSearch(''); void router.replace(router.asPath) }} />}{tab === 1 && <Button variant="contained" onClick={() => { setEditingRole(null); setCreatingRole(true) }} sx={{ mb: 2 }}>{translate("Crear rol")}</Button>}{(creatingRole || editingRole) && <RoleFormDialog key={editingRole?.id || selected} companyId={selected} companyName={companies.find(company => company.id === selected)?.name || ''} role={editingRole} onClose={() => { setCreatingRole(false); setEditingRole(null) }} onSaved={() => { setNotice(editingRole ? "Rol actualizado correctamente." : "Rol creado correctamente."); setCreatingRole(false); setEditingRole(null); setSearch(''); void router.replace(router.asPath) }} />}<AccessTableHeader value={search} onFilter={setSearch} label={[translate("Buscar usuario"), translate("Buscar rol"), translate("Buscar permiso"), translate("Buscar menú")][tab]} /><Box>{tab === 0 && <UserTable roles={overview.roles} onEdit={setEditingUser} onViewAccess={setViewingUser} data={overview.users.filter(item => `${item.fullName} ${item.email} ${item.role.name}`.toLocaleLowerCase().includes(term))} />}{tab === 1 && <><RoleCards data={overview.roles.filter(item => `${item.name} ${item.description || ""}`.toLocaleLowerCase().includes(term))} users={overview.users} onEdit={setEditingRole} /><Typography variant="h6" sx={{ mt: 4, mb: 2 }}>{translate("Usuarios y sus roles")}</Typography><UserTable roles={overview.roles} onEdit={setEditingUser} onViewAccess={setViewingUser} data={overview.users.filter(user => overview.roles.some(item => item.id === user.role.id && `${item.name} ${item.description || ""}`.toLocaleLowerCase().includes(term)))} /></>}{tab === 2 && <><Alert severity="info" sx={{ mb: 2 }}>{translate("La tabla muestra asignaciones del rol. Los permisos del mismo módulo se combinan y los ajustes individuales pueden modificar el acceso. Escribir incluye leer; eliminar incluye escribir y leer.")}</Alert><TextField select label={translate("Rol")} value={role} onChange={event => setRoleId(event.target.value)} sx={{ mb: 2, width: { xs: '100%', sm: 300 } }}>{overview.roles.map(item => <MenuItem key={item.id} value={item.id}>{item.name}</MenuItem>)}</TextField>{selectedRole && (selectedRole.isSystem || selectedRole.level >= 80) && <Alert severity="warning" sx={{ mb: 2 }}>{translate("Este rol está protegido y sus permisos no se editan aquí. Los roles privilegiados pueden tener acceso adicional en el backend.")}</Alert>}{role ? <PermissionTable data={overview.permissions.filter(item => `${item.module} ${item.code} ${item.description || ""}`.toLocaleLowerCase().includes(term))} assignments={overview.rolePermissions} roleId={role} onEdit={selectedRole && !selectedRole.isSystem && selectedRole.level < 80 ? setEditingPermission : undefined} /> : <Typography color="text.secondary">{translate("No hay roles configurados.")}</Typography>}</>}{editingPermission && selectedRole && <RolePermissionDialog key={`${selectedRole.id}:${editingPermission.id}`} companyId={selected} companyName={companies.find(company => company.id === selected)?.name || ''} role={selectedRole} permission={editingPermission} assignment={overview.rolePermissions.find(item => item.roleId === selectedRole.id && item.permissionId === editingPermission.id)} version={overview.rolePermissionVersions.find(item => item.roleId === selectedRole.id && item.permissionId === editingPermission.id)} onClose={() => setEditingPermission(null)} onSaved={() => { setEditingPermission(null); setNotice("Permiso actualizado."); void router.replace(router.asPath) }} />}{tab === 3 && <MenuTable data={overview.menus.filter(item => `${item.label} ${item.route || ""}`.toLocaleLowerCase().includes(term))} />}</Box></>}
    </>}
  </WorkspaceLayout></>
}
