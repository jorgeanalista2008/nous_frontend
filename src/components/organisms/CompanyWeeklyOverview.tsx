// Adaptado de plantilla_gs/src/views/dashboards/analytics/AnalyticsWeeklyOverview.tsx.
import Link from 'next/link'
import { Box, Button, Card, CardContent, CardHeader, Typography } from '@mui/material'
import type { Company } from '@/lib/platform'

type Props = { companies: Company[]; referenceDate: string }
export function CompanyWeeklyOverview({ companies, referenceDate }: Props) {
  const now = new Date(referenceDate)
  const today = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate())
  const days = Array.from({ length: 7 }, (_, index) => {
    const date = new Date(today - (6 - index) * 86400000)
    const key = date.toISOString().slice(0, 10)
    return { key, label: `${String(date.getUTCDate()).padStart(2, '0')}/${String(date.getUTCMonth() + 1).padStart(2, '0')}`, value: companies.filter(company => company.created_at?.slice(0, 10) === key).length }
  })
  const max = Math.max(1, ...days.map(day => day.value))
  const total = days.reduce((sum, day) => sum + day.value, 0)
  return <Card sx={{ height: '100%' }}><CardHeader title="Empresas esta semana" subheader="Registros actuales de los últimos 7 días (UTC)" titleTypographyProps={{ variant: 'h6' }} /><CardContent>
    <Box role="img" aria-label={`Empresas registradas por día: ${days.map(day => `${day.label}: ${day.value}`).join(', ')}`} sx={{ position: 'relative', height: 205, display: 'flex', alignItems: 'end', justifyContent: 'space-around', borderBottom: '1px solid', borderColor: 'divider', backgroundImage: 'repeating-linear-gradient(to bottom, rgba(58,53,65,.12) 0 1px, transparent 1px 51px)' }}>
      {days.map((day, index) => <Box key={day.key} sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '12%', height: '100%', justifyContent: 'end', gap: .5 }}><Typography variant="caption" color="text.secondary">{day.value || ''}</Typography><Box sx={{ width: '55%', maxWidth: 20, minHeight: day.value ? 8 : 2, height: `${(day.value / max) * 72}%`, bgcolor: index === 6 ? 'primary.main' : '#e9eaf2', borderRadius: '9px 9px 0 0' }} /><Typography variant="caption" color="text.secondary">{day.label}</Typography></Box>)}
    </Box><Box sx={{ my: 3, display: 'flex', alignItems: 'center', gap: 2 }}><Typography variant="h5">{total}</Typography><Typography variant="body2" color="text.secondary">{total === 1 ? 'empresa registrada' : 'empresas registradas'} durante este período.</Typography></Box><Button component={Link} href="/platform/companies" fullWidth variant="contained">Ver empresas</Button>
  </CardContent></Card>
}
