import type { NextApiRequest, NextApiResponse } from 'next'
import { backendUrl, cookieName, sameOrigin } from '@/lib/auth'
const uuid = /^[a-f\d]{8}-(?:[a-f\d]{4}-){3}[a-f\d]{12}$/i
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'PUT') return res.status(405).end()
  if (!sameOrigin(req)) return res.status(403).json({ message: 'Solicitud no permitida.' })
  const token = req.cookies[cookieName]
  if (!token) return res.status(401).json({ message: 'Inicia sesión para continuar.' })
  const { id, userId, permissionId } = req.query
  if (typeof id !== 'string' || !uuid.test(id) || typeof userId !== 'string' || !uuid.test(userId) || typeof permissionId !== 'string' || !uuid.test(permissionId)) return res.status(400).json({ message: 'Empresa, usuario o permiso inválido.' })
  try {
    const path = '/tenant/' + id + '/users/' + userId + '/permissions/' + permissionId
    const response = await fetch(backendUrl(path), { method: 'PUT', headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' }, body: JSON.stringify(req.body), cache: 'no-store' })
    const data = await response.json(); res.setHeader('Cache-Control', 'no-store'); return res.status(response.status).json(data)
  } catch { return res.status(503).json({ message: 'No se pudo conectar con el servidor.' }) }
}
