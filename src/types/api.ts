import type {
  AchievementsPayload,
  DepartmentItem,
  TimelineEra,
} from "./about";

export interface ApiMeta {
  count: number;
  source: string;
  filter?: string;
  generatedAt: string;
}

export interface ApiSuccessResponse<T> {
  ok: true;
  data: T;
  meta: ApiMeta;
}

export interface ApiErrorResponse {
  ok: false;
  error: {
    code: "BAD_REQUEST" | "NOT_FOUND" | "INTERNAL_ERROR";
    message: string;
  };
}

export type ApiResponse<T> = ApiSuccessResponse<T> | ApiErrorResponse;

export interface TimelineApiData {
  eras: TimelineEra[];
  availableYears: string[];
}

export interface DepartmentsApiData {
  departments: DepartmentItem[];
  totalLeads: number;
  verificationNote: string;
}

export type AchievementsApiData = AchievementsPayload;
