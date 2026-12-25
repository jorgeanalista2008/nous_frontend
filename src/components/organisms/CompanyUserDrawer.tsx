import { useLanguage } from '@/i18n/LanguageContext'
import { useState, type FormEvent } from 'react'
import { Alert, Box, Button, Divider, Drawer, FormControlLabel, MenuItem, Stack, Switch, TextField, Typography } from '@mui/material'
import type { AccessOverview } from '@/lib/access'

type User = AccessOverview['users'][number]
type Props = { companyId: string; companyName: string; user: User | null; roles: AccessOverview['roles']; onClose: () => void; onSaved: () => void }
export function CompanyUserDrawer({ companyId, companyName, user, roles, onClose, onSaved }: Props) {
  const { t: translate } = useLanguage()
  const availableRoles = roles.filter(role => !role.isSystem && role.level < 80)
  const [form, setForm] = useState({ full_name: user?.fullName || '', email: user?.email || '', role_id: user?.role.id || availableRoles[0]?.id || '', active: user?.active ?? true, password: '' })
  const [busy, setBusy] = useState(false); const [error, setError] = useState('')
  async function submit(event: FormEvent) {
    event.preventDefault(); setError('')
    if (!form.full_name.trim() || !form.role_id || (!user && !form.email.trim()) || ((!user || form.password) && form.password.length < 12)) { setError('Completa los datos y usa una contraseña de al menos 12 caracteres.'); return }
    setBusy(true)
    try {
      const payload = user ? { full_name: form.full_name.trim(), role_id: form.role_id, active: form.active, expected_updated_at: user.updatedAt, ...(form.password ? { password: form.password } : {}) } : { full_name: form.full_name.trim(), email: form.email.trim(), role_id: form.role_id, password: form.password }
      const response = await fetch(`/api/platform/users?id=${encodeURIComponent(companyId)}${user ? `&userId=${encodeURIComponent(user.id)}` : ''}`, { method: user ? 'PATCH' : 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
      const body = await response.json(); if (!response.ok) throw new Error(Array.isArray(body.message) ? body.message.join(' ') : body.message || 'No se pudo guardar el usuario.')
      onSaved()
    } catch (err) { setError(err instanceof Error ? err.message : 'No se pudo conectar con el servidor.') } finally { setBusy(false) }
  }
  return <Drawer anchor="right" open onClose={() => !busy && onClose()} PaperProps={{ sx: { width: { xs: '100%', sm: 420 } } }}><Box component="form" onSubmit={submit} sx={{ p: 3, height: '100%', overflowY: 'auto' }}><Typography variant="h6">{user ? translate("Editar usuario") : translate("Añadir usuario")}</Typography><Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>{companyName}</Typography><Divider sx={{ my: 3 }} /><Stack spacing={2.5}>
    {error && <Alert severity="error">{translate(error)}</Alert>}{!availableRoles.length && <Alert severity="info">{translate("Crea primero un rol de empresa para asignarlo al usuario.")}</Alert>}
    <TextField label={translate("Nombre completo")} required value={form.full_name} onChange={e => setForm({ ...form, full_name: e.target.value })} inputProps={{ maxLength: 200 }} disabled={busy} />
    <TextField label={translate("Correo")} type="email" required value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} inputProps={{ maxLength: 255 }} disabled={busy || !!user} />
    <TextField select label={translate("Rol")} required value={form.role_id} onChange={e => setForm({ ...form, role_id: e.target.value })} disabled={busy || !availableRoles.length}>{availableRoles.map(role => <MenuItem key={role.id} value={role.id}>{role.name}</MenuItem>)}</TextField>
    <TextField label={user ? translate("Nueva contraseña (opcional)") : translate("Contraseña inicial")} type="password" required={!user} value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} helperText={translate("Mínimo 12 caracteres.")} inputProps={{ minLength: 12, maxLength: 72 }} disabled={busy} />
    {user && <FormControlLabel control={<Switch checked={form.active} onChange={e => setForm({ ...form, active: e.target.checked })} disabled={busy} />} label={translate("Usuario activo")} />}
    {user && <Typography variant="body2" color="text.secondary">{translate("Cambiar el rol, la contraseña o desactivar el usuario cierra sus sesiones activas.")}</Typography>}
    <Stack direction="row" spacing={2}><Button type="submit" variant="contained" disabled={busy || !availableRoles.length}>{busy ? translate("Guardando…") : translate("Guardar")}</Button><Button onClick={onClose} disabled={busy}>{translate("Cancelar")}</Button></Stack>
  </Stack></Box></Drawer>
}
