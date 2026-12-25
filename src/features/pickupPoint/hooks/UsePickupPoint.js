import { useQuery } from "@tanstack/react-query";
import { GetPickupPointMe } from "../services/ServicesPickupPointMe";

export function UseGetPickupPointMe() {
  return useQuery({
    queryKey: ["pickupPointMe"],
    queryFn : GetPickupPointMe
  });
}
