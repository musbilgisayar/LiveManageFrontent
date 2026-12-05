// src/modules/users/types/UserDetail.types.ts

export type UserProfileUserDto = {
  id: string;
  userName: string;
  firstName?: string | null;
  lastName?: string | null;
  fullName?: string | null;

  email?: string | null;
  phoneNumber?: string | null;

  isEmailConfirmed: boolean;
  isPhoneConfirmed: boolean;

  cultureCode?: string | null;
  timeZone?: string | null;

  tenantId?: string | null;
};

export type UserProfileResponseDto = {
  appUserId: string;

  middleName?: string | null;
  fullName?: string | null;

  dateOfBirth?: string | null;
  gender?: number | null;

  profilePhotoUrl?: string | null;
  coverPhotoUrl?: string | null;

  secondaryPhoneNumber?: string | null;
  emailForNotifications?: string | null;

  jobTitle?: string | null;
  companyName?: string | null;
  department?: string | null;
  professionalSummary?: string | null;

  preferredCurrency?: string | null;
  dateFormat?: string | null;
  timeFormat?: string | null;

  isPublic: boolean;
  visibilityLevel: number;

  lastUpdatedAt?: string | null;
};

export type UserProfileSecurityDto = {
  twoFactorEnabled: boolean;
  lockoutEnabled: boolean;

  lockoutEnd?: string | null;

  accessFailedCount: number;

  isSuspended: boolean;
};

export type UserProfileAuditDto = {
  createdAt?: string | null;
  updatedAt?: string | null;

  updatedByUserId?: string | null;
};

export type UserProfileMeDto = {
  user: UserProfileUserDto;

  profile: UserProfileResponseDto | null;

  security: UserProfileSecurityDto;

  audit: UserProfileAuditDto;

  roles: string[];

  permissions: string[];

  effectivePermissions: string[];
};

export type UserDetailTabKey =
  | "overview"
  | "identity"
  | "contact"
  | "preferences"
  | "organization"
  | "security"
  | "permissions"
  | "audit"
  | "system";

export type UserDetailRole =
  | "superadmin"
  | "admin"
  | "manager"
  | "auditor"
  | "staff"
  | "employee"
  | "member"
  | "user";

export type UserDetailTabDefinition = {
  key: UserDetailTabKey;
  labelKey: string;
};