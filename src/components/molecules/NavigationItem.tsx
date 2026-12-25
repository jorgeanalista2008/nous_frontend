import { useLanguage } from '@/i18n/LanguageContext'
import Link from 'next/link'
import { alpha } from '@mui/material/styles'
import { Box, Typography } from '@mui/material'
import { TemplateIcon, type TemplateIconName } from '@/components/atoms/TemplateIcon'

type Props = { label: string; href?: string; active?: boolean; disabled?: boolean; depth?: number; collapsed?: boolean; onNavigate?: () => void; icon?: TemplateIconName }
export function NavigationItem({ label, href, active = false, disabled = false, depth = 0, collapsed = false, onNavigate, icon }: Props) {
  const { t: translate } = useLanguage()
  const content = <Box sx={theme => ({ pl: collapsed ? 1.5 : 2 + depth * 2, pr: collapsed ? 1.5 : 2, py: 1, minHeight: 42, borderRadius: 1, borderLeft: '3px solid', borderColor: active ? theme.palette.primary.main : 'transparent', backgroundColor: active ? alpha(theme.palette.primary.main, theme.palette.mode === 'dark' ? .2 : .07) : 'transparent', color: active ? (theme.palette.mode === 'dark' ? theme.palette.text.primary : theme.palette.primary.main) : disabled ? theme.palette.text.disabled : theme.palette.text.secondary, display: 'flex', alignItems: 'center', justifyContent: collapsed ? 'center' : 'flex-start', gap: 1.5, '&:hover': { backgroundColor: active ? undefined : theme.palette.action.hover } })}>
    {icon ? <TemplateIcon name={icon} sx={{ fontSize: 20, flexShrink: 0 }} /> : <Box aria-hidden="true" sx={{ width: 8, height: 8, borderRadius: '50%', border: '1.5px solid', mx: .75, flexShrink: 0 }} />}
    {!collapsed && <Typography component="span" variant="body2" sx={{ flex: 1, fontSize: 13 }} fontWeight={active ? 700 : 500}>{label}</Typography>}
    {!collapsed && disabled && <Typography component="span" variant="caption" sx={{ whiteSpace: 'nowrap' }}>{translate("Próximamente")}</Typography>}
  </Box>
  if (!href || disabled) return <Box aria-disabled="true" aria-label={collapsed ? label : undefined} title={label}>{content}</Box>
  return <Link href={href} aria-label={collapsed ? label : undefined} aria-current={active ? 'page' : undefined} title={collapsed ? label : undefined} onClick={onNavigate} style={{ display: 'block', textDecoration: 'none' }}>{content}</Link>
}
