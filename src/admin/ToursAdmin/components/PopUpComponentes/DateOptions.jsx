import { DatePickerWithRange } from "@/components/DatePickerWithRange";
import { Button } from "@/components/ui/button";
import { LucidePlus } from "lucide-react";
import { useState } from "react";

export default function DateOptions({ oldDate = [], date, setDate }) {
  const getNum = oldDate.length > 0 ? oldDate.length : 1;
  const [countDate, setCountDate] = useState(getNum);

  function handleSetDate(dataDate) {
    const check = date?.some((s) => s._id === dataDate._id);

    const { _id, date: val } = dataDate;
    const { from, to } = val;

    if (check) {
      setDate((s) =>
        s.map((x) => (x._id === _id ? { ...x, date: { from, to } } : x)),
      );
    } else setDate((s) => [...s, dataDate]);
  }

  return (
    <div className="flex items-end gap-3 flex-wrap">
      <div className="flex items-center gap-2 flex-wrap">
        {Array.from({ length: countDate }).map((_, i) => (
          <DatePickerWithRange date={date} setDate={handleSetDate} _id={i} />
        ))}
      </div>
      <div>
        <Button onClick={() => setCountDate((s) => s + 1)} variant="secondary">
          <LucidePlus />
        </Button>
      </div>
    </div>
  );
}
