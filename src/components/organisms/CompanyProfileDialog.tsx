import { useLanguage } from '@/i18n/LanguageContext'
import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react'
import { Alert, Box, Button, CircularProgress, Dialog, DialogActions, DialogContent, DialogTitle, Divider, Stack, TextField, Typography } from '@mui/material'
import { CompanyColorField } from '@/components/atoms/CompanyColorField'
import type { Company } from '@/lib/platform'

type Profile = { legal_name: string; tax_id_type: string; tax_id: string; country: string; contact_name: string; contact_email: string; contact_phone: string; website: string; primary_color: string; secondary_color: string }
const empty: Profile = { legal_name: '', tax_id_type: '', tax_id: '', country: '', contact_name: '', contact_email: '', contact_phone: '', website: '', primary_color: '', secondary_color: '' }
type Props = { company: Company; onClose: () => void; onChanged: () => void }
export function CompanyProfileDialog({ company, onClose, onChanged }: Props) {
  const { t: translate } = useLanguage()
  const [form, setForm] = useState<Profile>(empty); const [revision, setRevision] = useState<string | null>(null)
  const [hasLegacyLogo, setHasLegacyLogo] = useState(false); const [hasLogo, setHasLogo] = useState(false); const [logoVersion, setLogoVersion] = useState(''); const [file, setFile] = useState<File | null>(null)
  const [loading, setLoading] = useState(true); const [loaded, setLoaded] = useState(false); const [busy, setBusy] = useState(false); const [error, setError] = useState(''); const [notice, setNotice] = useState('')
  useEffect(() => {
    const controller = new AbortController()
    fetch(`/api/platform/company-profile?id=${encodeURIComponent(company.id)}`, { signal: controller.signal }).then(async response => {
      const body = await response.json(); if (!response.ok || !body.data?.profile) throw new Error(typeof body.message === 'string' ? body.message : 'No se pudieron consultar los datos.')
      const values = body.data.profile as Record<keyof Profile, string | null>
      setForm(Object.fromEntries(Object.keys(empty).map(key => [key, values[key as keyof Profile] || ''])) as Profile)
      setLoaded(true); setHasLegacyLogo(!!body.data.company?.legacy_logo_url); setRevision(body.data.revision); setHasLogo(!!body.data.branding?.has_logo); setLogoVersion(body.data.branding?.logo_version || '')
    }).catch(err => { if (!controller.signal.aborted) setError(err instanceof Error ? err.message : 'No se pudieron consultar los datos.') }).finally(() => { if (!controller.signal.aborted) setLoading(false) })
    return () => controller.abort()
  }, [company.id])
  const update = (key: keyof Profile, value: string) => setForm(current => ({ ...current, [key]: value }))
  async function save(event: FormEvent) {
    event.preventDefault(); setError(''); setNotice('')
    if ([form.primary_color, form.secondary_color].some(value => value && !/^#[0-9a-f]{6}$/i.test(value))) { setError('Los colores deben tener el formato #RRGGBB.'); return }
    setBusy(true)
    try {
      const values = Object.fromEntries(Object.entries(form).map(([key, value]) => [key, value.trim() || null]))
      const response = await fetch(`/api/platform/company-profile?id=${encodeURIComponent(company.id)}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...values, expected_updated_at: revision }) })
      const body = await response.json(); if (!response.ok) throw new Error(Array.isArray(body.message) ? body.message.join(' ') : body.message || 'No se pudieron guardar los datos.')
      setRevision(body.data.revision); setNotice('Datos de empresa guardados.'); onChanged()
    } catch (err) { setError(err instanceof Error ? err.message : 'No se pudo conectar con el servidor.') } finally { setBusy(false) }
  }
  function chooseFile(event: ChangeEvent<HTMLInputElement>) { setFile(event.target.files?.[0] || null); event.target.value = ''; setError(''); setNotice('') }
  async function saveLogo() {
    if (!file) return
    if (file.size > 1024 * 1024 || !['image/png', 'image/jpeg', 'image/webp'].includes(file.type)) { setError('Selecciona una imagen PNG, JPG o WEBP de hasta 1 MB.'); return }
    setBusy(true); setError(''); setNotice('')
    try {
      const data = await new Promise<string>((resolve, reject) => { const reader = new FileReader(); reader.onload = () => typeof reader.result === 'string' ? resolve(reader.result.split(',')[1] || '') : reject(new Error('No se pudo leer la imagen.')); reader.onerror = () => reject(new Error('No se pudo leer la imagen.')); reader.readAsDataURL(file) })
      const response = await fetch(`/api/platform/company-logo?id=${encodeURIComponent(company.id)}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ data }) })
      const body = await response.json(); if (!response.ok) throw new Error(Array.isArray(body.message) ? body.message.join(' ') : body.message || 'No se pudo subir el logo.')
      setFile(null); setHasLogo(true); setLogoVersion(String(Date.now())); setNotice('Logo guardado.'); onChanged()
    } catch (err) { setError(err instanceof Error ? err.message : 'No se pudo subir el logo.') } finally { setBusy(false) }
  }
  async function removeLogo() {
    setBusy(true); setError(''); setNotice('')
    try { const response = await fetch(`/api/platform/company-logo?id=${encodeURIComponent(company.id)}`, { method: 'DELETE' }); const body = await response.json(); if (!response.ok) throw new Error(body.message || 'No se pudo quitar el logo.'); setHasLogo(false); setFile(null); setNotice('Logo retirado.'); onChanged() }
    catch (err) { setError(err instanceof Error ? err.message : 'No se pudo quitar el logo.') } finally { setBusy(false) }
  }
  return <Dialog open onClose={() => !busy && onClose()} fullWidth maxWidth="md"><DialogTitle>{"" + translate("Datos y marca ·") + " "}{company.name}</DialogTitle><DialogContent>{loading ? <Box sx={{ py: 5, display: 'flex', justifyContent: 'center' }}><CircularProgress size={28} aria-label={translate("Cargando datos")} /></Box> : <Box component="form" id="company-profile-form" onSubmit={save}><Stack spacing={2.5} sx={{ pt: 1 }}>
    {error && <Alert severity="error">{translate(error)}</Alert>}{notice && <Alert severity="success">{translate(notice)}</Alert>}
    <Typography variant="body2" color="text.secondary">{translate("El nombre comercial y la dirección se editan en la opción «Editar» de la empresa. Los demás datos son opcionales.")}</Typography>
    <Typography variant="h6">{translate("Datos legales y de contacto")}</Typography>
    <TextField label={translate("Razón social")} value={form.legal_name} onChange={e => update('legal_name', e.target.value)} inputProps={{ maxLength: 200 }} disabled={busy} />
    <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}><TextField label={translate("País")} value={form.country} onChange={e => update('country', e.target.value)} inputProps={{ maxLength: 100 }} fullWidth disabled={busy} /><TextField label={translate("Tipo de identificación")} value={form.tax_id_type} onChange={e => update('tax_id_type', e.target.value)} helperText={translate("Por ejemplo, RIF o NIT.")} inputProps={{ maxLength: 80 }} fullWidth disabled={busy} /><TextField label={translate("Identificación fiscal")} value={form.tax_id} onChange={e => update('tax_id', e.target.value)} inputProps={{ maxLength: 100 }} fullWidth disabled={busy} /></Stack>
    <TextField label={translate("Persona de contacto")} value={form.contact_name} onChange={e => update('contact_name', e.target.value)} inputProps={{ maxLength: 200 }} disabled={busy} /><Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}><TextField type="email" label={translate("Correo de contacto")} value={form.contact_email} onChange={e => update('contact_email', e.target.value)} inputProps={{ maxLength: 255 }} fullWidth disabled={busy} /><TextField label={translate("Teléfono de contacto")} value={form.contact_phone} onChange={e => update('contact_phone', e.target.value)} inputProps={{ maxLength: 60 }} fullWidth disabled={busy} /></Stack><TextField type="url" label={translate("Sitio web")} value={form.website} onChange={e => update('website', e.target.value)} placeholder="https://empresa.com" inputProps={{ maxLength: 500 }} disabled={busy} />
    <Divider /><Typography variant="h6">{translate("Identidad visual")}</Typography><Typography variant="body2" color="text.secondary">{translate("Los colores y el logo se aplican al espacio de trabajo después de iniciar sesión.")}</Typography><CompanyColorField label={translate("Color principal")} value={form.primary_color} fallback="#1936F5" onChange={value => update('primary_color', value)} disabled={busy} /><CompanyColorField label={translate("Color secundario")} value={form.secondary_color} fallback="#64748B" onChange={value => update('secondary_color', value)} disabled={busy} />
    <Box><Typography fontWeight={600} sx={{ mb: 1 }}>{translate("Logo")}</Typography>{hasLogo && <Box component="img" src={`/api/platform/company-logo?id=${encodeURIComponent(company.id)}&v=${encodeURIComponent(logoVersion)}`} alt={translate('Logo actual de {company}', { company: company.name })} sx={{ display: 'block', maxWidth: 220, maxHeight: 90, objectFit: 'contain', mb: 1.5 }} />}{hasLegacyLogo && !hasLogo && <Alert severity="info" sx={{ mb: 1 }}>{translate("Existe una URL de logo anterior. Sube una imagen para utilizarla como identidad de la aplicación.")}</Alert>}<Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>{translate("PNG, JPG o WEBP; máximo 1 MB. El logo se guarda por separado de los datos.")}</Typography><Stack direction={{ xs: 'column', sm: 'row' }} spacing={1} alignItems={{ sm: 'center' }}><Button variant="outlined" component="label" disabled={busy}>{translate("Elegir imagen")}<input hidden type="file" accept="image/png,image/jpeg,image/webp" onChange={chooseFile} /></Button><Typography variant="body2" sx={{ overflowWrap: 'anywhere' }}>{file?.name || translate('Ninguna imagen seleccionada')}</Typography><Button onClick={saveLogo} disabled={!file || busy}>{translate("Subir logo")}</Button>{hasLogo && <Button color="error" onClick={removeLogo} disabled={busy}>{translate("Quitar logo")}</Button>}</Stack></Box>
  </Stack></Box>}</DialogContent><DialogActions><Button onClick={onClose} disabled={busy}>{translate("Cerrar")}</Button><Button type="submit" form="company-profile-form" variant="contained" disabled={busy || loading || !loaded}>{busy ? translate("Guardando…") : translate("Guardar datos")}</Button></DialogActions></Dialog>
}
