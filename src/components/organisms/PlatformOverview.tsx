import { useLanguage } from '@/i18n/LanguageContext'
import Link from 'next/link'
import { Avatar, Box, Button, Card, CardContent, CardHeader, Grid, Table, TableBody, TableCell, TableContainer, TableRow, Typography } from '@mui/material'
import { CompanyWeeklyOverview } from '@/components/organisms/CompanyWeeklyOverview'
import { CompanyBreakdown } from '@/components/organisms/CompanyBreakdown'
import { PlatformSummaryCard } from '@/components/molecules/PlatformSummaryCard'
import { DataTableHead } from '@/components/molecules/DataTableHead'
import { CompanyStatus } from '@/components/atoms/CompanyStatus'
import type { Company } from '@/lib/platform'

type Props = { companies: Company[]; userName: string; referenceDate: string }
export function PlatformOverview({ companies, userName, referenceDate }: Props) {
  const { t: translate } = useLanguage()
  const active = companies.filter(company => company.active).length
  const suspended = companies.length - active
  return <Box>
    <Box sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 2, alignItems: 'end', mb: 3 }}><Box><Typography variant="overline" sx={{ color: theme => theme.palette.mode === 'dark' ? theme.palette.primary.light : theme.palette.primary.main, fontWeight: 700, letterSpacing: '.08em' }}>{translate("PLATAFORMA NOUS")}</Typography><Typography component="h1" variant="h4" sx={{ fontSize: { xs: '1.6rem', md: '1.9rem' } }}>{translate("Vista general")}</Typography><Typography variant="body2" color="text.secondary" sx={{ mt: .75 }}>{"" + translate("Hola,") + " "}{userName.split(' ')[0]}{translate('. Consulta el estado de tus empresas.')}</Typography></Box><Button component={Link} href="/platform/companies" variant="contained">{translate("Administrar empresas")}</Button></Box>
    <Grid container spacing={3}>
      <Grid item xs={12} sm={4}><PlatformSummaryCard title={translate("Empresas")} value={companies.length} detail={translate("Empresas registradas")} icon="domain" href="/platform/companies" linkLabel={translate("Ver empresas")} /></Grid>
      <Grid item xs={12} sm={4}><PlatformSummaryCard title={translate("Activas")} value={active} detail={translate("Empresas activas")} icon="check-circle-outline" href="/platform/companies" linkLabel={translate("Ver empresas")} /></Grid>
      <Grid item xs={12} sm={4}><PlatformSummaryCard title={translate("Suspendidas")} value={suspended} detail={translate("Empresas suspendidas")} icon="pause-circle-outline" href="/platform/companies" linkLabel={translate("Ver empresas")} /></Grid>
      <Grid item xs={12} md={7}><CompanyWeeklyOverview companies={companies} referenceDate={referenceDate} /></Grid>
      <Grid item xs={12} md={5}><CompanyBreakdown companies={companies} /></Grid>
      <Grid item xs={12} md={8}><Card sx={{ height: '100%' }}><CardHeader title={translate("Empresas")} subheader={translate("Consulta el estado de cada empresa")} action={<Button component={Link} href="/platform/companies" size="small">{translate("Ver todas")}</Button>} /><TableContainer><Table><DataTableHead columns={[{ label: translate("Empresa") }, { label: translate("Estado") }]} /><TableBody>{companies.length ? companies.slice(0, 5).map(company => <TableRow key={company.id}><TableCell><Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}><Avatar sx={{ width: 36, height: 36, bgcolor: 'action.hover', color: theme => theme.palette.mode === 'dark' ? theme.palette.primary.light : theme.palette.primary.main, fontSize: 15 }}>{company.name.charAt(0).toUpperCase()}</Avatar><Typography variant="body2" fontWeight={600}>{company.name}</Typography></Box></TableCell><TableCell><CompanyStatus active={company.active} /></TableCell></TableRow>) : <TableRow><TableCell colSpan={2}>{translate("No hay empresas registradas.")}</TableCell></TableRow>}</TableBody></Table></TableContainer></Card></Grid>
      <Grid item xs={12} md={4}><Card sx={{ height: '100%' }}><CardHeader title={translate("Usuarios y accesos")} subheader={translate("Administración por empresa")} /><CardContent><Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>{translate("Consulta usuarios, roles, permisos y menús de cada empresa desde un solo lugar.")}</Typography><Button component={Link} href="/platform/access" variant="outlined">{translate("Ver accesos")}</Button></CardContent></Card></Grid>
    </Grid>
  </Box>
}
