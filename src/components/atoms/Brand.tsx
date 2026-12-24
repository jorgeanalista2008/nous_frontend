import { Box, Typography } from '@mui/material'

export function Brand() {
  return <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, height: 32 }}>
    <Box component="svg" aria-hidden="true" viewBox="0 0 30 24" sx={{ width: 32, height: 28 }}><path fill="#9155fd" d="M0 3.6a2 2 0 0 1 3-1.7L15 9.2l12-7.3a2 2 0 0 1 3 1.7v17.8a2 2 0 0 1-3 1.7l-3.3-2a2 2 0 0 1-1-1.7v-6.7L15 17.2l-7.7-4.5v6.7a2 2 0 0 1-1 1.7l-3.3 2a2 2 0 0 1-3-1.7z"/><path fill="#fff" fillOpacity=".25" d="M3 1.9 15 9.2v8L0 8.6v-5a2 2 0 0 1 3-1.7Z"/></Box>
    <Typography component="span" sx={{ fontSize: 20, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '.2px', color: 'text.primary' }}>Nous</Typography>
  </Box>
}
