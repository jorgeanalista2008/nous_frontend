import Head from 'next/head'
import type { GetServerSideProps } from 'next'
import { useRouter } from 'next/router'
import { useState } from 'react'
import { Alert, Box, Button, MenuItem, Tab, Tabs, TextField, Typography } from '@mui/material'
import { CreateRoleDialog } from '@/components/organisms/CreateRoleDialog'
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
  const router = useRouter(); const [tab, setTab] = useState(0); const [roleId, setRoleId] = useState(''); const [search, setSearch] = useState(''); const [creatingRole, setCreatingRole] = useState(false); const [notice, setNotice] = useState('')
  const term = search.trim().toLocaleLowerCase()
  const role = overview?.roles.some(item => item.id === roleId) ? roleId : overview?.roles[0]?.id || ''
  return <><Head><title>Accesos | Nous</title></Head><WorkspaceLayout user={user} menus={user?.menus} platformAdmin={!forbidden && !!user} currentPage="/platform/access" title="Accesos">
    {forbidden ? <Alert severity="error">No tienes acceso a la administración de plataforma.</Alert> : <>
      <SectionHeading eyebrow="ADMINISTRACIÓN DE PLATAFORMA" title="Usuarios y accesos" description="Consulta los usuarios, roles, permisos y menús de cada empresa." />
      <TextField select label="Empresa" value={selected} onChange={event => { setRoleId(''); setNotice(''); void router.push(event.target.value ? `/platform/access?company=${encodeURIComponent(event.target.value)}` : '/platform/access') }} sx={{ mt: 4, mb: 3, width: { xs: '100%', sm: 360 } }}><MenuItem value="">Selecciona una empresa</MenuItem>{companies.map(company => <MenuItem key={company.id} value={company.id}>{company.name}</MenuItem>)}</TextField>
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      {!selected && <Typography color="text.secondary">Selecciona una empresa para consultar su configuración.</Typography>}
      {overview && <><Alert severity="info" sx={{ mb: 3 }}>Puedes crear roles propios. La edición de usuarios, roles existentes y permisos aún está en preparación.</Alert><Tabs value={tab} onChange={(_event, value: number) => { setTab(value); setSearch('') }} variant="scrollable" scrollButtons="auto" sx={{ mb: 3 }} aria-label="Secciones de acceso"><Tab label="Usuarios" /><Tab label="Roles" /><Tab label="Permisos por rol" /><Tab label="Menús" /></Tabs>{notice && <Alert severity="success" onClose={() => setNotice('')} sx={{ mb: 2 }}>{notice}</Alert>}{tab === 1 && <Button variant="contained" onClick={() => setCreatingRole(true)} sx={{ mb: 2 }}>Crear rol</Button>}<CreateRoleDialog key={selected} companyId={selected} companyName={companies.find(company => company.id === selected)?.name || ''} open={creatingRole} onClose={() => setCreatingRole(false)} onCreated={() => { setCreatingRole(false); setSearch(''); setNotice('Rol creado correctamente.'); void router.replace(router.asPath) }} /><AccessTableHeader value={search} onFilter={setSearch} label={["Buscar usuario", "Buscar rol", "Buscar permiso", "Buscar menú"][tab]} /><Box>{tab === 0 && <UserTable data={overview.users.filter(item => `${item.fullName} ${item.email} ${item.role.name}`.toLocaleLowerCase().includes(term))} />}{tab === 1 && <RoleCards data={overview.roles.filter(item => `${item.name} ${item.description || ""}`.toLocaleLowerCase().includes(term))} users={overview.users} />}{tab === 2 && <><TextField select label="Rol" value={role} onChange={event => setRoleId(event.target.value)} sx={{ mb: 2, width: { xs: '100%', sm: 300 } }}>{overview.roles.map(item => <MenuItem key={item.id} value={item.id}>{item.name}</MenuItem>)}</TextField>{role && (overview.roles.find(item => item.id === role)?.level ?? 0) >= 80 && <Alert severity="warning" sx={{ mb: 2 }}>Este rol tiene acceso privilegiado en el backend; la tabla muestra asignaciones registradas, no todas sus capacidades efectivas.</Alert>}{role ? <PermissionTable data={overview.permissions.filter(item => `${item.module} ${item.code} ${item.description || ""}`.toLocaleLowerCase().includes(term))} assignments={overview.rolePermissions} roleId={role} /> : <Typography color="text.secondary">No hay roles configurados.</Typography>}</>}{tab === 3 && <MenuTable data={overview.menus.filter(item => `${item.label} ${item.route || ""}`.toLocaleLowerCase().includes(term))} />}</Box></>}
    </>}
  </WorkspaceLayout></>
}
