export interface ProfileMeProfileDto {
  appUserId: string;

  middleName: string | null;
  fullName: string | null;

  dateOfBirth: string | null;
  gender: string | null;

  profilePhotoUrl: string | null;
  coverPhotoUrl: string | null;

  secondaryPhoneNumber: string | null;
  emailForNotifications: string | null;

  jobTitle: string | null;
  companyName: string | null;
  department: string | null;

  professionalSummary: string | null;

  preferredCurrency: string | null;

  dateFormat: string | null;
  timeFormat: string | null;

  isPublic: boolean;

  visibilityLevel: number;

  lastUpdatedAt: string | null;
}