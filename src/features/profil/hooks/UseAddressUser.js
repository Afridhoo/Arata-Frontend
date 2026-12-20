import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  DeleteAddressMe,
  GetAddressMe,
  GetLocationReverseGeocoding,
  GetSearchLocationMe,
  PostAddressMe,
} from "../services/AddressMeServices";
import { toast } from "sonner";

export function UseGetAddressMe() {
  return useQuery({
    queryKey: ["addressMe"],
    queryFn: GetAddressMe,
    retry: false,
  });
}

export function UseGetSearchLocationMe({ search }) {
  return useQuery({
    queryKey: ["locationMeSearch", search],
    enabled: !!search,
    queryFn: () => GetSearchLocationMe({ search }),
  });
}

export function UseGetLocationMeReverseGeocoding({ lat, lng }) {
  return useQuery({
    queryKey: ["locationMeReverseGeocoding", lat, lng],
    enabled: !!lat && !!lng,
    queryFn: () => GetLocationReverseGeocoding({ lat, lng }),
  });
}

export function UsePostAddressMe() {
  const query = useQueryClient();

  return useMutation({
    mutationFn: PostAddressMe,
    onSuccess: () => {
      query.invalidateQueries({ queryKey: ["addressMe"] });
      toast.success("Berhasil Menambahkan Alamat Baru");
    },
    onError: (err) => {
      toast.error("Gagal Menambah Alamat Baru", {
        description: err?.response?.data?.message,
      });
    },
  });
}

export function UseDeleteAddressMe() {
  const query = useQueryClient();

  return useMutation({
    mutationFn: DeleteAddressMe,
    onSuccess: () => {
      query.invalidateQueries({ queryKey: ["addressMe"] });
      toast.success("Berhasil Menghapus Alamat");
    },
    onError: (err) => {
      toast.error("Gagal Menghapus Alamat", {
        description: err?.response?.data?.message,
      });
    },
  });
}
