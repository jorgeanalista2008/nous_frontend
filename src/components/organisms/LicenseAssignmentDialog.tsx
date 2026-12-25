import { useLanguage } from '@/i18n/LanguageContext'
import { useState, type FormEvent } from 'react'
import { Alert, Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, MenuItem, Stack, TextField, Typography } from '@mui/material'
import type { Company } from '@/lib/platform'
import type { LicensePlan } from '@/lib/licenses'
export function LicenseAssignmentDialog({ companies, plans, onClose, onSaved }: { companies: Company[]; plans: LicensePlan[]; onClose: () => void; onSaved: () => void }) {
  const { t: translate } = useLanguage()
  const [companyId, setCompanyId] = useState(''); const [planId, setPlanId] = useState(''); const [startDate, setStartDate] = useState('')
  const [busy, setBusy] = useState(false); const [error, setError] = useState('')
  async function submit(event: FormEvent) {
    event.preventDefault(); setError(''); setBusy(true)
    try {
      const response = await fetch(`/api/platform/licenses?action=assign&id=${encodeURIComponent(companyId)}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ planId, startDate }) })
      const body = await response.json(); if (!response.ok) { setError(Array.isArray(body.message) ? body.message.join(' ') : body.message || 'No se pudo asignar la licencia.'); return }; onSaved()
    } catch { setError('No se pudo conectar con el servidor.') } finally { setBusy(false) }
  }
  return <Dialog open onClose={() => !busy && onClose()} fullWidth maxWidth="sm"><Box component="form" onSubmit={submit}><DialogTitle>{translate("Asignar licencia a empresa")}</DialogTitle><DialogContent><Stack spacing={2.5} sx={{ pt: 1 }}>
    <Typography variant="body2" color="text.secondary">{translate("La nueva asignación reemplaza la licencia vigente de la empresa. Se conservará el historial.")}</Typography>
    {error && <Alert severity="error">{translate(error)}</Alert>}
    <TextField select required label={translate("Empresa")} value={companyId} onChange={e => setCompanyId(e.target.value)}>{companies.map(company => <MenuItem key={company.id} value={company.id}>{company.name}</MenuItem>)}</TextField>
    <TextField select required label={translate("Licencia disponible")} value={planId} onChange={e => setPlanId(e.target.value)}>{plans.filter(plan => plan.active).map(plan => <MenuItem key={plan.id} value={plan.id}>{plan.name} · USD {plan.costUsd}</MenuItem>)}</TextField>
    <TextField required type="date" label={translate("Fecha de inicio")} value={startDate} onChange={e => setStartDate(e.target.value)} InputLabelProps={{ shrink: true }} helperText={translate("Fecha de hoy o anterior; el cálculo usa UTC.")} />
  </Stack></DialogContent><DialogActions><Button onClick={onClose} disabled={busy}>{translate("Cancelar")}</Button><Button type="submit" variant="contained" disabled={busy || !companyId || !planId || !startDate}>{busy ? translate('Asignando…') : translate("Asignar licencia")}</Button></DialogActions></Box></Dialog>
}
