import { useLanguage } from '@/i18n/LanguageContext'
import { useEffect, useState, type FormEvent } from 'react'
import { Alert, Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, Stack, TextField, Typography } from '@mui/material'
import type { Company } from '@/lib/platform'
type Props = { company: Company | null; onClose: () => void }
export function FactorySettingsDialog({ company, onClose }: Props) {
  const { t: translate } = useLanguage()
  const [url, setUrl] = useState('')
  const [username, setUsername] = useState(''); const [password, setPassword] = useState('')
  const [configured, setConfigured] = useState(false); const [loading, setLoading] = useState(false); const [busy, setBusy] = useState(false)
  const [error, setError] = useState(''); const [notice, setNotice] = useState('')
  useEffect(() => {
    if (!company) return
    const controller = new AbortController()
    setUrl(''); setUsername(''); setPassword(''); setError(''); setNotice(''); setConfigured(false); setLoading(true)
    fetch(`/api/platform/factory?id=${encodeURIComponent(company.id)}`, { signal: controller.signal }).then(async response => { const data = await response.json(); if (!response.ok) throw new Error(data.message || 'No se pudo consultar la configuración.'); setConfigured(!!data.data?.configured); setUrl(data.data?.base_url || '') }).catch(err => { if (!controller.signal.aborted) setError(err instanceof Error ? err.message : 'No se pudo consultar la configuración.') }).finally(() => { if (!controller.signal.aborted) setLoading(false) })
    return () => controller.abort()
  }, [company])
  async function submit(event: FormEvent) {
    event.preventDefault(); if (!company) return
    setBusy(true); setError(''); setNotice('')
    try {
      const response = await fetch(`/api/platform/factory?id=${encodeURIComponent(company.id)}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ base_url: url.trim(), username: username.trim(), password }) })
      const data = await response.json(); if (!response.ok) throw new Error(Array.isArray(data.message) ? data.message.join(' ') : data.message || 'No se pudo guardar la configuración.')
      setPassword(''); setUsername(''); setConfigured(true); setNotice('Configuración guardada. La conexión todavía no se ha probado.')
    } catch (err) { setError(err instanceof Error ? err.message : 'No se pudo conectar con el servidor.') } finally { setBusy(false) }
  }
  return <Dialog open={!!company} onClose={() => !busy && onClose()} fullWidth maxWidth="sm"><Box component="form" onSubmit={submit}><DialogTitle>Factory · {company?.name}</DialogTitle><DialogContent><Stack spacing={2.5} sx={{ pt: 1 }}><Typography variant="body2" color="text.secondary">{loading ? translate("Consultando configuración…") : configured ? translate("Esta empresa tiene una conexión guardada. Para reemplazarla, introduce todos los datos.") : translate("Configura la conexión propia de esta empresa.")}</Typography>{error && <Alert severity="error">{translate(error)}</Alert>}{notice && <Alert severity="success">{translate(notice)}</Alert>}<TextField label={translate("URL de Factory")} value={url} onChange={e => setUrl(e.target.value)} type="url" required inputProps={{ maxLength: 500 }} helperText={translate("Usa la URL proporcionada por TheFactoryHKA.")} /><TextField label={translate("Usuario de API")} value={username} onChange={e => setUsername(e.target.value)} required inputProps={{ maxLength: 200, autoComplete: 'off' }} /><TextField label={translate("Contraseña de API")} value={password} onChange={e => setPassword(e.target.value)} type="password" required inputProps={{ maxLength: 500, autoComplete: 'new-password' }} /></Stack></DialogContent><DialogActions><Button onClick={onClose} disabled={busy}>{translate("Cerrar")}</Button><Button type="submit" variant="contained" disabled={busy || loading}>{busy ? translate("Guardando…") : translate("Guardar configuración")}</Button></DialogActions></Box></Dialog>
}
