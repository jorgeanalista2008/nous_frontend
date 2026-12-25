import { useLanguage } from '@/i18n/LanguageContext'
import { Box } from '@mui/material'
export function PermissionMark({ allowed }: { allowed: boolean }) {
  const { t: translate } = useLanguage()
  return <Box component="span" aria-label={allowed ? translate("Permitido") : translate("No concedido")} sx={{ color: allowed ? 'success.main' : 'text.disabled', fontWeight: allowed ? 700 : 400 }}>{allowed ? translate("Sí") : '—'}</Box>
}
