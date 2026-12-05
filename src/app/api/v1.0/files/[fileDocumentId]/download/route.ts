// src/app/api/v1.0/files/[fileDocumentId]/download/route.ts

import { NextRequest, NextResponse } from "next/server";

import {
  buildWebAuthHeaders,
  filterProxyResponseHeaders,
  resolveBackendUrl,
  resolveCorrelationId,
} from "@/lib/bff/webAuthProxyCore";

type RouteContext = {
  params: Promise<{
    fileDocumentId: string;
  }>;
};

export async function GET(
  req: NextRequest,
  context: RouteContext,
) {
  const { fileDocumentId } =
    await context.params;

  const correlationId =
    resolveCorrelationId(req);

  const backendUrl =
    resolveBackendUrl(
      `/api/v1.0/files/${fileDocumentId}/download`,
    );

  const headers =
    buildWebAuthHeaders(
      req,
      correlationId,
    );

  const upstream =
    await fetch(
      backendUrl,
      {
        method: "GET",
        headers,
        cache: "no-store",
      },
    );

  const responseHeaders =
    filterProxyResponseHeaders(
      upstream,
      [],
    );

  return new NextResponse(
    upstream.body,
    {
      status: upstream.status,
      headers: responseHeaders,
    },
  );
}