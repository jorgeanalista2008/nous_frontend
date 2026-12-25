import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import english from './en.json'

export type Locale = 'es' | 'en'
type Parameters = Record<string, string | number>
type Language = { locale: Locale; setLocale: (locale: Locale) => void; persistenceAvailable: boolean; t: (text: string | null | undefined, values?: Parameters) => string }
const translations: Record<string, string> = english
const fallback: Language = { locale: 'es', setLocale: () => {}, persistenceAvailable: true, t: text => text || '' }
const Context = createContext<Language>(fallback)
export const useLanguage = () => useContext(Context)
export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLanguage] = useState<Locale>('es'); const [persistenceAvailable, setPersistenceAvailable] = useState(true)
  useEffect(() => { try { if (localStorage.getItem('nous-language') === 'en') setLanguage('en') } catch { setLanguage('es'); setPersistenceAvailable(false) } }, [])
  useEffect(() => { document.documentElement.lang = locale }, [locale])
  const setLocale = useCallback((next: Locale) => { setLanguage(next); try { localStorage.setItem('nous-language', next) } catch { setPersistenceAvailable(false) } }, [])
  const t = useCallback((text: string | null | undefined, values?: Parameters) => {
    const source = text || ''; const result = locale === 'en' ? translations[source] || source : source
    return values ? result.replace(/\{([a-zA-Z0-9_]+)\}/g, (match, key: string) => values[key] === undefined ? match : String(values[key])) : result
  }, [locale])
  const value = useMemo(() => ({ locale, setLocale, persistenceAvailable, t }), [locale, setLocale, persistenceAvailable, t])
  return <Context.Provider value={value}>{children}</Context.Provider>
}
