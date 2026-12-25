import { useLanguage } from '@/i18n/LanguageContext'
import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { Box, ButtonBase, Dialog, DialogContent, Divider, IconButton, InputBase, List, ListItemButton, Typography } from '@mui/material'
import { ActionIcon } from '@/components/atoms/ActionIcon'
import { TemplateIcon, type TemplateIconName } from '@/components/atoms/TemplateIcon'
import { implementedRoute, visibleMenus, type MenuItem } from '@/lib/navigation'

type Entry = { label: string; href: string; group: string; icon: TemplateIconName }
function entriesFromMenus(items: MenuItem[], parent = 'Funciones'): Entry[] {
  return visibleMenus(items).flatMap(item => {
    const href = implementedRoute(item.route)
    return [...(href ? [{ label: item.label, href, group: parent, icon: 'view-dashboard-outline' as const }] : []), ...entriesFromMenus(item.children, item.label)]
  })
}
export function FeatureSearch({ menus, platformAdmin }: { menus?: MenuItem[]; platformAdmin: boolean }) {
  const { t: translate } = useLanguage()
  const router = useRouter(); const [open, setOpen] = useState(false); const [term, setTerm] = useState('')
  useEffect(() => { const key = (event: KeyboardEvent) => { if ((event.ctrlKey || event.metaKey) && (event.key === '/' || event.code === 'Slash')) { event.preventDefault(); setOpen(true) } }; window.addEventListener('keydown', key); return () => window.removeEventListener('keydown', key) }, [])
  const entries = useMemo(() => {
    const items: Entry[] = [{ label: translate("Inicio"), href: '/', group: translate("Espacio de trabajo"), icon: 'view-dashboard-outline' }, ...(platformAdmin ? [{ label: translate("Empresas"), href: '/platform/companies', group: translate("Plataforma"), icon: 'domain' as const }, { label: translate("Licencias"), href: '/platform/licenses', group: translate("Plataforma"), icon: 'check-circle-outline' as const }, { label: translate("Usuarios y accesos"), href: '/platform/access', group: translate("Plataforma"), icon: 'shield-account-outline' as const }] : []), ...entriesFromMenus(menus || []), { label: translate("Mi perfil"), href: '/profile', group: translate("Mi cuenta"), icon: 'account-outline' }, { label: translate("Configuración"), href: '/settings', group: translate("Mi cuenta"), icon: 'account-outline' }]
    return items.filter((item, index) => items.findIndex(other => other.href === item.href) === index).map(item => ({ ...item, label: translate(item.label), group: translate(item.group) }))
  }, [menus, platformAdmin, translate])
  const normalize = (value: string) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase()
  const filtered = entries.filter(item => normalize(item.label + ' ' + item.group).includes(normalize(term.trim())))
  const groups = [...new Set(filtered.map(item => item.group))]
  const close = () => { setOpen(false); setTerm('') }
  return <><ButtonBase onClick={() => setOpen(true)} aria-label={translate("Buscar funcionalidades")} sx={{ display: 'flex', gap: 1.25, color: 'text.secondary', borderRadius: 1, px: 1, py: .75 }}><ActionIcon name="search" sx={{ fontSize: 20 }} /><Typography variant="body2" sx={{ display: { xs: 'none', sm: 'block' }, color: 'text.secondary' }}>{translate("Buscar")}</Typography><Typography component="span" variant="caption" sx={{ display: { xs: 'none', lg: 'block' }, color: 'text.secondary', border: '1px solid', borderColor: 'divider', borderRadius: 1, px: .75 }}>Ctrl+/</Typography></ButtonBase>
    <Dialog open={open} onClose={close} fullWidth maxWidth="sm" aria-labelledby="feature-search-title" PaperProps={{ sx: { alignSelf: 'flex-start', mt: { xs: 4, sm: 7 }, minHeight: 360 } }}>
      <Box sx={{ display: 'flex', alignItems: 'center', px: 3, py: 2, gap: 1.5 }}><ActionIcon name="search" color="action" /><Typography id="feature-search-title" component="span" sx={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden' }}>{translate("Buscar funcionalidades")}</Typography><InputBase autoFocus fullWidth placeholder={translate("Buscar funcionalidades...")} value={term} onKeyDown={event => { if (event.key === 'Enter' && filtered[0]) { event.preventDefault(); void router.push(filtered[0].href); close() } }} onChange={event => setTerm(event.target.value)} inputProps={{ 'aria-label': translate("Buscar funcionalidades") }} /><Typography variant="caption" color="text.secondary">[esc]</Typography><IconButton aria-label={translate("Cerrar búsqueda")} onClick={close} size="small"><ActionIcon name="close" fontSize="small" /></IconButton></Box><Divider />
      <DialogContent sx={{ px: { xs: 2, sm: 4 }, py: 4 }}>{filtered.length ? <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, minmax(0, 1fr))' }, columnGap: 4, rowGap: 3 }}>{groups.map(group => <Box key={group}><Typography variant="overline" sx={{ display: 'block', color: 'text.secondary', fontSize: 10, fontWeight: 700, letterSpacing: '.08em', mb: 1, px: 1.5 }}>{group}</Typography><List disablePadding>{filtered.filter(item => item.group === group).map(item => <ListItemButton component={Link} href={item.href} key={item.href} onClick={close} sx={{ borderRadius: 1, px: 1.5, py: 1, gap: 1.5 }}><TemplateIcon name={item.icon} sx={{ fontSize: 19, color: 'text.secondary' }} /><Typography variant="body2" fontWeight={500}>{item.label}</Typography></ListItemButton>)}</List></Box>)}</Box> : <Typography variant="body2" color="text.secondary" sx={{ p: 2 }}>{translate("No se encontraron funcionalidades.")}</Typography>}</DialogContent>
    </Dialog></>
}
