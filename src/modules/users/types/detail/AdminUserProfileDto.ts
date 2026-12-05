//src/modules/users/types/detail/AdminUserProfileDto.ts
export interface AdminUserProfileDto {
  dateOfBirth: string | null;

  gender: number | null;

  jobTitle: string | null;
  companyName: string | null;
  department: string | null;

  professionalSummary: string | null;

  tenantId: string | null;
}