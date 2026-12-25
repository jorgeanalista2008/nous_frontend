import { useLanguage } from '@/i18n/LanguageContext'
import Head from 'next/head'
import { Alert, Box, Grid, Typography } from '@mui/material'
import { WorkspaceLayout } from '@/components/templates/WorkspaceLayout'
import { ProfileHeader } from '@/components/organisms/ProfileHeader'
import { ProfileDetails } from '@/components/organisms/ProfileDetails'
import { getWorkspacePageProps, type WorkspacePageProps } from '@/lib/workspace-page'
export const getServerSideProps = getWorkspacePageProps
export default function Profile({ user, platformAdmin, unavailable }: WorkspacePageProps) {
  const { t: translate } = useLanguage()
  return <><Head><title>{translate("Mi perfil | Nous")}</title></Head><WorkspaceLayout user={user} menus={user?.menus} platformAdmin={platformAdmin} currentPage="/profile" title={translate("Mi perfil")}>{unavailable || !user ? <Alert severity="error">{translate("No se pudo consultar tu perfil. Inténtalo de nuevo.")}</Alert> : <><ProfileHeader user={user} /><Box sx={{ mt: 3, mb: 3 }}><Typography variant="h6" color="primary.main">{translate("Perfil")}</Typography></Box><Grid container spacing={3}><Grid item xs={12} md={6}><ProfileDetails user={user} /></Grid></Grid></>}</WorkspaceLayout></>
}
