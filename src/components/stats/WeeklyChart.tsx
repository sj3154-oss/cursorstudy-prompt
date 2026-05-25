"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { ScheduleEvent } from "@/types/schedule";
import { countByWeek } from "@/lib/schedule-utils";
import { DepartmentChart } from "./DepartmentChart";
import styles from "./StatsCharts.module.css";

interface WeeklyChartProps {
  events: ScheduleEvent[];
}

export function WeeklyChart({ events }: WeeklyChartProps) {
  const data = countByWeek(events);

  return (
    <div className={styles.card}>
      <h3 className={styles.title}>주간 일정 밀도</h3>
      <div className={styles.chart}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ left: 0, right: 8 }}>
            <CartesianGrid stroke="#333" strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="week" stroke="#b3b3b3" fontSize={12} />
            <YAxis stroke="#b3b3b3" fontSize={12} allowDecimals={false} />
            <Tooltip
              contentStyle={{
                background: "#181818",
                border: "1px solid #4d4d4d",
                borderRadius: 8,
                color: "#fff",
              }}
              formatter={(value) => [`${value}건`, "일정"]}
              labelFormatter={(label) => `${label} 주`}
            />
            <Bar dataKey="count" fill="#7c7c7c" radius={[4, 4, 0, 0]} activeBar={{ fill: "#1ed760" }} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export function StatsGrid({ events }: { events: ScheduleEvent[] }) {
  return (
    <div className={styles.grid}>
      <DepartmentChart events={events} />
      <WeeklyChart events={events} />
    </div>
  );
}
