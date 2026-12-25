import AvatarSimpleUse from "@/components/AvatarSimpleUse";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import {
  Edit3,
  Home,
  MapPin,
  Phone,
  Users,
  X,
} from "lucide-react";

export default function RenderUserPickupIsUpdate({ coords, data }) {
  const convertId = ({ lat, lng }) => [lat, lng].join("");

  const getData = data.filter((x) => {
    const { pickupPointUser } = x;
    const { coordinates } = pickupPointUser;
    const { lat, lng } = coordinates;

    return (
      convertId({ lat, lng }) ===
      convertId({ lat: coords.lat, lng: coords.lng })
    );
  });

  console.log(getData);

  return (
    <Drawer swipeDirection="right">
      <DrawerTrigger
        render={
          <Button
        
            className="max-w-fit gap-2"
          >
            <Edit3 className="size-4"/>
            <span>Sedang Diupdate</span>
            <Badge className="bg-amber-600 px-1.5 py-0 text-[11px] text-white">
              {getData?.length ?? 0}
            </Badge>
          </Button>
        }
      />

      <DrawerContent>
        <DrawerHeader className="flex-row items-start justify-between gap-4 border-b border-gray-100 pb-4">
          <div className="min-w-0">
            <DrawerTitle className="flex items-center gap-2">
              <Edit3 className="size-4 shrink-0 text-amber-600" />
              <span className="truncate">Titik Sedang Diupdate</span>
              <Badge
                variant="outline"
                className="shrink-0 border-amber-200 bg-amber-50 text-amber-800"
              >
                {getData?.length ?? 0} user
              </Badge>
            </DrawerTitle>
            <DrawerDescription className="mt-1">
              Daftar user yang titik penjemputannya sedang dalam proses
              pembaruan koordinat.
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
          <div className="rounded-xl border border-amber-200 bg-amber-50/60 p-3">
            <div className="flex items-center justify-between gap-2">
              <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-amber-800">
                <MapPin className="size-3.5 shrink-0" />
                <span>Koordinat Saat Ini</span>
              </p>
              <Badge className="bg-amber-600 text-[10px] text-white">
                Mode Update
              </Badge>
            </div>
            <p className="mt-1 font-mono text-xs text-amber-950">
              {coords?.lat ?? "-"}, {coords?.lng ?? "-"}
            </p>
          </div>

          {getData?.map((item, index) => (
            <Card
              key={item?._id ?? index}
              className="gap-0 border-gray-200 bg-white shadow-xs"
            >
              <CardHeader className="p-3.5 pb-2.5">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <AvatarSimpleUse
                      photo={item?.user?.photo}
                      noBage
                      isActive={true}
                    />
                    <div className="min-w-0">
                      <CardTitle className="truncate text-sm font-semibold text-gray-900">
                        {item?.user?.name || "Tanpa Nama"}
                      </CardTitle>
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
                      className="border-amber-200 bg-amber-50 text-[11px] capitalize text-amber-800"
                    >
                      {item?.pickupPointUser?.statusPickup || "pending"}
                    </Badge>
                    <Badge variant="secondary" className="gap-1 text-[11px]">
                      <Users className="size-3" />
                      {item?.quantity ?? 0} orang
                    </Badge>
                  </div>
                </div>
              </CardHeader>

              {item?.address && (
                <CardContent className="px-3.5 pb-3.5 pt-1">
                  <div className="rounded-lg border border-gray-100 bg-gray-50 p-2.5">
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
                </CardContent>
              )}
            </Card>
          ))}
        </div>
      </DrawerContent>
    </Drawer>
  );
}
