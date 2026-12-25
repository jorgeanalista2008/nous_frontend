import { useLanguage } from '@/i18n/LanguageContext'
import Head from 'next/head'
import { Alert, Box, Button, Card, CardContent, CardHeader, Divider, Typography } from '@mui/material'
import { WorkspaceLayout } from '@/components/templates/WorkspaceLayout'
import { ActionIcon } from '@/components/atoms/ActionIcon'
import { useThemeMode } from '@/theme/ThemeModeContext'
import { getWorkspacePageProps, type WorkspacePageProps } from '@/lib/workspace-page'
export const getServerSideProps = getWorkspacePageProps
export default function Settings({ user, platformAdmin, unavailable }: WorkspacePageProps) {
  const { t: translate } = useLanguage()
  const { mode, toggleMode, persistenceAvailable } = useThemeMode()
  return <><Head><title>{translate("Configuración | Nous")}</title></Head><WorkspaceLayout user={user} menus={user?.menus} platformAdmin={platformAdmin} currentPage="/settings" title={translate("Configuración")}>{unavailable || !user ? <Alert severity="error">{translate("No se pudo consultar tu configuración. Inténtalo de nuevo.")}</Alert> : <Box sx={{ maxWidth: 720 }}><Typography variant="h5" sx={{ mb: 1 }}>{translate("Configuración")}</Typography><Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>{translate("Personaliza tu espacio de trabajo.")}</Typography>{!persistenceAvailable && <Alert severity="warning" sx={{ mb: 2 }}>{translate("El navegador no permite guardar la preferencia. El modo se mantendrá hasta recargar o cerrar la aplicación.")}</Alert>}<Card><CardHeader title={translate("Apariencia")} subheader={translate("Preferencia guardada en este navegador para tu cuenta.")} titleTypographyProps={{ variant: 'h6' }} /><Divider /><CardContent sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 2 }}><Box><Typography variant="body2" fontWeight={600}>{"" + translate("Modo") + " "}{mode === 'dark' ? translate("oscuro") : translate("claro")}</Typography><Typography variant="body2" color="text.secondary">{translate("Elige el aspecto que prefieras.")}</Typography></Box><Button variant="outlined" onClick={toggleMode} startIcon={<ActionIcon name={mode === 'dark' ? 'sun' : 'moon'} />}>{mode === 'dark' ? translate("Usar modo claro") : translate("Usar modo oscuro")}</Button></CardContent></Card></Box>}</WorkspaceLayout></>
}
