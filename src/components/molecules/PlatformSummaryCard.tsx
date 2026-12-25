import Link from 'next/link'
import { alpha } from '@mui/material/styles'
import { Avatar, Button, Card, CardContent, Typography } from '@mui/material'
import { TemplateIcon, type TemplateIconName } from '@/components/atoms/TemplateIcon'
type Props = { title: string; value: string | number; detail: string; icon: TemplateIconName; href: string; linkLabel: string }
export function PlatformSummaryCard({ title, value, detail, icon, href, linkLabel }: Props) {
  return <Card sx={{ height: '100%' }}><CardContent><Avatar variant="rounded" sx={theme => ({ bgcolor: alpha(theme.palette.primary.main, .1), color: theme.palette.mode === 'dark' ? theme.palette.primary.light : theme.palette.primary.main, width: 38, height: 38, mb: 2 })}><TemplateIcon name={icon} fontSize="small" /></Avatar><Typography variant="body2" fontWeight={700}>{title}</Typography><Typography variant="h5" sx={{ mt: 1 }}>{value}</Typography><Typography variant="caption" color="text.secondary" component="p" sx={{ mt: .5 }}>{detail}</Typography><Button component={Link} href={href} size="small" sx={{ mt: 1, ml: -1 }}>{linkLabel}</Button></CardContent></Card>
}
