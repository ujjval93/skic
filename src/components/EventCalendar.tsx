"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";

type ValuePiece = Date | null;

type Value = ValuePiece | [ValuePiece, ValuePiece];

const EventCalendar = ({ filterEvents = false }: { filterEvents?: boolean }) => {
  const [value, onChange] = useState<Value>(new Date());

  const router = useRouter();

  function selectDate(day: Value) {
    onChange(day);
    if (!filterEvents || !(day instanceof Date)) return;
    const params = new URLSearchParams(window.location.search);
    const date = [day.getFullYear(), String(day.getMonth() + 1).padStart(2, "0"),
      String(day.getDate()).padStart(2, "0")].join("-");
    if (params.get("date") === date) return;
    params.set("date", date);
    router.push("?" + params, { scroll: false });
  }

  return <Calendar onChange={selectDate} value={value} />;
};

export default EventCalendar;
