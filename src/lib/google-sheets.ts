import { parseScheduleRows } from "./parse-schedule";
import { MOCK_SCHEDULE_ROWS } from "./mock-data";
import { fetchSheetCsvRows } from "./sheets-csv";
import type { ScheduleEvent } from "@/types/schedule";

export type DataSource = "google_sheets_api" | "google_sheets_csv" | "mock";

export interface FetchResult {
  events: ScheduleEvent[];
  source: DataSource;
  error?: string;
}

async function fetchViaApi(): Promise<ScheduleEvent[] | null> {
  const email = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
  const privateKey = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, "\n");
  const sheetId = process.env.GOOGLE_SHEET_ID;

  if (!email || !privateKey || !sheetId) return null;

  const { google } = await import("googleapis");
  const auth = new google.auth.JWT({
    email,
    key: privateKey,
    scopes: ["https://www.googleapis.com/auth/spreadsheets.readonly"],
  });

  const sheets = google.sheets({ version: "v4", auth });
  const response = await sheets.spreadsheets.values.get({
    spreadsheetId: sheetId,
    range: "시트1!A2:G500",
  });

  const rows = (response.data.values ?? []) as string[][];
  return parseScheduleRows(rows);
}

async function fetchViaCsv(): Promise<ScheduleEvent[]> {
  const rows = await fetchSheetCsvRows();
  return parseScheduleRows(rows);
}

export async function fetchScheduleEvents(): Promise<FetchResult> {
  // 1) Service account API
  try {
    const apiEvents = await fetchViaApi();
    if (apiEvents && apiEvents.length > 0) {
      return { events: apiEvents, source: "google_sheets_api" };
    }
  } catch (err) {
    const message = err instanceof Error ? err.message : "API error";
    // Fall through to CSV
    try {
      const csvEvents = await fetchViaCsv();
      if (csvEvents.length > 0) {
        return {
          events: csvEvents,
          source: "google_sheets_csv",
          error: `API 실패, CSV로 대체: ${message}`,
        };
      }
    } catch {
      // fall through
    }
    return {
      events: parseScheduleRows(MOCK_SCHEDULE_ROWS),
      source: "mock",
      error: message,
    };
  }

  // 2) Public CSV export (no credentials needed)
  try {
    const csvEvents = await fetchViaCsv();
    if (csvEvents.length > 0) {
      return { events: csvEvents, source: "google_sheets_csv" };
    }
  } catch (err) {
    const message = err instanceof Error ? err.message : "CSV error";
    return {
      events: parseScheduleRows(MOCK_SCHEDULE_ROWS),
      source: "mock",
      error: message,
    };
  }

  return {
    events: parseScheduleRows(MOCK_SCHEDULE_ROWS),
    source: "mock",
    error: "시트 데이터가 비어 있습니다",
  };
}
