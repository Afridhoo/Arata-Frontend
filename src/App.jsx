import { RouterProvider, createBrowserRouter } from "react-router-dom";
import Navbar from "./components/navbar/navbar";
import Home from "./pages/Home";
import SignUp from "./features/auth/pages/SignUp";

import LogIn from "./features/auth/pages/LogIn";
import BookingMe from "./features/booking/pages/BookingMe";
import BookingById from "./features/booking/pages/DetailBookingById";
import BookingProsess from "./features/booking/pages/BookingProsess";
import Payment from "./features/booking/components/Payment";
import Tours from "./features/tours/pages/Tours";
import Tour from "./features/tours/pages/Tour";

import SidebarProfil from "./features/profil/components/SidebarProfil";
import Profil from "./features/profil/pages/Profil";
import UpdateAccount from "./features/profil/pages/UpdateAccount";
import Notification from "./features/notification/pages/Notification";
import SidebarAdmin from "./admin/GlobalComponents/SidebarAdmin";
import DashboardAdmin from "./admin/GlobalComponents/DashboardAdmin";
import ToursAdmin from "./admin/ToursAdmin/pages/ToursAdmin";
import BookingAdmin from "./admin/BookingAdmin/pages/BookingAdmin";
import ReviewAdmin from "./admin/ReviewAdmin/pages/ReviewAdmin";
import NotFoundUrl from "./components/NotFoundUrl";

import SetDateTour from "./admin/DateTourAdmin/pages/SetDateTour";
import SidebarGuides from "./guides/GlobalComponents/SidebarGuides";
import DashboardGuide from "./guides/GlobalComponents/DashboardGuide";
import UpdateSkill from "./guides/UpdateSkillGuides/pages/UpdateSkill";
import UpdateTourStatus from "./guides/UpdateTourStatus/pages/UpdateTourStatus";
import AddNewGuide from "./admin/AddNewGuide/AddNewGuide";
import TripMe from "./features/TripMe/TripMe";
import MonitoringAllTrip from "./admin/MonitoringAllTrip/MonitoringAllTrip";
import HistoriesGuide from "./guides/historiesGuide/HistoriesGuide";

import Favorite from "./features/favorite/Favorite";
import TripDocumentation from "./features/TripMeHistory/TripDocumentation";
import TripMeId from "./features/TripMeHistory/TripMeId";
import Services from "./pages/Services";
import { Toaster } from "./components/ui/sonner";
import AddNewCategories from "./admin/AddNewCategories/AddNewCategories";
import DetailHistories from "./guides/historiesGuide/components/DetailHistories";
import TripShared from "./join/Trip/TripShared";

import JoinPage from "./join/Joins/JoinPage";
import HistoriesJoin from "./join/Histories/HistoriesJoin";
import AccpetUserJoined from "./features/accpetUserJoined/AccpetUserJoined";
import TourPrivate from "./features/tours/pages/TourPrivate";
import Address from "./features/profil/pages/Address";
import PickupPoint from "./admin/PickupPoint/pages/PickupPoint";
import Branch from "./admin/Branch/pages/Branch";
import PickupPointMe from "./features/pickupPoint/page/PickupPoint";

const router = createBrowserRouter([
  {
    path: "/",
    Component: Navbar,
    children: [
      { index: true, Component: Home },
      { path: "/tours", Component: Tours },
      { path: "/tour/:id", Component: Tour },
      { path: "/tourPrivate", Component: TourPrivate },
      { path: "/signup", Component: SignUp },
      { path: "/login", Component: LogIn },
      { path: "/booking", Component: BookingMe },
      { path: "/booking/:id", Component: BookingById },
      { path: "/ProsessCheckout", Component: BookingProsess },
      { path: "/payment", Component: Payment },
      { path: "/notification", Component: Notification },
      { path: "/sharedTrip", Component: JoinPage },
      { path: "/trip", Component: TripMe },
      { path: "/tripMe", Component: TripDocumentation },
      { path: "/tripMe/:id", Component: TripMeId },
      { path: "/tripShared/:id", Component: TripShared },
      { path: "/favorite", Component: Favorite },
      { path: "/services", Component: Services },
      { path: "/Documentation/:id", Component: DetailHistories },
      { path: "/Documentation/Shared/:id", Component: HistoriesJoin },
      { path: "/acceptUserJoined", Component: AccpetUserJoined },
      { path: "/pickupPointMe", Component: PickupPointMe },
    ],
  },
  {
    path: "/AccountMe",
    Component: SidebarProfil,
    children: [
      { index: true, Component: Profil },
      { path: "UpdateAccount", Component: UpdateAccount },
      { path: "Address", Component: Address },
    ],
  },
  {
    path: "/admin",
    Component: SidebarAdmin,
    children: [
      { index: true, Component: DashboardAdmin },
      { path: "tours", Component: ToursAdmin },
      { path: "booking", Component: BookingAdmin },
      { path: "review", Component: ReviewAdmin },
      { path: "setDateGuidesTour", Component: SetDateTour },
      { path: "addNewGuide", Component: AddNewGuide },
      { path: "monitoringAllTrip", Component: MonitoringAllTrip },
      { path: "addNewCategories", Component: AddNewCategories },
      { path: "pickupPoint", Component: PickupPoint },
      { path: "branch", Component: Branch },
    ],
  },
  {
    path: "/guide",
    Component: SidebarGuides,
    children: [
      // { index: true, Component: DashboardGuide },
      { path: "tambahSkill", Component: UpdateSkill },
      { path: "updateStatusTour", Component: UpdateTourStatus },
      { path: "historiesGuide", Component: HistoriesGuide },
    ],
  },
  {
    path: "*",
    Component: NotFoundUrl,
  },
]);

export default function App() {
  return (
    <>
      <Toaster richColors position="top-center" />
      <RouterProvider router={router} />
    </>
  );
}
