//src/modules/management-applications/types/managementApplication.types.ts
// Yönetim başvurularının create/edit ekranları için merkezi type tanımları.
// Not: Backend DTO isimleri korunur; UI modelleri ise ekranda kullanılacak normalize edilmiş alanları taşır.

import type {
  SubmitWorkflowActionDto,
  WorkflowActionRequestDto,
} from "@/workflow";


export interface ManagementApplicationAddressForm {
  addressId: string | null;

  country: string;
  countryCode: string;

  city: string;
  district: string;
  neighborhood: string;

  street: string;
  buildingNumber: string;
  apartmentNumber: string;

  postalCode: string;

  provinceId: string;
  districtId: string;
  neighborhoodId: string;
}

export interface ManagementApplicationFormState {
  structureType: string;
  propertyName: string;
  representationType: string;
  propertyType: string;
  blockCount: string;
  residentialUnitCount: string;
  commercialUnitCount: string;
  contactFullName: string;
  contactEmail: string;
  contactPhone: string;
  applicantType: string;
  taxOrIdentityNumber: string;
  mersisNumber: string;
  authorityStartDate: string;
  authorityEndDate: string;
  isAuthorityIndefinite: boolean;
  address: ManagementApplicationAddressForm;
  note: string;
  consentAccuracy: boolean;
  consentAuthority: boolean;
  consentPrivacy: boolean;
  consentContract: boolean;
}


export interface WizardStep {
  id: "basic" | "address" | "documents" | "review";

  index: number;

  title: string;

  description: string;
}






//response dto for managed property application list api
export interface ManagedPropertyApplicationListResponseDto {
  ok: boolean;
  message: string;
  userMessage?: string;
  data: ManagedPropertyApplicationListItemDto[];
}

//---------------------------------------


export interface ApplicationUiSectionsDto {
  summary: boolean;
  documents: boolean;
  timeline: boolean;
  workflow: boolean;
  decisionPanel: boolean;
  applicantTasks: boolean;
}

export interface ApplicationCurrentTaskDto {
  title?: string;
  description?: string;
}

export interface ApplicationAvailableActionDto {
  code: string;
  title: string;
}

export interface ApplicationAlertDto {
  type: string;
  message: string;
}

export interface ApplicationUiStateDto {
  currentTask: ApplicationCurrentTaskDto | null;
  availableActions: ApplicationAvailableActionDto[];
  alerts: ApplicationAlertDto[];
  sections: ApplicationUiSectionsDto;
}




 //************************************ */

export interface ManagementApplicationApplicantDto {
  userId: string;

  fullName: string | null;

  email: string | null;

  phone: string | null;

  isEmailVerified: boolean;

  isPhoneVerified: boolean;

  identityNumberMasked: string | null;

  isIdentityVerified: boolean | null;
}
//------------------------------------------
export interface ManagementApplicationPropertyDto {
  managedPropertyId: string | null;

  propertyName: string;

  description: string | null;

  addressId: string;

  addressSummary: string | null;

  residentialUnitCount: number;

  commercialUnitCount: number;

  blockCount: number;

  totalApartmentCount: number;

  propertyType: number;

  propertyTypeText: string | null;
}

//-------------------------------------------

export interface ManagementApplicationAuthorityDto {
  applicantUserId: string;

  representationType: number;

  representationTypeText: string | null;

  requestedRoleId: string | null;

  requestedRoleName: string | null;

  authorityScope: string | null;

  authorityStartDateUtc: string | null;

  authorityEndDateUtc: string | null;

  isAuthorityIndefinite: boolean;

  applicantNote: string | null;
}

//-------------------------------------------
export interface ManagementApplicationReviewDto {
  reviewDecision: string | null;

  reviewedByUserId: string | null;

  reviewedAtUtc: string | null;

  reviewNote: string | null;

  rejectReason: string | null;

  requestedDocumentNote: string | null;

  assignedRoleId: string | null;

  assignedRoleName: string | null;

  permissionValidFromUtc: string | null;

  permissionValidUntilUtc: string | null;

  notifyApplicant: boolean;
}

//-------------------------------------------

export interface ManagementApplicationSystemCheckDto {
  code: string;

  label: string;

  status: string;

  message: string;
}

//-------------------------------------------

export interface ManagementApplicationTimelineDto {
  eventType: string;

  title: string;

  description: string;

  occurredAtUtc: string;

  actorUserId: string | null;

  actorName: string | null;

  correlationId: string | null;
}
//--------------------------------------------
export interface ManagementApplicationDocumentDto {
  id: string;

  applicationId: string;

  fileDocumentId: string;

  fileName: string | null;

  contentType: string | null;

  fileSize: number | null;

  /** Backend: ManagedPropertyApplicationDocumentType (sayı) */
  documentType: number;

