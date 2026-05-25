"use client";

import { useScheduleContext } from "@/context/ScheduleContext";
import { TopBar } from "@/components/layout/TopBar";
import { DenseScheduleTable } from "@/components/schedule/DenseScheduleTable";
import { SearchResultsPanel } from "@/components/schedule/SearchResultsPanel";
import { ScheduleDataBoundary } from "@/components/schedule/ScheduleDataBoundary";
import { EmptyState } from "@/components/ui/EmptyState";

export default function ListPage() {
  const { filteredEvents, filters } = useScheduleContext();
  const isFiltering =
    filters.search.trim().length > 0 || filters.departments.length > 0;

  return (
    <>
      <TopBar title="전체 일정" meta="스프레드시트처럼 한눈에 확인" />
      <ScheduleDataBoundary>
        {isFiltering ? (
          <SearchResultsPanel />
        ) : filteredEvents.length === 0 ? (
          <EmptyState title="등록된 일정이 없습니다" />
        ) : (
          <DenseScheduleTable events={filteredEvents} grouped />
        )}
      </ScheduleDataBoundary>
    </>
  );
}
