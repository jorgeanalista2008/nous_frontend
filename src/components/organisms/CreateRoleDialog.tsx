import { RoleFormDialog } from '@/components/organisms/RoleFormDialog'

type Props = { companyId: string; companyName: string; open: boolean; onClose: () => void; onCreated: () => void }
export function CreateRoleDialog({ companyId, companyName, open, onClose, onCreated }: Props) {
  return open ? <RoleFormDialog companyId={companyId} companyName={companyName} role={null} onClose={onClose} onSaved={onCreated} /> : null
}
