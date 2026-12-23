import { useState } from "react";
import TableBookingAdmin from "../../BookingAdmin/components/BookingAdmin/TableBookingAdmin";
import TablesAdmin from "../../GlobalComponents/TablesAdmin";
import { statsTour } from "../components/StatsTour";
import { UseGetTours } from "../../../features/tours/hooks/useTours";

import PopupUpdateTours from "../components/PopupUpdateTours";
import {
  UseDeleteTour,
  UseGetUpdateTour,
  UseInsertTour,
} from "../hooks/useTourAdmin";
import PopupPostTour from "../components/PopUpComponentes/PopupPostTour";

import { formatCurrencyId } from "../../../utils/convertCurrency";
import { FiMapPin } from "react-icons/fi";
import NewLoading from "@/components/loading/NewLoading";

import PaginationSimpel from "@/components/PaginationSimpel";
import { useSearchParams } from "react-router-dom";
import { GetParams } from "@/features/tours/components/Params";
import { DownloadExcel } from "@/utils/DownloadExcel";

export default function ToursAdmin() {
  const [page, setPage] = useState(1);
  const [paramsFilter] = useSearchParams();
  const params = GetParams(paramsFilter);

  const { data: DataTourAndCategories, isPending: LoadTour } = UseGetTours({
    page,
    filter: params,
  });
  const { mutate: UpdateTour, isPending: pendingUpdate } = UseGetUpdateTour();
  const { mutate: insertTour, isPending } = UseInsertTour();
  const { mutate: DeleteTour, isPending: pendingDelete } = UseDeleteTour();
  const getStatsTour = statsTour();

  const [isActivePost, setIsActivePost] = useState(null);
  const [valueEdit, setValueEdit] = useState(null);

  const {
    tour: Tour = [],
    categories = [],
    branch = [],
  } = DataTourAndCategories || {};

  if (isPending || LoadTour || pendingUpdate || pendingDelete)
    return <NewLoading />;

  function handleSetValueEdit(id) {
    const getValueEdit = Tour?.find((el) => el._id === id);

    setValueEdit(getValueEdit);
  }

  function onSucsessEdit(value, id) {
    UpdateTour({ id, value });
    setValueEdit(null);
  }

  function onCancel() {
    setValueEdit(null);
    setIsActivePost(null);
  }

  function onSucsessPost(value) {
    insertTour({ value });
    setIsActivePost(null);
  }
  function handleIsActivePost() {
    setIsActivePost(true);
  }

  function handleDelete(idTour) {
    DeleteTour({ idDelete: idTour });
  }

  const filterVal = Tour?.map((el) => ({
    id: el._id,
    data: [
      el.name,
      formatCurrencyId(el.price),
      el.maxGroupSize,
      el.slot,
      `${el.locations.destination.length} Lokasi`,
      `${el.maxGroupSize - el.slot || 0} Users`,
      `${el.isActiveTripTour ? "Aktif" : "Tidak Aktif"}`,
    ],
  }));

  const tableHead = [
    "name",
    "price",
    "maxGroup",
    "slot",
    "Destination",
    "UserBooking",
    "Berjalan",
  ];

  function handleDownloadExcel() {
    DownloadExcel({
      tableHead,
      filterVal,
      nameFile: "data-tours",
      nameWorkSheet: "tour",
    });
  }

  return (
    <div className="p-10 pt-5">
      {isActivePost && (
        <PopupPostTour
          onCancel={onCancel}
          onSucsess={onSucsessPost}
          categories={categories}
          branch={branch}
        />
      )}

      {valueEdit && (
        <PopupUpdateTours
          branch={branch}
          value={valueEdit}
          onCancel={onCancel}
          onSucsess={onSucsessEdit}
          categories={categories}
        />
      )}

      <TablesAdmin
        stats={getStatsTour}
        headline={"Tours"}
        setIsActivePost={handleIsActivePost}
        Icon={FiMapPin}
        role={"Admin"}
        handleDownloadExcel={handleDownloadExcel}
        params={params}
        categories={categories}
      />

      <TableBookingAdmin
        valueTable={filterVal}
        handleEdit={handleSetValueEdit}
        deleteType={"tour"}
        tableHead={tableHead}
        handleDelete={handleDelete}
      />

      <div>
        <PaginationSimpel
          pagination={page}
          setPagination={setPage}
          lengthData={Tour?.length}
        />
      </div>
    </div>
  );
}
