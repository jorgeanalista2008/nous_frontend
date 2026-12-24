import type { ReactNode } from 'react'
import { Box, Typography } from '@mui/material'

type Props = { eyebrow: string; title: string; description: string; action?: ReactNode }
export function SectionHeading({ eyebrow, title, description, action }: Props) {
  return <Box sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 2, alignItems: 'center' }}><Box><Typography variant="overline" color="primary.dark" fontWeight={700}>{eyebrow}</Typography><Typography component="h1" variant="h4" fontWeight={700}>{title}</Typography><Typography color="text.secondary" sx={{ mt: 1 }}>{description}</Typography></Box>{action}</Box>
}
