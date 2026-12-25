import { useLanguage } from '@/i18n/LanguageContext'
import { Box, Button, TextField } from '@mui/material'

type Props = { label: string; value: string; fallback: string; onChange: (value: string) => void; disabled?: boolean }
export function CompanyColorField({ label, value, fallback, onChange, disabled }: Props) {
  const { t: translate } = useLanguage()
  const valid = /^#[0-9a-f]{6}$/i.test(value)
  return <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}><TextField label={label} value={value} onChange={event => onChange(event.target.value)} placeholder={fallback} helperText={translate("Hexadecimal de 6 dígitos; vacío usa el color predeterminado.")} inputProps={{ maxLength: 7 }} size="small" fullWidth disabled={disabled} /><Box component="input" type="color" aria-label={translate('Elegir {label}', { label: label.toLocaleLowerCase() })} value={valid ? value : fallback} onChange={(event: React.ChangeEvent<HTMLInputElement>) => onChange(event.target.value.toUpperCase())} disabled={disabled} sx={{ width: 40, height: 40, p: .25, border: '1px solid', borderColor: 'divider', borderRadius: 1, cursor: 'pointer' }} /><Button size="small" onClick={() => onChange('')} disabled={disabled || !value}>{translate("Restablecer")}</Button></Box>
}
