"use client";

import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import type { SchedulesResponse } from "@/types/schedule";
import { useScheduleContext } from "@/context/ScheduleContext";

function toErrorMessage(err: unknown): string {
  if (err instanceof Error) return err.message;
  if (typeof err === "string") return err;
  return "일정을 불러오지 못했습니다.";
}

async function fetchSchedules(): Promise<SchedulesResponse> {
  try {
    const res = await fetch("/api/schedules", { cache: "no-store" });
    if (!res.ok) {
      throw new Error(`일정을 불러오지 못했습니다. (${res.status})`);
    }
    const data = (await res.json()) as SchedulesResponse;
    if (!Array.isArray(data.events)) {
      throw new Error("일정 데이터 형식이 올바르지 않습니다.");
    }
    return data;
  } catch (err) {
    throw new Error(toErrorMessage(err));
  }
}

export function useSchedules() {
  const { setAllEvents, setDataMeta } = useScheduleContext();

  const query = useQuery({
    queryKey: ["schedules"],
    queryFn: fetchSchedules,
    staleTime: 15_000,
    refetchInterval: 60_000,
    retry: 1,
    throwOnError: false,
  });

  useEffect(() => {
    if (query.data?.events) {
      setAllEvents(query.data.events);
    }
  }, [query.data?.events, setAllEvents]);

  useEffect(() => {
    setDataMeta({
      source: query.data?.source ?? null,
      fetchedAt: query.data?.fetchedAt ?? null,
      isFetching: query.isFetching,
      error: query.error instanceof Error ? query.error.message : null,
    });
  }, [query.data, query.isFetching, query.error, setDataMeta]);

  return query;
}
