import { moduleLabel } from '@/i18n/modules'
import { useLanguage } from '@/i18n/LanguageContext'
import { useState, type FormEvent } from 'react'
import { Alert, Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, FormControlLabel, Radio, RadioGroup, Stack, Switch, Typography } from '@mui/material'
import { PermissionActions } from '@/components/molecules/PermissionActions'
import type { UserAccess } from '@/lib/access'
type Permission = UserAccess['permissions'][number]
type Props = { companyId: string; user: UserAccess['user']; permission: Permission; onClose: () => void; onSaved: () => void; onRefresh: () => void }
export function UserPermissionDialog({ companyId, user, permission, onClose, onSaved, onRefresh }: Props) {
  const { t: translate } = useLanguage()
  const [mode, setMode] = useState<'inherit' | 'custom'>(permission.has_override ? 'custom' : 'inherit')
  const [canRead, setRead] = useState(permission.has_override ? permission.user_can_read : permission.role_can_read)
  const [canWrite, setWrite] = useState(permission.has_override ? permission.user_can_write : permission.role_can_write)
  const [canDelete, setDelete] = useState(permission.has_override ? permission.user_can_delete : permission.role_can_delete)
  const [busy, setBusy] = useState(false); const [error, setError] = useState(''); const [stale, setStale] = useState(false)
  async function submit(event: FormEvent) {
    event.preventDefault(); setError(''); setStale(false)
    const write = mode === 'inherit' ? permission.role_can_write : canWrite
    const remove = mode === 'inherit' ? permission.role_can_delete : canDelete
    if (permission.protectedWrite && (write || remove)) { setError('La escritura y eliminación en este módulo requieren controles adicionales.'); return }
    setBusy(true)
    try {
      const url = '/api/platform/user-permissions?id=' + encodeURIComponent(companyId) + '&userId=' + encodeURIComponent(user.id) + '&permissionId=' + encodeURIComponent(permission.permission_id)
      const response = await fetch(url, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ mode, ...(mode === 'custom' ? { canRead, canWrite, canDelete } : {}), expectedRoleId: user.role.id, expectedRoleCanRead: permission.role_can_read, expectedRoleCanWrite: permission.role_can_write, expectedRoleCanDelete: permission.role_can_delete, expectedHasOverride: permission.has_override, expectedUserCanRead: permission.user_can_read, expectedUserCanWrite: permission.user_can_write, expectedUserCanDelete: permission.user_can_delete }) })
      const body = await response.json(); if (!response.ok) { setStale(response.status === 409); throw new Error(Array.isArray(body.message) ? body.message.join(' ') : body.message || 'No se pudo guardar el permiso.') }
      onSaved()
    } catch (err) { setError(err instanceof Error ? err.message : 'No se pudo conectar con el servidor.') } finally { setBusy(false) }
  }
  return <Dialog open onClose={() => !busy && onClose()} fullWidth maxWidth="sm" aria-labelledby="edit-user-permission-title"><Box component="form" onSubmit={submit}><DialogTitle id="edit-user-permission-title">{translate("Configurar permiso individual")}</DialogTitle><DialogContent><Stack spacing={2} sx={{ pt: 1 }}>
    <Typography variant="body2" color="text.secondary">{user.fullName}{" " + translate("· Rol:") + " "}{user.role.name}</Typography><Typography fontWeight={600}>{moduleLabel(permission.module, translate)} · {permission.code}</Typography><Typography variant="body2" color="text.secondary">{translate(permission.description || "Sin descripción")}</Typography>
    <Typography variant="body2">{translate("Permiso del rol:")}</Typography><PermissionActions read={permission.role_can_read} write={permission.role_can_write} remove={permission.role_can_delete} />
    <RadioGroup value={mode} onChange={event => setMode(event.target.value as 'inherit' | 'custom')} aria-label={translate("Origen del permiso")}><FormControlLabel value="inherit" control={<Radio />} label={translate("Heredar del rol")} disabled={busy} /><FormControlLabel value="custom" control={<Radio />} label={translate("Personalizar para este usuario")} disabled={busy} /></RadioGroup>
    {mode === 'custom' && <><Typography variant="body2" color="text.secondary">{translate("Desactivar las tres opciones niega este permiso de forma individual; no elimina otras concesiones del mismo módulo.")}</Typography><FormControlLabel control={<Switch checked={canRead} onChange={event => setRead(event.target.checked)} disabled={busy} />} label={translate("Leer")} /><FormControlLabel control={<Switch checked={canWrite} onChange={event => setWrite(event.target.checked)} disabled={busy || (permission.protectedWrite && !canWrite)} />} label={translate("Escribir")} /><FormControlLabel control={<Switch checked={canDelete} onChange={event => setDelete(event.target.checked)} disabled={busy || (permission.protectedWrite && !canDelete)} />} label={translate("Eliminar")} /></>}
    <Alert severity="info">{translate("Los permisos del mismo módulo se combinan. Escribir incluye leer; eliminar incluye escribir y leer.")}</Alert>
    {permission.protectedWrite && <Alert severity="warning">{translate("La escritura y eliminación en usuarios, roles, permisos, menús y seguridad requieren controles adicionales. Puedes retirar esas acciones.")}</Alert>}
    {error && <Alert severity="error" action={stale ? <Button color="inherit" size="small" onClick={onRefresh}>{translate("Actualizar")}</Button> : undefined}>{translate(error)}</Alert>}
  </Stack></DialogContent><DialogActions><Button onClick={onClose} disabled={busy}>{translate("Cancelar")}</Button><Button type="submit" variant="contained" disabled={busy || stale}>{busy ? translate("Guardando…") : translate("Guardar permiso")}</Button></DialogActions></Box></Dialog>
}
