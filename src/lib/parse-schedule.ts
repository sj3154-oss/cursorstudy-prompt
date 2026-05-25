import type { ScheduleEvent } from "@/types/schedule";

function parseDate(raw: string): string | null {
  const cleaned = raw.trim().replace(/\s+/g, " ");
  const match = cleaned.match(/(\d{4})\.\s*(\d{1,2})\.\s*(\d{1,2})/);
  if (!match) return null;

  const year = match[1];
  const month = match[2].padStart(2, "0");
  const day = match[3].padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function parseTime(raw: string): { time: string | null; isAllDay: boolean } {
  const value = raw.trim();
  if (!value || value === "종일") {
    return { time: null, isAllDay: true };
  }

  const match = value.match(/^(\d{1,2}):(\d{2})$/);
  if (!match) {
    return { time: value, isAllDay: false };
  }

  const hours = match[1].padStart(2, "0");
  const minutes = match[2];
  return { time: `${hours}:${minutes}`, isAllDay: false };
}

function parseCompletion(raw: string): {
  isCompleted: boolean | null;
  legacyRemark?: string;
} {
  const value = raw?.trim() ?? "";
  if (!value) return { isCompleted: null };

  const upper = value.toUpperCase();
  if (["TRUE", "Y", "YES", "1", "완료", "예", "O"].includes(upper) || value === "완료") {
    return { isCompleted: true };
  }
  if (["FALSE", "N", "NO", "0", "미완료", "아니오", "X"].includes(upper) || value === "미완료") {
    return { isCompleted: false };
  }

  // 구형 데이터: F열에 상세 메모가 들어 있는 경우
  return { isCompleted: null, legacyRemark: value };
}

function buildSortKey(date: string, time: string | null, isAllDay: boolean): number {
  const timePart = isAllDay ? "00:00" : time ?? "23:59";
  return new Date(`${date}T${timePart}:00`).getTime();
}

export function parseScheduleRows(rows: string[][]): ScheduleEvent[] {
  const events: ScheduleEvent[] = [];

  rows.forEach((row, index) => {
    const [dateRaw, dayOfWeek, timeRaw, title, department, statusRaw, remarksRaw] = row;
    if (!dateRaw?.trim() || !title?.trim()) return;

    const date = parseDate(dateRaw);
    if (!date) return;

    const { time, isAllDay } = parseTime(timeRaw ?? "");
    const { isCompleted, legacyRemark } = parseCompletion(statusRaw ?? "");
    const remarks = remarksRaw?.trim() || legacyRemark || undefined;
    const id = `${date}-${index}-${title.slice(0, 20)}`;

    events.push({
      id,
      date,
      dayOfWeek: dayOfWeek?.trim() ?? "",
      time,
      isAllDay,
      title: title.trim(),
      department: department?.trim() || "미지정",
      isCompleted,
      remarks,
      sortKey: buildSortKey(date, time, isAllDay),
    });
  });

  return events.sort((a, b) => a.sortKey - b.sortKey);
}

export function isHolidayEvent(event: ScheduleEvent): boolean {
  return (
    event.isAllDay &&
    (event.title.includes("공휴일") ||
      event.title.includes("휴무") ||
      event.department === "-")
  );
}
