import { callAxiosApi } from "@/Api/Axios";

export async function GetTripShared({ id }) {


  const response = await callAxiosApi.get(`users/getTripShared/${id}`);

  return response.data.data;
}
