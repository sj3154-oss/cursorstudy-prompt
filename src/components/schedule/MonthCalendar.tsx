"use client";

import { useMemo, useState } from "react";
import {
  addMonths,
  format,
  isSameDay,
  isSameMonth,
  isToday,
  isWeekend,
  parseISO,
  subMonths,
} from "date-fns";
import { ko } from "date-fns/locale";
import type { ScheduleEvent } from "@/types/schedule";
import { useSelectEvent } from "@/context/EventModalContext";
import {
  formatTimeLabel,
  getEventsForDate,
  getMonthCalendarDays,
} from "@/lib/schedule-utils";
import { Button } from "@/components/ui/Button";
import styles from "./MonthCalendar.module.css";

interface MonthCalendarProps {
  events: ScheduleEvent[];
}

const WEEKDAYS = ["월", "화", "수", "목", "금", "토", "일"];
const MAX_CHIPS = 3;

function getInitialMonth(events: ScheduleEvent[]): Date {
  if (events.length > 0) {
    const first = parseISO(events[0].date);
    return new Date(first.getFullYear(), first.getMonth(), 1);
  }
  return new Date(new Date().getFullYear(), new Date().getMonth(), 1);
}

export function MonthCalendar({ events }: MonthCalendarProps) {
  const setSelectedEvent = useSelectEvent();
  const [currentMonth, setCurrentMonth] = useState(() => getInitialMonth(events));
  const [selectedDate, setSelectedDate] = useState<Date>(() => {
    if (events.length > 0) return parseISO(events[0].date);
    return new Date();
  });

  const days = useMemo(() => getMonthCalendarDays(currentMonth), [currentMonth]);

  const monthEvents = useMemo(
    () =>
      events
        .filter((e) => isSameMonth(parseISO(e.date), currentMonth))
        .sort((a, b) => a.sortKey - b.sortKey),
    [events, currentMonth]
  );

  const monthGrouped = useMemo(() => {
    const map = new Map<string, ScheduleEvent[]>();
    monthEvents.forEach((event) => {
      const list = map.get(event.date) ?? [];
      list.push(event);
      map.set(event.date, list);
    });
    return map;
  }, [monthEvents]);

  return (
    <div className={styles.wrapper}>
      <div className={styles.calendarSection}>
        <div className={styles.nav}>
          <Button small onClick={() => setCurrentMonth((d) => subMonths(d, 1))}>
            ←
          </Button>
          <span className={styles.monthLabel}>
            {format(currentMonth, "yyyy년 M월", { locale: ko })}
          </span>
          <Button small onClick={() => setCurrentMonth((d) => addMonths(d, 1))}>
            →
          </Button>
        </div>

        <div className={styles.grid}>
          {WEEKDAYS.map((day) => (
            <div key={day} className={styles.weekday}>
              {day}
            </div>
          ))}
          {days.map((day) => {
            const dayEvents = getEventsForDate(events, day);
            const inMonth = isSameMonth(day, currentMonth);
            const visible = dayEvents.slice(0, MAX_CHIPS);
            const remaining = dayEvents.length - MAX_CHIPS;
            const isSelected = isSameDay(day, selectedDate);

            return (
              <button
                key={day.toISOString()}
                type="button"
                className={[
                  styles.cell,
                  !inMonth ? styles.cellOutside : "",
                  isToday(day) ? styles.cellToday : "",
                  isWeekend(day) ? styles.cellWeekend : "",
                  isSelected ? styles.cellSelected : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
                onClick={() => setSelectedDate(day)}
              >
                <span
                  className={`${styles.dateNum} ${isToday(day) ? styles.dateToday : ""}`}
                >
                  {format(day, "d")}
                </span>
                {visible.map((event) => (
                  <span
                    key={event.id}
                    className={styles.eventChip}
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedEvent(event);
                    }}
                    title={event.title}
                  >
                    {formatTimeLabel(event)} {event.title}
                  </span>
                ))}
                {remaining > 0 && (
                  <span className={styles.moreChip}>+{remaining}건</span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      <aside className={styles.agendaSection}>
        <div className={styles.agendaHeader}>
          {format(currentMonth, "M월", { locale: ko })} 일정 목록 · {monthEvents.length}건
        </div>
        <div className={styles.agendaBody}>
          {monthEvents.length === 0 ? (
            <p className={styles.emptyAgenda}>이 달에 일정이 없습니다.</p>
          ) : (
            [...monthGrouped.entries()].map(([date, dayEvents]) => (
              <div key={date} className={styles.agendaDay}>
                <div className={styles.agendaDayHeader}>
                  {format(parseISO(date), "M월 d일 (EEE)", { locale: ko })} ·{" "}
                  {dayEvents.length}건
                </div>
                {dayEvents.map((event) => {
                  const isSelected = isSameDay(parseISO(event.date), selectedDate);
                  return (
                    <div
                      key={event.id}
                      className={`${styles.agendaItem} ${isSelected ? styles.agendaItemSelected : ""}`}
                      onClick={() => {
                        setSelectedDate(parseISO(event.date));
                        setSelectedEvent(event);
                      }}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") setSelectedEvent(event);
                      }}
                    >
                      <span className={styles.agendaTime}>
                        {formatTimeLabel(event)}
                      </span>
                      <div>
                        <div className={styles.agendaTitle}>{event.title}</div>
                        <div className={styles.agendaDept}>{event.department}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ))
          )}
        </div>
      </aside>
    </div>
  );
}
