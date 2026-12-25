// Adaptado de AnalyticsTrophy y AnalyticsTransactionsCard de plantilla_gs.
import Link from 'next/link'
import { Avatar, Box, Button, Card, CardContent, CardHeader, Chip, Grid, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography } from '@mui/material'
import { TemplateIcon, type TemplateIconName } from '@/components/atoms/TemplateIcon'
import { CompanyWeeklyOverview } from '@/components/organisms/CompanyWeeklyOverview'
import { CompanyBreakdown } from '@/components/organisms/CompanyBreakdown'
import { PlatformSummaryCard } from '@/components/molecules/PlatformSummaryCard'
import { DataTableHead } from '@/components/molecules/DataTableHead'
import { CompanyStatus } from '@/components/atoms/CompanyStatus'
import type { Company } from '@/lib/platform'

type Props = { companies: Company[]; userName: string; referenceDate: string }
export function PlatformOverview({ companies, userName, referenceDate }: Props) {
  const active = companies.filter(company => company.active).length
  const metrics: Array<{ title: string; count: number; color: string; icon: TemplateIconName }> = [
    { title: 'Empresas', count: companies.length, color: 'primary.main', icon: 'domain' },
    { title: 'Activas', count: active, color: '#56ca00', icon: 'check-circle-outline' },
    { title: 'Suspendidas', count: companies.length - active, color: '#ffb400', icon: 'pause-circle-outline' }
  ]
  return <Grid container spacing={3}>
    <Grid item xs={12} md={4}><Card sx={{ position: 'relative', height: '100%', minHeight: 188 }}><CardContent sx={{ position: 'relative', zIndex: 1, maxWidth: '70%' }}>
      <Typography variant="h6">Hola, {userName.split(' ')[0]} 👋</Typography><Typography variant="body2" color="text.secondary">Bienvenido a la plataforma</Typography>
      <Typography variant="h5" sx={{ my: 2, color: 'primary.main', fontWeight: 600 }}>{companies.length} {companies.length === 1 ? 'empresa' : 'empresas'}</Typography>
      <Button component={Link} href="/platform/companies" size="small" variant="contained">Ver empresas</Button>
    </CardContent><Box component="img" src="/images/misc/triangle-light.png" alt="" sx={{ position: 'absolute', right: 0, bottom: 0, height: 170 }} /><Box component="img" src="/images/misc/trophy.png" alt="" sx={{ position: 'absolute', right: 36, bottom: 20, height: 98 }} /></Card></Grid>
    <Grid item xs={12} md={8}><Card sx={{ height: '100%', minHeight: 188 }}><CardHeader title="Resumen de la plataforma" subheader="Estado actual de las empresas" titleTypographyProps={{ variant: 'h6' }} /><CardContent sx={{ pt: '8px !important' }}><Grid container spacing={2}>{metrics.map(metric => <Grid item xs={12} sm={4} key={metric.title}><Box sx={{ display: 'flex', alignItems: 'center' }}><Avatar variant="rounded" sx={{ mr: 1.5, width: 44, height: 44, bgcolor: metric.color, color: '#fff', boxShadow: '0 4px 8px -4px rgba(58,53,65,.42)' }}><TemplateIcon name={metric.icon} /></Avatar><Box><Typography variant="caption" color="text.secondary">{metric.title}</Typography><Typography variant="h6">{metric.count}</Typography></Box></Box></Grid>)}</Grid></CardContent></Card></Grid>
    <Grid item xs={12} md={6} lg={4}><CompanyWeeklyOverview companies={companies} referenceDate={referenceDate} /></Grid>
    <Grid item xs={12} md={6} lg={4}><CompanyBreakdown companies={companies} /></Grid>
    <Grid item xs={12} lg={4}><Grid container spacing={3}>
      <Grid item xs={6}><PlatformSummaryCard title="Activas" value={active} detail="Empresas activas" icon="check-circle-outline" href="/platform/companies" linkLabel="Ver empresas" /></Grid>
      <Grid item xs={6}><PlatformSummaryCard title="Suspendidas" value={companies.length - active} detail="Empresas suspendidas" icon="pause-circle-outline" href="/platform/companies" linkLabel="Ver empresas" /></Grid>
      <Grid item xs={6}><PlatformSummaryCard title="Usuarios" value="Por empresa" detail="Consulta de usuarios" icon="account-group-outline" href="/platform/access" linkLabel="Ver accesos" /></Grid>
      <Grid item xs={6}><PlatformSummaryCard title="Roles" value="Por empresa" detail="Roles y permisos" icon="shield-account-outline" href="/platform/access" linkLabel="Ver accesos" /></Grid>
    </Grid></Grid>
    <Grid item xs={12} md={8}><Card sx={{ height: '100%' }}><CardHeader title="Empresas" subheader="Consulta el estado de cada empresa" action={<Button component={Link} href="/platform/companies" size="small">Ver todas</Button>} titleTypographyProps={{ variant: 'h6' }} /><TableContainer><Table><DataTableHead columns={[{ label: 'Empresa' }, { label: 'Estado' }]} /><TableBody>{companies.length ? companies.slice(0, 5).map(company => <TableRow key={company.id}><TableCell><Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}><Avatar sx={{ width: 36, height: 36, bgcolor: 'action.hover', color: 'primary.main', fontSize: 15 }}>{company.name.charAt(0).toUpperCase()}</Avatar><Typography variant="body2" fontWeight={600}>{company.name}</Typography></Box></TableCell><TableCell><CompanyStatus active={company.active} /></TableCell></TableRow>) : <TableRow><TableCell colSpan={2}>No hay empresas registradas.</TableCell></TableRow>}</TableBody></Table></TableContainer></Card></Grid>
    <Grid item xs={12} md={4}><Card sx={{ height: '100%' }}><CardHeader title="Usuarios y accesos" subheader="Administración por empresa" titleTypographyProps={{ variant: 'h6' }} /><CardContent><Typography variant="body2" color="text.secondary" sx={{ mb: 3, lineHeight: 1.6 }}>Consulta usuarios, roles, permisos y menús de cada empresa desde un solo lugar.</Typography><Button component={Link} href="/platform/access" variant="outlined" size="small">Ver accesos</Button></CardContent></Card></Grid>
  </Grid>
}
