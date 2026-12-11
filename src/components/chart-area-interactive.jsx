"use client";

import * as React from "react";
import { Area, AreaChart, CartesianGrid, XAxis } from "recharts";

import { useIsMobile } from "@/hooks/use-mobile";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { formatDateId } from "@/utils/convertDate";
import CalendarDashboardAdmin from "./Dashboard/admin/CalendarDashboardAdmin";
import { Button } from "./ui/button";
import { LucideFilter } from "lucide-react";

export const description = "An interactive area chart";

const chartConfig = {
  bookings: {
    label: "Total Booking",
    color: "var(--primary)",
  },
  confirmedBookings: {
    label: "Dikonfirmasi",
    color: "var(--muted-foreground)",
  },
  revenue: {
    label: "",
    color: "var(--muted-foreground)",
  },
};

export function ChartAreaInteractive({
  dataChart,
  setTimeRange,
  timeRange,
  setCalendarRange,
  calendarRange,
}) {
  const isMobile = useIsMobile();
  const [isActiveFilter, setIsActiveFilter] = React.useState();

  React.useEffect(() => {
    if (isMobile) {
      setTimeRange("7d");
    }
  }, [isMobile]);

  return (
    <Card className="@container/card">
      <CardHeader>
        <CardTitle>Diagram Pendapatan</CardTitle>
        <CardDescription>
          {calendarRange?.from && calendarRange?.to && (
            <span className="hidden @[540px]/card:block">
              Total Dari {formatDateId(calendarRange.from, true, true)} -{" "}
              {formatDateId(calendarRange.to, true, true)}
            </span>
          )}
        </CardDescription>
        <CardAction className="flex items-center gap-4 flex-wrap">
          <div className="relative transition-all">
            <Button onClick={() => setIsActiveFilter(true)} variant="outline">
              Filter <LucideFilter />
            </Button>
            {isActiveFilter && (
              <div className="absolute z-[9999]  ">
                <CalendarDashboardAdmin
                  setIsActiveFilter={setIsActiveFilter}
                  setCalendarRange={setCalendarRange}
                  calendarRange={calendarRange}
                />
              </div>
            )}
          </div>

          <Select
            value={timeRange}
            onValueChange={(value) => {
              if (value !== null) {
                setTimeRange(value);
                setCalendarRange({ from: new Date(), to: null });
              }
            }}
          >
            <SelectTrigger
              className="flex w-40 **:data-[slot=select-value]:block **:data-[slot=select-value]:truncate"
              size="sm"
              aria-label="Select a value"
            >
              <SelectValue placeholder="Last 3 months" />
            </SelectTrigger>
            <SelectContent className="rounded-xl">
              <SelectItem value="3months" className="rounded-lg">
                3 Bulan Terakhir
              </SelectItem>
              <SelectItem value="month" className="rounded-lg">
                1 Bulan Terakhir
              </SelectItem>
              <SelectItem value="7d" className="rounded-lg">
                1 Minggu Terakhir
              </SelectItem>
            </SelectContent>
          </Select>
        </CardAction>
      </CardHeader>
      <CardContent className="px-2 pt-4 sm:px-6 sm:pt-6">
        <div className="w-full overflow-x-auto">
          <div
            style={{
              width: `${Math.max((dataChart?.length ?? 0) * 240, 1400)}px`,
            }}
          >
            <ChartContainer
              config={chartConfig}
              className="aspect-auto h-[300px] w-full"
            >
              <AreaChart
                data={dataChart}
                margin={{ top: 5, right: 35, left: 35, bottom: 5 }}
              >
                <defs>
                  <linearGradient id="fillDesktop" x1="0" y1="0" x2="0" y2="1">
                    <stop
                      offset="5%"
                      stopColor="var(--color-desktop)"
                      stopOpacity={1.0}
                    />
                    <stop
                      offset="95%"
                      stopColor="var(--color-desktop)"
                      stopOpacity={0.1}
                    />
                  </linearGradient>
                  <linearGradient id="fillMobile" x1="0" y1="0" x2="0" y2="1">
                    <stop
                      offset="5%"
                      stopColor="var(--color-mobile)"
                      stopOpacity={0.8}
                    />
                    <stop
                      offset="95%"
                      stopColor="var(--color-mobile)"
                      stopOpacity={0.1}
                    />
                  </linearGradient>
                </defs>
                <CartesianGrid vertical={false} />
                <XAxis
                  dataKey="date"
                  tickLine={false}
                  axisLine={false}
                  tickMargin={8}
                  interval={0}
                  tickFormatter={(value) => formatDateId(value, true)}
                />
                <ChartTooltip
                  cursor={false}
                  content={
                    <ChartTooltipContent
                      labelFormatter={(value) => formatDateId(value, true)}
                      indicator="dot"
                    />
                  }
                />
                <Area
                  dataKey="bookings"
                  type="natural"
                  fill="var(--color-bookings)"
                  stroke="var(--color-bookings)"
                  fillOpacity={0.2}
                />
                <Area
                  dataKey="confirmedBookings"
                  type="natural"
                  fill="var(--color-confirmedBookings)"
                  stroke="var(--color-confirmedBookings)"
                  fillOpacity={0.2}
                />
                <Area
                  dataKey="revenue"
                  type="natural"
                  fill="var(--color-confirmedBookings)"
                  stroke="var(--color-confirmedBookings)"
                  fillOpacity={0.2}
                />
              </AreaChart>
            </ChartContainer>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
