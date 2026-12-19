import { FaUserFriends } from "react-icons/fa";
import NumberIncDex from "../../../../utils/NumberIncDec";
import { BadgeSimpleUse } from "@/components/BadgeSimpleUse";
import { Calendar } from "lucide-react";
import { formatDateId } from "@/utils/convertDate";

export default function TotalsUsers({
  tour,
  totalParticipants,
  setQuantity,
  dateSelectId,
}) {
  const dateSelect = tour?.dateOptions;
  const getDate = dateSelect && dateSelect.find((s) => s._id === dateSelectId);
  const message =
    getDate && !tour.isPrivate
      ? `${formatDateId(getDate.date.from, true)}-${formatDateId(getDate.date.to, true)}`
      : "Ditentukan Lewat Whatsapp";

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-gray-50 p-6 rounded-2xl border border-gray-100">
      <div className="flex flex-wrap gap-2 items-center">
        <BadgeSimpleUse
          desc={"Keberangkatan"}
          variant={"ghost"}
          icon={<Calendar />}
        />

        <BadgeSimpleUse desc={message} variant={"default"} />
      </div>

      <div className="space-y-3">
        <label className="flex items-center space-x-2 text-gray-700 font-semibold">
          <FaUserFriends className="text-green-500" />
          <span>Jumlah Peserta: {totalParticipants}</span>
        </label>
        <div className="bg-white border border-gray-300 rounded-xl p-2 shadow-sm flex items-center justify-center ">
          <NumberIncDex
            numUser={totalParticipants}
            slot={tour.slot}
            setNumUser={setQuantity}
          />
        </div>
      </div>
    </div>
  );
}
