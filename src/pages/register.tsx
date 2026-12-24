import Head from 'next/head'
import Link from 'next/link'
import { Alert, Typography } from '@mui/material'
import { AuthLayout } from '@/components/templates/AuthLayout'

export default function Register() {
  return <><Head><title>Solicitar acceso | Nous</title></Head><AuthLayout illustration="register"><Typography component="h1" variant="h5" fontWeight={600}>Solicitar acceso</Typography><Typography variant="body2" color="text.secondary" sx={{ mt: 1, mb: 3 }}>Tu cuenta se vincula a la empresa en la que trabajas.</Typography><Alert severity="info" sx={{ mb: 3 }}>El registro automático aún no está disponible. Solicita una cuenta al administrador de tu empresa.</Alert><Typography variant="body2">¿Ya tienes una cuenta? <Link href="/login">Iniciar sesión</Link></Typography></AuthLayout></>
}
