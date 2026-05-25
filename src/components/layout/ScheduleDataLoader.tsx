"use client";

import { useSchedules } from "@/hooks/useSchedules";

/** AppShell 레벨에서 항상 마운트되어 데이터·검색·필터가 동기화되도록 함 */
export function ScheduleDataLoader() {
  useSchedules();
  return null;
}
