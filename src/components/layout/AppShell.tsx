import styles from "./AppShell.module.css";
import { Sidebar } from "./Sidebar";
import { MobileNav } from "./MobileNav";
import { BottomBar } from "./BottomBar";
import { ScheduleDataLoader } from "./ScheduleDataLoader";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className={styles.shell}>
      <ScheduleDataLoader />
      <Sidebar />
      <div className={styles.main}>
        <div className={styles.content}>{children}</div>
      </div>
      <MobileNav />
      <BottomBar />
    </div>
  );
}
