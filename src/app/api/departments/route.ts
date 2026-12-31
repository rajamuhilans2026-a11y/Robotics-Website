import { NextRequest } from "next/server";
import { apiError, apiSuccess, isValidSlug } from "@/lib/api-response";
import { getDepartmentById, getDepartments } from "@/lib/content";
import type { DepartmentsApiData } from "@/types";

export async function GET(request: NextRequest) {
  try {
    const rawId = request.nextUrl.searchParams.get("id");

    if (rawId !== null) {
      const id = rawId.trim();
      if (!isValidSlug(id)) {
        return apiError(
          "BAD_REQUEST",
          "Query parameter 'id' must be a valid department slug.",
          400
        );
      }

      const match = getDepartmentById(id);
      if (!match) {
        return apiError(
          "NOT_FOUND",
          `No department found with id '${id}'.`,
          404
        );
      }

      const singlePayload: DepartmentsApiData = {
        departments: [match],
        totalLeads: match.leadCount,
        verificationNote:
          "Homepage states 5 departments while rcvitc.in/team lists 6 core divisions; confirm official count with club leadership.",
      };

      return apiSuccess(singlePayload, {
        count: 1,
        filter: id.toLowerCase(),
        source: "src/data/departments.json (verified from rcvitc.in/team)",
      });
    }

    const departments = getDepartments();
    const totalLeads = departments.reduce(
      (sum, dept) => sum + dept.leadCount,
      0
    );

    const payload: DepartmentsApiData = {
      departments,
      totalLeads,
      verificationNote:
        "Homepage states 5 departments while rcvitc.in/team lists 6 core divisions; confirm official count with club leadership.",
    };

    return apiSuccess(payload, {
      count: departments.length,
      source: "src/data/departments.json (verified from rcvitc.in/team)",
    });
  } catch {
    return apiError(
      "INTERNAL_ERROR",
      "Unable to load departments data right now.",
      500
    );
  }
}
