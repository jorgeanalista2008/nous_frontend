import { useLanguage } from '@/i18n/LanguageContext'
import Head from 'next/head'
import type { GetServerSideProps } from 'next'
import { useRouter } from 'next/router'
import { useState } from 'react'
import { Alert, Box, Button, Typography } from '@mui/material'
import { WorkspaceLayout } from '@/components/templates/WorkspaceLayout'
import { SectionHeading } from '@/components/molecules/SectionHeading'
import { AccessTableHeader } from '@/components/molecules/AccessTableHeader'
import { LicenseHistoryDialog } from '@/components/organisms/LicenseHistoryDialog'
import { EditLicenseAssignmentDialog } from '@/components/organisms/EditLicenseAssignmentDialog'
import { LicenseAssignmentDialog } from '@/components/organisms/LicenseAssignmentDialog'
import { LicenseAssignmentsTable } from '@/components/organisms/LicenseAssignmentsTable'
import { LicenseDialog } from '@/components/organisms/LicenseDialog'
import { LicenseTable } from '@/components/organisms/LicenseTable'
import { backendUrl, cookieName, currentUser, type SessionUser } from '@/lib/auth'
import type { LicensePlan, LicenseAssignment } from '@/lib/licenses'
import { getCompanies, type Company } from '@/lib/platform'
type Props = { user: SessionUser | null; plans: LicensePlan[]; companies: Company[]; assignments: LicenseAssignment[]; error?: string; forbidden?: boolean }
export const getServerSideProps: GetServerSideProps<Props> = async ({ req, res }) => {
  res.setHeader('Cache-Control', 'no-store'); const token = req.cookies[cookieName]
  if (!token) return { redirect: { destination: '/login', permanent: false } }
  try {
    const user = await currentUser(token); if (!user) return { redirect: { destination: '/login', permanent: false } }
    const response = await fetch(backendUrl('/platform/licenses'), { headers: { Authorization: `Bearer ${token}` }, cache: 'no-store' })
    if (response.status === 401) return { redirect: { destination: '/login', permanent: false } }
    if (response.status === 403) { res.statusCode = 403; return { props: { user, plans: [], companies: [], assignments: [], forbidden: true } } }
    if (!response.ok) throw new Error('No se pudieron consultar las licencias')
    const data = await response.json(); if (!Array.isArray(data.data)) throw new Error('Respuesta inválida')
    const [companyResult, assignmentResult] = await Promise.all([getCompanies(token), fetch(backendUrl('/platform/licenses/assignments'), { headers: { Authorization: `Bearer ${token}` }, cache: 'no-store' })])
    if (companyResult.status !== 200 || !assignmentResult.ok) throw new Error('No se pudieron consultar las asignaciones')
    const assignmentData = await assignmentResult.json(); if (!Array.isArray(assignmentData.data)) throw new Error('Respuesta de asignaciones inválida')
    return { props: { user, plans: data.data, companies: companyResult.companies, assignments: assignmentData.data } }
  } catch { res.statusCode = 503; return { props: { user: null, plans: [], companies: [], assignments: [], error: 'No se pudieron consultar las licencias. Inténtalo de nuevo.' } } }
}
export default function Licenses({ user, plans, companies, assignments, error, forbidden }: Props) {
  const { t: translate } = useLanguage()
  const router = useRouter(); const [historyAssignment, setHistoryAssignment] = useState<LicenseAssignment | null>(null); const [editingAssignment, setEditingAssignment] = useState<LicenseAssignment | null>(null); const [assigning, setAssigning] = useState(false); const [open, setOpen] = useState(false); const [editing, setEditing] = useState<LicensePlan | null>(null); const [search, setSearch] = useState(''); const [notice, setNotice] = useState('')
  const filtered = plans.filter(plan => `${plan.name} ${plan.description}`.toLocaleLowerCase().includes(search.trim().toLocaleLowerCase()))
  return <><Head><title>{translate("Licencias | Nous")}</title></Head><WorkspaceLayout user={user} menus={user?.menus} platformAdmin={!forbidden && !!user} currentPage="/platform/licenses" title={translate("Licencias")}>{error ? <Alert severity="error">{translate(error)}</Alert> : forbidden ? <Alert severity="error">{translate("No tienes acceso a la administración de plataforma.")}</Alert> : <><SectionHeading eyebrow={translate("ADMINISTRACIÓN DE PLATAFORMA")} title={translate("Licencias")} description={translate("Configura los planes disponibles para las empresas.")} action={<Button variant="contained" onClick={() => { setEditing(null); setOpen(true) }}>{translate("Crear licencia")}</Button>} /><Alert severity="info" sx={{ mt: 3 }}>{translate("Las funcionalidades se muestran como descripción del plan; todavía no limitan el acceso a módulos.")}</Alert>{notice && <Alert severity="success" sx={{ mt: 2 }} onClose={() => setNotice('')}>{translate(notice)}</Alert>}<AccessTableHeader value={search} onFilter={setSearch} label={translate("Buscar licencia")} /><LicenseTable plans={filtered} onEdit={plan => { setEditing(plan); setOpen(true) }} /><Box sx={{ mt: 5, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 2, flexWrap: 'wrap' }}><Box><Typography component="h2" variant="h6">{translate("Licencias por empresa")}</Typography><Typography variant="body2" color="text.secondary">{translate("El vencimiento genera un aviso y no bloquea el acceso.")}</Typography></Box><Button variant="contained" onClick={() => setAssigning(true)} disabled={!companies.length || !plans.some(plan => plan.active)}>{translate("Asignar licencia")}</Button></Box>{assignments.some(item => item.status === 'grace' || item.status === 'expired' || item.status === 'suspended') && <Alert severity="warning" sx={{ mt: 2 }}>{translate("Hay empresas con licencias en gracia, vencidas o suspendidas.")}</Alert>}<LicenseAssignmentsTable assignments={assignments} companyNames={Object.fromEntries(companies.map(company => [company.id, company.name]))} onEdit={setEditingAssignment} onHistory={setHistoryAssignment} />{historyAssignment && <LicenseHistoryDialog companyId={historyAssignment.tenantId} companyName={companies.find(company => company.id === historyAssignment.tenantId)?.name || historyAssignment.companyName} onClose={() => setHistoryAssignment(null)} />}{editingAssignment && <EditLicenseAssignmentDialog assignment={editingAssignment} companyName={companies.find(company => company.id === editingAssignment.tenantId)?.name || editingAssignment.companyName} plans={plans} onClose={() => setEditingAssignment(null)} onSaved={() => { setEditingAssignment(null); setNotice("Asignación actualizada."); void router.replace(router.asPath) }} />}{assigning && <LicenseAssignmentDialog companies={companies} plans={plans} onClose={() => setAssigning(false)} onSaved={() => { setAssigning(false); setNotice("Licencia asignada a la empresa."); void router.replace(router.asPath) }} />}{open && <LicenseDialog plan={editing} onClose={() => setOpen(false)} onSaved={() => { setOpen(false); setNotice("Licencia guardada."); void router.replace(router.asPath) }} />}</>}</WorkspaceLayout></>
}
