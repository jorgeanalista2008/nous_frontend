import { StatusBadge } from '@/components/atoms/StatusBadge'

export function CompanyStatus({ active }: { active: boolean }) {
  return <StatusBadge active={active} activeLabel="Activa" inactiveLabel="Suspendida" />
}
