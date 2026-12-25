import type { GetServerSideProps } from 'next'
import { cookieName, currentUser, type SessionUser } from '@/lib/auth'
import { getCompanies } from '@/lib/platform'
export type WorkspacePageProps = { user: SessionUser | null; platformAdmin: boolean; unavailable?: boolean }
export const getWorkspacePageProps: GetServerSideProps<WorkspacePageProps> = async ({ req, res }) => {
  res.setHeader('Cache-Control', 'no-store')
  const token = req.cookies[cookieName]
  if (!token) return { redirect: { destination: '/login', permanent: false } }
  try {
    const user = await currentUser(token)
    if (!user) return { redirect: { destination: '/login', permanent: false } }
    const result = await getCompanies(token)
    if (result.status === 401) return { redirect: { destination: '/login', permanent: false } }
    return { props: { user, platformAdmin: result.status === 200 } }
  } catch { res.statusCode = 503; return { props: { user: null, platformAdmin: false, unavailable: true } } }
}
