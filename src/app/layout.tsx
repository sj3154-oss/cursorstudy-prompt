import type { Metadata } from "next";
import "@/styles/globals.css";
import { AppShell } from "@/components/layout/AppShell";
import { QueryProvider } from "@/components/providers/QueryProvider";
import { ScheduleProvider } from "@/context/ScheduleContext";
import { EventModalProvider } from "@/context/EventModalContext";
import { ThemeProvider } from "@/context/ThemeContext";
import { EventDetailModal } from "@/components/schedule/EventDetailModal";

export const metadata: Metadata = {
  title: "일정 대시보드",
  description: "Google Sheets 기반 일정 관리 대시보드",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" data-theme="dark" suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <QueryProvider>
            <ScheduleProvider>
              <EventModalProvider>
                <AppShell>{children}</AppShell>
                <EventDetailModal />
              </EventModalProvider>
            </ScheduleProvider>
          </QueryProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
