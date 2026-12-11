"use client";

import * as React from "react";
import { addDays } from "date-fns";

import { Calendar } from "@/components/ui/calendar";

export  default function CalendarDashboardAdmin() {
  const [dateRange, setDateRange] = React.useState({
    from: new Date(new Date().getFullYear(), 0, 12),
    to: addDays(new Date(new Date().getFullYear(), 0, 12), 30),
  });

  return (
    <Calendar
      mode="range"
      defaultMonth={dateRange?.from}
      selected={dateRange}
      onSelect={setDateRange}
      numberOfMonths={1}
      className="rounded-lg border"
    />
  );
}
