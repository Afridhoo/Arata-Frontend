import { callAxiosApi } from "@/Api/Axios";

export async function GetAcceptUserJoined() {
  const response = await callAxiosApi("userJoinedDelayed/UserInvite");

  return response.data.data;
}
