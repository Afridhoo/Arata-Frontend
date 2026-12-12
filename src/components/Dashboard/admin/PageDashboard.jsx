import { ChartAreaInteractive } from "@/components/Dashboard/admin/chart/chart-area-interactive";
import ChartDonut from "./chart/ChartDonut";

export default function Chart({
  dataChart,
  setTimeRange,
  timeRange,
  setCalendarRange,
  calendarRange,
  stats,
}) {
  return (
    <div className="flex flex-1 flex-col">
      <div className="@container/main flex flex-1 flex-col gap-2">
        <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
          <div className="grid grid-cols-1 gap-4 mt-20 md:grid-cols-2">
            <ChartDonut stats={stats} />

            <ChartAreaInteractive
              calendarRange={calendarRange}
              dataChart={dataChart}
              setTimeRange={setTimeRange}
              timeRange={timeRange}
              setCalendarRange={setCalendarRange}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
