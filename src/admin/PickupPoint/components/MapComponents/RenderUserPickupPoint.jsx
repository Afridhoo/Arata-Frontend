import AvatarSimpleUse from "@/components/AvatarSimpleUse";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { NormalizeReverse } from "@/features/profil/components/Address/NormalizeResultSearch";
import { UseGetLocationMeReverseGeocoding } from "@/features/profil/hooks/UseAddressUser";
import {
  LucideArrowDown,
  LucideArrowUp,
  LucideArrowUpRight,
  LucideEdit,
  LucideSave,
  MapPinned,
  Phone,
  Users,
  X,
} from "lucide-react";
import { useState } from "react";

export default function RenderUserPickupPoint({
  userPickUpPoint,
  handleClickMaps,
  handleEditUserPickupPoint,
  handleSavePickupPointUser,
}) {
  const [{ lat, lng, idx }, setLatLng] = useState({});
  const { data: resultReverse } = UseGetLocationMeReverseGeocoding({
    lat,
    lng,
  });

  const reverse = resultReverse && NormalizeReverse(resultReverse);

  function handleReverse({ lat, lng, index }) {
    if (idx === index) setLatLng({});
    else setLatLng({ lat, lng, idx: index });
  }

  return (
    <Drawer swipeDirection="right">
      <DrawerTrigger
        render={
          <Button className="gap-2 shadow-md max-w-fit">
            Titik jemput
            <MapPinned className="size-4" />
          </Button>
        }
      />

      <DrawerContent>
        <DrawerHeader className="flex-row items-start justify-between gap-4 pb-4">
          <div className="min-w-0">
            <DrawerTitle className="flex items-center gap-2">
              <MapPinned className="size-4 shrink-0 text-emerald-700" />
              User titik penjemputan
              <Badge variant="secondary" className="shrink-0">
                {userPickUpPoint?.length ?? 0} titik
              </Badge>
            </DrawerTitle>
            <DrawerDescription className="mt-1">
              Lokasi penjemputan dan user yang ditempatkan di tiap titik.
            </DrawerDescription>
          </div>
          <DrawerClose
            render={
              <Button variant="ghost" size="icon-sm" aria-label="Tutup drawer">
                <X />
              </Button>
            }
          />
        </DrawerHeader>

        <div className="min-h-0 flex-1 space-y-3 overflow-y-auto p-4 pt-0">
          {userPickUpPoint?.map(({ lat, lng, userSelected }, index) => (
            <Card
              key={`${lat}-${lng}-${index}`}
              className="gap-0 border-gray-200 shadow-sm"
            >
              <CardHeader className="gap-2 p-3">
                <div className="flex items-center justify-between gap-2">
                  <CardTitle className="text-sm font-semibold text-gray-800">
                    Titik {index + 1}
                  </CardTitle>
                  <div className="flex items-center gap-3">
                    <Badge variant="outline" className="shrink-0 gap-1">
                      <Users className="size-3" />
                      {userSelected?.length ?? 0} user
                    </Badge>
                    <Badge
                      className={"cursor-pointer"}
                      onClick={() =>
                        handleEditUserPickupPoint({ lat, lng, index })
                      }
                      variant="outline"
                    >
                      Edit Lokasi <LucideEdit />
                    </Badge>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-2 px-3 pb-3">
                {userSelected?.map(({ quantity, user, _id }, userIndex) => (
                  <div
                    key={_id ?? userIndex}
                    className="flex min-w-0 items-center gap-2 rounded-lg bg-gray-50 p-2"
                  >
                    <AvatarSimpleUse
                      photo={user?.photo}
                      noBage
                      isActive={true}
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-gray-800">
                        {user?.name}
                      </p>
                      <p className="mt-0.5 flex min-w-0 items-center gap-1 text-xs text-gray-500">
                        <Phone className="size-3 shrink-0" />
                        <span className="truncate">{user?.telphone}</span>
                      </p>
                    </div>
                    <Badge variant="secondary" className="shrink-0">
                      {quantity} orang
                    </Badge>
                  </div>
                ))}
              </CardContent>
              <div className="w-full pl-4 justify-between flex pr-4">
                <Badge
                  onClick={() => handleClickMaps([lng, lat])}
                  className={"cursor-pointer"}
                  variant="secondary"
                >
                  Lihat Lokasi <LucideArrowUpRight />
                </Badge>

                <Badge
                  onClick={() => handleReverse({ lat, lng, index })}
                  variant="ghost"
                  className={"cursor-pointer"}
                >
                  {idx === index ? "Tutup Detail" : "Lihat Detail"}
                  {idx === index ? <LucideArrowUp /> : <LucideArrowDown />}
                </Badge>
              </div>

              {reverse && idx === index && (
                <CardContent className="space-y-3 pt-3">
                  {reverse.formatted && (
                    <div>
                      <p className="text-[10px] font-medium uppercase tracking-wide ">
                        Alamat titik penjemputan
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-gray-700">
                        {reverse.formatted}
                      </p>
                    </div>
                  )}

                  <div className="grid grid-cols-2 gap-x-3 gap-y-2 px-1">
                    {[
                      ["Jalan", reverse.street],
                      ["Kelurahan", reverse.neighbourhood],
                      ["Kecamatan", reverse.district],
                      ["Kabupaten / Kota", reverse.county],
                      ["Provinsi", reverse.state],
                      ["Kode pos", reverse.postcode],
                    ]
                      .filter(([, value]) => value)
                      .map(([label, value]) => (
                        <div key={label} className="min-w-0">
                          <p className="text-[10px] font-medium uppercase tracking-wide text-gray-400">
                            {label}
                          </p>
                          <p className="break-words text-xs text-gray-700">
                            {value}
                          </p>
                        </div>
                      ))}
                  </div>
                </CardContent>
              )}
            </Card>
          ))}
        </div>
        <DrawerFooter>
          <Button onClick={() => handleSavePickupPointUser(userPickUpPoint)}>
            Simpan Data <LucideSave />
          </Button>

          <span className="text-sm font-semibold text-gray-500">
            Silahkan Hubungi User Untuk Jam Penjemputan Dan Detail Menunggu Staf
            Cabang
          </span>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}
