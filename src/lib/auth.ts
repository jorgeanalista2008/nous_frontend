import type { IncomingMessage } from 'http'
import type { MenuItem } from '@/lib/navigation'

export type CompanyBranding = { company_name: string | null; primary_color: string | null; secondary_color: string | null; has_logo: boolean; logo_version: string | null }
export type SessionUser = { branding?: CompanyBranding;  id: string; email: string; full_name: string; tenant_id: string; role: { name: string }; menus: MenuItem[]; module_access: Record<string, { read: boolean; write: boolean; delete: boolean; permission_codes: string[] }> }
const backend = process.env.BACKEND_URL || 'http://localhost:3000'
export const cookieName = 'nous_session'

export async function currentUser(token: string): Promise<SessionUser | null> {
  const response = await fetch(`${backend}/auth/me`, { headers: { Authorization: `Bearer ${token}` }, cache: 'no-store' })
  if (response.status === 401 || response.status === 403) return null
  if (!response.ok) throw new Error('No fue posible consultar la sesión')
  return response.json() as Promise<SessionUser>
}
export function backendUrl(path: string) { return `${backend}${path}` }
export function sameOrigin(req: IncomingMessage): boolean {
  const origin = req.headers.origin
  if (!origin) return false
  try { return new URL(origin).host === req.headers.host } catch { return false }
}
export function sessionCookie(token: string, maxAge: number) {
  return `${cookieName}=${encodeURIComponent(token)}; Path=/; HttpOnly; SameSite=Strict; Max-Age=${maxAge}${process.env.NODE_ENV === 'production' ? '; Secure' : ''}`
}
