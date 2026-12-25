import { useLanguage } from '@/i18n/LanguageContext'
import Head from 'next/head'
import Link from 'next/link'
import { Box, Typography } from '@mui/material'
import { LoginForm } from '@/components/organisms/LoginForm'
import { AuthLayout } from '@/components/templates/AuthLayout'

export default function Login() {
  const { t: translate } = useLanguage()
  return <><Head><title>{translate("Iniciar sesión | Nous")}</title></Head><AuthLayout illustration="login"><Typography component="h1" variant="h5" fontWeight={600}>{translate("Bienvenido a Nous")}</Typography><Typography color="text.secondary" variant="body2" sx={{ mt: 1, mb: 4 }}>{translate("Ingresa tus datos para acceder a tu cuenta.")}</Typography><LoginForm /><Box sx={{ mt: 3, display: 'grid', gap: 1.5, textAlign: 'center' }}><Typography variant="body2"><Link href="/forgot-password">{translate("¿Olvidaste tu contraseña?")}</Link></Typography><Typography variant="body2">{"" + translate("¿Necesitas una cuenta?") + " "}<Link href="/register">{translate("Solicitar acceso")}</Link></Typography></Box></AuthLayout></>
}
