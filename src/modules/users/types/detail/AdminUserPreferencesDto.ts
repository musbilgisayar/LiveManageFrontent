//src/modules/users/types/detail/AdminUserPreferencesDto.ts
export interface AdminUserPreferencesDto {
  cultureCode: string | null;

  timeZone: string | null;

  preferredCurrency: string | null;

  dateFormat: string | null;
  timeFormat: string | null;

  isPublic: boolean;

  visibilityLevel: string | null;
}