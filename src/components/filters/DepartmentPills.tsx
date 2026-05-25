"use client";

import { useScheduleContext } from "@/context/ScheduleContext";
import { getUniqueDepartments } from "@/lib/schedule-utils";
import styles from "./DepartmentPills.module.css";

export function DepartmentPills() {
  const { allEvents, filters, toggleDepartment, clearDepartments } =
    useScheduleContext();
  const departments = getUniqueDepartments(allEvents);

  if (departments.length === 0) return null;

  return (
    <div className={styles.container}>
      {departments.map((dept) => {
        const active = filters.departments.includes(dept);
        return (
          <button
            key={dept}
            type="button"
            className={`${styles.pill} ${active ? styles.pillActive : ""}`}
            onClick={() => toggleDepartment(dept)}
          >
            {dept}
          </button>
        );
      })}
      {filters.departments.length > 0 && (
        <button type="button" className={styles.clear} onClick={clearDepartments}>
          초기화
        </button>
      )}
    </div>
  );
}
