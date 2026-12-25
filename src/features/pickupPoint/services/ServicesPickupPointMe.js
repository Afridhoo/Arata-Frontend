import { callAxiosApi } from "@/Api/Axios";

export async function GetPickupPointMe() {
  const response = await callAxiosApi.get("pickupPointUser/me");
  return response.data.data;
}
