import { useLanguage } from '@/i18n/LanguageContext'
import { useState, type FormEvent } from 'react'
import { Alert, Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, FormControlLabel, MenuItem, Stack, Switch, TextField, Typography } from '@mui/material'
import type { LicenseAssignment, LicensePlan } from '@/lib/licenses'
export function EditLicenseAssignmentDialog({ assignment, companyName, plans, onClose, onSaved }: { assignment: LicenseAssignment; companyName: string; plans: LicensePlan[]; onClose: () => void; onSaved: () => void }) {
  const { t: translate } = useLanguage()
  const [planId, setPlanId] = useState(assignment.plan.id); const [startDate, setStartDate] = useState(assignment.startsAt.slice(0, 10))
  const [suspended, setSuspended] = useState(assignment.suspended === true); const [busy, setBusy] = useState(false); const [error, setError] = useState('')
  async function submit(event: FormEvent) {
    event.preventDefault(); setError(''); setBusy(true)
    try {
      const response = await fetch(`/api/platform/licenses?action=edit-assignment&id=${encodeURIComponent(assignment.tenantId)}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ expectedAssignmentId: assignment.id, planId, startDate, suspended }) })
      const body = await response.json(); if (!response.ok) { setError(Array.isArray(body.message) ? body.message.join(' ') : body.message || 'No se pudo actualizar la asignación.'); return }; onSaved()
    } catch { setError('No se pudo conectar con el servidor.') } finally { setBusy(false) }
  }
  const options = plans.filter(plan => plan.active && plan.id !== assignment.plan.id)
  return <Dialog open onClose={() => !busy && onClose()} fullWidth maxWidth="sm"><Box component="form" onSubmit={submit}><DialogTitle>{"" + translate("Editar licencia de") + " "}{companyName}</DialogTitle><DialogContent><Stack spacing={2.5} sx={{ pt: 1 }}>
    {error && <Alert severity="error">{translate(error)}</Alert>}
    <TextField select required label={translate("Licencia")} value={planId} onChange={e => setPlanId(e.target.value)}><MenuItem value={assignment.plan.id}>{assignment.plan.name}{" " + translate("· condiciones asignadas") + ""}</MenuItem>{options.map(plan => <MenuItem key={plan.id} value={plan.id}>{plan.name} · USD {plan.costUsd}</MenuItem>)}</TextField>
    <TextField required type="date" label={translate("Fecha de inicio")} value={startDate} onChange={e => setStartDate(e.target.value)} InputLabelProps={{ shrink: true }} helperText={translate("Fecha de hoy o anterior; el cálculo usa UTC.")} />
    <FormControlLabel control={<Switch checked={suspended} onChange={e => setSuspended(e.target.checked)} />} label={translate("Suspender licencia")} />
    <Alert severity={suspended ? 'warning' : 'info'}>{suspended ? translate("La empresa no podrá acceder mientras la licencia esté suspendida. Las conexiones abiertas se cerrarán.") : assignment.suspended ? translate("La suspensión se levantará al guardar. Una licencia vencida o en gracia no bloquea el acceso.") : translate("Una licencia vencida o en gracia no bloquea el acceso.")}</Alert>
    <Typography variant="caption" color="text.secondary">{translate("La vigencia continúa contando durante la suspensión. Si conservas el plan, se mantienen sus condiciones originales.")}</Typography>
  </Stack></DialogContent><DialogActions><Button onClick={onClose} disabled={busy}>{translate("Cancelar")}</Button><Button type="submit" variant="contained" disabled={busy || !planId || !startDate}>{busy ? translate("Guardando…") : translate("Guardar cambios")}</Button></DialogActions></Box></Dialog>
}
