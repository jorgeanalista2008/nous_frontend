import { useLanguage } from '@/i18n/LanguageContext'
import type { ReactNode } from 'react'
import { Box, Typography } from '@mui/material'
import { LanguageButton } from '@/components/molecules/LanguageButton'
import { Brand } from '@/components/atoms/Brand'

type Props = { children: ReactNode; illustration: 'login' | 'forgot-password' | 'register' }
export function AuthLayout({ children }: Props) {
  const { t: translate } = useLanguage()
  return <Box component="main" sx={{ minHeight: '100vh', display: 'flex', bgcolor: 'background.default' }}>
    <Box component="aside" sx={{ flex: 1, display: { xs: 'none', md: 'flex' }, flexDirection: 'column', justifyContent: 'space-between', bgcolor: '#0A0A0A', color: '#FFFFFF', p: { md: 6, lg: 8 }, overflow: 'hidden' }}>
      <Brand inverse />
      <Box sx={{ maxWidth: 600 }}><Box aria-hidden="true" sx={{ width: 48, height: 4, bgcolor: '#1936F5', mb: 4 }} /><Typography component="p" sx={{ fontSize: { md: 38, lg: 50 }, lineHeight: 1.12, fontWeight: 800, letterSpacing: '-.04em', maxWidth: 520 }}>{translate("Inteligencia sin límites.")}</Typography><Typography sx={{ color: '#CBD5E1', mt: 3, maxWidth: 380, lineHeight: 1.7 }}>{translate("Una plataforma para gestionar tu empresa y acompañar su crecimiento.")}</Typography></Box>
      <Typography variant="caption" sx={{ color: '#CBD5E1', letterSpacing: '.08em' }}>{translate("NOUS · GESTIÓN EMPRESARIAL")}</Typography>
    </Box>
    <Box sx={{ width: '100%', maxWidth: { md: 500 }, bgcolor: 'background.paper', px: { xs: 3, sm: 6 }, py: 4, display: 'flex', flexDirection: 'column' }}>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}><Brand /><LanguageButton /></Box>
      <Box sx={{ flex: 1, display: 'flex', alignItems: 'center', width: '100%', maxWidth: 380, mx: 'auto', py: 6 }}><Box sx={{ width: '100%' }}>{children}</Box></Box>
    </Box>
  </Box>
}
