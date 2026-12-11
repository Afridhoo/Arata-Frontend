import NewLoading from "@/components/loading/NewLoading";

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
  const { data: StatsBooking, isPending } = UseGetStatsBooking({
    rangeChart: timeRange,
  });
  const { data: UserMe } = UseGetMe();

  if (isPending) return <NewLoading />;

  const info = DataCardDashboardAdmin({ data: StatsBooking });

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
        dataChart={StatsBooking?.getDataPerMonth}
        setTimeRange={setTimeRange}
        timeRange={timeRange}
      />
    </div>
  );
}
