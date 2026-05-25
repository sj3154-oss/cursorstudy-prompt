"use client";

import type { ScheduleEvent } from "@/types/schedule";
import { EventCard } from "./EventCard";
import styles from "./Timeline.module.css";

interface TimelineProps {
  events: ScheduleEvent[];
  nextEventId?: string | null;
  referenceDate?: Date;
}

export function Timeline({
  events,
  nextEventId,
  referenceDate = new Date(),
}: TimelineProps) {
  return (
    <div className={styles.timeline}>
      {events.map((event) => (
        <EventCard
          key={event.id}
          event={event}
          isNext={event.id === nextEventId}
          referenceDate={referenceDate}
        />
      ))}
    </div>
  );
}

export function TimelineSection({
  title,
  events,
  isTodaySection = false,
  nextEventId,
  referenceDate,
}: {
  title: string;
  events: ScheduleEvent[];
  isTodaySection?: boolean;
  nextEventId?: string | null;
  referenceDate?: Date;
}) {
  if (events.length === 0) return null;

  return (
    <section className={styles.section}>
      <h2
        className={`${styles.sectionTitle} ${isTodaySection ? styles.sectionTitleToday : ""}`}
      >
        {title}
      </h2>
      <Timeline
        events={events}
        nextEventId={nextEventId}
        referenceDate={referenceDate}
      />
    </section>
  );
}
