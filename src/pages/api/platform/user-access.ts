import type { NextApiRequest, NextApiResponse } from 'next'
import { backendUrl, cookieName } from '@/lib/auth'
const uuid = /^[a-f\d]{8}-(?:[a-f\d]{4}-){3}[a-f\d]{12}$/i
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') return res.status(405).end()
  const token = req.cookies[cookieName]
  if (!token) return res.status(401).json({ message: 'Inicia sesión para continuar.' })
  const { id, userId } = req.query
  if (typeof id !== 'string' || !uuid.test(id) || typeof userId !== 'string' || !uuid.test(userId)) return res.status(400).json({ message: 'Empresa o usuario inválido.' })
  try {
    const response = await fetch(backendUrl(`/tenant/${id}/users/${userId}/access`), { headers: { Authorization: `Bearer ${token}` }, cache: 'no-store' })
    const data = await response.json(); res.setHeader('Cache-Control', 'no-store'); return res.status(response.status).json(data)
  } catch { return res.status(503).json({ message: 'No se pudo conectar con el servidor.' }) }
}
