import AvatarSimpleUse from "@/components/AvatarSimpleUse";
import { BadgeSimpleUse } from "@/components/BadgeSimpleUse";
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
  Home,
  LucideArrowDown,
  LucideArrowUp,
  LucideArrowUpRight,
  LucideMapPinCheckInside,
  LucidePen,
  LucideSave,
  LucideTrash2,
  LucideX,
  MapPin,
  MapPinned,
  Phone,
  Users,
  X,
} from "lucide-react";
import { useState } from "react";

export default function RenderUserSavePickup({
  dataUserPickup,
  handleCLickMaps,
  setUpdateUserPickupId,
  handleUpdateData,
  handleDeleteData,
}) {
  const [{ lat, lng, idx }, setLatLng] = useState({});
  const { data: resultReverse } = UseGetLocationMeReverseGeocoding({
    lat,
    lng,
  });

  const [isActiveDetail, setIsActiveDetail] = useState();

  const reverse = resultReverse && NormalizeReverse(resultReverse);

  function handleReverse({ lat, lng, index }) {
    if (idx === index) setLatLng({});
    else setLatLng({ lat, lng, idx: index });
  }

 

  return (
    <Drawer swipeDirection="right">
      <DrawerTrigger
        render={
          <Button className="max-w-fit gap-2  shadow-md">
            <MapPinned className="size-4" />
            <span>Titik Tersimpan</span>

            <span>{dataUserPickup?.length ?? 0}</span>
          </Button>
        }
      />

      <DrawerContent>
        <DrawerHeader className="flex-row items-start justify-between gap-4 border-b border-gray-100 pb-4">
          <div className="min-w-0">
            <DrawerTitle className="flex items-center gap-2">
              <MapPinned className="size-4 shrink-0 text-emerald-700" />
              <span className="truncate">User Titik Penjemputan</span>
              <Badge variant="secondary" className="shrink-0">
                {dataUserPickup?.length ?? 0} titik
              </Badge>
            </DrawerTitle>
            <DrawerDescription className="mt-1">
              Daftar user yang sudah ditentukan titik penjemputannya oleh admin.
            </DrawerDescription>
          </div>
          <DrawerClose
            render={
              <Button variant="ghost" size="icon-sm" aria-label="Tutup drawer">
                <X className="size-4" />
              </Button>
            }
          />
        </DrawerHeader>

        <div className="min-h-0 flex-1 space-y-3 overflow-y-auto p-4">
          {dataUserPickup?.map((group, index) => (
            <Card
              key={group?.[0]?._id ?? index}
              className="gap-0 border-gray-200 bg-white shadow-xs"
            >
              <CardHeader className="border-b border-gray-100 p-3.5 pb-3">
                <div className="flex items-center justify-between gap-2">
                  <CardTitle className="flex items-center gap-2 text-sm font-semibold text-gray-900">
                    <MapPin className="size-4 shrink-0 text-emerald-700" />
                    <span>Titik {index + 1}</span>
                  </CardTitle>
                  <div className="flex items-center gap-3">
                    <BadgeSimpleUse
                      desc={"Edit Kordinat"}
                      icon={<LucidePen />}
                      handleDelete={() =>
                        setUpdateUserPickupId({
                          lat: group?.[0]?.pickupPointUser?.coordinates?.lat,
                          lng: group?.[0]?.pickupPointUser?.coordinates?.lng,
                        })
                      }
                    />
                    <Badge
                      variant="outline"
                      className="shrink-0 gap-1 text-[11px]"
                    >
                      <Users className="size-3" />
                      {group?.length ?? 0} user
                    </Badge>
                  </div>
                </div>

                <div className="mt-2 rounded-lg border  flex gap-3 flex-wrap px-2.5 py-2">
                  <BadgeSimpleUse
                    variant={"outline"}
                    handleDelete={() =>
                      handleCLickMaps([
                        group?.[0]?.pickupPointUser?.coordinates?.lng,
                        group?.[0]?.pickupPointUser?.coordinates?.lat,
                      ])
                    }
                    desc={"Lihat Titik Jemput"}
                    icon={<LucideMapPinCheckInside />}
                  />
                  <BadgeSimpleUse
                    variant={idx === index ? "default" : "outline"}
                    handleDelete={() =>
                      handleReverse({
                        lat: group?.[0]?.pickupPointUser?.coordinates?.lat,
                        lng: group?.[0]?.pickupPointUser?.coordinates?.lng,
                        index,
                      })
                    }
                    desc={
                      idx === index
                        ? "Tutup Detail Lokasi"
                        : "Lihat Detail Lokasi"
                    }
                    icon={idx === index ? <LucideX /> : <LucideArrowUpRight />}
                  />
                </div>
              </CardHeader>

              <CardContent className="space-y-2.5 p-3.5">
                {group?.map((item, userIndex) => (
                  <div
                    key={item?._id ?? userIndex}
                    className="space-y-2 rounded-xl border border-gray-100 bg-gray-50/70 p-3"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex min-w-0 items-center gap-2.5">
                        <AvatarSimpleUse
                          photo={item?.user?.photo}
                          noBage
                          isActive={true}
                        />
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-gray-900">
                            {item?.user?.name || "Tanpa Nama"}
                          </p>
                          <p className="mt-0.5 flex items-center gap-1 text-xs text-gray-500">
                            <Phone className="size-3 shrink-0" />
                            <span className="truncate">
                              {item?.user?.telphone || "-"}
                            </span>
                          </p>
                        </div>
                      </div>

                      <div className="flex shrink-0 flex-col items-end gap-1">
                        <Badge
                          variant="outline"
                          className="border-emerald-200 bg-emerald-50 text-[11px] capitalize text-emerald-700"
                        >
                          {item?.pickupPointUser?.statusPickup || "pending"}
                        </Badge>
                        <Badge
                          variant="secondary"
                          className="gap-1 text-[11px]"
                        >
                          <Users className="size-3" />
                          {item?.quantity ?? 0} orang
                        </Badge>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <BadgeSimpleUse
                        handleDelete={() =>
                          isActiveDetail === item._id
                            ? setIsActiveDetail("")
                            : setIsActiveDetail(item._id)
                        }
                        variant={
                          isActiveDetail === item._id ? "default" : "outline"
                        }
                        desc={`${
                          isActiveDetail === item._id
                            ? "Tutup Detail"
                            : "Lihat Detail"
                        }`}
                        icon={
                          isActiveDetail === item._id ? (
                            <LucideArrowUp />
                          ) : (
                            <LucideArrowDown />
                          )
                        }
                      />
                      <BadgeSimpleUse
                        handleDelete={() => handleDeleteData(item.pickupPointUser._id)}
                        variant={"destructive"}
                        icon={<LucideTrash2 />}
                        desc={`Hapus Penjemputan `}
                      />
                    </div>

                    {item?.address && isActiveDetail === item._id && (
                      <div className="rounded-lg bg-white p-2.5 border border-gray-100">
                        <div className="flex items-center justify-between gap-2">
                          <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-gray-500">
                            <Home className="size-3.5 shrink-0" />
                            <span>Alamat User</span>
                          </p>

                          {item?.address?.typeLocation && (
                            <Badge
                              variant="outline"
                              className="text-[10px] capitalize text-gray-600"
                            >
                              {item.address.typeLocation}
                            </Badge>
                          )}
                        </div>

                        {item?.address?.descriptionLocation && (
                          <p className="mt-1 text-xs font-medium text-gray-800">
                            {item.address.descriptionLocation}
                          </p>
                        )}

                        <p className="mt-0.5 text-xs leading-relaxed text-gray-500">
                          {[
                            item?.address?.neighbourhood,
                            item?.address?.district,
                            item?.address?.county,
                            item?.address?.state,
                            item?.address?.postCode,
                          ]
                            .filter(Boolean)
                            .join(", ") || "-"}
                        </p>
                      </div>
                    )}
                  </div>
                ))}
              </CardContent>

              {idx === index && (
                <CardContent className="border-t border-gray-100 bg-emerald-50/30 p-3.5 space-y-3">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-800">
                    <MapPin className="size-3.5 shrink-0" />
                    <span>Detail Lokasi Penjemputan</span>
                  </div>

                  {reverse ? (
                    <>
                      {reverse.formatted && (
                        <div className="rounded-lg border border-emerald-100 bg-white p-2.5">
                          <p className="text-[10px] font-semibold uppercase tracking-wide text-gray-400">
                            Alamat Titik Penjemputan
                          </p>
                          <p className="mt-1 text-xs leading-relaxed text-gray-700">
                            {reverse.formatted}
                          </p>
                        </div>
                      )}

                      <div className="grid grid-cols-2 gap-2.5 rounded-lg border border-gray-100 bg-white p-2.5">
                        {[
                          ["Jalan", reverse.street],
                          ["Kelurahan", reverse.neighbourhood],
                          ["Kecamatan", reverse.district],
                          ["Kabupaten / Kota", reverse.county],
                          ["Provinsi", reverse.state],
                          ["Kode Pos", reverse.postcode],
                        ]
                          .filter(([, value]) => value)
                          .map(([label, value]) => (
                            <div key={label} className="min-w-0">
                              <p className="text-[10px] font-medium uppercase tracking-wide text-gray-400">
                                {label}
                              </p>
                              <p className="mt-0.5 break-words text-xs font-medium text-gray-700">
                                {value}
                              </p>
                            </div>
                          ))}
                      </div>
                    </>
                  ) : (
                    <p className="text-xs text-gray-500">
                      Memuat detail lokasi...
                    </p>
                  )}
                </CardContent>
              )}
            </Card>
          ))}
        </div>
        <DrawerFooter>
          <Button onClick={handleUpdateData}>
            Update Data <LucideSave />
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
