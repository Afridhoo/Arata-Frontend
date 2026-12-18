import { EmptySimpleUse } from "@/components/EmptySimpleUse";
import { UseGetTourPrivate } from "../hooks/useToursPrivate";
import { LucideUserX2 } from "lucide-react";
import NewLoading from "@/components/loading/NewLoading";
import Header from "@/components/Header";
import { useState } from "react";
import BookingTour from "../components/TourComponents/BookingTour";
import QuickFacts from "../components/TourComponents/QuickFacts";
import AboutTour from "../components/TourComponents/AboutTour";
import { useIsMobile } from "@/hooks/use-mobile";
import { CarouselPhotoDisplay } from "@/components/CarouselPhotoDisplay";
import ImgPreviewTour from "../components/TourComponents/ImgPreviewTour";
import MapLocationTour from "@/components/Maps/MapLocationTour";
import { AccordionListTourLocations } from "@/components/AccordionListTourLocations";
import Tesimonial from "@/components/HomeComponents/Tesimonial";
import AccordionUse from "@/components/AccordionUse";
import { DataAccordion } from "@/components/DataAccordion";
import { Footer } from "react-day-picker";

export default function TourPrivate() {
  const { data: tour, isPending } = UseGetTourPrivate();
  const [isFullMap, setIsFullMap] = useState(false);
  const checkMobile = useIsMobile();

  if (isPending) return <NewLoading />;

  if (Object.values(tour)?.length === 0)
    return (
      <EmptySimpleUse
        title={"Tidak Ada Tour Private"}
        desc={"Silahkan Chat Admin Untuk Memesan Tour Private"}
        link={"/services"}
        btnText={"Hubungi Admin"}
        icon={<LucideUserX2 />}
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
