import { useMutation, useQuery } from "@tanstack/react-query";
import { GetTripShared, SaveTripShared } from "./ServicesGetTripShared";
import { toast } from "sonner";

export function UseGetTripShared({ id }) {
  return useQuery({
    queryKey: ["TripShared", id],
    queryFn: () => GetTripShared({ id }),
    retry: false,
  });
}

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
