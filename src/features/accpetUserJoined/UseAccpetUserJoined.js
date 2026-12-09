import { useQuery } from "@tanstack/react-query";
import { GetAcceptUserJoined } from "./ServicesAcceptUserJoined";

export function UseGetUserJoinedMe() {
  return useQuery({
    queryKey: ["AccepetUserJoined"],
    queryFn: GetAcceptUserJoined,
  });
}
