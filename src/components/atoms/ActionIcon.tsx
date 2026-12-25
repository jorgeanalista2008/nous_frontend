import { SvgIcon, type SvgIconProps } from '@mui/material'
import { Languages, Search, Moon, Sun, Settings, X } from 'lucide-react'

const icons = { language: Languages, search: Search, moon: Moon, sun: Sun, settings: Settings, close: X } as const
export function ActionIcon({ name, ...props }: SvgIconProps & { name: keyof typeof icons }) {
  return <SvgIcon component={icons[name]} inheritViewBox {...props} style={{ fill: 'none', ...props.style }} />
}
