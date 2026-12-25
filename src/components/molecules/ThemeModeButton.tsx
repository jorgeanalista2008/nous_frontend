import { useLanguage } from '@/i18n/LanguageContext'
import { IconButton } from '@mui/material'
import { ActionIcon } from '@/components/atoms/ActionIcon'
import { useThemeMode } from '@/theme/ThemeModeContext'
export function ThemeModeButton() {
  const { t: translate } = useLanguage()
  const { mode, toggleMode } = useThemeMode()
  const label = mode === 'dark' ? translate('Activar modo claro') : translate('Activar modo oscuro')
  return <IconButton aria-label={label} title={label} onClick={toggleMode}><ActionIcon name={mode === 'dark' ? 'sun' : 'moon'} /></IconButton>
}
