import {
  IconDestination,
  IconHotel,
  IconUserLocation,
  MapView,
  MarkerCords,
  numberIcon,
} from "@/features/tours/components/TourComponents/MapHandler";
import {
  MapContainer,
  Marker,
  Polyline,
  Popup,
  TileLayer,
} from "react-leaflet";
import RenderListTour from "./MapComponents/RenderListTour";
import AvatarSimpleUse from "@/components/AvatarSimpleUse";
import { LucideCamera, LucideHotel, LucidePhone } from "lucide-react";
import RenderDetailUser from "./MapComponents/RenderDetailUser";
import { useRef, useState } from "react";
import { formatMarkerCoords } from "@/components/Maps/FormatMarker";
import { DrawerSimpelUse } from "@/components/DrawerSimpelUse";
import { UseGetLineRoad } from "@/admin/MonitoringAllTrip/UseGetTrip";

export default function RenderMap({ data, handleClickList, dataFull }) {
  const { mutate: GetRoadLine, data: LineRoad, reset } = UseGetLineRoad();

  const [position, setPosition] = useState(null);

  const refLocation = useRef({});
  const refListLocation = useRef({});

  const getCoords = data?.map((s) => ({
    bookedCount: s.maxGroupSize - s.slot,
    coords: s.startLocation.coordinates,
  }));

  const { booking, locations } = dataFull || {};
  const { destination, hotel } = locations || {};

  const { coordinatesListLoc } = LineRoad || {};

  const getCordsAddressUser = booking?.map((s) => ({
    user: s.user,
    address: s.address,
    _id: s._id,
  }));

  function handleClickUser(id) {
    const getData = getCordsAddressUser?.find((s) => s._id === id);

    const { address } = getData;
    const { coordinates } = address;
    const { lat, lng } = coordinates;

    const formatGetRoadLine = [[lng, lat], destination?.[0]?.coordinates];
    GetRoadLine({ coordinates: formatGetRoadLine });

    const getCurrent = refLocation.current[id];
    if (getCurrent) getCurrent.openPopup();

    setPosition([lng, lat]);
  }

  function handleCLickMaps(coordsArr) {
    setPosition(coordsArr);
  }

  function handleListLocationClick(coordsArr, id) {
    const getListRef = refListLocation.current[id];
    if (getListRef) getListRef.openPopup();

    setPosition(coordsArr);
  }

  return (
    <div
      className={`overflow-hidden h-130 md:w-full  md:h-full relative z-[1]  rounded-xl border-gray-200
    `}
    >
      <div
        className={`w-full h-[650px] border border-emerald-100 rounded-2xl overflow-hidden shadow-2xl bg-slate-50 `}
      >
        <MapContainer
          style={{ height: "100%", width: "100%" }}
          center={[-2.5489, 118.0149]}
          zoom={5}
          zoomControl={false}
        >
          <TileLayer url="https://mt1.google.com/vt/lyrs=r&x={x}&y={y}&z={z}" />

          {position && <MapView coordinates={position} />}

          {coordinatesListLoc && (
            <Polyline
              positions={coordinatesListLoc.line}
              key={JSON.stringify(coordinatesListLoc.line)}
              color="#3b82f6"
              weight={4}
              opacity={0.8}
              dashArray="8, 8"
            />
          )}

          {getCoords?.length > 0 &&
            getCoords?.map((s, i) => {
              const { bookedCount, coords } = s;

              return (
                <Marker
                  position={[coords[1], coords[0]]}
                  icon={numberIcon(bookedCount)}
                >
                  <Popup>Total Booking {bookedCount}</Popup>
                </Marker>
              );
            })}

          {destination && hotel && (
            <>
              <MarkerCords
                value={formatMarkerCoords(destination)}
                ref={refListLocation}
                icon={IconDestination}
                handleCLickMaps={handleCLickMaps}
              />
              <MarkerCords
                value={formatMarkerCoords(hotel)}
                ref={refListLocation}
                icon={IconHotel}
                handleCLickMaps={handleCLickMaps}
              />
            </>
          )}

          {getCordsAddressUser?.map((s, i) => {
            const { address, user, _id } = s;
            const { coordinates, county, district, postCode, state } =
              address || {};
            const { name, photo, telphone } = user || {};

            return (
              <Marker
                key={s._id ?? i}
                position={[coordinates.lat, coordinates.lng]}
                icon={IconUserLocation}
                ref={(e) => {
                  refLocation.current[_id] = e;
                }}
              >
                <Popup>
                  <div className="flex w-56 items-start gap-3">
                    <div className="shrink-0">
                      <AvatarSimpleUse photo={photo} noBage={true} />
                    </div>

                    <div className="flex min-w-0 flex-1 flex-col gap-1">
                      <span className="truncate text-sm font-semibold text-gray-800">
                        {name}
                      </span>
                      <span className="text-xs text-gray-600 flex items-start gap-1">
                        <LucidePhone size={13} /> {telphone}
                      </span>
                      <span className="text-xs text-gray-500">
                        {[district, county, state, postCode]
                          .filter(Boolean)
                          .join(", ")}
                      </span>
                    </div>
                  </div>
                </Popup>
              </Marker>
            );
          })}
        </MapContainer>

        <div className="absolute top-3 right-3 z-[999] flex w-72 max-h-[calc(100%-1.5rem)] flex-col gap-2 overflow-y-auto">
          <RenderListTour handleClickList={handleClickList} dataTour={data} />
        </div>

        <div className="absolute top-3 left-3 z-[999] flex w-72 max-h-[calc(100%-1.5rem)] flex-col gap-2 overflow-y-auto">
          <RenderDetailUser
            detailUser={getCordsAddressUser}
            handleClickUser={handleClickUser}
          />
        </div>

        <div className="z-[9999]  max-w-full overflow-x-auto cursor-pointer absolute top-7  right-80  ">
          <div className="flex gap-1">
            {destination && (
              <DrawerSimpelUse
                setValue={handleListLocationClick}
                icon={<LucideCamera />}
                noPt={true}
                RenderValue={destination}
                title={"List Lokasi Wisata"}
                description={"Perjalanan Yang Akan Di Ikuti Oleh Rombongan"}
                buttonText={"Lihat Wisata"}
                isActiveCoordinates={position}
              />
            )}
            {hotel && (
              <DrawerSimpelUse
                setValue={handleListLocationClick}
                icon={<LucideHotel />}
                noPt={true}
                RenderValue={hotel}
                title={"List Penginapan"}
                description={"Tempat Istirahat Rombongan Selama Tour Berjalan"}
                buttonText={"Lihat Akomodasi"}
                isActiveCoordinates={position}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
