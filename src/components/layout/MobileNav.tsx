"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./MobileNav.module.css";

const NAV_ITEMS = [
  { href: "/list", label: "전체" },
  { href: "/today", label: "오늘" },
  { href: "/week", label: "주간" },
  { href: "/month", label: "월간" },
  { href: "/stats", label: "통계" },
];

export function MobileNav() {
  const pathname = usePathname();

  return (
    <nav className={styles.mobileNav}>
      <div className={styles.list}>
        {NAV_ITEMS.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`${styles.link} ${pathname === item.href ? styles.linkActive : ""}`}
          >
            {item.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
