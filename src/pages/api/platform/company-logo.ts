import type { NextApiRequest, NextApiResponse } from 'next'
import { backendUrl, cookieName, sameOrigin } from '@/lib/auth'
export const config = { api: { bodyParser: { sizeLimit: '2mb' } } }
const uuid = /^[a-f\d]{8}-(?:[a-f\d]{4}-){3}[a-f\d]{12}$/i
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (!['GET', 'POST', 'DELETE'].includes(req.method || '')) return res.status(405).end()
  if (req.method !== 'GET' && !sameOrigin(req)) return res.status(403).json({ message: 'Solicitud no permitida.' })
  const token = req.cookies[cookieName]; if (!token) return res.status(401).json({ message: 'Inicia sesión para continuar.' })
  const { id } = req.query; if (typeof id !== 'string' || !uuid.test(id)) return res.status(400).json({ message: 'Empresa inválida.' })
  try {
    const response = await fetch(backendUrl(`/platform/company-profiles/${id}/logo`), { method: req.method, headers: { Authorization: `Bearer ${token}`, ...(req.method === 'POST' ? { 'Content-Type': 'application/json' } : {}) }, ...(req.method === 'POST' ? { body: JSON.stringify(req.body) } : {}), cache: 'no-store' })
    res.setHeader('Cache-Control', 'private, no-store'); res.setHeader('X-Content-Type-Options', 'nosniff'); res.setHeader('Content-Security-Policy', "default-src 'none'; sandbox")
    if (req.method === 'GET' && response.ok) { res.setHeader('Content-Type', response.headers.get('content-type') || 'application/octet-stream'); return res.status(response.status).send(Buffer.from(await response.arrayBuffer())) }
    return res.status(response.status).json(await response.json())
  } catch { return res.status(503).json({ message: 'No se pudo conectar con el servidor.' }) }
}
