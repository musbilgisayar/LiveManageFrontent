export interface ProfileMeUserDto {
  id: string;

  userName: string;
  firstName: string;
  lastName: string;
  fullName: string;

  email: string;
  phoneNumber: string | null;

  isEmailConfirmed: boolean;
  isPhoneConfirmed: boolean;

  cultureCode: string | null;
  timeZone: string | null;

  tenantId: string;
}