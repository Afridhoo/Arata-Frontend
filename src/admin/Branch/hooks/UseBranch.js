import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { GetBranch, PostBranch } from "../services/ServicesBranch";
import { toast } from "sonner";

export function UseGetBranch() {
  return useQuery({
    queryKey: ["Branch"],
    queryFn: GetBranch,
  });
}

export function UsePostBranch() {
  const query = useQueryClient();

  return useMutation({
    mutationFn: PostBranch,

    onSuccess: () => {
      query.invalidateQueries({ queryKey: ["Branch"] });
      toast.success("Berhasil Menambah Cabang Baru");
    },

    onError: (err) => {
      toast.error("Gagal Menambahkan Cabang Baru", {
        description: err?.response?.data?.message,
      });
    },
  });
}
