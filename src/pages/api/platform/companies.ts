import type { NextApiRequest, NextApiResponse } from 'next'
import { backendUrl, cookieName, sameOrigin } from '@/lib/auth'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (!['POST', 'PATCH', 'DELETE'].includes(req.method || '')) return res.status(405).end()
  if (!sameOrigin(req)) return res.status(403).json({ message: 'Solicitud no permitida' })
  const token = req.cookies[cookieName]
  if (!token) return res.status(401).json({ message: 'Inicia sesión para continuar.' })
  const id = req.query.id
  if (req.method !== 'POST' && (typeof id !== 'string' || !/^[a-f\d]{8}-(?:[a-f\d]{4}-){3}[a-f\d]{12}$/i.test(id))) return res.status(400).json({ message: 'Empresa inválida.' })
  const statusChange = req.method === 'PATCH' && req.query.status === '1'
  try {
    const response = await fetch(backendUrl(`/tenant${req.method === 'POST' ? '' : `/${id}${statusChange ? '/status' : ''}`}`), {
      method: req.method, headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      ...(req.method === 'DELETE' ? {} : { body: JSON.stringify(req.body) }), cache: 'no-store'
    })
    const data = await response.json()
    res.setHeader('Cache-Control', 'no-store')
    return res.status(response.status).json(data)
  } catch { return res.status(503).json({ message: 'No se pudo conectar con el servidor.' }) }
}
