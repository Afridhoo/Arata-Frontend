import { useQuery } from "@tanstack/react-query";
import { GetHistoriesShared } from "./ServicesHistoriesShared";

export function UseGetHistoriesShared({ idTour, idShared }) {
  return useQuery({
    queryKey: ["HistoriesShared"],
    queryFn: () => GetHistoriesShared({ idTour, idShared }),
  });
}
