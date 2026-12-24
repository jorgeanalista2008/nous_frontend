import type { NextApiRequest, NextApiResponse } from 'next'
import { backendUrl, sameOrigin, sessionCookie } from '@/lib/auth'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') return res.status(405).end()
  if (!sameOrigin(req)) return res.status(403).json({ message: 'Solicitud no permitida' })
  const { identifier, password, tenant_id } = req.body || {}
  if (typeof identifier !== 'string' || typeof password !== 'string' || !identifier.trim() || !password || (tenant_id && typeof tenant_id !== 'string')) return res.status(400).json({ message: 'Completa los datos de acceso.' })
  try {
    const response = await fetch(backendUrl('/auth/login'), { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ identifier: identifier.trim(), password, ...(tenant_id?.trim() ? { tenant_id: tenant_id.trim() } : {}) }) })
    const data = await response.json()
    if (!response.ok) return res.status(response.status).json({ message: typeof data.message === 'string' ? data.message : 'No se pudo iniciar sesión.' })
    res.setHeader('Cache-Control', 'no-store')
    if (data.requires_company_selection === true && Array.isArray(data.companies)) return res.status(200).json({ requires_company_selection: true, companies: data.companies })
    if (typeof data.access_token !== 'string' || typeof data.expires_at !== 'string') throw new Error('Respuesta de autenticación inválida')
    const maxAge = Math.floor((Date.parse(data.expires_at) - Date.now()) / 1000)
    if (!Number.isFinite(maxAge) || maxAge <= 0) throw new Error('Fecha de expiración inválida')
    res.setHeader('Set-Cookie', sessionCookie(data.access_token, maxAge))
    res.setHeader('Cache-Control', 'no-store')
    return res.status(200).json({ ok: true })
  } catch {
    return res.status(503).json({ message: 'No se pudo conectar con el servidor. Inténtalo de nuevo.' })
  }
}
