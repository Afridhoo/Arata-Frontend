import { callAxiosApi } from "@/Api/Axios";

export async function PostReviewGuideShared({ value }) {
  const response = await callAxiosApi.post(`guideReview/shared`, { value });

  return response.data;
}
