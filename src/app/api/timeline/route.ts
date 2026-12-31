import { NextRequest } from "next/server";
import { apiError, apiSuccess, isValidSlug } from "@/lib/api-response";
import { getAllTimelineEras, getTimelineEras } from "@/lib/content";
import type { TimelineApiData } from "@/types";

export async function GET(request: NextRequest) {
  try {
    const rawEra = request.nextUrl.searchParams.get("era");
    const era = rawEra ? rawEra.trim() : "all";

    if (!isValidSlug(era)) {
      return apiError(
        "BAD_REQUEST",
        "Query parameter 'era' must be alphanumeric (e.g. 'all', 'earlier', '2023', '2026').",
        400
      );
    }

    const availableYears = getAllTimelineEras().map((item) => item.id);
    const eras = getTimelineEras(era);

    const payload: TimelineApiData = {
      eras,
      availableYears,
    };

    return apiSuccess(payload, {
      count: eras.length,
      filter: era.toLowerCase(),
      source: "src/data/timeline.json (verified from rcvitc.in/events)",
    });
  } catch {
    return apiError(
      "INTERNAL_ERROR",
      "Unable to load timeline data right now.",
      500
    );
  }
}
