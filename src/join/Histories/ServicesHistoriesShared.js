import { callAxiosApi } from "@/Api/Axios";

export async function GetHistoriesShared({ idTour, idShared }) {
  const response = await callAxiosApi.get(
    `documentation/getDocShared/${idTour}/shared/${idShared}`,
  );

  return response.data.data;
}
