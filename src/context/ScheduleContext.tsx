"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { ScheduleEvent, ScheduleFilters, SchedulesResponse } from "@/types/schedule";
import { filterEvents } from "@/lib/schedule-utils";

export interface ScheduleDataMeta {
  source: SchedulesResponse["source"] | null;
  fetchedAt: string | null;
  isFetching: boolean;
  error: string | null;
}

interface ScheduleContextValue {
  filters: ScheduleFilters;
  setSearch: (search: string) => void;
  toggleDepartment: (department: string) => void;
  clearDepartments: () => void;
  filteredEvents: ScheduleEvent[];
  allEvents: ScheduleEvent[];
  setAllEvents: (events: ScheduleEvent[]) => void;
  dataMeta: ScheduleDataMeta;
  setDataMeta: (meta: ScheduleDataMeta) => void;
}

const ScheduleContext = createContext<ScheduleContextValue | null>(null);

const initialMeta: ScheduleDataMeta = {
  source: null,
  fetchedAt: null,
  isFetching: true,
  error: null,
};

export function ScheduleProvider({ children }: { children: ReactNode }) {
  const [filters, setFilters] = useState<ScheduleFilters>({
    search: "",
    departments: [],
  });
  const [allEvents, setAllEvents] = useState<ScheduleEvent[]>([]);
  const [dataMeta, setDataMeta] = useState<ScheduleDataMeta>(initialMeta);

  const setSearch = useCallback((search: string) => {
    setFilters((prev) => ({ ...prev, search }));
  }, []);

  const toggleDepartment = useCallback((department: string) => {
    setFilters((prev) => {
      const exists = prev.departments.includes(department);
      return {
        ...prev,
        departments: exists
          ? prev.departments.filter((d) => d !== department)
          : [...prev.departments, department],
      };
    });
  }, []);

  const clearDepartments = useCallback(() => {
    setFilters((prev) => ({ ...prev, departments: [] }));
  }, []);

  const filteredEvents = useMemo(
    () => filterEvents(allEvents, filters),
    [allEvents, filters]
  );

  const value = useMemo(
    () => ({
      filters,
      setSearch,
      toggleDepartment,
      clearDepartments,
      filteredEvents,
      allEvents,
      setAllEvents,
      dataMeta,
      setDataMeta,
    }),
    [
      filters,
      setSearch,
      toggleDepartment,
      clearDepartments,
      filteredEvents,
      allEvents,
      dataMeta,
    ]
  );

  return (
    <ScheduleContext.Provider value={value}>{children}</ScheduleContext.Provider>
  );
}

export function useScheduleContext() {
  const context = useContext(ScheduleContext);
  if (!context) {
    throw new Error("useScheduleContext must be used within ScheduleProvider");
  }
  return context;
}
