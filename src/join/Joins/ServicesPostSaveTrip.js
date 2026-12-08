import { callAxiosApi } from "@/Api/Axios";

export async function SaveTripShared({ id }) {
  const response = await callAxiosApi.post(`users/saveTripShared`, { id });
  return response.data;
}
