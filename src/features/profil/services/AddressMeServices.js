import { callAxiosApi } from "@/Api/Axios";

export async function GetSearchLocationMe({ search }) {
  const response = await callAxiosApi.get("users/searchLocationMe", {
    params: search,
  });

  return response.data.data;
}
export async function GetLocationReverseGeocoding({ lat, lng }) {
  const response = await callAxiosApi.get(
    "users/getLocationMeReverseGeocoding",
    { params: { lat, lng } },
  );
  return response.data.data;
}

export async function PostAddressMe({ data }) {
  const response = await callAxiosApi.post("address", { data });
  return response.data.data;
}

export async function GetAddressMe() {
  const response = await callAxiosApi.get("address");
  return response.data.data;
}

export async function DeleteAddressMe({ id }) {
  const response = await callAxiosApi.delete(`address/${id}`);
  return response.data.data;
}
