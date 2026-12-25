import type { NextApiRequest, NextApiResponse } from 'next'
import { backendUrl, cookieName, sameOrigin } from '@/lib/auth'
const uuid = /^[a-f\d]{8}-(?:[a-f\d]{4}-){3}[a-f\d]{12}$/i
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (!['GET', 'POST', 'PUT', 'PATCH'].includes(req.method || '')) return res.status(405).end()
  if (req.method !== 'GET' && !sameOrigin(req)) return res.status(403).json({ message: 'Solicitud no permitida.' })
  const token = req.cookies[cookieName]; if (!token) return res.status(401).json({ message: 'Inicia sesión para continuar.' })
  const { id, action } = req.query
  if (action !== undefined && !((action === 'assign' && req.method === 'POST') || (action === 'edit-assignment' && req.method === 'PATCH') || (action === 'history' && req.method === 'GET'))) return res.status(400).json({ message: 'Acción inválida.' })
  if (req.method === 'GET' && action !== 'history') return res.status(400).json({ message: 'Acción inválida.' })
  if ((action === 'assign' || action === 'edit-assignment' || action === 'history') && (typeof id !== 'string' || !uuid.test(id))) return res.status(400).json({ message: 'Empresa inválida.' })
  if (req.method === 'PATCH' && action !== 'edit-assignment') return res.status(400).json({ message: 'Acción inválida.' })
  if (req.method === 'PUT' && (typeof id !== 'string' || !uuid.test(id))) return res.status(400).json({ message: 'Licencia inválida.' })
  try { const response = await fetch(backendUrl(`/platform/licenses${action === 'history' ? `/companies/${id}/history` : (action === 'assign' || action === 'edit-assignment') ? `/companies/${id}` : req.method === 'PUT' ? `/${id}` : ''}`), { method: req.method, headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' }, ...(req.method === 'GET' ? {} : { body: JSON.stringify(req.body) }), cache: 'no-store' }); const data = await response.json(); res.setHeader('Cache-Control', 'no-store'); return res.status(response.status).json(data) }
  catch { return res.status(503).json({ message: 'No se pudo conectar con el servidor.' }) }
}
