"use client";

import { useSchedules } from "@/hooks/useSchedules";
import { SkeletonList } from "@/components/ui/Skeleton";
import { EmptyState } from "@/components/ui/EmptyState";

export function ScheduleDataBoundary({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isLoading, isError, error, data } = useSchedules();

  if (isLoading) {
    return <SkeletonList count={5} />;
  }

  if (isError) {
    return (
      <EmptyState
        title="일정을 불러오지 못했습니다"
        message={error?.message}
        error
      />
    );
  }

  if (data?.events.length === 0) {
    return <EmptyState title="등록된 일정이 없습니다" />;
  }

  return <>{children}</>;
}
