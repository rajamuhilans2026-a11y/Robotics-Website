export interface TimelineEventLink {
  title: string;
  date?: string;
  note?: string;
  href: string;
}

export interface TimelineEra {
  id: string;
  year: string;
  label: string;
  headline: string;
  summary: string;
  eventCount: number;
  countLabel: string;
  highlights: TimelineEventLink[];
}

export interface DepartmentItem {
  id: string;
  index: string;
  name: string;
  leadCount: number;
  roles: string[];
  tagline: string;
  teamHref: string;
  cardAngle: string;
}

export interface AchievementStat {
  id: string;
  value: number;
  suffix?: string;
  label: string;
  detail: string;
}

export interface PartnerItem {
  name: string;
  href?: string;
  logoUrl?: string;
}

export interface AchievementsPayload {
  stats: AchievementStat[];
  competitions: string[];
  partners: PartnerItem[];
}
