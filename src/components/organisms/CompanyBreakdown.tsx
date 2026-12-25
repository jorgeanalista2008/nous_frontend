import { useLanguage } from '@/i18n/LanguageContext'
import { alpha } from '@mui/material/styles'
import { Avatar, Box, Card, CardContent, CardHeader, LinearProgress, Typography } from '@mui/material'
import { TemplateIcon, type TemplateIconName } from '@/components/atoms/TemplateIcon'
import type { Company } from '@/lib/platform'
export function CompanyBreakdown({ companies }: { companies: Company[] }) {
  const { t: translate } = useLanguage()
  const active = companies.filter(company => company.active).length
  const rows: Array<{ label: string; value: number; color: 'success' | 'warning'; icon: TemplateIconName }> = [
    { label: translate("Activas"), value: active, color: 'success', icon: 'check-circle-outline' },
    { label: translate("Suspendidas"), value: companies.length - active, color: 'warning', icon: 'pause-circle-outline' }
  ]
  return <Card sx={{ height: '100%' }}><CardHeader title={translate("Estado de empresas")} subheader={translate("Distribución actual")} titleTypographyProps={{ variant: 'h6' }} /><CardContent><Typography variant="h4">{companies.length}</Typography><Typography component="p" variant="caption" color="text.secondary" sx={{ mb: 4 }}>{translate("Empresas registradas")}</Typography>{rows.map(row => <Box key={row.label} sx={{ display: 'flex', alignItems: 'center', mb: 3 }}><Avatar variant="rounded" sx={theme => ({ mr: 2, width: 40, height: 40, bgcolor: alpha(theme.palette[row.color].main, .12), color: theme.palette.mode === 'dark' ? (row.color === 'success' ? '#86EFAC' : '#FCD98C') : (row.color === 'success' ? '#166534' : '#92400E') })}><TemplateIcon name={row.icon} /></Avatar><Box sx={{ flex: 1 }}><Box sx={{ display: 'flex', justifyContent: 'space-between', mb: .75 }}><Typography variant="body2" fontWeight={600}>{row.label}</Typography><Typography variant="body2">{row.value}</Typography></Box><LinearProgress color={row.color} value={companies.length ? row.value / companies.length * 100 : 0} variant="determinate" /></Box></Box>)}</CardContent></Card>
}
