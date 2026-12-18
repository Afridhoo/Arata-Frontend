import { useQuery } from "@tanstack/react-query";
import { GetTourPrivate } from "../services/tourPrivateServices";

export function UseGetTourPrivate() {
  return useQuery({
    queryKey: ["TourPrivate"],
    queryFn: GetTourPrivate
  });
}
