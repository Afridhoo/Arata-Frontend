import {
  LucideAlertTriangle,
  LucideLineChart,
  LucideMapPinCheckInside,
  LucideUserCheck2,
  LucideUserMinus2,
  LucideUserPlus2,
  LucideWallet,
} from "lucide-react";
import { formatCurrencyId } from "@/utils/convertCurrency";

export function DataCardDashboardAdmin({ data }) {
  if (!data) return [];
  const {
    pendingBooking,
    revenueBooking,
    totalBooking,
    guideExistTotals,
    guideOnGoingTotals,
    userValidTotals,
    userDelayedTotals,
  } = data;

  const info = [
    {
      title: "User Booking",
      val: totalBooking ?? "-",
      icon: LucideUserPlus2,
      footerIcon: LucideLineChart,
      footerTitle: "Total Booking",
      footerDesc: "Berdasarkan Data Keseluruhan",
    },
    {
      title: "Booking Menunggu Konfirmasi",
      val: pendingBooking ?? "-",
      icon: LucideUserMinus2,
      footerIcon: LucideAlertTriangle,
      footerTitle: "Perlu Tindakan Admin",
      footerDesc: "Booking Belum Dikonfirmasi",
    },
    {
      title: "Total Pendapatan Booking",
      val: revenueBooking != null ? formatCurrencyId(revenueBooking) : "-",
      icon: LucideWallet,
      footerIcon: LucideWallet,
      footerTitle: "Total Pendapatan Booking",
      footerDesc: "Seluruh Total Dengan Status Confirmed",
    },
    {
      title: "User Valid",
      val: userValidTotals ?? "-",
      icon: LucideUserCheck2,
      footerIcon: LucideUserCheck2,
      footerTitle: "Akun Terdaftar",
      footerDesc: "User yang sudah memiliki akun sendiri",
    },
    {
      title: "User Menunggu Verifikasi OTP",
      val: userDelayedTotals ?? "-",
      icon: LucideUserMinus2,
      footerIcon: LucideAlertTriangle,
      footerTitle: "Dalam Proses Pencocokan",
      footerDesc: "User yang masih menunggu pencocokan kode OTP",
    },
    {
      title: "Total Guide Terdaftar",
      val: guideExistTotals ?? "-",
      icon: LucideUserPlus2,
      footerIcon: LucideUserCheck2,
      footerTitle: "Guide Terdaftar",
      footerDesc: "Jumlah keseluruhan guide yang terdaftar",
    },
    {
      title: "Guide Sedang Bertugas",
      val: guideOnGoingTotals ?? "-",
      icon: LucideMapPinCheckInside,
      footerIcon: LucideMapPinCheckInside,
      footerTitle: "Guide Aktif",
      footerDesc: "Jumlah guide yang sedang memandu tour",
    },
  ];
  return info;
}
