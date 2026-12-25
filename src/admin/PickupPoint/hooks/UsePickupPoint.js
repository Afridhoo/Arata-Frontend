import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  GetPickUpPoint,
  GetUserBookingTour,
  PostUserPickupPoint,
} from "../services/ServicesPickupPoint";
import { toast } from "sonner";

export function UseGetPickupPoint() {
  return useQuery({
    queryKey: ["PickUpPoint"],
    queryFn: GetPickUpPoint,
  });
}

export function UseGetUserBooking({ idTour }) {
  return useQuery({
    queryKey: ["UserBookingTour", idTour],
    queryFn: () => GetUserBookingTour({ idTour }),
    enabled: !!idTour,
  });
}

export function UsePostUserPickupPoint() {
  const query = useQueryClient();
  return useMutation({
    mutationFn: PostUserPickupPoint,

    onSuccess: () => {
      query.invalidateQueries({ queryKey: ["UserBookingTour"] });
      query.invalidateQueries({ queryKey: ["PickupPoint"] });
      toast.success("Berhasil Menambahkan Titik Penjemputan User");
    },

    onError: (err) => {
      toast.error("Gagal Menambahkan Titik Jemput User", {
        description: err?.response?.data?.message,
      });
    },
  });
}
