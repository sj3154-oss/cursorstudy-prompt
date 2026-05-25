"use client";

import { useScheduleContext } from "@/context/ScheduleContext";
import { DenseScheduleTable } from "./DenseScheduleTable";
import styles from "./SearchResultsPanel.module.css";

export function SearchResultsPanel() {
  const { filters, filteredEvents } = useScheduleContext();
  const hasSearch = filters.search.trim().length > 0;
  const hasDeptFilter = filters.departments.length > 0;

  if (!hasSearch && !hasDeptFilter) return null;

  return (
    <section className={styles.panel}>
      <h2 className={styles.title}>
        {hasSearch ? `"${filters.search}" 검색 결과` : "필터 적용 결과"}{" "}
        <span className={styles.count}>{filteredEvents.length}건</span>
      </h2>
      {filteredEvents.length === 0 ? (
        <p className={styles.empty}>조건에 맞는 일정이 없습니다.</p>
      ) : (
        <DenseScheduleTable events={filteredEvents} compact />
      )}
    </section>
  );
}
