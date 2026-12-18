import { useQuery } from "@tanstack/react-query";
import {
  GetTourHomePage,
  GetTours,
  GetToursById,
} from "../services/toursServices";

export function UseGetTours({ page, filter }) {
  return useQuery({
    queryKey: ["Tours", page, filter],
    queryFn: () => GetTours({ limit: page, filter }),
  });
}

export function UseGetOneTourById({ idTour }) {
  return useQuery({
    queryKey: ["ToursById", idTour],
    queryFn: () => GetToursById({ id: idTour }),
    enabled: !!idTour,
    retry: false,
  });
}

export function UseGetTourHomePage() {
  return useQuery({
    queryKey: ["ToursHomePage"],
    queryFn: GetTourHomePage,
  });
}
