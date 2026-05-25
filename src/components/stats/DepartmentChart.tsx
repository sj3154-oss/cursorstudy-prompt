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
import { countByDepartment } from "@/lib/schedule-utils";
import styles from "./StatsCharts.module.css";

interface DepartmentChartProps {
  events: ScheduleEvent[];
}

export function DepartmentChart({ events }: DepartmentChartProps) {
  const data = countByDepartment(events);

  return (
    <div className={styles.card}>
      <h3 className={styles.title}>부서별 일정 건수</h3>
      <div className={styles.chart}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} layout="vertical" margin={{ left: 8, right: 16 }}>
            <CartesianGrid stroke="#333" strokeDasharray="3 3" horizontal={false} />
            <XAxis type="number" stroke="#b3b3b3" fontSize={12} allowDecimals={false} />
            <YAxis
              type="category"
              dataKey="department"
              stroke="#b3b3b3"
              fontSize={11}
              width={100}
            />
            <Tooltip
              contentStyle={{
                background: "#181818",
                border: "1px solid #4d4d4d",
                borderRadius: 8,
                color: "#fff",
              }}
            />
            <Bar dataKey="count" fill="#1ed760" radius={[0, 4, 4, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
