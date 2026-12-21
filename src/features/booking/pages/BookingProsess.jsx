import { useLocation, useNavigate } from "react-router-dom";
import { formatCurrencyId } from "../../../utils/convertCurrency";

import { useEffect, useState } from "react";

import { UseInsertBooking } from "../hooks/useBooking";
import Header from "../components/BookingProsessComponents/Header";
import Rating from "../components/BookingProsessComponents/Rating";
import QuickFacts from "../components/BookingProsessComponents/QuickFacts";
import TotalsUsers from "../components/BookingProsessComponents/TotalsUsers";
import PaymentOptions from "../components/BookingProsessComponents/PaymentOptions";
import ChcekoutHandle from "../components/BookingProsessComponents/ChcekoutHandle";
import NewLoading from "@/components/loading/NewLoading";
import { UseGetAddressMe } from "@/features/profil/hooks/UseAddressUser";
import { Separator } from "@/components/ui/separator";
import ListAddres from "../components/BookingProsessComponents/ListAddres";
import { toast } from "sonner";

export default function BookingProsess() {
  const location = useLocation();
  const { mutate: insertBooking, isSuccess, isPending } = UseInsertBooking();
  const { data: AddressMe, isPending: LoadGet } = UseGetAddressMe();

  const { tour, numUser, dateIdSelected: dateSelect } = location.state;
  const { price: priceTour, name, _id } = tour;

  const [quantity, setQuantity] = useState(numUser);
  const [locationSelected, setLocationSelected] = useState("");
  const [pay, setPay] = useState(null);
  const navigate = useNavigate();

  const totalPrice = formatCurrencyId(priceTour * quantity);
  const payment = ["Qris"];

  const value = {
    quantity: quantity,
    payment: pay,
    locationSelected,
    dateSelected: dateSelect,
  };

  useEffect(() => {
    if (!isSuccess) return;

    if (isSuccess)
      navigate("/payment", {
        state: { value, tours: name },
        replace: true,
      });
  }, [[isSuccess]]);

  if (isPending) return <NewLoading />;

  function handleCheckout() {
    if (!locationSelected)
      return toast.error("Wajib Memilih Lokasi", {
        description:
          "Lokasi Berguna Agar Mempermudah Pemandu / Tour Guide Menemukan Lokasi Anda",
      });

    insertBooking({ value, tourId: _id });
  }

  return (
    <div className="bg-gray-50 min-h-screen py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100">
        <Header tour={tour} />

        <div className="p-8 sm:p-10 space-y-8">
          <Rating tour={tour} />
          <Separator />

          <QuickFacts tour={tour} />
          <Separator />

          <ListAddres
            address={AddressMe}
            setLocationSelected={setLocationSelected}
          />
          <Separator />

          <TotalsUsers
            tour={tour}
            setQuantity={setQuantity}
            dateSelectId={dateSelect}
            totalParticipants={quantity}
          />
          <PaymentOptions
            price={priceTour}
            totalPrice={totalPrice}
            setPay={setPay}
            payment={payment}
            pay={pay}
          />
          <ChcekoutHandle handleCheckout={handleCheckout} pay={pay} />
        </div>
      </div>
    </div>
  );
}
