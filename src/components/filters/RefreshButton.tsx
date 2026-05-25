"use client";

import { useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import styles from "./RefreshButton.module.css";

export function RefreshButton() {
  const queryClient = useQueryClient();
  const [refreshing, setRefreshing] = useState(false);

  const handleRefresh = () => {
    setRefreshing(true);
    void queryClient
      .refetchQueries({ queryKey: ["schedules"] })
      .catch(() => {
        /* React Query가 error state로 처리 – unhandled rejection 방지 */
      })
      .finally(() => {
        setRefreshing(false);
      });
  };

  return (
    <Button
      small
      variant="outlined"
      onClick={handleRefresh}
      disabled={refreshing}
      className={styles.button}
      aria-label="일정 새로고침"
    >
      {refreshing ? "갱신 중…" : "↻ 새로고침"}
    </Button>
  );
}
