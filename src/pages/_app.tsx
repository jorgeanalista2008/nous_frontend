import type { AppProps } from 'next/app'
import { LanguageProvider } from '@/i18n/LanguageContext'
import { WorkspaceThemeProvider } from '@/theme/ThemeModeContext'
import type { SessionUser } from '@/lib/auth'
import '@/styles/globals.css'
export default function App({ Component, pageProps, router }: AppProps) {
  const user = pageProps.user as SessionUser | null | undefined
  const platformView = pageProps.platformAdmin === true || (!!user && router.pathname.startsWith('/platform/') && pageProps.forbidden !== true)
  return <LanguageProvider><WorkspaceThemeProvider userId={user?.id} branding={platformView ? undefined : user?.branding}><Component {...pageProps} /></WorkspaceThemeProvider></LanguageProvider>
}
