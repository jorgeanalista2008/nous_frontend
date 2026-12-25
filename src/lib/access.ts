export type AccessOverview = {
  users: Array<{ id: string; fullName: string; email: string; active: boolean; role: { id: string; name: string } }>
  roles: Array<{ id: string; name: string; description: string | null; isSystem: boolean; level: number; updatedAt: string; _count: { users: number } }>
  permissions: Array<{ id: string; code: string; module: string; description: string | null }>
  menus: Array<{ id: string; label: string; route: string | null; active: boolean }>
  rolePermissionVersions: Array<{ roleId: string; permissionId: string; updatedAt: string; deletedAt: string | null }>
  rolePermissions: Array<{ roleId: string; permissionId: string; canRead: boolean; canWrite: boolean; canDelete: boolean; updatedAt: string; deletedAt: string | null }>
}
