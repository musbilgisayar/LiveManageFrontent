//src/app/api/v1.0/property-management/applications/[id]/route.ts
import { NextRequest } from "next/server";

import { proxyJsonWithWebAuth }
  from "@/lib/bff/proxyJsonWithWebAuth";

type RouteContext = {
  params: Promise<{
    id: string;
  }>;
};

export async function GET(
  req: NextRequest,
  context: RouteContext
) {
  const { id } =
    await context.params;

  return proxyJsonWithWebAuth(
    req,
    {
      url:
        `/api/v1.0/property-management/applications/${id}`,

      method: "GET",

      timeoutMs: 15_000,

      logLabel:
        "ManagementApplicationDetail",
    }
  );
}