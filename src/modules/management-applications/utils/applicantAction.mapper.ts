// src/modules/management-applications/utils/applicantAction.mapper.ts
// Workflow görevlerinin başvuru modülündeki karşılıkları.
// Workflow katmanı "targetField" alanının anlamını bilmez; burada başvuru belgesi türüne çevrilir.

/** Backend: ManagedPropertyApplicationDocumentType */
const DOCUMENT_TYPE_BY_TARGET_FIELD: Record<string, number> = {
  signedContract: 1,
  authorityDecision: 2,
  powerOfAttorney: 3,
  assignmentLetter: 4,
  professionalServiceAgreement: 5,
  identityDocument: 6,
  propertyRegistryDocument: 7,
};

const OTHER_DOCUMENT_TYPE = 99;

export function resolveDocumentTypeFromTargetField(
  targetField: string | null | undefined,
): number {
  if (!targetField) return OTHER_DOCUMENT_TYPE;

  return DOCUMENT_TYPE_BY_TARGET_FIELD[targetField] ?? OTHER_DOCUMENT_TYPE;
}
