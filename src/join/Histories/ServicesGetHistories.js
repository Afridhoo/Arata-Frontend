import { callAxiosApi } from "@/Api/Axios";

export async function GetHistoriesSharedByInviteId({ idJoin }) {
  const response = await callAxiosApi.get(
    `documentation/getDocShared/${idJoin}`,
  );
  return response.data.data;
}
