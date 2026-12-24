import { backendUrl } from '@/lib/auth'
export type Company = { id: string; name: string; address: string | null; logo_url: string | null; active: boolean; created_at: string }
export async function getCompanies(token: string): Promise<{ status: number; companies: Company[] }> {
  const response = await fetch(backendUrl('/tenant'), { headers: { Authorization: `Bearer ${token}` }, cache: 'no-store' })
  if (response.status === 403 || response.status === 401) return { status: response.status, companies: [] }
  if (!response.ok) throw new Error('No se pudieron consultar las empresas')
  const body = await response.json()
  if (!Array.isArray(body.data)) throw new Error('Respuesta de empresas inválida')
  return { status: response.status, companies: body.data as Company[] }
}
