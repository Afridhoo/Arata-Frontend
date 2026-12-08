import { callAxiosApi } from "@/Api/Axios";

export async function PostReviewGuideShared({ value }) {
  const response = await callAxiosApi.post(`guideReview/shared`, { value });

  return response.data;
}

export async function DeleteReviewGuideShared({ id }) {


  const response = await callAxiosApi.delete(`guideReview/shared/${id}`, );

  return response.data;
}
