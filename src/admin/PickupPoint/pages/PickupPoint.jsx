import { useState } from "react";
import RenderMap from "../components/RenderMap";
import {
  UseGetPickupPoint,
  UseGetUserBooking,
  UsePostUserPickupPoint,
} from "../hooks/UsePickupPoint";
import { toast } from "sonner";

export default function PickupPoint() {
  const [idSelected, setIdSelected] = useState("");

  const { data, isPending } = UseGetPickupPoint();
  const { mutate: PostPickupPoint } = UsePostUserPickupPoint();

  const { data: DataFull } = UseGetUserBooking({ idTour: idSelected });
  const idTour = DataFull?._id;

  function handleClickList(id) {
    setIdSelected(id);
  }

  function handleSavePickupPointUser(data) {
    const getFlat = data?.flatMap((s) => s.userSelected);

    if (!idTour) return toast.error("Id Tidak Tersedia Silahkan Refresh");

    const getIdBooking = getFlat?.map((x) => x._id);
    const getIdUser = getFlat?.map((x) => x.user._id);

    PostPickupPoint({ data: { data, getIdBooking, getIdUser, idTour } });
  }

  function handleSaveUpdate(data) {
    const flat = data.flatMap((x) => x.pickupPointUser);

    const getPickupPointUserId = flat?.map((x) => x._id);
    const getIdBooking = data?.map((x) => x._id);
    const getIdUser = data?.map((x) => x.user._id);

    PostPickupPoint({
      data: {
        data: flat,
        getIdBooking,
        getIdUser,
        idTour,
        getPickupPointUserId,
      },
    });
  }

  return (
    <div>
      <div>
        <RenderMap
          data={data}
          handleClickList={handleClickList}
          dataFull={DataFull}
          handleSavePickupPointUser={handleSavePickupPointUser}
          handleUpdatePickupPointUser={handleSaveUpdate}
        />
      </div>
    </div>
  );
}
