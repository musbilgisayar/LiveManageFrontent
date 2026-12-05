//src/modules/users/types/detail/AdminUserAuditDto.ts
export interface AdminUserAuditDto {
  createdAt: string | null;

  updatedAt: string | null;

  lastUpdatedAt: string | null;

  isDeleted: boolean;

  deletedAt: string | null;
  deletedByUserId: string | null;

  deleteReason: string | null;
  deletedBySource: string | null;
}