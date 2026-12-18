import { callAxiosApi } from "@/Api/Axios";

export async function GetTourPrivate() {
  const response = await callAxiosApi.get("tours/getTourPrivate");
  return response.data.data;
}
