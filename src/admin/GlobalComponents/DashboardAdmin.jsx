import { UseGetStatsBooking } from "../BookingAdmin/hooks/useBookingAdmin";
import Page from "@/components/Dashboard/admin/PageDashboard";

import { UseGetMe } from "@/features/auth/hooks/useAuth";
import { SectionCards } from "@/components/section-cards";
import { LucideLineChart } from "lucide-react";
import { DataCardDashboardAdmin } from "@/components/Dashboard/admin/DataCard";
import Headline from "@/components/Headline";
import { useState } from "react";

export default function DashboardAdmin() {
  const [timeRange, setTimeRange] = useState("3months");
  const [calendarRange, setCalendarRange] = useState("");

  const { data: Stats } = UseGetStatsBooking({
    rangeChart: timeRange,
    calendarRange,
  });
  const { data: UserMe } = UseGetMe();
  console.log(Stats)
  
  const info = DataCardDashboardAdmin({ data: Stats });

  return (
    <div className="p-10 pt-5">
      <Headline
        role={UserMe?.role}
        headline="Dashboard"
        Icon={LucideLineChart}
      />
      <div className="mt-10">
        <SectionCards value={info} />
      </div>

      <Page
        setCalendarRange={setCalendarRange}
        dataChart={Stats?.getDataPerMonth}
        setTimeRange={setTimeRange}
        timeRange={timeRange}
        calendarRange={calendarRange}
      />
    </div>
  );
}
