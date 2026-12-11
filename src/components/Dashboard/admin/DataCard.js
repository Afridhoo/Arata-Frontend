import {
  LucideAlertTriangle,
  LucideLineChart,
  LucideListPlus,
  LucideListX,
  LucideMapPinCheckInside,
  LucideUserCheck2,
  LucideUserMinus2,
  LucideUserPlus2,
  LucideUserX2,
  LucideWallet,
} from "lucide-react";
import { formatCurrencyId } from "@/utils/convertCurrency";

export function DataCardDashboardAdmin({ data }) {
  if (!data) return [];
  const {
    cancelledBooking,
    confirmedBooking,
    finishedBooking,
    pendingBooking,
    revenueBooking,
    totalBooking,
  } = data;

  const info = [
    {
      title: "User Booking",
      val: totalBooking || "-",
      icon: LucideUserPlus2,
      footerIcon: LucideLineChart,
      footerTitle: "Total Booking",
      footerDesc: "Berdasarkan Data Keseluruhan",
    },
    {
      title: "Booking Pending",
      val: pendingBooking || "-",
      icon: LucideUserMinus2,
      footerIcon: LucideAlertTriangle,
      footerTitle: "Total Pending",
      footerDesc: "Booking Belum Dikonfirmasi",
    },
    {
      title: "Booking Dikonfirmasi",
      val: confirmedBooking || "-",
      icon: LucideUserCheck2,
      footerIcon: LucideListPlus,
      footerTitle: "Total Dikonfirmasi",
      footerDesc: "Booking Sudah Dikonfirmasi",
    },
    {
      title: "Booking Dibatalkan",
      val: cancelledBooking || "-",
      icon: LucideUserX2,
      footerIcon: LucideListX,
      footerTitle: "Total Dibatalkan",
      footerDesc: "Booking Yang Dibatalkan User",
    },
    {
      title: "Booking Sudah Selesai",
      val: finishedBooking || "-",
      icon: LucideMapPinCheckInside,
      footerIcon: LucideMapPinCheckInside,
      footerTitle: "Total Selesai",
      footerDesc: "Berdasarkan Data Keseluruhan",
    },
    {
      title: "Total Pendapatan Booking",
      val: revenueBooking ? formatCurrencyId(revenueBooking) : "-",
      icon: LucideWallet,
      footerIcon: LucideWallet,
      footerTitle: "Total Pendapatan Booking",
      footerDesc: "Seluruh Total Dengan Status Confirmed",
    },
  ];
  return info;
}
