import { createTheme } from '@mui/material/styles'
import type { CompanyBranding } from '@/lib/auth'

// Valores de la paleta y tipografía de plantilla_gs/src/@core/theme.
export function createCompanyTheme(branding?: CompanyBranding) {
  const valid = (value: string | null | undefined) => value && /^#[0-9a-f]{6}$/i.test(value) ? value : undefined
  const primary = valid(branding?.primary_color)
  const secondary = valid(branding?.secondary_color)
  return createTheme({
  palette: {
    primary: primary ? { main: primary } : { main: '#9155FD', light: '#9E69FD', dark: '#804BDF' },
    ...(secondary ? { secondary: { main: secondary } } : {}),
    contrastThreshold: 4.5,
    success: { main: '#56CA00' }, warning: { main: '#FFB400' }, info: { main: '#16B1FF' },
    background: { default: '#F4F5FA', paper: '#ffffff' },
    text: { primary: 'rgba(58, 53, 65, 0.87)', secondary: 'rgba(58, 53, 65, 0.6)' },
    divider: 'rgba(58, 53, 65, 0.12)'
  },
  typography: { fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Arial, sans-serif', h6: { fontWeight: 500, letterSpacing: '.15px' }, button: { textTransform: 'uppercase', fontWeight: 500, letterSpacing: '.3px' }, body2: { letterSpacing: '.15px', lineHeight: 1.5 } },
  shape: { borderRadius: 6 },
  components: {
    MuiTableContainer: { styleOverrides: { root: { borderRadius: 10, overflowX: 'auto' } } },
    MuiTableCell: { styleOverrides: { head: { backgroundColor: '#eef2f7', color: '#52627b', fontSize: '.7rem', fontWeight: 700, letterSpacing: '.04em', textTransform: 'uppercase', whiteSpace: 'nowrap', padding: '12px 16px', borderBottom: '1px solid #e1e7ef' }, body: { fontSize: '.8125rem', padding: '12px 16px', borderBottom: '1px solid #edf0f5' } } },
    MuiTableRow: { styleOverrides: { root: { '&:last-child td': { borderBottom: 0 }, '&:hover td': { backgroundColor: '#fafbfe' } } } },
    MuiButton: { defaultProps: { disableElevation: false } },
    MuiCard: { styleOverrides: { root: { boxShadow: '0px 2px 10px 0px rgba(58,53,65,.1)' } } },
    MuiCardHeader: { styleOverrides: { root: { padding: '20px' }, title: { fontSize: '1.125rem', lineHeight: 1.6, fontWeight: 500 }, subheader: { fontSize: '.875rem' } } },
    MuiCardContent: { styleOverrides: { root: { padding: '20px', '&:last-child': { paddingBottom: '20px' } } } }
  }
})
}

export const theme = createCompanyTheme()
