import type { ReactNode } from 'react'
import { Box, Typography } from '@mui/material'

type Props = { eyebrow: string; title: string; description: string; action?: ReactNode }
export function SectionHeading({ eyebrow, title, description, action }: Props) {
  return <Box sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 2, alignItems: 'center' }}><Box><Typography variant="overline" sx={{ color: theme => theme.palette.mode === 'dark' ? theme.palette.primary.light : theme.palette.primary.main, letterSpacing: '.08em', fontWeight: 700 }}>{eyebrow}</Typography><Typography component="h1" variant="h4" sx={{ fontSize: { xs: '1.6rem', md: '1.9rem' } }}>{title}</Typography><Typography color="text.secondary" variant="body2" sx={{ mt: 1 }}>{description}</Typography></Box>{action}</Box>
}
