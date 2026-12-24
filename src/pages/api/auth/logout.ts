import type { NextApiRequest, NextApiResponse } from 'next'
import { backendUrl, cookieName, sameOrigin, sessionCookie } from '@/lib/auth'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') return res.status(405).end()
  if (!sameOrigin(req)) return res.status(403).json({ message: 'Solicitud no permitida' })
  const token = req.cookies[cookieName]
  if (token) {
    try {
      const response = await fetch(backendUrl('/auth/logout'), { method: 'POST', headers: { Authorization: `Bearer ${token}` } })
      if (!response.ok && response.status !== 401) return res.status(503).json({ message: 'No se pudo cerrar la sesión. Inténtalo de nuevo.' })
    } catch { return res.status(503).json({ message: 'No se pudo conectar con el servidor. Inténtalo de nuevo.' }) }
  }
  res.setHeader('Set-Cookie', sessionCookie('', 0))
  res.setHeader('Cache-Control', 'no-store')
  return res.status(200).json({ ok: true })
}
