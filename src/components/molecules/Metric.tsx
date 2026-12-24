import { Box, Typography } from '@mui/material'
export function Metric({ label, value }: { label: string; value: number }) {
  return <Box><Typography variant="body2" color="text.secondary">{label}</Typography><Typography variant="h4" component="p" fontWeight={700} sx={{ mt: 1 }}>{value}</Typography></Box>
}
