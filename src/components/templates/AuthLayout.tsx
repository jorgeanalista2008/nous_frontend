import type { ReactNode } from 'react'
import { Box } from '@mui/material'
import { Brand } from '@/components/atoms/Brand'

type Props = { children: ReactNode; illustration: 'login' | 'forgot-password' | 'register' }
export function AuthLayout({ children, illustration }: Props) {
  return <Box component="main" sx={{ minHeight: '100vh', display: 'flex', bgcolor: '#f4f5fa' }}>
    <Box sx={{ flex: 1, display: { xs: 'none', md: 'flex' }, position: 'relative', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', isolation: 'isolate', p: { md: 8, lg: 12 } }}>
      <Box component="img" src={`/images/auth/auth-v2-${illustration}-illustration-light.png`} alt="" sx={{ display: 'block', width: '100%', maxWidth: illustration === 'forgot-password' ? 850 : 768, height: 'auto', position: 'relative', zIndex: 1 }} />
      <Box component="img" src="/images/auth/auth-v2-mask-light.png" alt="" sx={{ position: 'absolute', bottom: 0, left: 0, width: '100%', zIndex: -1 }} />
      <Box component="img" src={`/images/auth/${illustration === 'register' ? 'tree-2.png' : 'tree.png'}`} alt="" sx={{ position: 'absolute', bottom: 20, left: 24, maxWidth: '20%' }} />
    </Box>
    <Box sx={{ width: '100%', maxWidth: { md: 450 }, bgcolor: 'background.paper', px: { xs: 4, sm: 6 }, py: 5, display: 'flex', flexDirection: 'column' }}>
      <Brand />
      <Box sx={{ flex: 1, display: 'flex', alignItems: 'center', width: '100%', maxWidth: 380, mx: 'auto', py: 6 }}><Box sx={{ width: '100%' }}>{children}</Box></Box>
    </Box>
  </Box>
}
