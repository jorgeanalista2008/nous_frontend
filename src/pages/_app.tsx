import type { AppProps } from 'next/app'
import { CssBaseline, GlobalStyles, ThemeProvider } from '@mui/material'
import { useMemo } from 'react'
import { createCompanyTheme } from '@/theme'
import type { CompanyBranding } from '@/lib/auth'
import '@/styles/globals.css'

export default function App({ Component, pageProps }: AppProps) {
  const branding = pageProps.user?.branding as CompanyBranding | undefined
  const theme = useMemo(() => createCompanyTheme(branding), [branding?.primary_color, branding?.secondary_color])
  return <ThemeProvider theme={theme}><CssBaseline /><GlobalStyles styles={{ ':root': { '--nous-link-color': theme.palette.primary.dark } }} /><Component {...pageProps} /></ThemeProvider>
}
