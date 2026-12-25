import { useParams } from "react-router-dom";
import { UseGetTripShared } from "./UseGetTripShared";
import {
  LucideBadgeMinus,
  LucideBus,
  LucideCalendar1,
  LucideCamera,
  LucideClock,
  LucideHotel,
  LucideImageUp,
  LucideMapPin,
  LucideMapPinOff,
  LucideUser,
  LucideUserLock,
} from "lucide-react";
import { formatDateId } from "@/utils/convertDate";
import Footer from "@/components/Footer/Footer";
import MapLocationTour from "@/components/Maps/MapLocationTour";
import NewLoading from "@/components/loading/NewLoading";
import TourGuides from "@/components/TourGuides";
import { EmptySimpleUse } from "@/components/EmptySimpleUse";
import Header from "@/components/Header";
import TourGuideHandleDistLocation from "@/components/TourGuideHandleDistLocation";
import { AccordionListTourLocations } from "@/components/AccordionListTourLocations";
import LabelHeader from "@/components/LabelHeader";
import { useState } from "react";
import RenderListQuickFastInfo from "@/features/TripMe/componentes/RenderListQuickFastInfo";
import RenderDocumentation from "@/features/TripMe/componentes/RenderDocumentation";
import UserInvite from "../Joins/compontents/UserInvite";
import { UseGetMe } from "@/features/auth/hooks/useAuth";
import { UseSaveTripShared } from "../Joins/UsePostSaveTrip";

