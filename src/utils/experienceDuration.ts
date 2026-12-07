import type { ExperienceItem } from '../types/resume';

export interface ExperienceDuration {
  years: number;
  months: number;
}

export function getExperienceDuration(
  experience: ExperienceItem,
  asOf: Date = new Date(),
): ExperienceDuration {
  const currentMonth = asOf.getFullYear() * 12 + asOf.getMonth();
  const period = experience.period.match(/^(\d{1,2})\/(\d{4})\s*-\s*(.+)$/);
  if (!period) {
    throw new Error(`Invalid experience period for ${experience.company}: ${experience.period}`);
  }

  const startMonth = Number(period[1]);
  const startYear = Number(period[2]);
  const end = experience.isCurrent ? null : period[3].match(/^(\d{1,2})\/(\d{4})$/);
  if (startMonth < 1 || startMonth > 12 || (!experience.isCurrent && !end)) {
    throw new Error(`Invalid experience period for ${experience.company}: ${experience.period}`);
  }

  const endMonth = experience.isCurrent ? asOf.getMonth() + 1 : Number(end?.[1]);
  const endYear = experience.isCurrent ? asOf.getFullYear() : Number(end?.[2]);
  if (endMonth < 1 || endMonth > 12) {
    throw new Error(`Invalid experience period for ${experience.company}: ${experience.period}`);
  }

  const start = startYear * 12 + startMonth - 1;
  const finish = endYear * 12 + endMonth - 1;
  if (finish < start || finish > currentMonth) {
    throw new Error(`Invalid experience period for ${experience.company}: ${experience.period}`);
  }

  const totalMonths = finish - start;
  return {
    years: Math.floor(totalMonths / 12),
    months: totalMonths % 12,
  };
}

export function formatExperienceDuration(
  duration: ExperienceDuration,
  labels: { year: string; years: string; month: string; months: string },
): string {
  const parts: string[] = [];

  if (duration.years > 0) {
    parts.push(`${duration.years} ${duration.years === 1 ? labels.year : labels.years}`);
  }
  if (duration.months > 0) {
    parts.push(`${duration.months} ${duration.months === 1 ? labels.month : labels.months}`);
  }

  return parts.join(' ');
}
