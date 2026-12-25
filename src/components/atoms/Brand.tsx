import { useState } from 'react'
import { Box, Typography } from '@mui/material'
import type { CompanyBranding } from '@/lib/auth'

export function Brand({ branding }: { branding?: CompanyBranding }) {
  const [failedUrl, setFailedUrl] = useState('')
  const logoUrl = branding?.has_logo ? `/api/auth/company-logo?v=${encodeURIComponent(branding.logo_version || '')}` : ''
  return <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, minHeight: 32, minWidth: 0 }}>
    {logoUrl && logoUrl !== failedUrl ? <Box component="img" src={logoUrl} alt="" onError={() => setFailedUrl(logoUrl)} sx={{ maxWidth: 78, maxHeight: 42, objectFit: 'contain' }} /> : <Box component="svg" aria-hidden="true" viewBox="0 0 30 24" sx={{ width: 32, height: 28, flexShrink: 0, color: 'primary.main' }}><path fill="currentColor" d="M0 3.6a2 2 0 0 1 3-1.7L15 9.2l12-7.3a2 2 0 0 1 3 1.7v17.8a2 2 0 0 1-3 1.7l-3.3-2a2 2 0 0 1-1-1.7v-6.7L15 17.2l-7.7-4.5v6.7a2 2 0 0 1-1 1.7l-3.3 2a2 2 0 0 1-3-1.7z" style={{ color: 'inherit' }} /><path fill="#fff" fillOpacity=".25" d="M3 1.9 15 9.2v8L0 8.6v-5a2 2 0 0 1 3-1.7Z"/></Box>}
    <Typography component="span" sx={{ fontSize: 18, fontWeight: 600, letterSpacing: '.2px', color: 'text.primary', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{branding?.company_name || 'Nous'}</Typography>
  </Box>
}
