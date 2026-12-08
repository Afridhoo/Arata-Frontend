import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  DeleteReviewGuideShared,
  PostReviewGuideShared,
} from "./ServicesReviewGuide";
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

export function UseDeleteReviewGuideShared(idDoc) {
  const query = useQueryClient();

  return useMutation({
    mutationFn: DeleteReviewGuideShared,

    onSuccess: () => {
      query.invalidateQueries({ queryKey: ["TripMe"] });
      query.invalidateQueries({ queryKey: ["documentationMe", idDoc] });
      query.invalidateQueries({ queryKey: ["Tours"] });

      toast.success("Berhasil", {
        description: "Menghapus Review Pemandu",
      });
    },
    onError: () => {
      toast.error("Gagal", {
        description: "Menghapus Review Pemandu",
      });
    },
  });
}
