"use client";

import { useState } from "react";
import { format } from "date-fns";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import DatePicker from "./date-picker";

const MOCK_WORKOUTS = [
  {
    id: 1,
    name: "Push Day",
    startedAt: new Date("2026-02-21T09:00:00"),
    completedAt: new Date("2026-02-21T10:15:00"),
    exercises: ["Bench Press", "Overhead Press", "Tricep Pushdown"],
  },
  {
    id: 2,
    name: "Accessory Work",
    startedAt: new Date("2026-02-21T17:30:00"),
    completedAt: null,
    exercises: ["Lateral Raise", "Face Pull"],
  },
];

function getTodayString() {
  const d = new Date();
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

export default function DashboardPage() {
  const [date, setDate] = useState(getTodayString());

  const parsedDate = date ? new Date(date + "T00:00:00") : new Date();
  const displayDate = format(parsedDate, "do MMM yyyy");

  return (
    <main className="mx-auto max-w-2xl px-4 py-10">
      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
        <DatePicker value={date} onChange={setDate} />
      </div>

      <h2 className="mb-4 text-sm font-medium text-zinc-500 dark:text-zinc-400">
        Workouts for {displayDate}
      </h2>

      {MOCK_WORKOUTS.length === 0 ? (
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          No workouts logged for this date.
        </p>
      ) : (
        <ul className="space-y-4">
          {MOCK_WORKOUTS.map((workout) => (
            <li key={workout.id}>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-base">
                    {workout.name ?? "Untitled Workout"}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex gap-4 text-sm text-zinc-500 dark:text-zinc-400">
                    <span>
                      Started: {format(workout.startedAt, "h:mm a")}
                    </span>
                    {workout.completedAt ? (
                      <span>
                        Finished: {format(workout.completedAt, "h:mm a")}
                      </span>
                    ) : (
                      <span className="text-yellow-600 dark:text-yellow-400">
                        In progress
                      </span>
                    )}
                  </div>
                  <ul className="flex flex-wrap gap-2">
                    {workout.exercises.map((ex) => (
                      <li
                        key={ex}
                        className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                      >
                        {ex}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
