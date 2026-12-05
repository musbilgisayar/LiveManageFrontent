export const runtime = "nodejs";
export const maxDuration = 60;

import { NextRequest } from "next/server";

import { proxyMultipartWithWebAuth } from "@/lib/bff/proxyMultipartWithWebAuth";

export async function POST(req: NextRequest) {
  return proxyMultipartWithWebAuth(req, {
    url: "/api/v1.0/files/upload",
    method: "POST",
    timeoutMs: 60_000,
    logLabel: "Files.Upload",
  });
}
