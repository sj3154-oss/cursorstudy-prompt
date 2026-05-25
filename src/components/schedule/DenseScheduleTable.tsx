"use client";

import { memo, useMemo } from "react";
import type { ScheduleEvent } from "@/types/schedule";
import { useSelectEvent } from "@/context/EventModalContext";
import {
  formatCompletionLabel,
  formatDateLabel,
  formatTimeLabel,
  groupEventsByDate,
  isEventPast,
} from "@/lib/schedule-utils";
import styles from "./DenseScheduleTable.module.css";

interface DenseScheduleTableProps {
  events: ScheduleEvent[];
  grouped?: boolean;
  compact?: boolean;
}

function CompletionCell({ isCompleted }: { isCompleted: boolean | null }) {
  const label = formatCompletionLabel(isCompleted);
  const className =
    isCompleted === true
      ? styles.statusDone
      : isCompleted === false
        ? styles.statusPending
        : styles.statusUnknown;

  return <span className={className}>{label}</span>;
}

const TableHeader = memo(function TableHeader({ showDateCol = false }: { showDateCol?: boolean }) {
  return (
    <thead>
      <tr>
        <th className={`${styles.th} ${styles.colTime}`}>
          {showDateCol ? "날짜/시간" : "시간"}
        </th>
        <th className={styles.th}>일정</th>
        <th className={`${styles.th} ${styles.colDept}`}>부서</th>
        <th className={`${styles.th} ${styles.colStatus}`}>완료 여부</th>
        <th className={`${styles.th} ${styles.colNotes} ${styles.notesCol}`}>비고</th>
      </tr>
    </thead>
  );
});

const EventRow = memo(function EventRow({
  event,
  onSelect,
  showDate,
}: {
  event: ScheduleEvent;
  onSelect: (e: ScheduleEvent) => void;
  showDate: boolean;
}) {
  const past = isEventPast(event);

  return (
    <tr
      className={`${styles.row} ${past ? styles.rowPast : ""}`}
      onClick={() => onSelect(event)}
    >
      <td className={`${styles.td} ${styles.time}`}>
        {showDate ? (
          <>
            <div>{formatDateLabel(event.date, "M/d")}</div>
            <div>{formatTimeLabel(event)}</div>
          </>
        ) : (
          formatTimeLabel(event)
        )}
      </td>
      <td className={`${styles.td} ${styles.title}`}>{event.title}</td>
      <td className={`${styles.td} ${styles.dept}`}>{event.department}</td>
      <td className={styles.td}>
        <CompletionCell isCompleted={event.isCompleted} />
      </td>
      <td className={`${styles.td} ${styles.notes} ${styles.notesCol}`}>
        {event.remarks ?? "-"}
      </td>
    </tr>
  );
});

export const DenseScheduleTable = memo(function DenseScheduleTable({
  events,
  grouped = false,
  compact = false,
}: DenseScheduleTableProps) {
  const setSelectedEvent = useSelectEvent();

  const groupedRows = useMemo(() => {
    if (!grouped) return null;
    const groups = groupEventsByDate(events);
    return Object.keys(groups)
      .sort()
      .map((date) => ({ date, items: groups[date] }));
  }, [events, grouped]);

  if (grouped && groupedRows) {
    return (
      <div className={`${styles.wrap} ${compact ? styles.compact : ""}`}>
        <table className={styles.table}>
          <TableHeader />
          <tbody>
            {groupedRows.map(({ date, items }) => (
              <DateGroup
                key={date}
                date={date}
                items={items}
                onSelect={setSelectedEvent}
              />
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  return (
    <div className={`${styles.wrap} ${compact ? styles.compact : ""}`}>
      <table className={styles.table}>
        <TableHeader showDateCol />
        <tbody>
          {events.map((event) => (
            <EventRow
              key={event.id}
              event={event}
              onSelect={setSelectedEvent}
              showDate
            />
          ))}
        </tbody>
      </table>
    </div>
  );
});

const DateGroup = memo(function DateGroup({
  date,
  items,
  onSelect,
}: {
  date: string;
  items: ScheduleEvent[];
  onSelect: (e: ScheduleEvent) => void;
}) {
  return (
    <>
      <tr className={styles.dateRow}>
        <td className={styles.td} colSpan={5}>
          {formatDateLabel(date)} · {items.length}건
        </td>
      </tr>
      {items.map((event) => (
        <EventRow
          key={event.id}
          event={event}
          onSelect={onSelect}
          showDate={false}
        />
      ))}
    </>
  );
});
