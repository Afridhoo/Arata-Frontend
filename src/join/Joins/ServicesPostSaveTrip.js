import { callAxiosApi } from "@/Api/Axios";

export async function SaveTripShared({ id }) {
  const response = await callAxiosApi.post(`userJoinedDelayed`, { id });
  return response.data;
}
