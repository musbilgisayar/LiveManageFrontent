// src/modules/users/types/detail/AdminUserPhoneDto.ts

export interface AdminUserPhoneDto {
  phoneId: string;

  phoneType: number;

  countryCode: string | null;
  phoneNumber: string | null;

  label: string | null;

  isPrimary: boolean;
  isVerified: boolean;

  verifiedAt: string | null;

  fullNumber: string | null;
}