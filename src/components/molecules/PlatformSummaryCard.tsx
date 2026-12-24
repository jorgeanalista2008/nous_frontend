// Adaptado de plantilla_gs/src/@core/components/card-statistics/card-stats-vertical.
import Link from 'next/link'
import { Avatar, Button, Card, CardContent, Typography } from '@mui/material'
import { TemplateIcon, type TemplateIconName } from '@/components/atoms/TemplateIcon'
type Props = { title: string; value: string | number; detail: string; icon: TemplateIconName; href: string; linkLabel: string }
export function PlatformSummaryCard({ title, value, detail, icon, href, linkLabel }: Props) {
  return <Card sx={{ height: '100%' }}><CardContent><Avatar sx={{ bgcolor: 'primary.main', width: 40, height: 40, mb: 2 }}><TemplateIcon name={icon} fontSize="small" /></Avatar><Typography variant="body2" fontWeight={600}>{title}</Typography><Typography variant="h6" sx={{ mt: .5 }}>{value}</Typography><Typography variant="caption" color="text.secondary" component="p" sx={{ mt: .5 }}>{detail}</Typography><Button component={Link} href={href} size="small" sx={{ mt: 1, ml: -1 }}>{linkLabel}</Button></CardContent></Card>
}
