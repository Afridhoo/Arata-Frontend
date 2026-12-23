import { callAxiosApi } from "@/Api/Axios";

export async function GetBranch() {
  const response = await callAxiosApi.get("branch");
  return response.data.data;
}

export async function PostBranch({ value }) {
  const response = await callAxiosApi.post("branch", { data: value });
  return response.data;
}
