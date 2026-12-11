"use client";

import * as React from "react";

import { Calendar } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";
import { LucideAlignStartVertical, LucideX } from "lucide-react";
import { toast } from "sonner";

export default function CalendarDashboardAdmin({
  setIsActiveFilter,
  calendarRange,
  setCalendarRange,
}) {
  const defaultRange = { from: new Date(), to: null };
  const [dateRange, setDateRange] = React.useState(
    calendarRange || defaultRange,
  );

  function handleConfirm() {
    if (!dateRange.to)
      return toast.error("Akhiran Tanggal Belum Dipilih", {
        description: "Silahkan Pilih Tanggal Untuk Melanjutkan Fitur",
      });

    const { from, to } = dateRange || {};
    if (from.getTime() === to.getTime())
      return toast.error("Tidak Bisa Melanjutkan Filter", {
        description: "Tanggal Yang Dipilh Sama",
      });
    setCalendarRange(dateRange);
    setIsActiveFilter(false);
  }

  return (
    <div className="grid items-center gap-2 bg-white shadow-2xl p-4 rounded-2xl">
      <Calendar
        mode="range"
        defaultMonth={dateRange?.from}
        selected={dateRange}
        onSelect={setDateRange}
        numberOfMonths={1}
        className="rounded-lg border"
      />
      <div className="flex items-center gap-2 flex-wrap">
        <Button
          onClick={() => {
            setIsActiveFilter(false);
            setDateRange(defaultRange);
          }}
          variant="outline"
        >
          Batal <LucideX />
        </Button>
        <Button onClick={handleConfirm}>
          Konfirmasi <LucideAlignStartVertical />
        </Button>
      </div>
    </div>
  );
}
