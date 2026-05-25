"use client";

import type { ScheduleEvent } from "@/types/schedule";
import { useSelectEvent } from "@/context/EventModalContext";
import {
  formatTimeLabel,
  getDepartmentColor,
  isEventPast,
} from "@/lib/schedule-utils";
import { isHolidayEvent } from "@/lib/parse-schedule";
import { Badge } from "@/components/ui/Badge";
import styles from "./EventCard.module.css";

interface EventCardProps {
  event: ScheduleEvent;
  compact?: boolean;
  isNext?: boolean;
  referenceDate?: Date;
}

export function EventCard({
  event,
  compact = false,
  isNext = false,
  referenceDate = new Date(),
}: EventCardProps) {
  const setSelectedEvent = useSelectEvent();
  const isPast = isEventPast(event, referenceDate);
  const isHoliday = isHolidayEvent(event);

  return (
    <article
      className={[
        styles.card,
        compact ? styles.compact : "",
        isPast ? styles.past : "",
        isNext ? styles.next : "",
        isHoliday ? styles.holiday : "",
      ]
        .filter(Boolean)
        .join(" ")}
      style={{ "--dept-color": getDepartmentColor(event.department) } as React.CSSProperties}
      onClick={() => setSelectedEvent(event)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          setSelectedEvent(event);
        }
      }}
    >
      <div className={styles.header}>
        <span className={styles.time}>
          {event.isAllDay ? (
            <Badge variant="blue">종일</Badge>
          ) : (
            formatTimeLabel(event)
          )}
        </span>
        <Badge variant="default">{event.department}</Badge>
        {event.isCompleted === true && <Badge variant="green">완료</Badge>}
        {event.isCompleted === false && <Badge variant="default">미완료</Badge>}
      </div>
      <h3 className={styles.title}>{event.title}</h3>
      {!compact && event.remarks && <p className={styles.notes}>{event.remarks}</p>}
    </article>
  );
}
