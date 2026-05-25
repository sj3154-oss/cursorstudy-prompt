"use client";

import { useTheme } from "@/context/ThemeContext";
import { Button } from "@/components/ui/Button";
import styles from "./ThemeToggle.module.css";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <Button
      small
      variant="outlined"
      onClick={toggleTheme}
      className={styles.button}
      aria-label={theme === "dark" ? "라이트 모드로 전환" : "다크 모드로 전환"}
    >
      {theme === "dark" ? "☀ 라이트" : "☾ 다크"}
    </Button>
  );
}
