import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import { FiMapPin, FiNavigation } from "react-icons/fi";
import { useRef, useState } from "react";
import {
  ClickHandler,
  FitBounds,
  IconHome,
  MapView,
} from "@/features/tours/components/TourComponents/MapHandler";
import { EmptySimpleUse } from "@/components/EmptySimpleUse";
import { LucideSearch } from "lucide-react";

export default function RenderMap({
  formatListLocation,
  setCordsMapClick,
  defaultValues,
}) {
  const hasResults = formatListLocation?.length > 0;
  const joinText = (items, separator = ", ") =>
    items.filter(Boolean).join(separator);

  const oldPosition = defaultValues?.coordinates
    ? [defaultValues.coordinates.lng, defaultValues.coordinates.lat]
    : [];

  const [position, setPosition] = useState(oldPosition);
  const refLocations = useRef({});

  function handleClickList(val) {
    const { lat, lon, place_id } = val;
    setPosition([lon, lat]);
    const getRefActive = refLocations.current[place_id];
    if (getRefActive) getRefActive.openPopup();
  }

  function handleMapsClick(val) {
    const [lng, lat] = val;
    setPosition(val);
    setCordsMapClick({ lat, lng });
  }

  const fitBounds = formatListLocation?.map((el) => ({
    coordinates: [el?.lon, el?.lat],
  }));

  return (
    <div className="flex w-full max-w-full flex-col gap-3">
      <div className="flex items-start flex-wrap md:flex-nowrap gap-3">
        <div className="grid gap-3 w-full max-w-xs">
          {hasResults ? (
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="flex items-center justify-between border-b border-slate-100 px-4 py-2.5">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Hasil lokasi
                </p>
                <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-semibold text-emerald-700">
                  {formatListLocation.length}
                </span>
              </div>

              <ul className="max-h-52 divide-y divide-slate-100 overflow-y-auto">
                {formatListLocation.map((location, index) => {
                  const address = joinText([location.county, location.state]);
                  const detail = joinText(
                    [location.postcode, joinText([location.lat, location.lon])],
                    " · ",
                  );

                  return (
                    <li
                      key={location.place_id ?? `${location.name}-${index}`}
                      onClick={() => handleClickList(location)}
                      className="flex items-start gap-3 px-4 py-2.5 transition-colors cursor-pointer hover:bg-slate-50"
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-700">
                        <FiMapPin aria-hidden="true" size={16} />
                      </span>

                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold text-slate-800">
                          {location.name || "Lokasi tanpa nama"}
                        </p>
                        {address && (
                          <p className="truncate text-xs text-slate-500">
                            {address}
                          </p>
                        )}
                        {detail && (
                          <p className="mt-1 flex items-center gap-1.5 truncate text-[11px] text-slate-400">
                            <FiNavigation aria-hidden="true" size={11} />
                            <span className="truncate">{detail}</span>
                          </p>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          ) : (
            <EmptySimpleUse
              title={"Silahkan Cari Lokasi"}
              icon={<LucideSearch />}
              desc={
                defaultValues
                  ? "Silahkan Lakukan Pencarian Untuk Update Lokasi "
                  : "Cari Lokasi Anda Dan Sesuaikan Lokasi "
              }
            />
          )}
        </div>
        <div className="relative z-[1] h-[250px] w-full max-w-full overflow-hidden rounded-2xl border border-slate-200 shadow-sm">
          <MapContainer
            center={[-2.5489, 118.0149]}
            zoom={5}
            zoomControl={false}
            className="h-full w-full"
          >
            <TileLayer url="https://mt1.google.com/vt/lyrs=r&x={x}&y={y}&z={z}" />

            {position.length > 0 && (
              <Marker position={[position[1], position[0]]} icon={IconHome}>
                <Popup>Pastikan Lokasi Yang Dipilih Benar</Popup>
              </Marker>
            )}

            {position.length > 0 && (
              <MapView coordinates={position} viewRender={18} />
            )}

            {position.length > 0 && (
              <ClickHandler setPosition={handleMapsClick} />
            )}

            {hasResults && (
              <div>
                <FitBounds locations={fitBounds} />

                {formatListLocation?.map((el, idx) => (
                  <Marker
                    key={idx}
                    position={[el.lat, el.lon]}
                    ref={(e) => {
                      refLocations.current[el.place_id] = e;
                    }}
                  >
                    <Popup>{el.formatted}</Popup>
                  </Marker>
                ))}
              </div>
            )}
          </MapContainer>
        </div>
      </div>
    </div>
  );
}