export default function TripShared() {
  const { id } = useParams();

  const { data: UserIsExist } = UseGetMe();
  const { data: Trip, isPending, error } = UseGetTripShared({ id });
  const { mutate: SaveTrip } = UseSaveTripShared();

  const [isFullMap, setIsFullMap] = useState(null);

  if (isPending) return <NewLoading />;

  if (!Trip)
    return (
      <EmptySimpleUse
        title={"Tidak Ada Perjalanan Aktif"}
        desc={
          error?.response?.data?.message ||
          "Code Yang Kamu Masukan Salah , Silahkan Cek Lagi"
        }
        link={"/tours"}
        btnText={"Booking Tour"}
        icon={<LucideMapPinOff />}
      />
    );

  const { getTourTrip, inviteCode, userInvite } = Trip || {};

  const activeTrip = getTourTrip?.[0] || {};

  if (activeTrip?.checkDoc <= 0) {
    const { startLocation } = activeTrip || {};
    const { date, time } = startLocation || {};

    const getTime = Array.isArray(time) && time?.[0]?.time;

    return (
      <EmptySimpleUse
        title={"Status Perjalanan Belum Di Update Pemandu"}
        desc={`Pemandu Akan Mengupdate Status Pada Tanggal ${formatDateId(date?.from, true)} Jam ${getTime || "Jam Belum Diatur"}`}
        icon={<LucideBadgeMinus />}
        link={"/services"}
        btnText={"Hubungi Admin"}
      />
    );
  }

  const {
    name,
    maxGroupSize,
    slot,
    dataBoking,
    duration,
    imageCover,
    locations,
    documentation,
    startLocation,
    idBooking,
    _id: idTour,
  } = activeTrip || {};

  const { destination, hotel } = locations || [];
  const { trip, _id: idDoc } = documentation || {};
  const { date, description: descStart, time = [] } = startLocation || {};

  const getTime = (s) =>
    time.length > 0 && time.find((a) => a.label === s)?.time;

  const getFinalLoc = [...(destination || []), ...(hotel || [])];
  const getImgDocumentation = trip?.flatMap((el) => el.images);
  const {
    uploadAt,
    destination: idDestGroup,
    groupLocation,
    destinationLocation,
    statusHandle,
  } = trip?.[trip?.length - 1] || {};

  const getCoordsBus = [groupLocation || [], destinationLocation || []];
  const checkStatsDoc = statusHandle === "finished";

  const getDest = getFinalLoc?.find(
    (el) =>
      el.coordinates?.toString() === destinationLocation?.toString() &&
      !checkStatsDoc,
  );
  const { description } = getDest || {};

  const getGuide = destination
    ?.flatMap((el) => el.guideReady)
    ?.map((g) => ({
      ...g,
      isActiveHandle:
        g.destinationHandle.includes(idDestGroup) && !checkStatsDoc,
    }));

  const formatGuide = Object.values(
    getGuide?.reduce((acc, cur) => {
      if (!acc[cur._id]) acc[cur._id] = { value: null };

      acc[cur._id].value = cur;
      return acc;
    }, {}),
  );

  const formatFinalGuide = formatGuide?.map((el) => el.value);
  const getGuideHandle = formatFinalGuide?.filter((el) => el.isActiveHandle);

  function handleSaveTrip() {
    SaveTrip({ id: inviteCode });
  }

  return (
    <>
      <div className=" bg-white min-h-screen font-sans antialiased pb-20">
        <Header
          img={imageCover}
          nameTour={name}
          subval={
            description
              ? `Wisata Dituju ${description}`
              : "Menunggu Keberangkatan"
          }
          startLocName={descStart}
        />

        <main className="max-w-5xl mx-auto px-6 sm:px-8">
          <div className="grid gap-5 border-b pb-10 mt-20">
            <LabelHeader title={"Tour Aktif"} desc={"Perjalanan Anda"} />

            <div className="flex flex-wrap justify-between">
              <RenderListQuickFastInfo
                Icon={<LucideCalendar1 width={18} />}
                value={
                  date &&
                  `${formatDateId(date?.from, true)} ${getTime("startTime") || ""}`
                }
                title={"Keberangkatan Tour"}
              />
              <RenderListQuickFastInfo
                Icon={<LucideCalendar1 width={18} />}
                value={
                  date &&
                  `${formatDateId(date?.to, true)} ${getTime("endTime") || ""}`
                }
                title={"Selesai Tour"}
              />
              <RenderListQuickFastInfo
                Icon={<LucideImageUp width={18} />}
                value={
                  uploadAt ? formatDateId(uploadAt) : "Belum Di Update Pemandu"
                }
                title={"Dokumentasi Diupdate"}
              />
              <RenderListQuickFastInfo
                Icon={<LucideBus width={18} />}
                value={description || "Belum Di Tetapkan Pemandu"}
                title={"Lokasi Dituju"}
              />
            </div>
          </div>

          <div className="flex  flex-wrap justify-between  mt-15 border-b pb-10">
            <div>
              <LabelHeader title={"Perjalanan"} desc={"Lokasi Tujuan"} />

              <div className=" grid grid-cols-2 md:grid-cols-3 gap-10  ">
                <RenderListQuickFastInfo
                  Icon={<LucideClock width={18} />}
                  value={`${duration} Hari`}
                  title={"Durasi"}
                />
                <RenderListQuickFastInfo
                  Icon={<LucideUser width={18} />}
                  value={`${maxGroupSize - slot} / ${maxGroupSize}`}
                  title={"User Booking"}
                />

                <RenderListQuickFastInfo
                  Icon={<LucideUserLock width={18} />}
                  value={`${formatFinalGuide?.length} Orang`}
                  title={"Pemandu"}
                />

                <RenderListQuickFastInfo
                  Icon={<LucideCamera width={18} />}
                  value={`${getImgDocumentation?.length} Gambar`}
                  title={"Dokumentasi"}
                />

                <RenderListQuickFastInfo
                  Icon={<LucideMapPin width={18} />}
                  value={`${destination?.length} Lokasi`}
                  title={" Wisata"}
                />

                <RenderListQuickFastInfo
                  Icon={<LucideHotel width={18} />}
                  value={`${hotel?.length} Tempat`}
                  title={"Akomodasi"}
                />
              </div>
            </div>
            {getGuideHandle?.length > 0 && (
              <div>
                <TourGuideHandleDistLocation
                  guide={getGuideHandle}
                  noBadge={true}
                  privat={true}
                  locHandle={description}
                />
              </div>
            )}
          </div>

          <div>
            <UserInvite
              user={userInvite}
              userIsExist={!!UserIsExist}
              handleSaveTrip={handleSaveTrip}
            />
          </div>

          <div className="mt-18">
            <TourGuides guide={formatFinalGuide} privat={true} />
          </div>

          <div className="mt-18 hidden md:flex">
            <AccordionListTourLocations locations={getFinalLoc} />
          </div>

          {getImgDocumentation?.length > 0 && (
            <RenderDocumentation
              idInvite={inviteCode}
              idDocumentation={idDoc}
              getImgDocumentation={getImgDocumentation}
            />
          )}

          {trip?.length > 0 && (
            <div className="mt-10">
              <MapLocationTour
                tour={activeTrip}
                coordsBus={getCoordsBus}
                setIsFullMap={setIsFullMap}
                isFullMap={isFullMap}
                dateBusUpdateLast={uploadAt}
                lastDestGroup={idDestGroup}
                nameObjectiveLocation={description}
              />
            </div>
          )}
        </main>
      </div>

      <Footer />
    </>
  );
}
