import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { CssBaseline, GlobalStyles, ThemeProvider } from '@mui/material'
import { createCompanyTheme } from '@/theme'
import type { CompanyBranding } from '@/lib/auth'

type Mode = 'light' | 'dark'
const Context = createContext<{ mode: Mode; toggleMode: () => void; persistenceAvailable: boolean }>({ mode: 'light', toggleMode: () => {}, persistenceAvailable: true })
export const useThemeMode = () => useContext(Context)
export function WorkspaceThemeProvider({ userId, branding, children }: { userId?: string; branding?: CompanyBranding; children: ReactNode }) {
  const [mode, setMode] = useState<Mode>('light'); const [persistenceAvailable, setPersistenceAvailable] = useState(true)
  useEffect(() => { try { setMode(userId && localStorage.getItem(`nous-theme:${userId}`) === 'dark' ? 'dark' : 'light'); setPersistenceAvailable(true) } catch { setMode('light'); setPersistenceAvailable(false) } }, [userId])
  const toggleMode = useCallback(() => { const next = mode === 'light' ? 'dark' : 'light'; setMode(next); try { if (userId) localStorage.setItem(`nous-theme:${userId}`, next) } catch { setPersistenceAvailable(false) } }, [mode, userId])
  const theme = useMemo(() => createCompanyTheme(branding, mode), [branding?.primary_color, branding?.secondary_color, mode])
  const value = useMemo(() => ({ mode, toggleMode, persistenceAvailable }), [mode, toggleMode, persistenceAvailable])
  return <Context.Provider value={value}><ThemeProvider theme={theme}><CssBaseline /><GlobalStyles styles={{ ':root': { '--nous-link-color': mode === 'dark' ? theme.palette.primary.light : theme.palette.primary.main, '--nous-focus-color': mode === 'dark' ? theme.palette.primary.light : theme.palette.primary.main } }} />{children}</ThemeProvider></Context.Provider>
}
