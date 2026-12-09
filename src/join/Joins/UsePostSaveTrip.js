import { useMutation } from "@tanstack/react-query";
import { SaveTripShared } from "./ServicesPostSaveTrip";
import { toast } from "sonner";

export function UseSaveTripShared() {
  return useMutation({
    mutationFn: SaveTripShared,
    onSuccess: () => {
      toast.success("Berhasil Mengirim Permintaan Bergabung", {
        description:
          "Silahkan hubungi Teman Anda Untuk Menerima Permintaan Bergabung Anda",
      });
    },
    onError: (err) => {
      toast.error("Gagal Mengirim Permintaan Bergabung", {
        description: err.response.data.message,
      });
    },
  });
}
