//src/modules/users/types/detail/AdminUserVerificationDto.ts
export interface AdminUserVerificationDto {
  isEmailConfirmed: boolean;
  isPhoneConfirmed: boolean;

  isVerified: boolean;

  emailConfirmedAt: string | null;
  phoneConfirmedAt: string | null;
}