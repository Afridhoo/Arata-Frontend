import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  LucideArrowDown,
  LucideArrowUp,
  MapPin,
  MapPinned,
  Phone,
} from "lucide-react";
import { useState } from "react";

export default function RenderBranchTour({ branch, handleCLickMaps }) {
  const [isActiveDetail, setIsActiveDetail] = useState(false);

  const {
    name,
    descriptionLocation,
    neighbourhood,
    district,
    county,
    state,
    postCode,
    telphone,
    coordinates,
  } = branch || {};

  const { lat, lng } = coordinates || {};

  return (
    <Card className="gap-0 border-0 bg-white/95 shadow-md backdrop-blur-sm">
      <CardHeader
        onClick={() => handleCLickMaps([lng, lat])}
        className="gap-3 p-4 cursor-pointer"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-emerald-50 text-emerald-700">
              <MapPinned className="size-5" />
            </div>
            <div className="min-w-0">
              <CardTitle className="truncate text-sm font-semibold text-gray-900">
                {name}
              </CardTitle>
              <p className="mt-1 text-xs text-gray-500">Lokasi cabang</p>
            </div>
          </div>
          <Badge variant="secondary" className="shrink-0">
            Cabang
          </Badge>
        </div>
      </CardHeader>

      <div className="flex justify-end pr-4">
        <Badge
          onClick={() => setIsActiveDetail((s) => !s)}
          className="cursor-pointer"
          variant={isActiveDetail ? "default" : "ghost"}
        >
          {isActiveDetail ? "Tutup Detail" : "Lihat Detail"}
          {isActiveDetail ? <LucideArrowUp /> : <LucideArrowDown />}
        </Badge>
      </div>

      {isActiveDetail && (
        <CardContent className="space-y-3 px-4 pb-4">
          <div className="flex items-start gap-2 rounded-lg bg-gray-50 p-3">
            <MapPin className="mt-0.5 size-4 shrink-0 text-emerald-700" />
            <div className="min-w-0">
              <p className="text-[10px] font-medium uppercase tracking-wide text-gray-400">
                Deskripsi lokasi
              </p>
              <p className="break-words text-xs leading-relaxed text-gray-700">
                {descriptionLocation}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-x-3 gap-y-2 px-1">
            <div>
              <p className="text-[10px] font-medium uppercase tracking-wide text-gray-400">
                Kelurahan
              </p>
              <p className="text-xs text-gray-700">{neighbourhood}</p>
            </div>
            <div>
              <p className="text-[10px] font-medium uppercase tracking-wide text-gray-400">
                Kecamatan
              </p>
              <p className="text-xs text-gray-700">{district}</p>
            </div>
            <div>
              <p className="text-[10px] font-medium uppercase tracking-wide text-gray-400">
                Kabupaten / Kota
              </p>
              <p className="text-xs text-gray-700">{county}</p>
            </div>
            <div>
              <p className="text-[10px] font-medium uppercase tracking-wide text-gray-400">
                Provinsi
              </p>
              <p className="text-xs text-gray-700">{state}</p>
            </div>
            <div>
              <p className="text-[10px] font-medium uppercase tracking-wide text-gray-400">
                Kode pos
              </p>
              <p className="text-xs text-gray-700">{postCode}</p>
            </div>
          </div>

          <div className="flex items-center gap-2 rounded-lg border border-gray-100 px-3 py-2 text-xs text-gray-600">
            <Phone className="size-3.5 shrink-0 text-emerald-700" />
            <span>{telphone}</span>
          </div>
        </CardContent>
      )}
    </Card>
  );
}
