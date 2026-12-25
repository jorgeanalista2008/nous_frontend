import { useLanguage } from '@/i18n/LanguageContext'
import { StatusBadge } from '@/components/atoms/StatusBadge'

export function CompanyStatus({ active }: { active: boolean }) {
  const { t: translate } = useLanguage()
  return <StatusBadge active={active} activeLabel={translate("Activa")} inactiveLabel={translate("Suspendida")} />
}
