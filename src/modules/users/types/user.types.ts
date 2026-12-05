//src/modules/users/types/user.types.ts
export interface ApiEnvelope<T> {
  success?: boolean;
  message?: string | null;
  data?: T;
  errors?: string[] | null;
}

export interface PagedResultDto<T> {
  items: T[];
  totalCount: number;
  page: number;
  pageSize: number;
}

export interface UserListItemDto {
  id: string;

  userName: string;
  displayName: string | null;
  fullName: string;

  email: string;
  phoneNumber: string;

  isVerified: boolean;
  isSuspended: boolean;

  lastLoginDate: string;

  tenantId: string;
  tenantName: string | null;

  cultureCode: string;
  timeZone: string;
}