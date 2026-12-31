import timelineJson from "@/data/timeline.json";
import departmentsJson from "@/data/departments.json";
import achievementsJson from "@/data/achievements.json";
import type {
  AchievementsPayload,
  DepartmentItem,
  TimelineEra,
} from "@/types";

export function getAllTimelineEras(): TimelineEra[] {
  return timelineJson.eras as TimelineEra[];
}

export function getTimelineEras(era?: string | null): TimelineEra[] {
  const eras = getAllTimelineEras();
  if (!era || era.toLowerCase() === "all") return eras;
  return eras.filter((item) => item.id.toLowerCase() === era.toLowerCase());
}

export function getDepartments(): DepartmentItem[] {
  return departmentsJson.departments as DepartmentItem[];
}

export function getDepartmentById(id: string): DepartmentItem | undefined {
  return getDepartments().find(
    (dept) => dept.id.toLowerCase() === id.toLowerCase()
  );
}

export function getAchievements(): AchievementsPayload {
  return achievementsJson as AchievementsPayload;
}
