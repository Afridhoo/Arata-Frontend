import { useState } from "react";

import TableBookingAdmin from "../BookingAdmin/components/BookingAdmin/TableBookingAdmin";
import { formatDateId } from "../../utils/convertDate";
import TablesAdmin from "../GlobalComponents/TablesAdmin";
import { FiUsers } from "react-icons/fi";
import PopupUpdateRole from "./components/PopupUpdateRole";
import { useSearchParams } from "react-router-dom";
import { UseSearchUser, UseUpdateRoleUser } from "./UseAddNewGuide";
import { GetParamsAddNewGuide } from "@/features/tours/components/Params";
import PaginationSimpel from "@/components/PaginationSimpel";
import NewLoading from "@/components/loading/NewLoading";
import { DownloadExcel } from "@/utils/DownloadExcel";

export default function AddNewGuide() {
  const [pagination, setPagination] = useState(1);
  const [paramsFilter] = useSearchParams();

  const params = GetParamsAddNewGuide({ params: paramsFilter });

  const { data = [], isPending } = UseSearchUser({
    page: pagination,
    filter: params,
  });

  const { resultSearch: ResultSearch } = data;
  const { mutate: UpdateRole } = UseUpdateRoleUser();
  const [valueUser, setValueUser] = useState(null);

  if (isPending) return <NewLoading />;

  const tableHead = [
    "name",
    "email",
    "telphone",
    "role",
    "Booking Aktif",
    "status",
    "createAt",
  ];
  const filterVal = ResultSearch?.map((el) => ({
    id: el._id,
    data: [
      el.name,
      el.email,
      el.telphone,
      el.role,
      el.isActiveTrip ? "Berjalan" : "Tidak Booking",
      el.active ? "Aktif" : "Nonaktif",
      formatDateId(el.createAt, true),
    ],
  }));

  function handleEdit(idUser) {
    const getUser = ResultSearch?.find((el) => el._id === idUser);
    setValueUser(getUser);
  }

  function handleCancel() {
    setValueUser(null);
  }

  function handleSave(value) {
    UpdateRole({ value });
    handleCancel();
  }

  function handleDownloadExcel() {
    const name = params?.role ? `data-user-role${params.role}` : "dataAll-user";

    DownloadExcel({
      tableHead,
      filterVal,
      nameFile: name,
      nameWorkSheet: name,
    });
  }

  return (
    <div className="p-10 pt-5">
      {valueUser && (
        <PopupUpdateRole
          valueUser={valueUser}
          onCancel={handleCancel}
          onSave={handleSave}
        />
      )}

      <TablesAdmin
        headline={"Handle User"}
        Icon={FiUsers}
        params={params}
        handleDownloadExcel={handleDownloadExcel}
      />

      <TableBookingAdmin
        valueTable={filterVal}
        handleEdit={handleEdit}
        tableHead={tableHead}
        noDisplayDelete={true}
      />

      {ResultSearch.length > 0 && (
        <PaginationSimpel
          pagination={pagination}
          setPagination={setPagination}
          lengthData={ResultSearch?.length}
          route={"admin/addNewGuide"}
        />
      )}
    </div>
  );
}
