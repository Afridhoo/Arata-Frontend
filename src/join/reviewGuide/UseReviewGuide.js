import { useMutation, useQueryClient } from "@tanstack/react-query";
import { PostReviewGuideShared } from "./ServicesReviewGuide";
import { toast } from "sonner";

export function UsePostReviewGuideShared(idDoc) {
  const query = useQueryClient();

  return useMutation({
    mutationFn: PostReviewGuideShared,
    onSuccess: () => {
      query.invalidateQueries({ queryKey: ["TripMe"] });
      query.invalidateQueries({ queryKey: ["Tours"] });
      query.invalidateQueries({ queryKey: ["documentationMe", idDoc] });

      toast.success("Berhasil", {
        description: "Mengirimkan Review Pemandu , Data Anda Kami Privasi",
      });
    },
    onError: () => {
      toast.error("Gagal", {
        description: "Mengirimkan Review Pemandu , Data Anda Kami Privasi",
      });
    },
  });
}
