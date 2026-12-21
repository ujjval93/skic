"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { saveAttendance } from "@/lib/attendanceActions";

type ClassOption = { id: number; name: string };
type StudentRow = {
  id: string;
  name: string;
  username: string;
  present: boolean | null; // null = nothing saved yet
};

const AttendanceMarker = ({
  classes,
  classId,
  date,
  today,
  students,
  hasSaved,
}: {
  classes: ClassOption[];
  classId?: number;
  date: string;
  today: string;
  students: StudentRow[];
  hasSaved: boolean;
}) => {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [saved, setSaved] = useState(hasSaved);

  // Everyone starts as Present, so only the absent students need a tap
  const [status, setStatus] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(students.map((s) => [s.id, s.present ?? true]))
  );

  const absent = students.filter((s) => !status[s.id]).length;
  const present = students.length - absent;

  const go = (nextClass: string, nextDate: string) => {
    const params = new URLSearchParams();
    if (nextClass) params.set("classId", nextClass);
    params.set("date", nextDate);
    router.push(`/list/attendance/mark?${params.toString()}`);
  };

  const shiftDay = (days: number) => {
    const d = new Date(`${date}T00:00:00Z`);
    d.setUTCDate(d.getUTCDate() + days);
    const next = d.toISOString().slice(0, 10);
    if (next <= today) go(String(classId ?? ""), next);
  };

  const setAll = (value: boolean) =>
    setStatus(Object.fromEntries(students.map((s) => [s.id, value])));

  const save = () => {
    if (!classId || pending) return;
    startTransition(async () => {
      const res = await saveAttendance(
        classId,
        date,
        students.map((s) => ({ studentId: s.id, present: status[s.id] }))
      );
      if (res.ok) {
        toast.success(`Attendance saved for ${res.count} students`);
        setSaved(true);
        router.refresh();
      } else {
        toast.error(res.error || "Could not save attendance.");
      }
    });
  };

  const prettyDate = new Date(`${date}T00:00:00Z`).toLocaleDateString("en-IN", {
    timeZone: "UTC",
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  return (
    <div className="flex flex-col gap-4">
      {/* CLASS + DATE */}
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="flex flex-col gap-1">
          <span className="text-xs text-slate-500">Class</span>
          <select
            value={classId ?? ""}
            onChange={(e) => go(e.target.value, date)}
            className="h-11 rounded-lg border border-slate-300 bg-white px-3 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
          >
            <option value="">Select a class</option>
            {classes.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </label>

        <div className="flex flex-col gap-1">
          <span className="text-xs text-slate-500">Date</span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => shiftDay(-1)}
              aria-label="Previous day"
              className="h-11 w-11 shrink-0 rounded-lg border border-slate-300 bg-white text-lg hover:bg-slate-50"
            >
              ‹
            </button>
            <input
              type="date"
              value={date}
              max={today}
              onChange={(e) => e.target.value && go(String(classId ?? ""), e.target.value)}
              className="h-11 min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-3 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
            />
            <button
              type="button"
              onClick={() => shiftDay(1)}
              disabled={date >= today}
              aria-label="Next day"
              className="h-11 w-11 shrink-0 rounded-lg border border-slate-300 bg-white text-lg hover:bg-slate-50 disabled:opacity-40"
            >
              ›
            </button>
          </div>
        </div>
      </div>

      {!classId ? (
        <p className="rounded-lg bg-slate-50 p-6 text-center text-sm text-slate-500">
          Choose a class to start marking attendance.
        </p>
      ) : students.length === 0 ? (
        <p className="rounded-lg bg-slate-50 p-6 text-center text-sm text-slate-500">
          No students found in this class.
        </p>
      ) : (
        <>
          {/* SUMMARY + QUICK ACTIONS */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs">
              <span className="rounded-full bg-slate-100 px-3 py-1 font-medium text-slate-600">
                {prettyDate}
              </span>
              <span
                className={`rounded-full px-3 py-1 font-medium ${
                  saved ? "bg-green-100 text-green-700" : "bg-amber-100 text-amber-700"
                }`}
              >
                {saved ? "Saved" : "Not saved yet"}
              </span>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setAll(true)}
                className="h-9 rounded-lg border border-green-600 px-3 text-xs font-medium text-green-700 hover:bg-green-50"
              >
                All present
              </button>
              <button
                type="button"
                onClick={() => setAll(false)}
                className="h-9 rounded-lg border border-red-500 px-3 text-xs font-medium text-red-600 hover:bg-red-50"
              >
                All absent
              </button>
            </div>
          </div>

          {/* STUDENT LIST */}
          <ul className="divide-y divide-slate-100 overflow-hidden rounded-lg border border-slate-200">
            {students.map((s, i) => {
              const isPresent = status[s.id];
              return (
                <li
                  key={s.id}
                  className={`flex items-center gap-3 px-3 py-2.5 ${
                    isPresent ? "bg-white" : "bg-red-50"
                  }`}
                >
                  <span className="w-6 shrink-0 text-xs text-slate-400">{i + 1}</span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-slate-900">{s.name}</p>
                    <p className="truncate text-xs text-slate-500">{s.username}</p>
                  </div>
                  <div className="flex shrink-0 overflow-hidden rounded-lg border border-slate-200">
                    <button
                      type="button"
                      aria-pressed={isPresent}
                      onClick={() => setStatus((p) => ({ ...p, [s.id]: true }))}
                      className={`h-11 w-18 text-sm font-semibold transition-colors ${
                        isPresent ? "bg-green-600 text-white" : "bg-white text-slate-500"
                      }`}
                    >
                      Present
                    </button>
                    <button
                      type="button"
                      aria-pressed={!isPresent}
                      onClick={() => setStatus((p) => ({ ...p, [s.id]: false }))}
                      className={`h-11 w-18 text-sm font-semibold transition-colors ${
                        !isPresent ? "bg-red-600 text-white" : "bg-white text-slate-500"
                      }`}
                    >
                      Absent
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>

          {/* SAVE BAR */}
          <div className="sticky bottom-0 z-10 -mx-4 -mb-4 flex items-center justify-between gap-3 border-t border-slate-200 bg-white px-4 py-3">
            <p className="text-sm text-slate-600">
              <span className="font-semibold text-green-700">{present} present</span>
              {" · "}
              <span className="font-semibold text-red-600">{absent} absent</span>
            </p>
            <button
              type="button"
              onClick={save}
              disabled={pending}
              className="h-11 rounded-lg bg-blue-600 px-6 text-sm font-semibold text-white transition-colors hover:bg-blue-700 disabled:opacity-60"
            >
              {pending ? "Saving..." : saved ? "Update attendance" : "Save attendance"}
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default AttendanceMarker;