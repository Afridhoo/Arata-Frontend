import { useQuery } from "@tanstack/react-query";
import {
  GetPickUpPoint,
  GetUserBookingTour,
} from "../services/ServicesPickupPoint";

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
