import Link from 'next/link'
import { Box, Typography } from '@mui/material'
import { TemplateIcon, type TemplateIconName } from '@/components/atoms/TemplateIcon'

type Props = { label: string; href?: string; active?: boolean; disabled?: boolean; depth?: number; onNavigate?: () => void; icon?: TemplateIconName }
export function NavigationItem({ label, href, active = false, disabled = false, depth = 0, onNavigate, icon }: Props) {
  const content = <Box sx={{ pl: 2.5 + depth * 2, pr: 2, py: 1.25, minHeight: 42, borderRadius: '0 24px 24px 0', background: active ? 'linear-gradient(98deg, #c6a7fe 0%, #9155fd 100%)' : 'transparent', color: active ? '#fff' : disabled ? 'text.disabled' : 'text.secondary', boxShadow: active ? '0 4px 8px -4px rgba(145,85,253,.5)' : 'none', display: 'flex', alignItems: 'center', gap: 1.5, '&:hover': { bgcolor: active ? undefined : 'rgba(58,53,65,.04)' } }}>
    {icon ? <TemplateIcon name={icon} sx={{ fontSize: 22 }} /> : <Box aria-hidden="true" sx={{ width: 12, height: 12, borderRadius: '50%', border: '1.5px solid', ml: .5, mr: .5 }} />}
    <Typography component="span" variant="body2" sx={{ flex: 1, fontSize: 15 }} fontWeight={active ? 600 : 400}>{label}</Typography>
    {disabled && <Typography component="span" variant="caption" sx={{ whiteSpace: 'nowrap' }}>Próximamente</Typography>}
  </Box>
  if (!href || disabled) return <Box aria-disabled="true">{content}</Box>
  return <Link href={href} aria-current={active ? 'page' : undefined} onClick={onNavigate} style={{ display: 'block', textDecoration: 'none' }}>{content}</Link>
}
