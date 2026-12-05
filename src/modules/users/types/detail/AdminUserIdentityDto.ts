//src/modules/users/types/detail/AdminUserIdentityDto.ts
export interface AdminUserIdentityDto {
  id: string;

  userName: string;
  normalizedUserName: string;

  firstName: string | null;
  lastName: string | null;
  middleName: string | null;

  fullName: string | null;

  isVerified: boolean;
  isSuspended: boolean;

  suspensionReason: string | null;
}