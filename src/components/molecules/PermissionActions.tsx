import { useLanguage } from '@/i18n/LanguageContext'
import { Box, Typography } from '@mui/material'
import { PermissionMark } from '@/components/atoms/PermissionMark'
type Props = { read: boolean; write: boolean; remove: boolean }
export function PermissionActions({ read, write, remove }: Props) {
  const { t: translate } = useLanguage()
  return <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5, minWidth: 180 }}>{[{ label: translate("Leer"), allowed: read }, { label: translate("Escribir"), allowed: write }, { label: translate("Eliminar"), allowed: remove }].map(item => <Typography key={item.label} variant="body2" component="span" sx={{ whiteSpace: 'nowrap' }}>{item.label}: <PermissionMark allowed={item.allowed} /></Typography>)}</Box>
}
