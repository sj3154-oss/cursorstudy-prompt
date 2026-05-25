"use client";

import { useScheduleContext } from "@/context/ScheduleContext";
import { formatDateLabel, formatTimeLabel, getNextEvent } from "@/lib/schedule-utils";
import styles from "./BottomBar.module.css";

export function BottomBar() {
  const { filteredEvents } = useScheduleContext();
  const nextEvent = getNextEvent(filteredEvents);

  return (
    <footer className={styles.bottomBar}>
      {nextEvent ? (
        <>
          <div className={styles.indicator} />
          <div className={styles.content}>
            <p className={styles.label}>다음 일정</p>
            <p className={styles.title}>{nextEvent.title}</p>
            <p className={styles.subtitle}>
              {formatDateLabel(nextEvent.date)} · {formatTimeLabel(nextEvent)} ·{" "}
              {nextEvent.department}
            </p>
          </div>
        </>
      ) : (
        <p className={styles.empty}>다가오는 일정이 없습니다.</p>
      )}
    </footer>
  );
}
