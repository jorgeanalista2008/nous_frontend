import { useLanguage } from '@/i18n/LanguageContext'
import { useState, type FormEvent } from 'react'
import { Alert, Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, Stack, TextField, Typography } from '@mui/material'
import type { AccessOverview } from '@/lib/access'
type Role = AccessOverview['roles'][number]
type Props = { companyId: string; companyName: string; role: Role | null; onClose: () => void; onSaved: () => void }
export function RoleFormDialog({ companyId, companyName, role, onClose, onSaved }: Props) {
  const { t: translate } = useLanguage()
  const [name, setName] = useState(role?.name || ''); const [description, setDescription] = useState(role?.description || '')
  const [busy, setBusy] = useState(false); const [error, setError] = useState('')
  async function submit(event: FormEvent) {
    event.preventDefault(); if (!name.trim()) { setError('Escribe el nombre del rol.'); return }
    setBusy(true); setError('')
    try {
      const response = await fetch(`/api/platform/roles?id=${encodeURIComponent(companyId)}${role ? `&roleId=${encodeURIComponent(role.id)}` : ''}`, { method: role ? 'PATCH' : 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name: name.trim(), description: description.trim(), ...(role ? { expectedUpdatedAt: role.updatedAt } : {}) }) })
      const data = await response.json()
      if (!response.ok) { setError(Array.isArray(data.message) ? data.message.join(' ') : data.message || 'No se pudo guardar el rol.'); return }
      onSaved()
    } catch { setError('No se pudo conectar con el servidor.') } finally { setBusy(false) }
  }
  return <Dialog open onClose={() => !busy && onClose()} fullWidth maxWidth="sm"><Box component="form" onSubmit={submit}><DialogTitle>{role ? translate("Editar rol") : translate("Crear rol")}</DialogTitle><DialogContent><Stack spacing={2.5} sx={{ pt: 1 }}><Typography variant="body2" color="text.secondary">{"" + translate("Empresa:") + " "}{companyName}. {role ? translate("Los usuarios y permisos asignados se conservan.") : translate("El rol se crea sin permisos asignados.")}</Typography>{role && <Alert severity="info">{translate("Cambiar el nombre puede modificar el acceso a funciones que dependen del nombre del rol.")}</Alert>}{error && <Alert severity="error">{translate(error)}</Alert>}<TextField label={translate("Nombre del rol")} required value={name} onChange={event => setName(event.target.value)} inputProps={{ maxLength: 100 }} /><TextField label={translate("Descripción (opcional)")} value={description} onChange={event => setDescription(event.target.value)} inputProps={{ maxLength: 500 }} multiline minRows={2} /></Stack></DialogContent><DialogActions><Button onClick={onClose} disabled={busy}>{translate("Cancelar")}</Button><Button type="submit" variant="contained" disabled={busy}>{busy ? translate("Guardando…") : translate("Guardar rol")}</Button></DialogActions></Box></Dialog>
}
