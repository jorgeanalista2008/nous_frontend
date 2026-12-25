import Head from 'next/head'
import type { GetServerSideProps } from 'next'
import { useRouter } from 'next/router'
import { useState, type FormEvent } from 'react'
import { Alert, Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, Stack, Switch, FormControlLabel, TextField, Typography } from '@mui/material'
import { WorkspaceLayout } from '@/components/templates/WorkspaceLayout'
import { AccessTableHeader } from '@/components/molecules/AccessTableHeader'
import { SectionHeading } from '@/components/molecules/SectionHeading'
import { CompanyProfileDialog } from '@/components/organisms/CompanyProfileDialog'
import { FactorySettingsDialog } from '@/components/organisms/FactorySettingsDialog'
import { CompanyTable } from '@/components/organisms/CompanyTable'
import { cookieName, currentUser, type SessionUser } from '@/lib/auth'
import { getCompanies, type Company } from '@/lib/platform'

type Props = { user: SessionUser | null; companies: Company[]; error?: string; forbidden?: boolean }
export const getServerSideProps: GetServerSideProps<Props> = async ({ req, res }) => {
  res.setHeader('Cache-Control', 'no-store')
  const token = req.cookies[cookieName]
  if (!token) return { redirect: { destination: '/login', permanent: false } }
  try {
    const user = await currentUser(token)
    if (!user) return { redirect: { destination: '/login', permanent: false } }
    const result = await getCompanies(token)
    if (result.status === 403) { res.statusCode = 403; return { props: { user, companies: [], forbidden: true } } }
    if (result.status === 401) return { redirect: { destination: '/login', permanent: false } }
    return { props: { user, companies: result.companies } }
  } catch { res.statusCode = 503; return { props: { user: null, companies: [], error: 'No se pudo consultar la plataforma. Inténtalo de nuevo.' } } }
}

