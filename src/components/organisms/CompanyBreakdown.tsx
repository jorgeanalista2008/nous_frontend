// Adaptado de plantilla_gs/src/views/dashboards/analytics/AnalyticsTotalEarning.tsx.
import { Avatar, Box, Card, CardContent, CardHeader, LinearProgress, Typography } from '@mui/material'
import { TemplateIcon, type TemplateIconName } from '@/components/atoms/TemplateIcon'
import type { Company } from '@/lib/platform'
export function CompanyBreakdown({ companies }: { companies: Company[] }) {
  const active = companies.filter(company => company.active).length
  const rows: Array<{ label: string; value: number; color: 'success' | 'warning'; icon: TemplateIconName }> = [
    { label: 'Activas', value: active, color: 'success', icon: 'check-circle-outline' },
    { label: 'Suspendidas', value: companies.length - active, color: 'warning', icon: 'pause-circle-outline' }
  ]
  return <Card sx={{ height: '100%' }}><CardHeader title="Estado de empresas" subheader="Distribución actual" titleTypographyProps={{ variant: 'h6' }} /><CardContent><Typography variant="h4" sx={{ fontWeight: 600 }}>{companies.length}</Typography><Typography component="p" variant="caption" color="text.secondary" sx={{ mb: 4 }}>Empresas registradas</Typography>{rows.map(row => <Box key={row.label} sx={{ display: 'flex', alignItems: 'center', mb: 3 }}><Avatar variant="rounded" sx={{ mr: 2, width: 40, height: 40, bgcolor: row.color === 'success' ? 'rgba(86,202,0,.12)' : 'rgba(255,180,0,.12)', color: row.color === 'success' ? '#56ca00' : '#d99a00' }}><TemplateIcon name={row.icon} /></Avatar><Box sx={{ flex: 1 }}><Box sx={{ display: 'flex', justifyContent: 'space-between', mb: .75 }}><Typography variant="body2" fontWeight={600}>{row.label}</Typography><Typography variant="body2">{row.value}</Typography></Box><LinearProgress color={row.color} value={companies.length ? row.value / companies.length * 100 : 0} variant="determinate" /></Box></Box>)}</CardContent></Card>
}
