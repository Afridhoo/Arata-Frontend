import { useQuery } from "@tanstack/react-query";
import { GetTripShared } from "./ServicesGetTripShared";

export function UseGetTripShared({ id }) {
  return useQuery({
    queryKey: ["TripShared"],
    queryFn: () => GetTripShared({ id }),
  });
}
