/** Identidad base de NOUS. Las empresas pueden personalizar sus colores. */
export const nousTokens = {
  brand: { primary: '#1936F5', black: '#0A0A0A' },
  light: {
    background: '#F5F6F8', surface: '#FFFFFF', text: '#0A0A0A',
    textSecondary: '#64748B', textOnBackground: '#5A6A80', border: '#E2E8F0'
  },
  dark: {
    background: '#0D1420', surface: '#172131', text: '#F8FAFC',
    textSecondary: '#C1CDDD', border: '#344257'
  },
  semantic: { success: '#16A34A', warning: '#D97706', error: '#DC2626' },
  radius: { control: 6, card: 8, dialog: 10 },
  elevation: { card: '0 1px 3px rgba(15, 23, 42, 0.06)', menu: '0 12px 28px rgba(15, 23, 42, 0.14)' },
  spacingUnit: 4,
  transition: { duration: 160 }
} as const
