import type { AdminUserDetailDto } from "../types/detail/AdminUserDetailDto";
//src/modules/users/mappers/userResponse.mapper.ts
export function normalizeUserDetailResponse(
  input: unknown
): AdminUserDetailDto | null {
  if (!input || typeof input !== "object")
    return null;

  return input as AdminUserDetailDto;
}