//src/modules/profile/types/ProfileMeDto.ts
import type { ProfileMeAuditDto } from "./ProfileMeAuditDto";
import type { ProfileMeProfileDto } from "./ProfileMeProfileDto";
import type { ProfileMeUserDto } from "./ProfileMeUserDto";
import type { ProfileMeRoleDto } from "./ProfileMeRoleDto";
import type { ProfileMeSecurityDto } from "./ProfileMeSecurityDto";



export interface ProfileMeDto {
  user: ProfileMeUserDto;

  profile: ProfileMeProfileDto;

  security: ProfileMeSecurityDto;

  audit: ProfileMeAuditDto;

  roles: string[];

  permissions: string[];

  effectivePermissions: string[];
}