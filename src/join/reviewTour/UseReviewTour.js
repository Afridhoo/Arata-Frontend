import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { CreateReviewShared, DeleteReviewShared } from "./ServicesReviewTour";

export function UseCreateReviewShared(idDoc) {
  const query = useQueryClient();
  return useMutation({
    mutationFn: CreateReviewShared,

    onSuccess: () => {
      toast.success("Berhasil Mengirimkan Review");

      query.invalidateQueries({ queryKey: ["documentationMe", idDoc] });
      query.invalidateQueries({ queryKey: ["Review"] });
      query.invalidateQueries({ queryKey: ["Booking"] });
      query.invalidateQueries({ queryKey: ["Tours"] });
      query.invalidateQueries({ queryKey: ["TripMe"] });
    },
    onError: () => {
      toast.error("Gagal Mengirimkan Review");
    },
  });
}

export function UseDeleteReviewShared(idDoc) {
  const query = useQueryClient();
  return useMutation({
    mutationFn: DeleteReviewShared,
    onSuccess: () => {
      toast.success("Berhasil Menghapus Review");

      query.invalidateQueries({ queryKey: ["Booking"] });
      query.invalidateQueries({ queryKey: ["Review"] });
      query.invalidateQueries({ queryKey: ["TripMe"] });
      query.invalidateQueries({ queryKey: ["Tours"] });
      query.invalidateQueries({ queryKey: ["documentationMe", idDoc] });
    },
    onError: () => {
      toast.error("Gagal Mengirimkan Review");
    },
  });
}
