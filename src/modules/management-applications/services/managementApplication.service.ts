import {
  getWebFetcher,
  postWebFetcher,
} from "@/utils/fetchers.web.client";

import type {
  ManagementApplicationDetailDto,
  ManagedPropertyApplicationListResponseDto,
  ManageManagedPropertyApplicationRequestDto,
  RequestApplicantActionRequestDto,
  SubmitApplicantActionRequestDto,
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

  // Zarf ok:false dönerse detay verisi gibi kullanılmasın: SWR "error" durumuna geçsin.
  // (HTTP hata kodlarında fetcher zaten hata fırlatır.)
  if (!response || response.ok === false) {
    throw new Error(
      response?.userMessage ||
        response?.message ||
        "management-applications:admin.detail.load.error"
    );
  }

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

// BAŞVURANIN AÇIK TALEBE YANITI

export async function submitApplicantAction(
  applicationId: string,
  request: SubmitApplicantActionRequestDto,
) {
  return await postWebFetcher(
    `${BASE_URL}/${applicationId}/submit-applicant-action`,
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

  // Dosya servisi başarıda FileDocument'ı zarfsız döner, hatada { message, userMessage } döner.
  // Çağıranlar ok/data/userMessage beklediği için yanıtı tek biçime getiriyoruz.
  const body = await response.json().catch(() => null);

  return {
    ok: response.ok,
    data: response.ok ? body : null,
    message: response.ok ? null : body?.message ?? null,
    userMessage: response.ok ? null : body?.userMessage ?? null,
  };
}

//*********************************** */
 