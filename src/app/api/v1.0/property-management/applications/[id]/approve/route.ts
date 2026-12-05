// src/app/api/v1.0/property-management/applications/[id]/approve/route.ts

import { NextRequest } from "next/server";

import { proxyJsonWithWebAuth }
  from "@/lib/bff/proxyJsonWithWebAuth";

type RouteContext = {
  params: Promise<{
    id: string;
  }>;
};

export async function POST(
  req: NextRequest,
  context: RouteContext,
) {
  const { id } =
    await context.params;

  const body =
    await req.json()
      .catch(() => null);

  return proxyJsonWithWebAuth(
    req,
    {
      url:
        `/api/v1.0/property-management/applications/${id}/approve`,

      method: "POST",

      body,

      timeoutMs: 20_000,

      logLabel:
        "ManagementApplicationApprove",
    },
  );
}