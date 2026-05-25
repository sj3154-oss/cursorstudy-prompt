"use client";

import { useMemo, useState } from "react";
import type { ScheduleEvent, SortDirection, SortField } from "@/types/schedule";
import { useSelectEvent } from "@/context/EventModalContext";
import {
  formatCompletionLabel,
  formatDateLabel,
  formatTimeLabel,
  sortEvents,
} from "@/lib/schedule-utils";
import styles from "./ListView.module.css";

interface ListViewProps {
  events: ScheduleEvent[];
}

export function ListView({ events }: ListViewProps) {
  const setSelectedEvent = useSelectEvent();
  const [sortField, setSortField] = useState<SortField>("date");
  const [sortDirection, setSortDirection] = useState<SortDirection>("asc");

  const sorted = useMemo(
    () => sortEvents(events, sortField, sortDirection),
    [events, sortField, sortDirection]
  );

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  };

  const sortIndicator = (field: SortField) => {
    if (sortField !== field) return "";
    return sortDirection === "asc" ? " ↑" : " ↓";
  };

  return (
    <div className={styles.tableWrap}>
      <table className={styles.table}>
        <thead>
          <tr>
            {(
              [
                ["date", "날짜"],
                ["time", "시간"],
                ["title", "일정"],
                ["department", "부서"],
              ] as const
            ).map(([field, label]) => (
              <th
                key={field}
                className={`${styles.th} ${sortField === field ? styles.thActive : ""}`}
                onClick={() => handleSort(field)}
              >
                {label}
                {sortIndicator(field)}
              </th>
            ))}
            <th className={styles.th}>완료 여부</th>
            <th className={styles.th}>비고</th>
          </tr>
        </thead>
        <tbody>
          {sorted.map((event) => (
            <tr
              key={event.id}
              className={styles.row}
              onClick={() => setSelectedEvent(event)}
            >
              <td className={styles.td}>{formatDateLabel(event.date)}</td>
              <td className={styles.td}>{formatTimeLabel(event)}</td>
              <td className={`${styles.td} ${styles.title}`}>{event.title}</td>
              <td className={styles.td}>{event.department}</td>
              <td className={styles.td}>{formatCompletionLabel(event.isCompleted)}</td>
              <td className={`${styles.td} ${styles.muted}`}>
                {event.remarks ?? "-"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
