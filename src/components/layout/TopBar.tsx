"use client";

import { useScheduleContext } from "@/context/ScheduleContext";
import { RefreshButton } from "@/components/filters/RefreshButton";
import { SearchInput } from "@/components/filters/SearchInput";
import { DepartmentPills } from "@/components/filters/DepartmentPills";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { DataSourceBadge } from "@/components/layout/DataSourceBadge";
import styles from "./TopBar.module.css";

interface TopBarProps {
  title: string;
  meta?: string;
  children?: React.ReactNode;
}

export function TopBar({ title, meta, children }: TopBarProps) {
  const { filteredEvents, allEvents, filters } = useScheduleContext();
  const isSearching =
    filters.search.trim().length > 0 || filters.departments.length > 0;

  return (
    <header className={styles.topBar}>
      <div className={styles.row}>
        <div>
          <h1 className={styles.title}>{title}</h1>
          {meta && <p className={styles.meta}>{meta}</p>}
        </div>
        <div className={styles.actions}>
          <DataSourceBadge />
          {children}
          <RefreshButton />
          <ThemeToggle />
        </div>
      </div>
      <div className={styles.filters}>
        <SearchInput />
        <DepartmentPills />
      </div>
      {allEvents.length > 0 && (
        <p className={styles.resultCount}>
          {isSearching
            ? `검색 결과 ${filteredEvents.length}건 / 전체 ${allEvents.length}건`
            : `총 ${allEvents.length}건의 일정`}
        </p>
      )}
    </header>
  );
}
