import NewLoading from "@/components/loading/NewLoading";

import { UseGetStatsBooking } from "../BookingAdmin/hooks/useBookingAdmin";
import Page from "@/components/Dashboard/admin/PageDashboard";

import { UseGetMe } from "@/features/auth/hooks/useAuth";
import { SectionCards } from "@/components/section-cards";
import { LucideLineChart } from "lucide-react";
import { DataCardDashboardAdmin } from "@/components/Dashboard/admin/DataCard";
import Headline from "@/components/Headline";

export default function DashboardAdmin() {
  const { data: StatsBooking } = UseGetStatsBooking();
  const { data: UserMe } = UseGetMe();
  if (!StatsBooking) return <NewLoading />;

  const info = DataCardDashboardAdmin({ data: StatsBooking });
  console.log(StatsBooking);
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

      <Page dataChart={StatsBooking?.getDataPerMonth} />
    </div>
  );
}
