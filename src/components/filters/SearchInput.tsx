"use client";

import { useScheduleContext } from "@/context/ScheduleContext";
import styles from "./SearchInput.module.css";

export function SearchInput() {
  const { filters, setSearch } = useScheduleContext();

  return (
    <div className={styles.wrapper}>
      <span className={styles.icon} aria-hidden="true">
        ⌕
      </span>
      <input
        className={styles.input}
        type="text"
        placeholder="일정, 부서, 메모 검색"
        value={filters.search}
        onChange={(e) => setSearch(e.target.value)}
        aria-label="일정 검색"
      />
      {filters.search && (
        <button
          type="button"
          className={styles.clear}
          onClick={() => setSearch("")}
          aria-label="검색어 지우기"
        >
          ×
        </button>
      )}
    </div>
  );
}
