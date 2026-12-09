import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  GetUserJoinedMe,
  PostAcceptUserJoined,
} from "./ServicesAcceptUserJoined";
import { toast } from "sonner";

export function UseGetUserJoinedMe() {
  return useQuery({
    queryKey: ["UserJoinedMe"],
    queryFn: GetUserJoinedMe,
  });
}
export function UsePostAcceptUserJoined() {
  const query = useQueryClient();

  return useMutation({
    mutationFn: PostAcceptUserJoined,
    onSuccess: () => {
      query.invalidateQueries({ queryKey: ["UserJoinedMe"] });
      toast.success(
        "Berhasil Mengizinkan User Lain Untuk Bergabung Ke Rombongan",
        { description: "Anda Masih Bisa Menonaktifkannya" },
      );
    },
    onError: (err) => {
      toast.error("Gagal Mengizinkan User Lain Untuk Bergabung Ke Rombongan", {
        description: err.response.data.message,
      });
    },
  });
}
