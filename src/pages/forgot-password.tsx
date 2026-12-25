import { useLanguage } from '@/i18n/LanguageContext'
import Head from 'next/head'
import Link from 'next/link'
import { Alert, Typography } from '@mui/material'
import { AuthLayout } from '@/components/templates/AuthLayout'

export default function ForgotPassword() {
  const { t: translate } = useLanguage()
  return <><Head><title>{translate("Recuperar contraseña | Nous")}</title></Head><AuthLayout illustration="forgot-password"><Typography component="h1" variant="h5" fontWeight={600}>{translate("¿Olvidaste tu contraseña?")}</Typography><Typography variant="body2" color="text.secondary" sx={{ mt: 1, mb: 3 }}>{translate("Te ayudamos a recuperar el acceso a tu cuenta.")}</Typography><Alert severity="info" sx={{ mb: 3 }}>{translate("La recuperación automática aún no está disponible. Contacta al administrador de tu empresa para cambiar tu contraseña.")}</Alert><Typography variant="body2"><Link href="/login">{translate("← Volver a iniciar sesión")}</Link></Typography></AuthLayout></>
}
