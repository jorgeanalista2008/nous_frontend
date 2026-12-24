import { useState, type FormEvent } from 'react'
import { Alert, Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, Stack, TextField, Typography } from '@mui/material'

type Props = { companyId: string; companyName: string; open: boolean; onClose: () => void; onCreated: () => void }
export function CreateRoleDialog({ companyId, companyName, open, onClose, onCreated }: Props) {
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  function close() { if (!busy) { setName(''); setDescription(''); setError(''); onClose() } }
  async function submit(event: FormEvent) {
    event.preventDefault()
    if (!name.trim()) { setError('Escribe el nombre del rol.'); return }
    setBusy(true); setError('')
    try {
      const response = await fetch(`/api/platform/roles?id=${encodeURIComponent(companyId)}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name: name.trim(), description: description.trim() }) })
      const data = await response.json()
      if (!response.ok) { setError(Array.isArray(data.message) ? data.message.join(' ') : data.message || 'No se pudo crear el rol.'); return }
      setName(''); setDescription(''); onCreated()
    } catch { setError('No se pudo conectar con el servidor.') } finally { setBusy(false) }
  }
  return <Dialog open={open} onClose={close} fullWidth maxWidth="sm"><Box component="form" onSubmit={submit}><DialogTitle>Crear rol</DialogTitle><DialogContent><Stack spacing={2.5} sx={{ pt: 1 }}><Typography variant="body2" color="text.secondary">Empresa: {companyName}. El rol se crea sin permisos asignados.</Typography>{error && <Alert severity="error">{error}</Alert>}<TextField label="Nombre del rol" required value={name} onChange={event => setName(event.target.value)} inputProps={{ maxLength: 100 }} /><TextField label="Descripción (opcional)" value={description} onChange={event => setDescription(event.target.value)} inputProps={{ maxLength: 500 }} multiline minRows={2} /></Stack></DialogContent><DialogActions><Button onClick={close} disabled={busy}>Cancelar</Button><Button type="submit" variant="contained" disabled={busy}>{busy ? 'Guardando…' : 'Crear rol'}</Button></DialogActions></Box></Dialog>
}
