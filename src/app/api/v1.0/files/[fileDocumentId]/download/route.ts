// src/app/api/v1.0/files/[fileDocumentId]/download/route.ts

import { NextRequest } from "next/server";

import { proxyRawWithWebAuth } from "@/lib/bff/proxyRawWithWebAuth";

type RouteContext = {
  params: Promise<{
    fileDocumentId: string;
  }>;
};

// Ham proxy: content-disposition (dosya adı), content-length gibi başlıkları geçirir;
// 401'de oturumu yenileyip bir kez tekrar dener.
export async function GET(
  req: NextRequest,
  context: RouteContext,
) {
  const { fileDocumentId } =
    await context.params;

  return proxyRawWithWebAuth(req, {
    method: "GET",
    url: `/api/v1.0/files/${encodeURIComponent(fileDocumentId)}/download`,
    logLabel: "file-document-download",
    timeoutMs: 60_000,
  });
}
