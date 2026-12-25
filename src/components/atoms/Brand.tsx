import { useState } from 'react'
import { Box, Typography, useTheme } from '@mui/material'
import type { CompanyBranding } from '@/lib/auth'
import { nousTokens } from '@/theme/tokens'

/** Identidad base de NOUS, conservando el logo personalizado de cada empresa. */
export function Brand({ branding, compact = false, inverse = false }: { branding?: CompanyBranding; compact?: boolean; inverse?: boolean }) {
  const [failedUrl, setFailedUrl] = useState('')
  const theme = useTheme()
  const logoUrl = branding?.has_logo ? '/api/auth/company-logo?v=' + encodeURIComponent(branding.logo_version || '') : ''
  const showLogo = !!logoUrl && logoUrl !== failedUrl
  const lightMark = inverse || theme.palette.mode === 'dark'
  return <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25, minHeight: 40, minWidth: 0 }} title={branding?.company_name || 'NOUS'}>
    {showLogo ? <Box component="img" src={logoUrl} alt={branding?.company_name || 'NOUS'} onError={() => setFailedUrl(logoUrl)} sx={{ display: 'block', maxWidth: compact ? 48 : 72, maxHeight: 38, objectFit: 'contain' }} /> : <Box component="span" aria-label="NOUS" sx={{ display: 'inline-flex', alignItems: 'center', gap: 1.25, flexShrink: 0 }}>
      <svg aria-hidden="true" width="36" height="34" viewBox="0 0 52 48" xmlns="http://www.w3.org/2000/svg">
        <path fill={lightMark ? '#FFFFFF' : nousTokens.brand.black} d="M12 0h24c6.6 0 10 3.6 10 10v8H33c-7 0-11 4-11 11v5c0 5.4-3.1 8-8 8h-4C3.6 42 0 38.4 0 32V12C0 4.5 4.5 0 12 0Z" />
        <path fill={nousTokens.brand.primary} stroke={lightMark ? '#FFFFFF' : 'none'} strokeWidth="1.25" d="M35 23h9c5 0 8 3 8 8v8c0 5-3 8-8 8H26V32c0-5.8 3.2-9 9-9Z" />
      </svg>
      {!compact && <Typography component="span" aria-hidden="true" sx={{ fontSize: 20, fontWeight: 800, letterSpacing: '.18em', color: inverse ? '#FFFFFF' : 'text.primary', lineHeight: 1 }}>NOUS</Typography>}
    </Box>}
    {!compact && branding?.company_name && <Typography component="span" variant="body2" sx={{ fontWeight: 700, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', color: 'text.secondary' }}>{branding.company_name}</Typography>}
  </Box>
}
