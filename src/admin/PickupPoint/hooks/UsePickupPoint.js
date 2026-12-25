import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  GetPickUpPoint,
  GetUserBookingTour,
  PostUserPickupPoint,
  UpdateUserPickupPoint,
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

export function UsePostUserPickupPoint({ idTour }) {
  const query = useQueryClient();
  return useMutation({
    mutationFn: PostUserPickupPoint,

    onSuccess: () => {
      query.invalidateQueries({ queryKey: ["UserBookingTour", idTour] });
      query.invalidateQueries({ queryKey: ["PickupPoint"] });
      toast.success("Berhasil Mengupdate Titik Penjemputan User");
    },

    onError: (err) => {
      toast.error("Gagal Mengupdate Titik Jemput User", {
        description: err?.response?.data?.message,
      });
    },
  });
}
export function UseDeleteUserPickupPoint() {
  const query = useQueryClient();

  return useMutation({
    mutationFn: UpdateUserPickupPoint,

    onSuccess: () => {
      query.invalidateQueries({ queryKey: ["UserBookingTour"] });
      query.invalidateQueries({ queryKey: ["PickupPoint"] });
      toast.success("Berhasil Menghapus Titik Penjemputan User");
    },

    onError: (err) => {
      toast.error("Gagal Menghapus Titik Jemput User", {
        description: err?.response?.data?.message,
      });
    },
  });
}
