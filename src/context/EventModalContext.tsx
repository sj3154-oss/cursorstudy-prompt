"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { ScheduleEvent } from "@/types/schedule";

interface EventModalContextValue {
  selectedEvent: ScheduleEvent | null;
  setSelectedEvent: (event: ScheduleEvent | null) => void;
}

const EventModalContext = createContext<EventModalContextValue | null>(null);

export function EventModalProvider({ children }: { children: ReactNode }) {
  const [selectedEvent, setSelectedEvent] = useState<ScheduleEvent | null>(null);

  const value = useMemo(
    () => ({ selectedEvent, setSelectedEvent }),
    [selectedEvent]
  );

  return (
    <EventModalContext.Provider value={value}>{children}</EventModalContext.Provider>
  );
}

export function useEventModal() {
  const ctx = useContext(EventModalContext);
  if (!ctx) throw new Error("useEventModal must be used within EventModalProvider");
  return ctx;
}

/** Stable setter – 클릭 시 테이블 전체 리렌더 방지 */
export function useSelectEvent() {
  const { setSelectedEvent } = useEventModal();
  return setSelectedEvent;
}
