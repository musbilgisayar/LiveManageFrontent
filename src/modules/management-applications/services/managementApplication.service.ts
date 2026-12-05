import {
  getWebFetcher,
  postWebFetcher,
} from "@/utils/fetchers.web.client";

import type {
  ManagementApplicationDetailDto,
  ManagedPropertyApplicationListResponseDto,
  ManageManagedPropertyApplicationRequestDto,
  RequestApplicantActionRequestDto,
} from "../types/ManagementApplication.types";

// BU BÖLÜMDE YÖNETİM BAŞVURULARI İLE İLGİLİ SERVİSLER YER ALIYOR.

const BASE_URL =
  "/api/v1.0/property-management/applications";

export async function getApplications():
Promise<ManagedPropertyApplicationListResponseDto>
{
  return await getWebFetcher(BASE_URL);
}

// DETAY

export async function getApplicationDetail(
  applicationId: string
): Promise<ManagementApplicationDetailDto>
{
  const response =
    await getWebFetcher(
      `${BASE_URL}/${applicationId}`
    );

  return (
    response?.data?.data ??
    response?.data ??
    response
  ) as ManagementApplicationDetailDto;
}

// ONAYLA

export async function approveApplication(
  applicationId: string,
  request: ManageManagedPropertyApplicationRequestDto,
) {
  return await postWebFetcher(
    `${BASE_URL}/${applicationId}/approve`,
    request,
  );
}

// REDDET

export async function rejectApplication(
  applicationId: string,
  request: ManageManagedPropertyApplicationRequestDto,
) {
  return await postWebFetcher(
    `${BASE_URL}/${applicationId}/reject`,
    request,
  );
}

 

// BAŞVURU SAHİBİNDEN AKSİYON TALEP ET

 

export async function requestDocumentRevision(
  applicationId: string,
  request: RequestApplicantActionRequestDto,
) {
  return await postWebFetcher(
    `${BASE_URL}/${applicationId}/request-applicant-action`,
    request,
  );
}

//**************************   */

export async function createManagementApplication(
  request: any,
) {
  return await postWebFetcher(
    BASE_URL,
    request,
  );
}

//*********************************** */
export async function createApplicationDocument(
  request: any,
) {
  return await postWebFetcher(
    "/api/v1.0/property-management/applications/documents",
    request,
  );
}


//********************************* */
export function getUploadedFileDocumentId(
  response: any,
): string | null {
  return (
    response?.data?.id ??
    response?.id ??
    null
  );
}

//*************************** */
export async function uploadFileDocument({
  applicationId,
  file,
}: {
  applicationId: string;
  documentType: number;
  file: File;
  isRequired: boolean;
  isSensitive: boolean;
  sortOrder: number;
}) {
  const formData = new FormData();

  formData.append("file", file);
  formData.append("ownerId", applicationId);
  formData.append(
    "ownerType",
    "ManagedPropertyApplication",
  );

  formData.append("category", "Other");

  const response = await fetch(
    "/api/v1.0/files/upload",
    {
      method: "POST",
      body: formData,
      credentials: "include",
    },
  );

  return await response.json();
}

//*********************************** */
 