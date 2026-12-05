//src/modules/users/types/detail/AdminUserDetailDto.ts
import type { AdminUserIdentityDto } from "./AdminUserIdentityDto";
import type { AdminUserContactDto } from "./AdminUserContactDto";
import type { AdminUserVerificationDto } from "./AdminUserVerificationDto";
import type { AdminUserSecurityDto } from "./AdminUserSecurityDto";
import type { AdminUserProfileDto } from "./AdminUserProfileDto";
import type { AdminUserPreferencesDto } from "./AdminUserPreferencesDto";
import type { AdminUserAuditDto } from "./AdminUserAuditDto";
import type { AdminUserRoleDto } from "./AdminUserRoleDto";

export interface AdminUserDetailDto {
  identity: AdminUserIdentityDto;

  contact: AdminUserContactDto;

  verification: AdminUserVerificationDto;

  security: AdminUserSecurityDto;

  profile: AdminUserProfileDto;

  preferences: AdminUserPreferencesDto;

  audit: AdminUserAuditDto;

  roles: AdminUserRoleDto[];
}