import { useLanguage } from '@/i18n/LanguageContext'
import { alpha } from '@mui/material/styles'
import { Box, Chip } from '@mui/material'

export function StatusBadge({ active, activeLabel = 'Activo', inactiveLabel = 'Inactivo' }: { active: boolean; activeLabel?: string; inactiveLabel?: string }) {
  const { t: translate } = useLanguage()
  return <Chip size="small" label={<Box component="span" sx={{ display: 'flex', alignItems: 'center', gap: .7 }}><Box component="span" sx={{ width: 6, height: 6, borderRadius: '50%', bgcolor: active ? 'success.main' : 'warning.main' }} />{translate(active ? activeLabel : inactiveLabel)}</Box>} sx={theme => ({ height: 24, color: active ? (theme.palette.mode === 'dark' ? '#86EFAC' : '#166534') : (theme.palette.mode === 'dark' ? '#FCD98C' : '#92400E'), bgcolor: alpha(active ? theme.palette.success.main : theme.palette.warning.main, theme.palette.mode === 'dark' ? .16 : .10), border: '1px solid', borderColor: alpha(active ? theme.palette.success.main : theme.palette.warning.main, .3), fontWeight: 700, fontSize: '.75rem' })} />
}
