import { callAxiosApi } from "@/Api/Axios";

export async function GetPickUpPoint() {
  const response = await callAxiosApi.get("tours/pickupPoint");
  return response.data.data;
}
export async function GetUserBookingTour({ idTour }) {
  const response = await callAxiosApi.get(`tours/pickupPoint/${idTour}`);
  return response.data.data;
}

export async function PostUserPickupPoint({ data }) {
  const response = await callAxiosApi.post(`pickupPointUser`, { data });
  return response.data;
}
