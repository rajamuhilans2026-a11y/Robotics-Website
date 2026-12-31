import { NextResponse } from "next/server";
import type { ApiErrorResponse, ApiMeta, ApiSuccessResponse } from "@/types";

const CACHE_HEADER = "public, s-maxage=60, stale-while-revalidate=300";

export function apiSuccess<T>(
  data: T,
  meta: Omit<ApiMeta, "generatedAt">,
  status = 200
) {
  const body: ApiSuccessResponse<T> = {
    ok: true,
    data,
    meta: {
      ...meta,
      generatedAt: new Date().toISOString(),
    },
  };

  return NextResponse.json(body, {
    status,
    headers: {
      "Cache-Control": CACHE_HEADER,
    },
  });
}

export function apiError(
  code: ApiErrorResponse["error"]["code"],
  message: string,
  status: number
) {
  const body: ApiErrorResponse = {
    ok: false,
    error: { code, message },
  };

  return NextResponse.json(body, {
    status,
    headers: {
      "Cache-Control": "no-store",
    },
  });
}

export function isValidSlug(value: string): boolean {
  return /^[a-z0-9-]{1,40}$/i.test(value);
}
