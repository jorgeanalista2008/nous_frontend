import { SvgIcon, type SvgIconProps } from '@mui/material'
import { House, Building2, Users, ShieldCheck, Menu, LogOut, UserRound, ChevronDown, ChevronRight, Building, CircleCheck, CirclePause, LayoutDashboard } from 'lucide-react'

const icons = {
  'home-outline': House,
  domain: Building2,
  'account-group-outline': Users,
  'shield-account-outline': ShieldCheck,
  menu: Menu,
  logout: LogOut,
  'account-outline': UserRound,
  'chevron-down': ChevronDown,
  'chevron-right': ChevronRight,
  'office-building-outline': Building,
  'check-circle-outline': CircleCheck,
  'pause-circle-outline': CirclePause,
  'view-dashboard-outline': LayoutDashboard
} as const

export type TemplateIconName = keyof typeof icons
export function TemplateIcon({ name, ...props }: SvgIconProps & { name: TemplateIconName }) {
  return <SvgIcon component={icons[name]} inheritViewBox {...props} style={{ fill: 'none', ...props.style }} />
}
