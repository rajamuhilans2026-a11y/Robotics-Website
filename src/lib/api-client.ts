import type {
  AchievementsApiData,
  ApiResponse,
  DepartmentsApiData,
  TimelineApiData,
} from "@/types";

export class ApiClientError extends Error {
  status: number;
  code: string;

  constructor(message: string, status: number, code = "REQUEST_FAILED") {
    super(message);
    this.name = "ApiClientError";
    this.status = status;
    this.code = code;
  }
}

async function getJson<T>(url: string, signal?: AbortSignal): Promise<T> {
  const response = await fetch(url, {
    method: "GET",
    headers: { Accept: "application/json" },
    signal,
  });

  let body: ApiResponse<T> | null = null;
  try {
    body = (await response.json()) as ApiResponse<T>;
  } catch {
    throw new ApiClientError(
      "Received an invalid response from the server.",
      response.status,
      "INVALID_JSON"
    );
  }

  if (!response.ok || !body || !body.ok) {
    const message =
      body && !body.ok
        ? body.error.message
        : `Request failed with status ${response.status}.`;
    const code = body && !body.ok ? body.error.code : "HTTP_ERROR";
    throw new ApiClientError(message, response.status, code);
  }

  return body.data;
}

export function fetchTimeline(era = "all", signal?: AbortSignal) {
  return getJson<TimelineApiData>(
    `/api/timeline?era=${encodeURIComponent(era)}`,
    signal
  );
}

export function fetchDepartments(signal?: AbortSignal) {
  return getJson<DepartmentsApiData>("/api/departments", signal);
}

export function fetchAchievements(signal?: AbortSignal) {
  return getJson<AchievementsApiData>("/api/achievements", signal);
}
