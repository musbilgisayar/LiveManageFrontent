// src/app/api/v1.0/superadmin/property-management/applications/[applicationId]/route.ts

import { NextRequest } from "next/server";

import { proxyJsonWithWebAuth } from "@/lib/bff/proxyJsonWithWebAuth";

type Ctx = {
  params: Promise<{
    applicationId: string;
  }>;
};

export async function GET(req: NextRequest, ctx: Ctx) {
  const { applicationId } = await ctx.params;

  console.log(
    "[SuperAdminManagementApplication.Detail][applicationId]",
    applicationId,
  );

  console.log(
    "[SuperAdminManagementApplication.Detail][upstream]",
    `/api/v1.0/superadmin/property-management/applications/${applicationId}`,
  );

  return proxyJsonWithWebAuth(req, {
    url: `/api/v1.0/superadmin/property-management/applications/${encodeURIComponent(
      applicationId,
    )}`,
    method: "GET",
    timeoutMs: 15_000,
    logLabel: "SuperAdminManagementApplication.Detail",
  });
}