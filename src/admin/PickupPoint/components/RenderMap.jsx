import {
  ClickHandler,
  IconBranch,
  IconDestination,
  IconHotel,

  imageIcon,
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
import RenderBranchTour from "./MapComponents/RenderBranchTour";
import MarkerClusterGroup from "react-leaflet-cluster";
import { toast } from "sonner";
import RenderUserPickupPoint from "./MapComponents/RenderUserPickupPoint";
import RenderUserSavePickup from "./MapComponents/RenderUserSavePickup";
import RenderUserPickupIsUpdate from "./MapComponents/RenderUserPickupIsUpdate";

export default function RenderMap({
  data,
  handleClickList,
  dataFull,
  handleSavePickupPointUser,
  handleUpdatePickupPointUser,
  handleDelete,
}) {
  const [position, setPosition] = useState(null);

  const [userSelected, setUserSelected] = useState([]);
  const [pickupPointUser, SetPickupPointUser] = useState([]);
  const [mapClick, setMapClick] = useState({});

  const [updatePointUserId, setUpdatePointUserId] = useState({});
  const [updateUserPickupId, setUpdateUserPickupId] = useState({});

  const [userPickupUpdate, setUserPickupUpdate] = useState([]);

  const refLocation = useRef({});
  const refListLocation = useRef({});

  const { mutate: GetRoadLine, data: LineRoad, reset } = UseGetLineRoad();

  const getCoords = data?.map((s) => ({
    bookedCount: s.maxGroupSize - s.slot,
    coords: s.startLocation.coordinates,
  }));

  const { booking, locations, branch } = dataFull || {};

  const { destination, hotel } = locations || {};
  const { coordinates: coordsBranch } = branch || {};

  const { coordinatesListLoc } = LineRoad || {};

  const getCordsAddressUser = booking
    ?.filter((z) => z.status === "confirmed")
    ?.map((s) => ({
      user: s.user,
      address: s.address,
      _id: s._id,
    }));

  const getCoordsUserPickup =
    userPickupUpdate?.length > 0
      ? userPickupUpdate
      : booking?.filter((x) => x?.pickupPointUser);

    

  const checkUserPickup =
    getCoordsUserPickup && getCoordsUserPickup?.length > 0;

  const formatData =
    checkUserPickup &&
    Object.values(
      getCoordsUserPickup?.reduce((acc, cur) => {
        const { pickupPointUser } = cur;
        const { lat, lng } = pickupPointUser.coordinates;
        const id = [lat, lng].join("");

        if (!acc[id]) acc[id] = { id, data: [] };
        acc[id].data.push({ ...cur, lat, lng });

        return acc;
      }, {}),
    ).map((s) => s.data);

  function handleClickUser(id) {
    const getData = getCordsAddressUser?.find((s) => s._id === id);

    const { address } = getData;
    const { coordinates } = address;
    const { lat, lng } = coordinates;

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

  function handleCheckedChange(idBooking) {
    const getData = booking.find((s) => s._id === idBooking);

    const { user, _id, quantity } = getData;

    const check = userSelected.some((s) => s._id === _id);
    if (check) setUserSelected((c) => c.filter((s) => s._id !== _id));
    else setUserSelected((s) => [...s, { user, _id, quantity }]);
  }

  function handleMapsClick([lng, lat]) {
    if (Object.keys(updateUserPickupId).length > 0) {
      const { lat: oldLat, lng: oldLng } = updateUserPickupId;
      const id = [oldLat, oldLng].join("");

      const formatUpdate = getCoordsUserPickup?.map((x) => {
        const { lat: oldLat, lng: oldLng } = x.pickupPointUser.coordinates;
        const getId = [oldLat, oldLng].join("");

        return {
          ...x,
          pickupPointUser:
            getId === id
              ? { ...x.pickupPointUser, coordinates: { lat, lng } }
              : x.pickupPointUser,
        };
      });

      setPosition([lng, lat]);
      setUserPickupUpdate(formatUpdate);
      setUpdateUserPickupId({ lat, lng });
      return;
    }

    if (Object.keys(updatePointUserId).length > 0) {
      const { lat: l, lng: n, index } = updatePointUserId;

      SetPickupPointUser((x) =>
        x.map((a, i) => (i === index ? { ...a, lat, lng } : a)),
      );
    } else if (userSelected.length === 0)
      return toast.error("Pastikan Anda Memilih User Terlebih Dahulu");

    if (userSelected.length > 0) {
      const idBooking = userSelected?.map((x) => x._id);
      setMapClick({
        userSelected,
        lat,
        lng,
        idBooking,
      });
    }
    setPosition([lng, lat]);
  }

  function handleSaveCheckBox() {
    if (updatePointUserId) setUpdatePointUserId({});

    if (Object.values(mapClick).length === 0)
      return toast.error("Silahkan Pilih Titik Penjemputan Dulu");

    setMapClick({});
    setUserSelected([]);
    SetPickupPointUser((s) => [...s, mapClick]);
  }

  function handlePostData(data) {
    handleSavePickupPointUser(data);
    SetPickupPointUser([]);
  }

  function handleSaveUpdate() {
    if (userPickupUpdate.length === 0)
      return toast.error("Gagal Mengupdate", {
        description: "Pastikan Anda Mengupdate Titik Penjemputan User Dulu",
      });

    handleUpdatePickupPointUser(userPickupUpdate);
    setUpdateUserPickupId({})
  }

  function handleDeleteData(idUserPickupPoint) {
    handleDelete(idUserPickupPoint);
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

          <ClickHandler setPosition={handleMapsClick} />

          {pickupPointUser?.length > 0 &&
            pickupPointUser?.map((x) => {
              const { lat, lng, userSelected } = x;

              return userSelected?.map((c, i) => (
                <Marker
                  icon={imageIcon(c.user.photo, i)}
                  key={i}
                  position={[lat, lng]}
                >
                  <Popup>
                    <span>
                      Penjemputan {c.user.name} Total Rombongan {c.quantity}{" "}
                      Orang
                    </span>
                  </Popup>
                </Marker>
              ));
            })}

          {checkUserPickup &&
            getCoordsUserPickup?.map((x, i) => {
              const { address, user } = x;
              const { coordinates, county, state, descriptionLocation } =
                address;
              const { lat, lng } = coordinates;
              const { photo, name } = user;

              return (
                <Marker
                  key={i}
                  icon={imageIcon(photo, i, "home")}
                  position={[lat, lng]}
                >
                  <Popup>
                    <span>
                      Alamat {name} {county} {state} {descriptionLocation}
                    </span>
                  </Popup>
                </Marker>
              );
            })}

          {checkUserPickup &&
            formatData?.map((a) => {
              return a?.map((x, i) => {
                const { user, quantity, lat, lng } = x;
                const { photo, name } = user;

                return (
                  <Marker
                    key={i}
                    icon={imageIcon(photo, i, "pickup")}
                    position={[lat, lng]}
                  >
                    <Popup>
                      <span>
                        Penjemputan {name} Total Rombongan {quantity} Orang
                      </span>
                    </Popup>
                  </Marker>
                );
              });
            })}

          {mapClick &&
            userSelected.length > 0 &&
            mapClick.userSelected?.map((x, i) => {
              return (
                <Marker
                  key={i}
                  icon={imageIcon(x.user.photo, i)}
                  position={[mapClick.lat, mapClick.lng]}
                >
                  <Popup>
                    <span>
                      Penjemputan {x.user.name} Total Rombongan {x.quantity}{" "}
                      Orang
                    </span>
                  </Popup>
                </Marker>
              );
            })}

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

          {coordsBranch && (
            <Marker
              icon={IconBranch}
              position={[coordsBranch.lat, coordsBranch.lng]}
            >
              <Popup>
                <span>
                  {branch.name}-{branch.county}
                </span>
              </Popup>
            </Marker>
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
            <MarkerClusterGroup
              spiderfyOnMaxZoom={true}
              showCoverageOnHover={false}
            >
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
            </MarkerClusterGroup>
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
                icon={imageIcon(photo, 0 , "home")}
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
          {getCordsAddressUser && getCordsAddressUser.length > 0 && (
            <RenderDetailUser
              detailUser={getCordsAddressUser}
              handleClickUser={handleClickUser}
              userSelected={userSelected}
              handleSaveCheckBox={handleSaveCheckBox}
              handleCheckedChange={handleCheckedChange}
              pickupPointUser={pickupPointUser}
            />
          )}
        </div>

        {branch && (
          <div className="absolute top-3 left-77 z-[999] flex w-72 flex-col gap-2 overflow-y-auto">
            <RenderBranchTour
              branch={branch}
              handleCLickMaps={handleCLickMaps}
            />
          </div>
        )}
        <div className="z-[9999]  max-w-full overflow-x-auto cursor-pointer absolute top-7  right-80  ">
          <div className="grid grid-cols-2 ">
            {Object.keys(updateUserPickupId).length > 0 && (
              <RenderUserPickupIsUpdate
                coords={updateUserPickupId}
                data={getCoordsUserPickup}
              />
            )}

            {checkUserPickup && (
              <RenderUserSavePickup
                setUpdateUserPickupId={setUpdateUserPickupId}
                dataUserPickup={formatData}
                handleCLickMaps={handleCLickMaps}
                handleUpdateData={handleSaveUpdate}
                handleDeleteData={handleDeleteData}
              />
            )}

            {pickupPointUser?.length > 0 && (
              <RenderUserPickupPoint
                handleSavePickupPointUser={handlePostData}
                userPickUpPoint={pickupPointUser}
                handleClickMaps={handleCLickMaps}
                handleEditUserPickupPoint={setUpdatePointUserId}
              />
            )}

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
