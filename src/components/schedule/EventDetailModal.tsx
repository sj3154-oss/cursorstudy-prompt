"use client";

import { memo } from "react";
import { useEventModal } from "@/context/EventModalContext";
import {
  formatCompletionLabel,
  formatDateLabel,
  formatTimeLabel,
} from "@/lib/schedule-utils";
import { Modal } from "@/components/ui/Modal";
import styles from "./EventDetailModal.module.css";

export const EventDetailModal = memo(function EventDetailModal() {
  const { selectedEvent, setSelectedEvent } = useEventModal();

  return (
    <Modal
      open={!!selectedEvent}
      onClose={() => setSelectedEvent(null)}
      title={selectedEvent?.title ?? ""}
    >
      {selectedEvent && (
        <>
          <div className={styles.row}>
            <span className={styles.label}>날짜</span>
            <span className={styles.value}>
              {formatDateLabel(selectedEvent.date)}
            </span>
          </div>
          <div className={styles.row}>
            <span className={styles.label}>시간</span>
            <span className={styles.value}>{formatTimeLabel(selectedEvent)}</span>
          </div>
          <div className={styles.row}>
            <span className={styles.label}>부서</span>
            <span className={styles.value}>{selectedEvent.department}</span>
          </div>
          <div className={styles.row}>
            <span className={styles.label}>완료 여부</span>
            <span className={styles.value}>
              {formatCompletionLabel(selectedEvent.isCompleted)}
            </span>
          </div>
          {selectedEvent.remarks && (
            <div className={styles.row}>
              <span className={styles.label}>비고</span>
              <span className={styles.value}>{selectedEvent.remarks}</span>
            </div>
          )}
        </>
      )}
    </Modal>
  );
});
