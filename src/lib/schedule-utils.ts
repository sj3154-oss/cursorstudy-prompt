import {
  addDays,
  endOfMonth,
  endOfWeek,
  format,
  isSameDay,
  isToday,
  parseISO,
  startOfMonth,
  startOfWeek,
} from "date-fns";
import { ko } from "date-fns/locale";
import type {
  ScheduleEvent,
  ScheduleFilters,
  SortDirection,
  SortField,
} from "@/types/schedule";

export function formatCompletionLabel(isCompleted: boolean | null): string {
  if (isCompleted === true) return "완료";
  if (isCompleted === false) return "미완료";
  return "-";
}

export function formatDateLabel(dateStr: string, pattern = "M월 d일 (EEE)"): string {
  return format(parseISO(dateStr), pattern, { locale: ko });
}

export function formatTimeLabel(event: ScheduleEvent): string {
  if (event.isAllDay) return "종일";
  return event.time ?? "-";
}

export function filterEvents(
  events: ScheduleEvent[],
  filters: ScheduleFilters
): ScheduleEvent[] {
  const query = filters.search.trim().toLowerCase();
  const terms = query.split(/\s+/).filter(Boolean);

  return events.filter((event) => {
    const matchesDepartment =
      filters.departments.length === 0 ||
      filters.departments.includes(event.department);

    if (!matchesDepartment) return false;
    if (terms.length === 0) return true;

    const haystack = [
      event.title,
      event.department,
      event.remarks,
      formatCompletionLabel(event.isCompleted),
      event.dayOfWeek,
      event.date,
      event.time,
      event.isAllDay ? "종일" : "",
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();

    return terms.every((term) => haystack.includes(term));
  });
}

export function sortEvents(
  events: ScheduleEvent[],
  field: SortField,
  direction: SortDirection
): ScheduleEvent[] {
  const sorted = [...events].sort((a, b) => {
    switch (field) {
      case "date":
        return a.sortKey - b.sortKey;
      case "time":
        return (a.time ?? "").localeCompare(b.time ?? "");
      case "title":
        return a.title.localeCompare(b.title, "ko");
      case "department":
        return a.department.localeCompare(b.department, "ko");
      default:
        return 0;
    }
  });

  return direction === "desc" ? sorted.reverse() : sorted;
}

export function groupEventsByDate(
  events: ScheduleEvent[]
): Record<string, ScheduleEvent[]> {
  return events.reduce<Record<string, ScheduleEvent[]>>((acc, event) => {
    if (!acc[event.date]) acc[event.date] = [];
    acc[event.date].push(event);
    return acc;
  }, {});
}

export function getEventsForDate(
  events: ScheduleEvent[],
  date: Date
): ScheduleEvent[] {
  const key = format(date, "yyyy-MM-dd");
  return events.filter((event) => event.date === key);
}

export function getWeekDays(baseDate: Date): Date[] {
  const start = startOfWeek(baseDate, { weekStartsOn: 1 });
  return Array.from({ length: 7 }, (_, i) => addDays(start, i));
}

export function getMonthCalendarDays(baseDate: Date): Date[] {
  const monthStart = startOfMonth(baseDate);
  const monthEnd = endOfMonth(baseDate);
  const gridStart = startOfWeek(monthStart, { weekStartsOn: 1 });
  const gridEnd = endOfWeek(monthEnd, { weekStartsOn: 1 });

  const days: Date[] = [];
  let current = gridStart;
  while (current <= gridEnd) {
    days.push(current);
    current = addDays(current, 1);
  }
  return days;
}

export function getUniqueDepartments(events: ScheduleEvent[]): string[] {
  return [...new Set(events.map((e) => e.department))].sort((a, b) =>
    a.localeCompare(b, "ko")
  );
}

export function getNextEvent(
  events: ScheduleEvent[],
  referenceDate = new Date()
): ScheduleEvent | null {
  const now = referenceDate.getTime();
  const upcoming = events.filter((event) => event.sortKey >= now);
  return upcoming[0] ?? null;
}

export function isEventPast(event: ScheduleEvent, referenceDate = new Date()): boolean {
  return event.sortKey < referenceDate.getTime();
}

export function isEventToday(event: ScheduleEvent): boolean {
  return isToday(parseISO(event.date));
}

export function isSameDateString(dateStr: string, date: Date): boolean {
  return isSameDay(parseISO(dateStr), date);
}

export function getDepartmentColor(department: string): string {
  const palette = [
    "#7c7c7c",
    "#9b9b9b",
    "#6a6a6a",
    "#8a8a8a",
    "#5c5c5c",
    "#a3a3a3",
    "#707070",
    "#858585",
  ];
  let hash = 0;
  for (let i = 0; i < department.length; i++) {
    hash = department.charCodeAt(i) + ((hash << 5) - hash);
  }
  return palette[Math.abs(hash) % palette.length];
}

export function countByDepartment(
  events: ScheduleEvent[]
): { department: string; count: number }[] {
  const counts = events.reduce<Record<string, number>>((acc, event) => {
    acc[event.department] = (acc[event.department] ?? 0) + 1;
    return acc;
  }, {});

  return Object.entries(counts)
    .map(([department, count]) => ({ department, count }))
    .sort((a, b) => b.count - a.count);
}

export function countByWeek(
  events: ScheduleEvent[]
): { week: string; count: number }[] {
  const counts = events.reduce<Record<string, number>>((acc, event) => {
    const weekStart = startOfWeek(parseISO(event.date), { weekStartsOn: 1 });
    const label = format(weekStart, "M/d", { locale: ko });
    acc[label] = (acc[label] ?? 0) + 1;
    return acc;
  }, {});

  return Object.entries(counts)
    .map(([week, count]) => ({ week, count }))
    .sort((a, b) => {
      const [am, ad] = a.week.split("/").map(Number);
      const [bm, bd] = b.week.split("/").map(Number);
      return am === bm ? ad - bd : am - bm;
    });
}
