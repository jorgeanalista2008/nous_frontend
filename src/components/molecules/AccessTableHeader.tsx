// Adaptado de plantilla_gs/src/views/apps/user/list/TableHeader.tsx.
import { Box, TextField } from '@mui/material'
type Props = { value: string; onFilter: (value: string) => void; label: string }
export function AccessTableHeader({ value, onFilter, label }: Props) {
  return <Box sx={{ p: 5, pb: 3, display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between' }}><TextField size="small" value={value} sx={{ mb: 2 }} label={label} onChange={event => onFilter(event.target.value)} /></Box>
}
