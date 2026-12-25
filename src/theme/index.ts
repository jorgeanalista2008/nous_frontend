import { createTheme, getContrastRatio, lighten } from '@mui/material/styles'
import type { CompanyBranding } from '@/lib/auth'
import { nousTokens as tokens } from './tokens'

function readableOnDark(color: string, background: string) {
  let result = color
  for (let i = 0; i < 12 && getContrastRatio(result, background) < 4.5; i++) result = lighten(result, .12)
  return result
}

export function createCompanyTheme(branding?: CompanyBranding, mode: 'light' | 'dark' = 'light') {
  const valid = (value: string | null | undefined) => value && /^#[0-9a-f]{6}$/i.test(value) ? value : undefined
  const dark = mode === 'dark'
  const surface = dark ? tokens.dark.surface : tokens.light.surface
  const background = dark ? tokens.dark.background : tokens.light.background
  const brandPrimary = valid(branding?.primary_color) || tokens.brand.primary
  const primary = dark ? readableOnDark(brandPrimary, surface) : brandPrimary
  const secondary = valid(branding?.secondary_color)
  const primaryText = getContrastRatio(primary, '#FFFFFF') >= 4.5 ? '#FFFFFF' : '#0A0A0A'
  const primaryLight = dark ? primary : lighten(primary, .2)
  const error = dark ? readableOnDark(tokens.semantic.error, surface) : tokens.semantic.error
  const errorText = getContrastRatio(error, '#FFFFFF') >= 4.5 ? '#FFFFFF' : '#0A0A0A'
  return createTheme({
    spacing: tokens.spacingUnit * 2,
    palette: {
      mode,
      primary: { main: primary, light: primaryLight, contrastText: primaryText },
      ...(secondary ? { secondary: { main: secondary } } : { secondary: { main: '#526174' } }),
      success: { main: tokens.semantic.success, contrastText: '#06180B' },
      warning: { main: tokens.semantic.warning, contrastText: '#241300' },
      error: { main: error, contrastText: errorText },
      info: { main: primary, contrastText: primaryText },
      background: { default: background, paper: surface },
      text: { primary: dark ? tokens.dark.text : tokens.light.text, secondary: dark ? tokens.dark.textSecondary : tokens.light.textOnBackground },
      divider: dark ? tokens.dark.border : tokens.light.border,
      contrastThreshold: 4.5
    },
    typography: {
      fontFamily: 'Manrope, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif',
      fontSize: 14,
      allVariants: { fontVariantNumeric: 'tabular-nums' },
      h4: { fontWeight: 800, letterSpacing: '-.03em' },
      h5: { fontWeight: 700, letterSpacing: '-.025em' },
      h6: { fontWeight: 700, letterSpacing: '-.015em' },
      subtitle1: { fontWeight: 600 },
      button: { textTransform: 'none', fontWeight: 700, letterSpacing: 0 },
      body2: { lineHeight: 1.55 }
    },
    shape: { borderRadius: tokens.radius.control },
    transitions: { duration: { shortest: tokens.transition.duration, shorter: tokens.transition.duration, short: 200, standard: 220, complex: 250, enteringScreen: 200, leavingScreen: 160 } },
    components: {
      MuiButton: { defaultProps: { disableElevation: true }, styleOverrides: { root: { borderRadius: tokens.radius.control, minHeight: 36, paddingInline: 16 }, contained: { boxShadow: 'none' } } },
      MuiIconButton: { styleOverrides: { root: { borderRadius: tokens.radius.control } } },
      MuiPaper: { styleOverrides: { outlined: { borderColor: dark ? tokens.dark.border : tokens.light.border } } },
      MuiCard: { defaultProps: { variant: 'outlined' }, styleOverrides: { root: { borderRadius: tokens.radius.card, boxShadow: dark ? 'none' : tokens.elevation.card, backgroundImage: 'none' } } },
      MuiCardHeader: { styleOverrides: { root: { padding: '20px 24px' }, title: { fontSize: '1rem', fontWeight: 700 }, subheader: { fontSize: '.8125rem' } } },
      MuiCardContent: { styleOverrides: { root: { padding: '20px 24px', '&:last-child': { paddingBottom: 24 } } } },
      MuiDialog: { styleOverrides: { paper: { borderRadius: tokens.radius.dialog, backgroundImage: 'none' } } },
      MuiMenu: { styleOverrides: { paper: { boxShadow: tokens.elevation.menu } } },
      MuiTableContainer: { styleOverrides: { root: { borderRadius: tokens.radius.card, overflowX: 'auto' } } },
      MuiTableCell: { styleOverrides: { head: { backgroundColor: dark ? '#202D40' : '#F1F4F8', color: dark ? '#CBD5E1' : '#46576C', fontSize: '.6875rem', fontWeight: 700, letterSpacing: '.04em', textTransform: 'uppercase', whiteSpace: 'nowrap', padding: '12px 16px', borderColor: dark ? tokens.dark.border : tokens.light.border }, body: { fontSize: '.8125rem', padding: '12px 16px', borderColor: dark ? tokens.dark.border : tokens.light.border } } },
      MuiTableRow: { styleOverrides: { root: { '&:last-child td': { borderBottom: 0 }, '&:hover td': { backgroundColor: dark ? 'rgba(255,255,255,.035)' : '#F8FAFC' } } } },
      MuiChip: { styleOverrides: { root: { fontWeight: 600, borderRadius: tokens.radius.control } } },
      MuiTabs: { styleOverrides: { indicator: { height: 3, borderRadius: 3 } } },
      MuiOutlinedInput: { styleOverrides: { root: { borderRadius: tokens.radius.control } } }
    }
  })
}
export const theme = createCompanyTheme()
