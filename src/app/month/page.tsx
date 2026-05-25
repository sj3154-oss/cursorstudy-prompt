"use client";

import { useScheduleContext } from "@/context/ScheduleContext";
import { TopBar } from "@/components/layout/TopBar";
import { MonthCalendar } from "@/components/schedule/MonthCalendar";
import { SearchResultsPanel } from "@/components/schedule/SearchResultsPanel";
import { ScheduleDataBoundary } from "@/components/schedule/ScheduleDataBoundary";
import { EmptyState } from "@/components/ui/EmptyState";

export default function MonthPage() {
  const { filteredEvents, filters } = useScheduleContext();
  const isFiltering =
    filters.search.trim().length > 0 || filters.departments.length > 0;

  return (
    <>
      <TopBar
        title="월간 일정"
        meta="캘린더와 목록을 동시에 확인 — 클릭 없이 일정이 보입니다"
      />
      <ScheduleDataBoundary>
        <SearchResultsPanel />
        {!isFiltering && filteredEvents.length === 0 ? (
          <EmptyState title="표시할 일정이 없습니다" />
        ) : (
          !isFiltering && <MonthCalendar events={filteredEvents} />
        )}
      </ScheduleDataBoundary>
    </>
  );
}
