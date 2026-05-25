"use client";

import { useScheduleContext } from "@/context/ScheduleContext";
import { TopBar } from "@/components/layout/TopBar";
import { WeekGrid } from "@/components/schedule/WeekGrid";
import { SearchResultsPanel } from "@/components/schedule/SearchResultsPanel";
import { ScheduleDataBoundary } from "@/components/schedule/ScheduleDataBoundary";
import { EmptyState } from "@/components/ui/EmptyState";

export default function WeekPage() {
  const { filteredEvents, filters } = useScheduleContext();
  const isFiltering =
    filters.search.trim().length > 0 || filters.departments.length > 0;

  return (
    <>
      <TopBar title="주간 일정" meta="7일 단위로 일정을 확인합니다" />
      <ScheduleDataBoundary>
        <SearchResultsPanel />
        {!isFiltering && filteredEvents.length === 0 ? (
          <EmptyState title="표시할 일정이 없습니다" />
        ) : (
          !isFiltering && <WeekGrid events={filteredEvents} />
        )}
      </ScheduleDataBoundary>
    </>
  );
}
