import { Box, Chip } from '@mui/material'

export function StatusBadge({ active, activeLabel = 'Activo', inactiveLabel = 'Inactivo' }: { active: boolean; activeLabel?: string; inactiveLabel?: string }) {
  const color = active ? '#16835a' : '#a76900'
  return <Chip size="small" label={<Box component="span" sx={{ display: 'flex', alignItems: 'center', gap: .7 }}><Box component="span" sx={{ width: 6, height: 6, borderRadius: '50%', bgcolor: color }} />{active ? activeLabel : inactiveLabel}</Box>} sx={{ height: 24, color, bgcolor: active ? '#eaf8f1' : '#fff5df', border: '1px solid', borderColor: active ? '#b7ead0' : '#f3dca7', fontWeight: 600, fontSize: '.75rem' }} />
}
