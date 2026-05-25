"use client";

import { useScheduleContext } from "@/context/ScheduleContext";
import { TopBar } from "@/components/layout/TopBar";
import { StatsGrid } from "@/components/stats/WeeklyChart";
import { SearchResultsPanel } from "@/components/schedule/SearchResultsPanel";
import { ScheduleDataBoundary } from "@/components/schedule/ScheduleDataBoundary";
import { EmptyState } from "@/components/ui/EmptyState";

export default function StatsPage() {
  const { filteredEvents, filters } = useScheduleContext();
  const isFiltering =
    filters.search.trim().length > 0 || filters.departments.length > 0;

  return (
    <>
      <TopBar title="일정 통계" meta="부서별·주간 분포를 확인합니다" />
      <ScheduleDataBoundary>
        <SearchResultsPanel />
        {!isFiltering && filteredEvents.length === 0 ? (
          <EmptyState title="통계를 표시할 일정이 없습니다" />
        ) : (
          !isFiltering && <StatsGrid events={filteredEvents} />
        )}
      </ScheduleDataBoundary>
    </>
  );
}
