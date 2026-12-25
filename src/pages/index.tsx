import { useLanguage } from '@/i18n/LanguageContext'
import Head from 'next/head'
import Link from 'next/link'
import type { GetServerSideProps } from 'next'
import { Alert, Box, Button, Card, CardContent, Typography } from '@mui/material'
import { WorkspaceLayout } from '@/components/templates/WorkspaceLayout'
import { backendUrl, cookieName, currentUser, type SessionUser } from '@/lib/auth'
import { getCompanies, type Company } from '@/lib/platform'
import { PlatformOverview } from '@/components/organisms/PlatformOverview'

type Props = { user: SessionUser | null; unavailable?: boolean; platformAdmin?: boolean; companies?: Company[]; referenceDate?: string; licenseWarnings?: number; licenseWarningUnavailable?: boolean }
export const getServerSideProps: GetServerSideProps<Props> = async ({ req, res }) => {
  res.setHeader('Cache-Control', 'no-store')
  const token = req.cookies[cookieName]
  if (!token) return { redirect: { destination: '/login', permanent: false } }
  try {
    const user = await currentUser(token)
    if (!user) return { redirect: { destination: '/login', permanent: false } }
    const platform = await getCompanies(token)
    let licenseWarnings = 0; let licenseWarningUnavailable = false
    if (platform.status === 200) {
      try {
        const response = await fetch(backendUrl('/platform/licenses/assignments'), { headers: { Authorization: `Bearer ${token}` }, cache: 'no-store' })
        if (!response.ok) throw new Error('No se pudieron consultar las licencias')
        const body = await response.json(); if (!Array.isArray(body.data)) throw new Error('Respuesta de licencias inválida')
        licenseWarnings = body.data.filter((item: { status?: string }) => item.status === 'grace' || item.status === 'expired' || item.status === 'suspended').length
      } catch { licenseWarningUnavailable = true }
    }
    return { props: { user, platformAdmin: platform.status === 200, companies: platform.companies, referenceDate: new Date().toISOString(), licenseWarnings, licenseWarningUnavailable } }
  } catch { res.statusCode = 503; return { props: { user: null, unavailable: true } } }
}
export default function Home({ user, unavailable, platformAdmin, companies = [], referenceDate, licenseWarnings = 0, licenseWarningUnavailable }: Props) {
  const { t: translate } = useLanguage()
  return <><Head><title>{translate("Inicio | Nous")}</title></Head><WorkspaceLayout user={user} menus={user?.menus} platformAdmin={platformAdmin}>
    {unavailable ? <Alert severity="error">{translate("No se pudo comprobar tu sesión. Revisa la conexión e inténtalo de nuevo.")}</Alert> : platformAdmin && referenceDate ? <Box>{licenseWarningUnavailable ? <Alert severity="warning" sx={{ mb: 3 }}>{translate("No se pudo consultar el estado de las licencias.")}</Alert> : licenseWarnings > 0 && <Alert severity="warning" sx={{ mb: 3 }} action={<Button component={Link} href="/platform/licenses" size="small">{translate("Ver licencias")}</Button>}>{licenseWarnings === 1 ? translate("Hay una empresa con licencia en gracia, vencida o suspendida.") : translate('{count} empresas con licencias en gracia, vencidas o suspendidas.', { count: licenseWarnings })}</Alert>}<PlatformOverview companies={companies} userName={user?.full_name || translate('usuario')} referenceDate={referenceDate} /></Box> : <Card><CardContent><Typography variant="h6">{"" + translate("Hola,") + " "}{user?.full_name}</Typography><Typography variant="body2" color="text.secondary">{translate("Selecciona una opción del menú para comenzar.")}</Typography></CardContent></Card>}
  </WorkspaceLayout></>
}
