export interface ScheduleEvent {
  id: string;
  date: string;
  dayOfWeek: string;
  time: string | null;
  isAllDay: boolean;
  title: string;
  department: string;
  /** F열: 진행 상태 (완료 여부) */
  isCompleted: boolean | null;
  /** G열: 비고 */
  remarks?: string;
  sortKey: number;
}

export type ViewMode = "today" | "week" | "month" | "list" | "stats";

export type SortField = "date" | "time" | "title" | "department";
export type SortDirection = "asc" | "desc";

export interface ScheduleFilters {
  search: string;
  departments: string[];
}

export interface SchedulesResponse {
  events: ScheduleEvent[];
  source: "google_sheets_api" | "google_sheets_csv" | "mock";
  fetchedAt: string;
  error?: string;
}
