import { useParams } from "react-router-dom";
import { UseGetOneTourById } from "../hooks/useTours";
import {  useState } from "react";
import Header from "../../../components/Header";
import QuickFacts from "../components/TourComponents/QuickFacts";
import AboutTour from "../components/TourComponents/AboutTour";
import ImgPreviewTour from "../components/TourComponents/ImgPreviewTour";
import BookingTour from "../components/TourComponents/BookingTour";
import Footer from "@/components/Footer/Footer";
import AccordionUse from "@/components/AccordionUse";
import { DataAccordion } from "@/components/DataAccordion";
import MapLocationTour from "@/components/Maps/MapLocationTour";
import NewLoading from "@/components/loading/NewLoading";
import { EmptySimpleUse } from "@/components/EmptySimpleUse";
import { LucideCircleSlashed } from "lucide-react";
import { AccordionListTourLocations } from "@/components/AccordionListTourLocations";
import Tesimonial from "@/components/HomeComponents/Tesimonial";
import { useIsMobile } from "@/hooks/use-mobile";

import { CarouselPhotoDisplay } from "@/components/CarouselPhotoDisplay";

export default function Tour() {
  const { id } = useParams();

  const { data: tour, isPending, error } = UseGetOneTourById({ idTour: id });

  const [isFullMap, setIsFullMap] = useState(null);
  const checkMobile = useIsMobile();

  if (isPending) return <NewLoading />;

  if (error?.response?.data?.message === "TourPrivate")
    return (
      <EmptySimpleUse
        title={"Tour ini Private , "}
        desc={"Silahkan Akses Di Halaman Tour Private"}
        btnText={"Ke Halaman Private"}
        link={"/tourPrivate"}
        icon={<LucideCircleSlashed size={20} />}
      />
    );

  const {
    Review,
    soldOut,
    locations,
    imageCover,
    name,
    startLocation,
    duration,
  } = tour || {};

  if (soldOut)
    return (
      <EmptySimpleUse
        title={"Tour Ini Sudah SOlD OUT"}
        desc={"Silahkan Pilh Tour Lain Dulu yaa"}
        btnText={"Pilih Tour Lain"}
        link={"/tours"}
        icon={<LucideCircleSlashed size={20} />}
      />
    );

  const { destination, hotel } = locations || {};
  const { date, description } = startLocation || {};

  const concatVal = [...destination, ...hotel];
  const getImg = (val) => val.map((el) => el.image);

  return (
    <div className="bg-white min-h-screen font-sans antialiased">
      <article>
        <Header
          img={imageCover}
          nameTour={name}
          startLocName={description}
          subval={`${duration} Hari Perjalanan`}
        />

        {!isFullMap && <BookingTour tour={tour} />}

        <main className="max-w-5xl mx-auto px-6 ">
          <QuickFacts tour={tour} />

          <AboutTour tour={tour} />

          {checkMobile ? (
            <div className="grid gap-10 mb-10">
              <CarouselPhotoDisplay
                img={getImg(destination)}
                title={"Wisata"}
              />
              <CarouselPhotoDisplay img={getImg(hotel)} title={"Akomodasi"} />
            </div>
          ) : (
            <>
              <ImgPreviewTour tour={getImg(destination)} title="Wisata" />
              <ImgPreviewTour tour={getImg(hotel)} title="Akomodasi" />
            </>
          )}

          {/* 6. Itinerary / Map */}
          <MapLocationTour
            tour={tour}
            setIsFullMap={setIsFullMap}
            isFullMap={isFullMap}
            noRenderLine={true}
          />

          {date && <AccordionListTourLocations locations={concatVal} />}

          {Review && Review?.length > 0 && <Tesimonial TESTIMONIALS={Review} />}

          <AccordionUse data={DataAccordion} fullSize={true} />
        </main>

        <div className="mb-10">
          <Footer />
        </div>
      </article>
    </div>
  );
}
