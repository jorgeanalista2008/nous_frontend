export type AccessOverview = {
  users: Array<{ id: string; fullName: string; email: string; active: boolean; updatedAt: string; role: { id: string; name: string } }>
  roles: Array<{ id: string; name: string; description: string | null; isSystem: boolean; level: number; updatedAt: string; _count: { users: number } }>
  permissions: Array<{ id: string; code: string; module: string; description: string | null; protectedWrite: boolean }>
  menus: Array<{ id: string; label: string; route: string | null; active: boolean }>
  rolePermissionVersions: Array<{ roleId: string; permissionId: string; updatedAt: string; deletedAt: string | null }>
  rolePermissions: Array<{ roleId: string; permissionId: string; canRead: boolean; canWrite: boolean; canDelete: boolean; updatedAt: string; deletedAt: string | null }>
}

export type UserAccess = {
  user: { id: string; fullName: string; email: string; active: boolean; role: { id: string; name: string; level: number; isSystem: boolean } }
  privileged: boolean
  canEdit: boolean
  platformAdmin: boolean
  modules: Array<{ module: string; read: boolean; write: boolean; delete: boolean }>
  permissions: Array<{ permission_id: string; code: string; module: string; description: string | null; protectedWrite: boolean; can_read: boolean; can_write: boolean; can_delete: boolean; has_override: boolean; user_can_read: boolean; user_can_write: boolean; user_can_delete: boolean; role_can_read: boolean; role_can_write: boolean; role_can_delete: boolean }>
}
