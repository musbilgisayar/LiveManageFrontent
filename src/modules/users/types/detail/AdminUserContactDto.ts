// AdminUserContactDto.ts

import type { AdminUserPhoneDto } from "./AdminUserPhoneDto";

export interface AdminUserContactDto {
  email: string | null;

  phoneNumbers: AdminUserPhoneDto[];

  emailForNotifications: string | null;

  profilePhotoUrl: string | null;
  coverPhotoUrl: string | null;
}