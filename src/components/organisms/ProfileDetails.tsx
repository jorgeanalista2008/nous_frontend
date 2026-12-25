import { useLanguage } from '@/i18n/LanguageContext'
import { Box, Card, CardContent, CardHeader, Divider, Typography } from '@mui/material'
import type { SessionUser } from '@/lib/auth'
export function ProfileDetails({ user }: { user: SessionUser }) {
  const { t: translate } = useLanguage()
  const rows = [{ label: translate("Nombre"), value: user.full_name }, { label: translate("Correo"), value: user.email }, { label: translate("Rol"), value: user.role?.name }, { label: translate("Empresa"), value: user.branding?.company_name }]
  return <Card><CardHeader title={translate("Información de la cuenta")} titleTypographyProps={{ variant: 'h6' }} /><Divider /><CardContent><Box component="dl" sx={{ m: 0, display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '160px 1fr' }, gap: 1.5 }}>{rows.map(row => <Box key={row.label} sx={{ display: 'contents' }}><Typography component="dt" variant="body2" color="text.secondary">{row.label}</Typography><Typography component="dd" variant="body2" sx={{ m: 0, overflowWrap: 'anywhere' }}>{row.value || translate("No disponible")}</Typography></Box>)}</Box></CardContent></Card>
}
