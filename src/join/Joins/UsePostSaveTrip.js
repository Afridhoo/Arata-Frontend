import { useMutation } from "@tanstack/react-query";
import { SaveTripShared } from "./ServicesPostSaveTrip";
import { toast } from "sonner";

export function UseSaveTripShared() {
  return useMutation({
    mutationFn: SaveTripShared,
    onSuccess: () => {
      toast.success("Berhasil Menyimpan Data Perjalanan", {
        description: "Silahkan Cek Halaman Perjalanan Aktif Anda",
      });
    },
    onError: (err) => {
      toast.error("Gagal Menyimpan Data Perjalanan", {
        description: err.response.data.message,
      });
    },
  });
}
