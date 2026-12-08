import { useQuery } from "@tanstack/react-query";
import { GetTripShared } from "./ServicesGetTripShared";

export function UseGetTripShared({ id }) {
  return useQuery({
    queryKey: ["TripShared", id],
    queryFn: () => GetTripShared({ id }),
    retry: false,
  });
}
