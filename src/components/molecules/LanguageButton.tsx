import { useState } from 'react'
import { Box, IconButton, Menu, MenuItem, Typography } from '@mui/material'
import { ActionIcon } from '@/components/atoms/ActionIcon'
import { useLanguage } from '@/i18n/LanguageContext'
export function LanguageButton() {
  const { locale, setLocale, persistenceAvailable } = useLanguage(); const [anchor, setAnchor] = useState<HTMLElement | null>(null)
  return <><IconButton aria-label={locale === 'es' ? 'Cambiar idioma' : 'Change language'} title={locale === 'es' ? 'Cambiar idioma' : 'Change language'} aria-haspopup="menu" aria-expanded={Boolean(anchor)} onClick={event => setAnchor(event.currentTarget)} sx={{ gap: .5 }}><ActionIcon name="language" sx={{ fontSize: 20 }} /><Typography component="span" variant="caption" fontWeight={700} sx={{ display: { xs: 'none', sm: 'block' } }}>{locale.toUpperCase()}</Typography></IconButton><Menu anchorEl={anchor} open={Boolean(anchor)} onClose={() => setAnchor(null)}><MenuItem selected={locale === 'es'} onClick={() => { setLocale('es'); setAnchor(null) }}><Box component="span" lang="es">Español</Box></MenuItem><MenuItem selected={locale === 'en'} onClick={() => { setLocale('en'); setAnchor(null) }}><Box component="span" lang="en">English</Box></MenuItem>{!persistenceAvailable && <Typography variant="caption" color="text.secondary" sx={{ display: 'block', px: 2, py: 1, maxWidth: 240 }}>{locale === 'es' ? 'El navegador no pudo guardar el idioma.' : 'Your browser could not save the language.'}</Typography>}</Menu></>
}
