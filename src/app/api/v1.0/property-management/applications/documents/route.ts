// src/app/api/v1.0/property-management/applications/documents/route.ts

export const runtime = "nodejs";

import { NextRequest } from "next/server";
import { proxyJsonWithWebAuth } from "@/lib/bff/proxyJsonWithWebAuth";

const UPSTREAM_PATH =
  "/api/v1.0/property-management/applications/documents";

export async function POST(
  req: NextRequest,
) {
  const body =
    await req.json().catch(() => null);

  return proxyJsonWithWebAuth(req, {
    url: UPSTREAM_PATH,
    method: "POST",
    body,
    timeoutMs: 20_000,
    logLabel:
      "PropertyManagement.ApplicationDocument.Create",
  });
}