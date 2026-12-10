import { callAxiosApi } from "@/Api/Axios";

export async function GetUserJoinedMe() {
  const response = await callAxiosApi.get("userJoinedDelayed/UserJoined");

  return response.data.data;
}

export async function PostAcceptUserJoined({ idUserJoinDelayed }) {
  const response = await callAxiosApi.post(
    "userJoinedDelayed/acceptUserJoined",
    {
      idUserJoinDelayed,
    },
  );

  return response.data;
}

export async function DeleteAcceptUserJoined({ idUserJoinDelayed }) {
  const response = await callAxiosApi.delete(
    "userJoinedDelayed/acceptUserJoined",
    { data: { idUserJoinDelayed } },
  );

  return response.data;
}
