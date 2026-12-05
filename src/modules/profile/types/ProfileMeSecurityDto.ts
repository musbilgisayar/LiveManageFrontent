export interface ProfileMeSecurityDto {
  twoFactorEnabled: boolean;

  lockoutEnabled: boolean;
  lockoutEnd: string | null;

  accessFailedCount: number;

  isSuspended: boolean;
}