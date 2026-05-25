"use client";

import { useScheduleContext } from "@/context/ScheduleContext";
import styles from "./DataSourceBadge.module.css";

const SOURCE_LABEL: Record<string, string> = {
  google_sheets_api: "Google Sheets API",
  google_sheets_csv: "Google Sheets (CSV)",
  mock: "샘플 데이터",
};

export function DataSourceBadge() {
  const { dataMeta, allEvents } = useScheduleContext();

  if (allEvents.length === 0 && !dataMeta.isFetching && !dataMeta.source) {
    return null;
  }

  const isLive =
    dataMeta.source === "google_sheets_api" ||
    dataMeta.source === "google_sheets_csv";

  const label = dataMeta.isFetching
    ? "갱신 중…"
    : dataMeta.source
      ? (SOURCE_LABEL[dataMeta.source] ?? dataMeta.source)
      : "연결 중…";

  return (
    <span
      className={`${styles.badge} ${isLive ? styles.live : styles.mock}`}
      title={
        dataMeta.error
          ? dataMeta.error
          : dataMeta.fetchedAt
            ? `마지막 갱신: ${new Date(dataMeta.fetchedAt).toLocaleTimeString("ko-KR")}`
            : undefined
      }
    >
      {label}
    </span>
  );
}
