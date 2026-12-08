import { callAxiosApi } from "@/Api/Axios";

export async function CreateReviewShared({ value }) {
  const response = await callAxiosApi.post(`review/shared`, value);

  return response.data;
}

export async function DeleteReviewShared({ id }) {
  const response = await callAxiosApi.delete(`review/shared/${id}`);

  return response.data;
}
