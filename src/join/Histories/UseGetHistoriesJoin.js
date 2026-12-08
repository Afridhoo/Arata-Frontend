import { useQuery } from "@tanstack/react-query";
import { GetHistoriesSharedByInviteId } from "./ServicesGetHistories";

export function UseGetHistoriesShared({ idJoin }) {
  return useQuery({
    queryKey: ["HistoriesJoin", idJoin],
    enabled: !!idJoin,
    retry  : false,
    queryFn: () => GetHistoriesSharedByInviteId({ idJoin }),
  });
}
