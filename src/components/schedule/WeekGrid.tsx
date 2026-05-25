"use client";

import { useMemo, useState } from "react";
import {
  addWeeks,
  format,
  isToday,
} from "date-fns";
import { ko } from "date-fns/locale";
import type { ScheduleEvent } from "@/types/schedule";
import { getEventsForDate, getWeekDays } from "@/lib/schedule-utils";
import { Button } from "@/components/ui/Button";
import { EventCard } from "./EventCard";
import styles from "./WeekGrid.module.css";

interface WeekGridProps {
  events: ScheduleEvent[];
}

const MAX_VISIBLE = 6;

export function WeekGrid({ events }: WeekGridProps) {
  const [weekOffset, setWeekOffset] = useState(0);
  const baseDate = useMemo(() => addWeeks(new Date(), weekOffset), [weekOffset]);
  const weekDays = useMemo(() => getWeekDays(baseDate), [baseDate]);

  const weekLabel = `${format(weekDays[0], "M월 d일", { locale: ko })} – ${format(weekDays[6], "M월 d일", { locale: ko })}`;

  return (
    <>
      <div className={styles.nav}>
        <Button small onClick={() => setWeekOffset((o) => o - 1)}>
          ← 이전 주
        </Button>
        <span className={styles.weekLabel}>{weekLabel}</span>
        <Button small onClick={() => setWeekOffset(0)} active={weekOffset === 0}>
          이번 주
        </Button>
        <Button small onClick={() => setWeekOffset((o) => o + 1)}>
          다음 주 →
        </Button>
      </div>
      <div className={styles.grid}>
        {weekDays.map((day) => {
          const dayEvents = getEventsForDate(events, day);
          const visible = dayEvents.slice(0, MAX_VISIBLE);
          const remaining = dayEvents.length - MAX_VISIBLE;

          return (
            <div
              key={day.toISOString()}
              className={`${styles.column} ${isToday(day) ? styles.columnToday : ""}`}
            >
              <div className={styles.header}>
                <p className={styles.dayLabel}>
                  {format(day, "EEE", { locale: ko })}
                </p>
                <p className={`${styles.dateLabel} ${isToday(day) ? styles.dateToday : ""}`}>
                  {format(day, "d")}
                </p>
              </div>
              <div className={styles.events}>
                {visible.map((event) => (
                  <EventCard key={event.id} event={event} compact />
                ))}
                {remaining > 0 && (
                  <p className={styles.more}>+{remaining} more</p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
