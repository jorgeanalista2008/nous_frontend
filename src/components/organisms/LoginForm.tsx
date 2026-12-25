import { useLanguage } from '@/i18n/LanguageContext'
import { useState, type FormEvent } from 'react'
import { Alert, Box, Button, MenuItem, TextField } from '@mui/material'
import { useRouter } from 'next/router'

export function LoginForm() {
  const { t: translate } = useLanguage()
  const router = useRouter()
  const [identifier, setIdentifier] = useState('')
  const [password, setPassword] = useState('')
  const [tenant, setTenant] = useState('')
  const [companies, setCompanies] = useState<Array<{ id: string; name: string }>>([])
  const [error, setError] = useState('')
  const [pending, setPending] = useState(false)
  async function submit(event: FormEvent) {
    event.preventDefault(); setError(''); setPending(true)
    try {
      const response = await fetch('/api/auth/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ identifier, password, tenant_id: tenant }) })
      const data = await response.json()
      if (!response.ok) { setError(data.message || 'No se pudo iniciar sesión.'); return }
      if (data.requires_company_selection === true && Array.isArray(data.companies)) { setCompanies(data.companies); setTenant(''); return }
      await router.replace('/')
    } catch { setError('No se pudo conectar con el servidor. Inténtalo de nuevo.') }
    finally { setPending(false) }
  }
  return <Box component="form" onSubmit={submit} sx={{ display: 'grid', gap: 2.5 }}>
    {error && <Alert severity="error" role="alert">{translate(error)}</Alert>}
    <TextField label={translate("Correo o usuario")} autoComplete="username" required fullWidth value={identifier} onChange={e => { setIdentifier(e.target.value); setCompanies([]); setTenant('') }} />
    <TextField label={translate("Contraseña")} type="password" autoComplete="current-password" required fullWidth value={password} onChange={e => { setPassword(e.target.value); setCompanies([]); setTenant('') }} />
    {companies.length > 0 && <TextField select label={translate("Empresa")} required value={tenant} onChange={e => setTenant(e.target.value)} fullWidth helperText={translate("Selecciona la empresa a la que quieres ingresar.")}>{companies.map(company => <MenuItem key={company.id} value={company.id}>{company.name}</MenuItem>)}</TextField>}
    <Button type="submit" variant="contained" size="large" disabled={pending}>{pending ? translate("Ingresando…") : translate("Iniciar sesión")}</Button>
  </Box>
}
