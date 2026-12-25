import type { NextApiRequest, NextApiResponse } from 'next'
import { backendUrl, cookieName } from '@/lib/auth'
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') return res.status(405).end()
  const token = req.cookies[cookieName]; if (!token) return res.status(401).end()
  try {
    const response = await fetch(backendUrl('/company-branding/logo'), { headers: { Authorization: `Bearer ${token}` }, cache: 'no-store' })
    if (!response.ok) return res.status(response.status).end()
    res.setHeader('Content-Type', response.headers.get('content-type') || 'application/octet-stream'); res.setHeader('Cache-Control', 'private, no-store'); res.setHeader('X-Content-Type-Options', 'nosniff'); res.setHeader('Content-Security-Policy', "default-src 'none'; sandbox")
    return res.status(200).send(Buffer.from(await response.arrayBuffer()))
  } catch { return res.status(503).end() }
}
