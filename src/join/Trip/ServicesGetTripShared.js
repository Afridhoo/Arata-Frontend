import { callAxiosApi } from "@/Api/Axios";

export async function GetTripShared({ id }) {
  const response = await callAxiosApi.get(`users/getTripShared/${id}`);

  return response.data.data;
}

export async function SaveTripShared({ id }) {
  const response = await callAxiosApi.post(`users/saveTripShared`, { id });
  return response.data;
}
