import AvatarSimpleUse from "@/components/AvatarSimpleUse";
import { BadgeSimpleUse } from "@/components/BadgeSimpleUse";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { formatDateId } from "@/utils/convertDate";
import {
  CalendarDays,
  LucideArrowDown,
  LucideArrowUp,
  LucideSave,
  MapPin,
  Phone,
} from "lucide-react";
import { useState } from "react";

export default function RenderDetailUser({
  detailUser,
  handleClickUser,
  handleCheckedChange,
  handleSaveCheckBox,
  pickupPointUser,
  userSelected,
}) {
  const [isActiveDropdown, setIsActiveDropdown] = useState();
  const getIdPickup = pickupPointUser
    ?.flatMap((x) => x.userSelected)
    ?.map((s) => s._id);

  const validDetailUser = getIdPickup
    ? detailUser?.filter((x) => !getIdPickup.includes(x._id))
    : detailUser;

  return (
    <div className="flex flex-col gap-2">
      {validDetailUser?.map(({ user, address, _id }, index) => {
        const { photo, name, telphone } = user;
        const {
          typeLocation,
          descriptionLocation,
          neighbourhood,
          district,
          county,
          state,
          postCode,
          createdAt,
          updatedAt,
        } = address;

        const check = isActiveDropdown === _id;
        const isChecked = userSelected?.some((x) => x._id === _id);
        return (
          <Card
            key={index}
            className="gap-0 border-0 bg-white/95 shadow-md backdrop-blur-sm"
          >
            <CardHeader
              onClick={() => handleClickUser(_id)}
              className="flex-wrap flex items-center gap-3 p-3  hover:bg-gray-100 transition-all cursor-pointer"
            >
              <AvatarSimpleUse photo={photo} noBage />
              <div className="min-w-0 flex-1">
                <CardTitle className="truncate text-sm font-semibold text-gray-900">
                  {name}
                </CardTitle>
                <div className="mt-1 flex items-center gap-1.5 text-xs text-gray-600">
                  <Phone className="size-3.5 shrink-0" />
                  <span>{telphone}</span>
                </div>
              </div>
              <Badge variant="secondary" className="shrink-0 capitalize">
                {typeLocation}
              </Badge>
            </CardHeader>

            <div className="flex items-center justify-between pl-4 pr-4">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-xs text-gray-700">
                  Pilih {name}
                </span>
                <Checkbox
                  onCheckedChange={() => handleCheckedChange(_id)}
                  checked={isChecked}
                  className="border border-red-400 cursor-pointer"
                />
              </div>
              <BadgeSimpleUse
                desc={check ? "Tutup Detail" : "LihatDetail"}
                variant={check ? "default" : "ghost"}
                handleDelete={() => {
                  if (isActiveDropdown === _id) setIsActiveDropdown("");
                  else setIsActiveDropdown(_id);
                }}
                icon={check ? <LucideArrowUp /> : <LucideArrowDown />}
              />
            </div>

            {check && (
              <CardContent className="px-3 pb-3">
                <div className=" flex items-center gap-1.5 text-xs font-medium text-gray-700">
                  <MapPin className="size-3.5 shrink-0 text-emerald-700" />
                  <span>Alamat </span>
                </div>

                <div className="grid grid-cols-2 gap-x-3 gap-y-2 rounded-lg bg-gray-50 p-2.5">
                  <div className="col-span-2">
                    <p className="text-[10px] font-medium uppercase tracking-wide text-gray-400">
                      Deskripsi lokasi
                    </p>
                    <p className="break-words text-xs text-gray-700">
                      {descriptionLocation}
                    </p>
                  </div>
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

                <div className="mt-2 grid grid-cols-2 gap-2 text-[10px] text-gray-500">
                  <div className="flex items-center gap-1">
                    <CalendarDays className="size-3 shrink-0" />
                    <span>Dibuat: {formatDateId(createdAt)}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <CalendarDays className="size-3 shrink-0" />
                    <span>
                      Diperbarui: {updatedAt && formatDateId(updatedAt)}
                    </span>
                  </div>
                </div>
              </CardContent>
            )}
          </Card>
        );
      })}
      {validDetailUser && validDetailUser?.length > 0 && (
        <div>
          <Button onClick={handleSaveCheckBox}>
            Simpan Pilihan <LucideSave />
          </Button>
        </div>
      )}
    </div>
  );
}
