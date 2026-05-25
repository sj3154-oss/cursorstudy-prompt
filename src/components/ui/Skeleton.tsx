import styles from "./Skeleton.module.css";

export function SkeletonCard() {
  return <div className={`${styles.skeleton} ${styles.card}`} />;
}

export function SkeletonList({ count = 4 }: { count?: number }) {
  return (
    <div className={styles.list}>
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className={`${styles.skeleton} ${styles.card}`} />
      ))}
    </div>
  );
}