  /** Backend'in çevirdiği belge türü metni */
  documentTypeText: string | null;

  /** Backend: ManagedPropertyApplicationDocumentStatus — Pending=1, Valid=2, RevisionRequired=3, Rejected=4 */
  status: number;

  /** Backend'in çevirdiği durum metni */
  statusText: string | null;

  isRequired: boolean;

  isSensitive: boolean;

  sortOrder: number;

  reviewNote: string | null;

  uploadedAtUtc: string;

  reviewedAtUtc: string | null;
}



//-----------------------------------------

export type RequiredDocumentKind =
  | "SignedContract"
  | "AuthorityDecision"
  | "PowerOfAttorney"
  | "AssignmentLetter"
  | "ProfessionalServiceAgreement"
  | "IdentityDocument"
  | "PropertyRegistryDocument"
  | "Other";

export type RepresentationType =
  | "owner"
  | "proxy"
  | "board_member"
  | "professional_manager";

export interface DocumentRequirement {
  kind: RequiredDocumentKind;
  title: string;
  description?: string;
  required: boolean;
}

//-----------------------------------

 

export interface UploadedFileItem {
  id: string;

  file: File;

  name: string;

  kind: RequiredDocumentKind;

  sizeLabel: string;

  description?: string;

  sortOrder?: number;

  backendDocumentId?: string;

 
  uploadStatus?:
    | "local"
    | "pending"
    | "uploading"
    | "uploaded"
    | "failed";

}

//**************************** */
 

//listeleme için kullanılan dto




//***************************** */
export enum PropertyType {
  Site = 1,
  Apartment = 2,
  Shop = 3,
  Office = 4,
  Villa = 5,
}


export type CreateWorkflowTaskRequestDto = {
  taskType      : number;
  targetField?  : string | null;
  adminNote?    : string | null;
  isRequired    : boolean;
  sortOrder     : number;
};

export type RequestApplicantActionRequestDto = {
  reviewNote?     : string | null;
  notifyApplicant : boolean;
  actions         : CreateWorkflowTaskRequestDto[];
};

//silincecek
export type ManageManagedPropertyApplicationRequestDto = {
  reviewNote?: string | null;
  rejectReason?: string | null;
  requestedDocumentNote?: string | null;
  autoCreateUnitsAfterApproval: boolean;
  assignedRoleId?: string | null;
  assignedRoleName?: string | null;
  permissionValidFromUtc?: string | null;
  permissionValidUntilUtc?: string | null;
  notifyApplicant: boolean;
};


export interface EnumDisplayDto {
  value: number;
  code: string;
  text: string;
  localizationKey: string;
}

export interface ManagementApplicationDetailDto {
  id: string;
  tenantId: string;
  applicationNumber: string;
  status: EnumDisplayDto;
  riskLevel: string;
  submittedAtUtc: string;
  reviewedAtUtc: string | null;
  updatedAt: string | null;
  applicantType: number;
  identityNumberMasked: string | null;
  taxNumberMasked: string | null;
  mersisNumberMasked: string | null;
  applicant: ManagementApplicationApplicantDto;
  property: ManagementApplicationPropertyDto;
  authority: ManagementApplicationAuthorityDto;
  review: ManagementApplicationReviewDto;
  documents: ManagementApplicationDocumentDto[];
  systemChecks: ManagementApplicationSystemCheckDto[];
  timeline: ManagementApplicationTimelineDto[];
  applicantNote: string | null;
  autoCreateUnitsAfterApproval: boolean;
  isActive: boolean;
  uiState: ApplicationUiStateDto;
  /** Başvuru için açık belge/düzeltme talebi (yoksa null). */
  activeWorkflow?: WorkflowActionRequestDto | null;
}

/** Başvuranın açık talebe verdiği yanıt (POST …/submit-applicant-action). */
export type SubmitApplicantActionRequestDto = {
  actions: SubmitWorkflowActionDto[];
};

export interface ManagedPropertyApplicationListItemDto {
  id: string;
  applicantUserId: string;
  /** Başvuranın adı soyadı (yönetici listesinde dolu gelir). */
  applicantFullName?: string | null;
  /** Başvuranın e-posta adresi (yönetici listesinde dolu gelir). */
  applicantEmail?: string | null;
  managedPropertyId: string | null;
  addressId: string;
  applicationNumber: string;
  propertyName: string;
  description: string | null;
  residentialUnitCount: number;
  commercialUnitCount: number;
  blockCount: number;
  totalUnitCount: number;
  representationType: number;
  requestedRoleId: string | null;
  requestedRoleName: string | null;
  status: EnumDisplayDto;
  reviewDecision: number | null;
  submittedAtUtc: string;
  reviewedAtUtc: string | null;
  autoCreateUnitsAfterApproval: boolean;
  isActive: boolean;
}