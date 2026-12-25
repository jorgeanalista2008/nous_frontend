export type LicensePlan = { id: string; name: string; description: string; durationDays: number; graceMonths: number; costUsd: string; policies: string; features: string[]; active: boolean; createdAt: string; updatedAt: string }
export type LicenseAssignment = { id: string; tenantId: string; companyName: string; plan: LicensePlan; startsAt: string; endsAt: string; graceEndsAt: string; suspended?: boolean; status: 'scheduled' | 'active' | 'grace' | 'expired' | 'suspended' }

export type LicenseHistoryEntry = Omit<LicenseAssignment, 'status'> & { assignedAt: string; previousId?: string }
