"use client";

import { addDays, format } from "date-fns";
import { ko } from "date-fns/locale";
import { useMemo } from "react";
import { useScheduleContext } from "@/context/ScheduleContext";
import { TopBar } from "@/components/layout/TopBar";
import { TimelineSection } from "@/components/schedule/Timeline";
import { DenseScheduleTable } from "@/components/schedule/DenseScheduleTable";
import { SearchResultsPanel } from "@/components/schedule/SearchResultsPanel";
import { ScheduleDataBoundary } from "@/components/schedule/ScheduleDataBoundary";
import { EmptyState } from "@/components/ui/EmptyState";
import {
  formatDateLabel,
  getEventsForDate,
  getNextEvent,
} from "@/lib/schedule-utils";

export default function TodayPage() {
  const { filteredEvents, filters } = useScheduleContext();
  const today = useMemo(() => new Date(), []);
  const todayKey = format(today, "yyyy-MM-dd");
  const isFiltering =
    filters.search.trim().length > 0 || filters.departments.length > 0;

  const todayEvents = useMemo(
    () => getEventsForDate(filteredEvents, today),
    [filteredEvents, today]
  );

  const upcomingEvents = useMemo(() => {
    const tomorrow = addDays(today, 1);
    return filteredEvents.filter((e) => {
      const eventDate = new Date(`${e.date}T00:00:00`);
      return eventDate >= tomorrow;
    });
  }, [filteredEvents, today]);

  const nextEvent = getNextEvent(filteredEvents, today);

  return (
    <>
      <TopBar
        title="오늘 일정"
        meta={format(today, "yyyy년 M월 d일 EEEE", { locale: ko })}
      />
      <ScheduleDataBoundary>
        <SearchResultsPanel />
        {!isFiltering && todayEvents.length === 0 && upcomingEvents.length === 0 ? (
          <EmptyState
            title="표시할 일정이 없습니다"
            message="검색어나 필터를 변경해 보세요."
          />
        ) : (
          !isFiltering && (
            <>
              <TimelineSection
                title={`오늘 · ${formatDateLabel(todayKey)}`}
                events={todayEvents}
                isTodaySection
                nextEventId={nextEvent?.id}
                referenceDate={today}
              />
              {todayEvents.length === 0 && (
                <EmptyState
                  title="오늘 예정된 일정이 없습니다"
                  message="아래 다가오는 일정을 확인하세요."
                />
              )}
              {upcomingEvents.length > 0 && (
                <>
                  <h2
                    style={{
                      fontSize: 14,
                      fontWeight: 700,
                      color: "var(--text-secondary)",
                      textTransform: "uppercase",
                      letterSpacing: "1.4px",
                      padding: "0 24px",
                      margin: "16px 0 8px",
                    }}
                  >
                    다가오는 일정 ({upcomingEvents.length}건)
                  </h2>
                  <DenseScheduleTable events={upcomingEvents} compact />
                </>
              )}
            </>
          )
        )}
      </ScheduleDataBoundary>
    </>
  );
}
