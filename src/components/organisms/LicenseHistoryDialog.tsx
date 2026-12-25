import { useLanguage } from '@/i18n/LanguageContext'
import { useEffect, useState } from 'react'
import { Accordion, AccordionDetails, AccordionSummary, Alert, Box, Button, Chip, CircularProgress, Dialog, DialogActions, DialogContent, DialogTitle, Stack, Typography } from '@mui/material'
import type { LicenseHistoryEntry } from '@/lib/licenses'

export function LicenseHistoryDialog({ companyId, companyName, onClose }: { companyId: string; companyName: string; onClose: () => void }) {
  const { t: translate } = useLanguage()
  const [entries, setEntries] = useState<LicenseHistoryEntry[]>([])
  const [loading, setLoading] = useState(true); const [error, setError] = useState('')
  useEffect(() => {
    const controller = new AbortController()
    fetch(`/api/platform/licenses?action=history&id=${encodeURIComponent(companyId)}`, { signal: controller.signal }).then(async response => {
      const body = await response.json()
      if (!response.ok || !Array.isArray(body.data)) throw new Error(typeof body.message === 'string' ? body.message : 'No se pudo consultar el historial.')
      setEntries(body.data)
    }).catch(err => { if (!controller.signal.aborted) setError(err instanceof Error ? err.message : 'No se pudo consultar el historial.') }).finally(() => { if (!controller.signal.aborted) setLoading(false) })
    return () => controller.abort()
  }, [companyId])
  return <Dialog open onClose={onClose} fullWidth maxWidth="md"><DialogTitle>{"" + translate("Historial de licencias ·") + " "}{companyName}</DialogTitle><DialogContent>
    <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>{translate("Condiciones guardadas en cada asignación o cambio. Fechas y horas en UTC.")}</Typography>
    {loading ? <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}><CircularProgress size={28} aria-label={translate("Cargando historial")} /></Box> : error ? <Alert severity="error">{translate(error)}</Alert> : !entries.length ? <Typography color="text.secondary">{translate("Esta empresa no tiene historial de licencias.")}</Typography> : entries.map((entry, index) => <Accordion key={entry.id} disableGutters><AccordionSummary expandIcon={<span aria-hidden="true">⌄</span>}><Stack direction={{ xs: 'column', sm: 'row' }} spacing={1} alignItems={{ sm: 'center' }} sx={{ width: '100%' }}><Typography fontWeight={600}>{entry.plan.name}</Typography><Typography variant="body2" color="text.secondary">{entry.assignedAt.slice(0, 16).replace('T', ' ')} UTC</Typography><Chip size="small" label={entry.suspended ? translate("Suspendida") : translate("No suspendida")} color={entry.suspended ? 'warning' : 'default'} />{index === 0 && <Chip size="small" label={translate("Último cambio")} color="primary" variant="outlined" />}</Stack></AccordionSummary><AccordionDetails><Stack spacing={1}><Typography variant="body2">{"" + translate("Inicio:") + " "}{entry.startsAt.slice(0, 10)}{" " + translate("· Vencimiento:") + " "}{entry.endsAt.slice(0, 10)}{" " + translate("· Fin de gracia:") + " "}{entry.graceEndsAt.slice(0, 10)}</Typography><Typography variant="body2">{"" + translate("Duración:") + " "}{entry.plan.durationDays}{" " + translate("días · Gracia:") + " "}{entry.plan.graceMonths}{" " + translate("meses · Costo: USD") + " "}{entry.plan.costUsd}</Typography><Typography variant="body2" sx={{ whiteSpace: 'pre-wrap' }}>{"" + translate("Políticas:") + " "}{entry.plan.policies || translate("Sin políticas especificadas")}</Typography><Typography variant="body2">{"" + translate("Funcionalidades:") + " "}{entry.plan.features.length ? entry.plan.features.join(', ') : translate("Sin funcionalidades especificadas")}</Typography></Stack></AccordionDetails></Accordion>)}
  </DialogContent><DialogActions><Button onClick={onClose}>{translate("Cerrar")}</Button></DialogActions></Dialog>
}
