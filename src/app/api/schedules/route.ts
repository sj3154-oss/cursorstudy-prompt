import { NextResponse } from "next/server";
import { fetchScheduleEvents } from "@/lib/google-sheets";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const { events, source, error } = await fetchScheduleEvents();
    return NextResponse.json({
      events,
      source,
      fetchedAt: new Date().toISOString(),
      ...(error ? { error } : {}),
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch schedules" },
      { status: 500 }
    );
  }
}
