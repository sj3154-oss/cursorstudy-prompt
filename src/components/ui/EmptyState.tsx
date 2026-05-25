import styles from "./EmptyState.module.css";

interface EmptyStateProps {
  title: string;
  message?: string;
  error?: boolean;
}

export function EmptyState({ title, message, error }: EmptyStateProps) {
  return (
    <div className={styles.empty}>
      <p className={`${styles.title} ${error ? styles.error : ""}`}>{title}</p>
      {message && <p className={styles.message}>{message}</p>}
    </div>
  );
}
