import { useState } from "react";
import RenderMap from "../components/RenderMap";
import { UseGetPickupPoint, UseGetUserBooking } from "../hooks/UsePickupPoint";

export default function PickupPoint() {
  const [idSelected, setIdSelected] = useState("");

  const { data, isPending } = UseGetPickupPoint();
  const { data: DataFull } = UseGetUserBooking({ idTour: idSelected });


 

  function handleClickList(id) {
    setIdSelected(id);
  }

  return (
    <div>
      <div>
        <RenderMap
          data={data}
          handleClickList={handleClickList}
          dataFull={DataFull}
        />
      </div>
    </div>
  );
}
