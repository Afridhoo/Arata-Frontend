import AvatarSimpleUse from "@/components/AvatarSimpleUse";
import Footer from "@/components/Footer/Footer";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  IconHome,
  IconUserLocation,
} from "@/features/tours/components/TourComponents/MapHandler";
import "leaflet/dist/leaflet.css";
import { Home, MapPin, MapPinned, Phone, Ticket, Users } from "lucide-react";
import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import { UseGetPickupPointMe } from "../hooks/UsePickupPoint";
import { useEffect, useState } from "react";
import WatchPosition from "../components/WatchPosition";

export default function PickupPointMe() {
  const { data } = UseGetPickupPointMe();

  const [location, setLocation] = useState(null);
  const [error, setError] = useState(null);

  const meCoords = WatchPosition({ setLocation, setError });

  return (
    <>
      <div className="min-h-[calc(100vh-6rem)] bg-white font-sans antialiased">
        <main className="mx-auto max-w-6xl px-4 py-10 sm:px-8 sm:py-14">
          <header className="mb-8 border-b border-gray-200 pb-6">
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-gray-200 bg-gray-100 text-gray-800">
              <MapPinned className="size-5" />
            </div>

            <h2 className="mb-1 text-[13px] font-semibold uppercase tracking-wider text-gray-400">
              Penjemputan Tour
            </h2>
            <h1 className="text-[26px] font-bold tracking-tight text-gray-900 sm:text-3xl">
              Titik Penjemputan Saya
            </h1>
            <p className="mt-2 text-sm text-gray-500 sm:text-base">
              Pantau lokasi titik jemput yang ditetapkan admin, alamat Anda,
              serta rombongan di titik yang sama.
            </p>
          </header>

          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
            {/* Map Container */}
            <section className="lg:col-span-7">
              <div className="relative h-[400px] w-full overflow-hidden rounded-2xl border border-gray-200 bg-slate-50 shadow-sm lg:h-[580px]">
                <MapContainer
                  style={{ height: "100%", width: "100%" }}
                  center={[-2.5489, 118.0149]}
                  zoom={5}
                  zoomControl={false}
                >
                  <TileLayer url="https://mt1.google.com/vt/lyrs=r&x={x}&y={y}&z={z}" />

                  {data?.map((item, index) => (
                    <div key={item?._id ?? index}>
                      {item?.coordinates?.lat != null &&
                        item?.coordinates?.lng != null && (
                          <Marker
                            icon={IconUserLocation}
                            position={[
                              item.coordinates.lat,
                              item.coordinates.lng,
                            ]}
                          >
                            <Popup>
                              <div className="space-y-1 text-xs">
                                <p className="font-semibold text-gray-900">
                                  Titik Penjemputan #{index + 1}
                                </p>
                                <p className="capitalize text-emerald-700">
                                  Status: {item?.statusPickup || "pending"}
                                </p>
                              </div>
                            </Popup>
                          </Marker>
                        )}

                      {item?.address?.coordinates?.lat != null &&
                        item?.address?.coordinates?.lng != null && (
                          <Marker
                            icon={IconHome}
                            position={[
                              item.address.coordinates.lat,
                              item.address.coordinates.lng,
                            ]}
                          >
                            <Popup>
                              <div className="space-y-1 text-xs">
                                <p className="font-semibold text-gray-900">
                                  Alamat Anda
                                </p>
                                <p className="text-gray-600">
                                  {item?.address?.descriptionLocation || "-"}
                                </p>
                              </div>
                            </Popup>
                          </Marker>
                        )}
                    </div>
                  ))}
                </MapContainer>
              </div>
            </section>

            {/* Detail Data Panel */}
            <section className="space-y-4 lg:col-span-5">
              {!data || data.length === 0 ? (
                <Card className="border-gray-200 bg-white shadow-xs">
                  <CardContent className="flex flex-col items-center justify-center py-12 text-center">
                    <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-gray-100 text-gray-500">
                      <MapPin className="size-5" />
                    </div>
                    <p className="text-sm font-semibold text-gray-900">
                      Belum Ada Titik Penjemputan
                    </p>
                    <p className="mt-1 max-w-xs text-xs text-gray-500">
                      Titik jemput akan muncul di sini setelah admin menetapkan
                      lokasi penjemputan untuk perjalanan Anda.
                    </p>
                  </CardContent>
                </Card>
              ) : (
                data.map((item, index) => (
                  <Card
                    key={item?._id ?? index}
                    className="gap-0 border-gray-200 bg-white shadow-xs"
                  >
                    <CardHeader className="border-b border-gray-100 p-4 pb-3">
                      <div className="flex items-center justify-between gap-2">
                        <CardTitle className="flex items-center gap-2 text-sm font-semibold text-gray-900">
                          <MapPinned className="size-4 shrink-0 text-emerald-700" />
                          <span>Titik Penjemputan #{index + 1}</span>
                        </CardTitle>

                        <Badge
                          variant="outline"
                          className="border-emerald-200 bg-emerald-50 text-[11px] capitalize text-emerald-700"
                        >
                          {item?.statusPickup || "pending"}
                        </Badge>
                      </div>
                    </CardHeader>

                    <CardContent className="space-y-3 p-4">
                      {/* Koordinat Titik Jemput */}
                      <div className="rounded-xl border border-emerald-100 bg-emerald-50/50 p-3">
                        <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-emerald-800">
                          <MapPin className="size-3.5 shrink-0" />
                          <span>Koordinat Penjemputan</span>
                        </p>
                        <p className="mt-1 font-mono text-xs text-gray-700">
                          {item?.coordinates?.lat ?? "-"},{" "}
                          {item?.coordinates?.lng ?? "-"}
                        </p>
                      </div>

                      {/* Alamat User */}
                      {item?.address && (
                        <div className="rounded-xl border border-gray-100 bg-gray-50/80 p-3">
                          <div className="flex items-center justify-between gap-2">
                            <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-gray-500">
                              <Home className="size-3.5 shrink-0" />
                              <span>Alamat Asal</span>
                            </p>
                            {item?.address?.typeLocation && (
                              <Badge
                                variant="outline"
                                className="bg-white text-[10px] capitalize text-gray-600"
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

                      {/* Info Booking */}
                      {item?.dataBooking && (
                        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-gray-100 bg-white p-3">
                          <div className="flex items-center gap-2 text-xs text-gray-600">
                            <Ticket className="size-3.5 text-gray-400" />
                            <span>Booking:</span>
                            <Badge
                              variant="outline"
                              className="text-[11px] capitalize"
                            >
                              {item.dataBooking.status || "-"}
                            </Badge>
                          </div>

                          <Badge
                            variant="secondary"
                            className="gap-1 text-[11px]"
                          >
                            <Users className="size-3" />
                            {item.dataBooking.quantity ?? 0} orang
                          </Badge>
                        </div>
                      )}

                      {/* User di Titik Jemput yang Sama */}
                      {item?.userSamePickup?.length > 0 && (
                        <div className="space-y-2 border-t border-gray-100 pt-3">
                          <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-gray-500">
                            <Users className="size-3.5 shrink-0" />
                            <span>
                              Peserta di Titik Sama (
                              {item.userSamePickup.length})
                            </span>
                          </p>

                          <div className="space-y-2">
                            {item.userSamePickup.map((member, memberIdx) => (
                              <div
                                key={member?._id ?? memberIdx}
                                className="flex items-center gap-2.5 rounded-lg border border-gray-100 bg-gray-50/70 p-2.5"
                              >
                                <AvatarSimpleUse
                                  photo={member?.photo}
                                  noBage
                                  isActive={true}
                                />
                                <div className="min-w-0 flex-1">
                                  <p className="truncate text-xs font-semibold text-gray-900">
                                    {member?.name || "Tanpa Nama"}
                                  </p>
                                  <p className="mt-0.5 flex items-center gap-1 text-[11px] text-gray-500">
                                    <Phone className="size-3 shrink-0" />
                                    <span className="truncate">
                                      {member?.telphone || "-"}
                                    </span>
                                  </p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))
              )}
            </section>
          </div>
        </main>
      </div>
      <Footer />
    </>
  );
}
