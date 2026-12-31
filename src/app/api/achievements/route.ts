import { apiError, apiSuccess } from "@/lib/api-response";
import { getAchievements } from "@/lib/content";

export async function GET() {
  try {
    const payload = getAchievements();

    return apiSuccess(payload, {
      count: payload.stats.length,
      source: "src/data/achievements.json (verified from rcvitc.in)",
    });
  } catch {
    return apiError(
      "INTERNAL_ERROR",
      "Unable to load achievements data right now.",
      500
    );
  }
}