type Administrator = { id: string; email: string; fullName: string; active: boolean; lastLogin: string | null }
type Form = { name: string; address: string; admin_name: string; admin_email: string; admin_password: string }
const empty: Form = { name: '', address: '', admin_name: '', admin_email: '', admin_password: '' }
export default function Companies({ user, companies, error, forbidden }: Props) {
  const router = useRouter()
  const [search, setSearch] = useState('')
  const term = search.trim().toLocaleLowerCase()
  const filteredCompanies = companies.filter(company => `${company.name} ${company.address || ''}`.toLocaleLowerCase().includes(term))
  const [open, setOpen] = useState(false)
  const [editing, setEditing] = useState<Company | null>(null)
  const [deleting, setDeleting] = useState<Company | null>(null)
  const [confirmation, setConfirmation] = useState('')
  const [statusTarget, setStatusTarget] = useState<Company | null>(null)
  const [form, setForm] = useState<Form>(empty)
  const [problem, setProblem] = useState('')
  const [notice, setNotice] = useState('')
  const [busy, setBusy] = useState(false)
  const [profileCompany, setProfileCompany] = useState<Company | null>(null)
  const [factoryCompany, setFactoryCompany] = useState<Company | null>(null)
  const [adminCompany, setAdminCompany] = useState<Company | null>(null)
  const [admins, setAdmins] = useState<Administrator[]>([])
  const [adminLoading, setAdminLoading] = useState(false)
  const [adminError, setAdminError] = useState('')
  const [editingAdmin, setEditingAdmin] = useState<Administrator | null>(null)
  const [adminFormOpen, setAdminFormOpen] = useState(false)
  const [adminForm, setAdminForm] = useState({ full_name: '', email: '', password: '', active: true })
  const update = (field: keyof Form, value: string) => setForm(current => ({ ...current, [field]: value }))
  function beginCreate() { setEditing(null); setForm(empty); setProblem(''); setOpen(true) }
  function beginEdit(company: Company) { setEditing(company); setForm({ ...empty, name: company.name, address: company.address || '' }); setProblem(''); setOpen(true) }
  async function viewAdministrators(company: Company) {
    setAdminCompany(company); setAdmins([]); setAdminError(''); setAdminLoading(true)
    try {
      const response = await fetch(`/api/platform/administrators?id=${encodeURIComponent(company.id)}`)
      const data = await response.json()
      if (!response.ok || !Array.isArray(data.data)) throw new Error(typeof data.message === 'string' ? data.message : 'No se pudieron consultar los administradores.')
      setAdmins(data.data)
    } catch (error) { setAdminError(error instanceof Error ? error.message : 'No se pudieron consultar los administradores.') }
    finally { setAdminLoading(false) }
  }
  function beginAdmin(admin?: Administrator) {
    setEditingAdmin(admin || null); setAdminForm({ full_name: admin?.fullName || '', email: admin?.email || '', password: '', active: admin?.active ?? true }); setAdminError(''); setAdminFormOpen(true)
  }
  async function saveAdmin(event: FormEvent) {
    event.preventDefault()
    if (!adminCompany) return
    if (!adminForm.full_name.trim() || (!editingAdmin && !adminForm.email.trim()) || ((!editingAdmin || adminForm.password) && adminForm.password.length < 12)) { setAdminError('Completa los datos y usa una contraseña de al menos 12 caracteres.'); return }
    setBusy(true); setAdminError('')
    try {
      const url = `/api/platform/administrators?id=${encodeURIComponent(adminCompany.id)}${editingAdmin ? `&userId=${encodeURIComponent(editingAdmin.id)}` : ''}`
      const payload = editingAdmin ? { full_name: adminForm.full_name.trim(), active: adminForm.active, ...(adminForm.password ? { password: adminForm.password } : {}) } : { full_name: adminForm.full_name.trim(), email: adminForm.email.trim(), password: adminForm.password }
      const response = await fetch(url, { method: editingAdmin ? 'PATCH' : 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
      const data = await response.json()
      if (!response.ok) { setAdminError(Array.isArray(data.message) ? data.message.join(' ') : data.message || 'No se pudo guardar el administrador.'); return }
      setAdminFormOpen(false); setAdminForm({ full_name: '', email: '', password: '', active: true })
      if (editingAdmin?.id === user?.id && adminForm.password) { await router.replace('/login'); return }
      await viewAdministrators(adminCompany)
    } catch { setAdminError('No se pudo conectar con el servidor.') } finally { setBusy(false) }
  }
  async function action(method: 'POST' | 'PATCH' | 'DELETE', payload?: object, id?: string, changeStatus = false) {
    setBusy(true); setProblem('')
    try {
      const response = await fetch(`/api/platform/companies${id ? `?id=${encodeURIComponent(id)}${changeStatus ? '&status=1' : ''}` : ''}`, { method, headers: { 'Content-Type': 'application/json' }, ...(payload ? { body: JSON.stringify(payload) } : {}) })
      const result = await response.json()
      if (!response.ok) { setProblem(Array.isArray(result.message) ? result.message.join(' ') : result.message || 'No se pudo guardar.'); return false }
      setOpen(false); setDeleting(null); setStatusTarget(null); setConfirmation(''); setForm(empty)
      setNotice(changeStatus ? 'Estado de empresa actualizado.' : method === 'DELETE' ? 'Empresa eliminada.' : editing ? 'Empresa actualizada.' : 'Empresa y administrador creados.')
      await router.replace(router.asPath)
      return true
    } catch { setProblem('No se pudo conectar con el servidor. Inténtalo de nuevo.'); return false }
    finally { setBusy(false) }
  }
  async function submit(event: FormEvent) {
    event.preventDefault()
    if (!form.name.trim()) { setProblem('Escribe el nombre de la empresa.'); return }
    if (!editing && (!form.admin_name.trim() || !form.admin_email.trim() || form.admin_password.length < 12)) { setProblem('Completa los datos del administrador y usa una contraseña de al menos 12 caracteres.'); return }
    const company = { name: form.name.trim(), address: form.address.trim() }
    await action(editing ? 'PATCH' : 'POST', editing ? company : { ...company, admin_name: form.admin_name.trim(), admin_email: form.admin_email.trim(), admin_password: form.admin_password }, editing?.id)
  }
  return <><Head><title>Empresas | Nous</title></Head><WorkspaceLayout user={user} menus={user?.menus} platformAdmin={!forbidden && !!user} currentPage="/platform/companies" title="Empresas">
    {error ? <Alert severity="error">{error}</Alert> : forbidden ? <Alert severity="error">No tienes acceso a la administración de plataforma.</Alert> : <>
      <SectionHeading eyebrow="ADMINISTRACIÓN DE PLATAFORMA" title="Empresas" description="Administra las empresas y crea su primer administrador." action={<Button variant="contained" onClick={beginCreate}>Crear empresa</Button>} />
      {notice && <Alert severity="success" onClose={() => setNotice('')} sx={{ mt: 3 }}>{notice}</Alert>}
      <AccessTableHeader value={search} onFilter={setSearch} label="Buscar empresa por nombre o dirección" />
      <CompanyTable companies={filteredCompanies} emptyMessage={term ? "No se encontraron empresas para esta búsqueda." : "No hay empresas registradas."} currentTenantId={user?.tenant_id} onProfile={setProfileCompany} onFactory={setFactoryCompany} onAdministrators={viewAdministrators} onEdit={beginEdit} onStatus={company => { setProblem(''); setStatusTarget(company) }} onDelete={company => { setProblem(''); setConfirmation(''); setDeleting(company) }} />
      {profileCompany && <CompanyProfileDialog company={profileCompany} onClose={() => setProfileCompany(null)} onChanged={() => { void router.replace(router.asPath) }} />}
      <FactorySettingsDialog company={factoryCompany} onClose={() => setFactoryCompany(null)} />
      <Dialog open={!!adminCompany && !adminFormOpen} onClose={() => setAdminCompany(null)} fullWidth maxWidth="sm"><DialogTitle>Administradores · {adminCompany?.name}</DialogTitle><DialogContent>{adminLoading ? <Typography>Consultando administradores…</Typography> : adminError ? <Alert severity="error">{adminError}</Alert> : admins.length ? <Stack spacing={2}>{admins.map(admin => <Box key={admin.id} sx={{ display: "flex", justifyContent: "space-between", gap: 1 }}><Box><Typography fontWeight={600}>{admin.fullName}</Typography><Typography variant="body2" color="text.secondary">{admin.email} · {admin.active ? "Activo" : "Inactivo"}</Typography></Box><Button size="small" onClick={() => beginAdmin(admin)}>Editar</Button></Box>)}</Stack> : <Typography color="text.secondary">No hay administradores asignados.</Typography>}</DialogContent><DialogActions><Button onClick={() => setAdminCompany(null)}>Cerrar</Button><Button variant="contained" onClick={() => beginAdmin()}>Añadir administrador</Button></DialogActions></Dialog>
      <Dialog open={adminFormOpen} onClose={() => !busy && setAdminFormOpen(false)} fullWidth maxWidth="sm"><Box component="form" onSubmit={saveAdmin}><DialogTitle>{editingAdmin ? "Editar administrador" : "Añadir administrador"}</DialogTitle><DialogContent><Stack spacing={2.5} sx={{ pt: 1 }}>{adminError && <Alert severity="error">{adminError}</Alert>}<TextField required label="Nombre completo" value={adminForm.full_name} onChange={e => setAdminForm({ ...adminForm, full_name: e.target.value })} inputProps={{ maxLength: 200 }} /><TextField required label="Correo" type="email" disabled={!!editingAdmin} value={adminForm.email} onChange={e => setAdminForm({ ...adminForm, email: e.target.value })} /><TextField label={editingAdmin ? "Nueva contraseña (opcional)" : "Contraseña inicial"} type="password" required={!editingAdmin} value={adminForm.password} onChange={e => setAdminForm({ ...adminForm, password: e.target.value })} helperText="Mínimo 12 caracteres." inputProps={{ maxLength: 72 }} />{editingAdmin && <FormControlLabel control={<Switch checked={adminForm.active} onChange={e => setAdminForm({ ...adminForm, active: e.target.checked })} disabled={editingAdmin.id === user?.id} />} label="Administrador activo" />}</Stack></DialogContent><DialogActions><Button onClick={() => setAdminFormOpen(false)} disabled={busy}>Cancelar</Button><Button type="submit" variant="contained" disabled={busy}>{busy ? "Guardando…" : "Guardar"}</Button></DialogActions></Box></Dialog>
      <Dialog open={open} onClose={() => !busy && setOpen(false)} fullWidth maxWidth="sm"><Box component="form" onSubmit={submit}><DialogTitle>{editing ? 'Editar empresa' : 'Crear empresa'}</DialogTitle><DialogContent><Stack spacing={2.5} sx={{ pt: 1 }}>
        {problem && <Alert severity="error">{problem}</Alert>}<TextField label="Nombre de la empresa" required fullWidth value={form.name} onChange={e => update('name', e.target.value)} inputProps={{ maxLength: 200 }} /><TextField label="Dirección" fullWidth value={form.address} onChange={e => update('address', e.target.value)} inputProps={{ maxLength: 500 }} />
        {!editing && <><Typography variant="subtitle1" fontWeight={700}>Administrador inicial</Typography><TextField label="Nombre completo" required fullWidth value={form.admin_name} onChange={e => update('admin_name', e.target.value)} inputProps={{ maxLength: 200 }} /><TextField label="Correo" type="email" required fullWidth value={form.admin_email} onChange={e => update('admin_email', e.target.value)} /><TextField label="Contraseña inicial" type="password" required fullWidth value={form.admin_password} onChange={e => update('admin_password', e.target.value)} helperText="Mínimo 12 caracteres." inputProps={{ minLength: 12, maxLength: 72 }} /></>}
      </Stack></DialogContent><DialogActions><Button onClick={() => setOpen(false)} disabled={busy}>Cancelar</Button><Button type="submit" variant="contained" disabled={busy}>{busy ? 'Guardando…' : editing ? 'Guardar cambios' : 'Crear empresa'}</Button></DialogActions></Box></Dialog>
      <Dialog open={!!statusTarget} onClose={() => !busy && setStatusTarget(null)} fullWidth maxWidth="xs"><DialogTitle>{statusTarget?.active ? "Suspender empresa" : "Activar empresa"}</DialogTitle><DialogContent><Typography variant="body2">{statusTarget?.active ? "Los usuarios no podrán iniciar sesión mientras la empresa esté suspendida." : "La empresa volverá a estar disponible."}</Typography>{problem && <Alert severity="error" sx={{ mt: 2 }}>{problem}</Alert>}</DialogContent><DialogActions><Button onClick={() => setStatusTarget(null)} disabled={busy}>Cancelar</Button><Button variant="contained" disabled={busy} onClick={() => statusTarget && action("PATCH", { active: !statusTarget.active }, statusTarget.id, true)}>{statusTarget?.active ? "Suspender" : "Activar"}</Button></DialogActions></Dialog>
      <Dialog open={!!deleting} onClose={() => !busy && setDeleting(null)} fullWidth maxWidth="xs"><DialogTitle>Eliminar empresa</DialogTitle><DialogContent><Typography variant="body2" sx={{ mb: 2 }}>La empresa dejará de estar disponible. Para confirmar, escribe su nombre: <strong>{deleting?.name}</strong></Typography>{problem && <Alert severity="error" sx={{ mb: 2 }}>{problem}</Alert>}<TextField label="Nombre de la empresa" fullWidth value={confirmation} onChange={e => setConfirmation(e.target.value)} /></DialogContent><DialogActions><Button onClick={() => setDeleting(null)} disabled={busy}>Cancelar</Button><Button color="error" variant="contained" disabled={busy || confirmation !== deleting?.name} onClick={() => deleting && action('DELETE', undefined, deleting.id)}>Eliminar empresa</Button></DialogActions></Dialog>
    </>}
  </WorkspaceLayout></>
}
