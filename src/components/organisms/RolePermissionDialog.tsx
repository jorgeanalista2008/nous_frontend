import { moduleLabel } from '@/i18n/modules'
import { useLanguage } from '@/i18n/LanguageContext'
import { useState, type FormEvent } from 'react'
import { Alert, Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, FormControlLabel, Stack, Switch, Typography } from '@mui/material'
import type { AccessOverview } from '@/lib/access'
type Role = AccessOverview['roles'][number]
type Permission = AccessOverview['permissions'][number]
type Assignment = AccessOverview['rolePermissions'][number]
type Version = AccessOverview['rolePermissionVersions'][number]
type Props = { companyId: string; companyName: string; role: Role; permission: Permission; assignment?: Assignment; version?: Version; onClose: () => void; onSaved: () => void }
export function RolePermissionDialog({ companyId, companyName, role, permission, assignment, version, onClose, onSaved }: Props) {
  const { t: translate } = useLanguage()
  const active = !!assignment && !assignment.deletedAt
  const protectedModule = permission.protectedWrite
  const [canRead, setRead] = useState(active && !!assignment?.canRead); const [canWrite, setWrite] = useState(active && !!assignment?.canWrite); const [canDelete, setDelete] = useState(active && !!assignment?.canDelete)
  const [busy, setBusy] = useState(false); const [error, setError] = useState('')
  async function submit(event: FormEvent) {
    event.preventDefault(); setError('')
    if (protectedModule && (canWrite || canDelete)) { setError('Desactiva escritura y eliminación para este módulo protegido.'); return }
    setBusy(true)
    try {
      const url = `/api/platform/role-permissions?id=${encodeURIComponent(companyId)}&roleId=${encodeURIComponent(role.id)}&permissionId=${encodeURIComponent(permission.id)}`
      const response = await fetch(url, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ canRead, canWrite, canDelete, expectedUpdatedAt: version?.updatedAt || null }) })
      const data = await response.json(); if (!response.ok) { setError(Array.isArray(data.message) ? data.message.join(' ') : data.message || 'No se pudo guardar el permiso.'); return }; onSaved()
    } catch { setError('No se pudo conectar con el servidor.') } finally { setBusy(false) }
  }
  return <Dialog open onClose={() => !busy && onClose()} fullWidth maxWidth="sm"><Box component="form" onSubmit={submit}><DialogTitle>{translate("Configurar permiso")}</DialogTitle><DialogContent><Stack spacing={2} sx={{ pt: 1 }}>
    <Typography variant="body2" color="text.secondary">{"" + translate("Empresa:") + " "}{companyName}{" " + translate("· Rol:") + " "}{role.name}{" " + translate("· Usuarios asignados:") + " "}{role._count.users}</Typography>
    <Typography fontWeight={600}>{moduleLabel(permission.module, translate)} · {permission.code}</Typography><Typography variant="body2" color="text.secondary">{translate(permission.description || "Sin descripción")}</Typography>
    <Alert severity="info">{translate("Estos valores se combinan con otros permisos del mismo módulo y pueden cambiar por ajustes individuales. En el backend, escribir también permite leer; eliminar permite escribir y leer.")}</Alert>
    {protectedModule && <Alert severity="warning">{translate("La escritura y eliminación en usuarios, roles, permisos, menús y seguridad requieren controles adicionales. Puedes consultar o retirar esos permisos.")}</Alert>}
    {error && <Alert severity="error">{translate(error)}</Alert>}
    <FormControlLabel control={<Switch checked={canRead} onChange={e => setRead(e.target.checked)} />} label={translate("Leer")} />
    <FormControlLabel control={<Switch checked={canWrite} onChange={e => setWrite(e.target.checked)} />} label={translate("Escribir")} />
    <FormControlLabel control={<Switch checked={canDelete} onChange={e => setDelete(e.target.checked)} />} label={translate("Eliminar")} />
  </Stack></DialogContent><DialogActions><Button onClick={onClose} disabled={busy}>{translate("Cancelar")}</Button><Button type="submit" variant="contained" disabled={busy}>{busy ? translate("Guardando…") : translate("Guardar permiso")}</Button></DialogActions></Box></Dialog>
}
