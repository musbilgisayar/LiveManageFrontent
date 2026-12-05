//src/modules/users/types/detail/AdminUserSecurityDto.ts
export interface AdminUserSecurityDto {
  twoFactorEnabled: boolean;

  lockoutEnabled: boolean;
  lockoutEnd: string | null;

  accessFailedCount: number;

  lastLoginDate: string | null;
  lastKnownIp: string | null;

  passwordAlgorithm: string | null;

  hasPassword: boolean;
  hasSalt: boolean;

  isAuthenticatorConfigured: boolean;

  isSuspended: boolean;
  suspensionReason: string | null;
}