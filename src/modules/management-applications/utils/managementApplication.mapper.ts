// src/modules/management-applications/utils/managementApplication.mapper.ts

import type {
  CreateManagedPropertyApplicationRequestDto,
  ManagementApplicantType,
  ManagementApplicationFormState,
  RepresentationType,
} from "../types/ManagementApplication.types";

function toPositiveInt(value?: string | null): number {
  const parsed = Number.parseInt(value || "0", 10);

  return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
}

function trimOrNull(value?: string | null): string | null {
  const text = value?.trim();

  return text && text.length > 0 ? text : null;
}

function toUtcOrNull(value?: string | null): string | null {
  const text = value?.trim();

  if (!text) return null;

  const date = new Date(text);

  return Number.isNaN(date.getTime()) ? null : date.toISOString();
}

function mapRepresentationTypeToBackend(
  value?: RepresentationType | null,
): number | null {
  switch (value) {
    case "owner":
      return 1;

    // Backend enum: ManagedPropertyApplicationRepresentationType
    case "proxy":
      return 4;

    case "board_member":
      return 3;

    case "professional_manager":
      return 6;

    default:
      return null;
  }
}

function mapApplicantTypeToBackend(
  value?: ManagementApplicantType | null,
): number | null {
  switch (value) {
    case "individual":
      return 1;

    case "company":
      return 2;

    default:
      return null;
  }
}

// Backend CreateManagedPropertyApplicationRequestDtoValidator ile aynı sınır.
const DESCRIPTION_MAX_LENGTH = 200;

export function mapManagementApplicationFormToCreateDto(
  form: ManagementApplicationFormState,
): CreateManagedPropertyApplicationRequestDto {
  const note = trimOrNull(form.note);
  const taxOrIdentityNumber = trimOrNull(form.taxOrIdentityNumber);
  const isCompany = form.applicantType === "company";

  return {
    propertyName: form.propertyName.trim(),

    // Backend: Description en fazla 200 karakter. Notun tamamı applicantNote'ta gider.
    description: note ? note.slice(0, DESCRIPTION_MAX_LENGTH).trim() : null,

    addressId: form.address.addressId ?? null,

    residentialUnitCount: toPositiveInt(form.residentialUnitCount),

    commercialUnitCount: toPositiveInt(form.commercialUnitCount),

    blockCount: toPositiveInt(form.blockCount) || null,

    // YENİ

    // Boş seçim "" yerine null gitsin (backend enum'u boş metni çözemez).
    propertyType:
      Number(form.propertyType) > 0 ? Number(form.propertyType) : null,

    applicantNote: note,

    representationType: mapRepresentationTypeToBackend(
      form.representationType,
    ),

    requestedRoleId: form.requestedRoleId ?? null,

    requestedRoleNameSnapshot: trimOrNull(
      form.requestedRoleNameSnapshot,
    ),

    authorityScope: trimOrNull(form.authorityScope),

    authorityStartDateUtc: toUtcOrNull(form.authorityStartDate),

    authorityEndDateUtc: form.isAuthorityIndefinite
      ? null
      : toUtcOrNull(form.authorityEndDate),

    isAuthorityIndefinite: Boolean(form.isAuthorityIndefinite),

    autoCreateUnitsAfterApproval: true,

    applicantType: mapApplicantTypeToBackend(form.applicantType),

    identityNumber: isCompany ? null : taxOrIdentityNumber,

    taxNumber: isCompany ? taxOrIdentityNumber : null,

    mersisNumber: isCompany ? trimOrNull(form.mersisNumber) : null,
  };
}
