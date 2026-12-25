import { useEffect, useState } from 'react'
import { Accordion, AccordionDetails, AccordionSummary, Alert, Box, Button, Chip, CircularProgress, Dialog, DialogActions, DialogContent, DialogTitle, Stack, Typography } from '@mui/material'
import type { LicenseHistoryEntry } from '@/lib/licenses'

export function LicenseHistoryDialog({ companyId, companyName, onClose }: { companyId: string; companyName: string; onClose: () => void }) {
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
  return <Dialog open onClose={onClose} fullWidth maxWidth="md"><DialogTitle>Historial de licencias · {companyName}</DialogTitle><DialogContent>
    <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>Condiciones guardadas en cada asignación o cambio. Fechas y horas en UTC.</Typography>
    {loading ? <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}><CircularProgress size={28} aria-label="Cargando historial" /></Box> : error ? <Alert severity="error">{error}</Alert> : !entries.length ? <Typography color="text.secondary">Esta empresa no tiene historial de licencias.</Typography> : entries.map((entry, index) => <Accordion key={entry.id} disableGutters><AccordionSummary expandIcon={<span aria-hidden="true">⌄</span>}><Stack direction={{ xs: 'column', sm: 'row' }} spacing={1} alignItems={{ sm: 'center' }} sx={{ width: '100%' }}><Typography fontWeight={600}>{entry.plan.name}</Typography><Typography variant="body2" color="text.secondary">{entry.assignedAt.slice(0, 16).replace('T', ' ')} UTC</Typography><Chip size="small" label={entry.suspended ? 'Suspendida' : 'No suspendida'} color={entry.suspended ? 'warning' : 'default'} />{index === 0 && <Chip size="small" label="Último cambio" color="primary" variant="outlined" />}</Stack></AccordionSummary><AccordionDetails><Stack spacing={1}><Typography variant="body2">Inicio: {entry.startsAt.slice(0, 10)} · Vencimiento: {entry.endsAt.slice(0, 10)} · Fin de gracia: {entry.graceEndsAt.slice(0, 10)}</Typography><Typography variant="body2">Duración: {entry.plan.durationDays} días · Gracia: {entry.plan.graceMonths} meses · Costo: USD {entry.plan.costUsd}</Typography><Typography variant="body2" sx={{ whiteSpace: 'pre-wrap' }}>Políticas: {entry.plan.policies || 'Sin políticas especificadas'}</Typography><Typography variant="body2">Funcionalidades: {entry.plan.features.length ? entry.plan.features.join(', ') : 'Sin funcionalidades especificadas'}</Typography></Stack></AccordionDetails></Accordion>)}
  </DialogContent><DialogActions><Button onClick={onClose}>Cerrar</Button></DialogActions></Dialog>
}
