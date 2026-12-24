import { useEffect, useState } from "react";
import {
  UseGetLocationMeReverseGeocoding,
  UseGetSearchLocationMe,
} from "@/features/profil/hooks/UseAddressUser";
import {
  Normalize,
  NormalizeReverse,
} from "@/features/profil/components/Address/NormalizeResultSearch";
import AddressForm from "@/features/profil/components/Address/AddressForm";
import { toast } from "sonner";
import { UseGetBranch, UsePostBranch } from "../hooks/UseBranch";
import TablesAdmin from "@/admin/GlobalComponents/TablesAdmin";
import { LucidePlus, LucideStore, LucideX } from "lucide-react";
import { DownloadExcel } from "@/utils/DownloadExcel";
import NewLoading from "@/components/loading/NewLoading";
import TableBookingAdmin from "@/admin/BookingAdmin/components/BookingAdmin/TableBookingAdmin";
import { Button } from "@/components/ui/button";

export default function Branch() {
  const { mutate: PostBranch, isPending: LoadPost } = UsePostBranch();
  const { data: DataBranch, isPending } = UseGetBranch();

  const [searchDebaunce, setSearchDebaunce] = useState("");
  const [{ lat, lng }, setCordsMapClick] = useState({ lat: "", lng: "" });
  const [search, setSearch] = useState("");

  const { data } = UseGetSearchLocationMe({ search: searchDebaunce });
  const { data: resultReverse } = UseGetLocationMeReverseGeocoding({
    lat,
    lng,
  });

  function resetForm() {
    setCordsMapClick({ lat: "", lng: "" });
    setSearchDebaunce("");
    setSearch("");
  }

  useEffect(() => {
    if (!search) return;
    const time = setTimeout(() => setSearchDebaunce({ search }), 2000);
    return () => clearTimeout(time);
  }, [search]);

  const [isActiveForm, setIsActiveForm] = useState(false);

  if (isPending || LoadPost) return <NewLoading />;

  const formatListLocation = data && Normalize(data);
  const formatLocationClick = resultReverse && NormalizeReverse(resultReverse);

  const tableHead = [
    "Nama Cabang",
    "Nomor Telphone",
    "Kode Pos",
    "Kabupaten/Kota",
    "Kecamatan",
    "Kelurahan/Desa",
    "Jumlah Tour",
  ];

  const filterVal = DataBranch?.map((el) => ({
    id: el._id,
    data: [
      el.name,
      el.telphone,
      el.postCode,
      el.county,
      el.district,
      el.neighbourhood,
      el.countTour,
    ],
  }));


  function onSubmit(data) {
    const getEmpty = Object.values(data);

    if (getEmpty.includes("") || getEmpty.includes(undefined))
      return toast.error("Silahkan Isi Semua Input", {
        description:
          "Jika Data Tidak Terisi Otomatis , Mohon Disi Manual Bagian Yang  Kosong",
      });
    const {
      postcode: postCode,
      county,
      descriptionLocation,
      district,
      neighbourhood,
      state,
      name,
      telphone,
      _id,
    } = data;

    const formatPost = {
      postCode,
      county,
      coordinates: { lat, lng },
      descriptionLocation,
      district,
      neighbourhood,
      state,
      name,
      telphone,
      _id,
    };

    PostBranch({ value: formatPost });
    setIsActiveForm(false);
    resetForm();
  }

  function handleDownloadExcel() {
    DownloadExcel({
      tableHead,
      filterVal,
      nameFile: "data-tours",
      nameWorkSheet: "tour",
    });
  }

  function handleSetValueEdit(id) {
    const getValue = DataBranch.find((s) => s._id === id);

    const {
      name,
      telphone,
      postCode,
      state,
      county,
      district,
      neighbourhood,
      descriptionLocation,
      coordinates,
      _id,
    } = getValue;

    setIsActiveForm({
      name,
      telphone,
      postcode: postCode,
      state,
      county,
      district,
      neighbourhood,
      descriptionLocation,
      coordinates,
      _id,
    });
  }

  function handleDelete(id) {}

  return (
    <div className="p-10 pt-5">
      <TablesAdmin
        headline={"Cabang"}
        Icon={LucideStore}
        handleDownloadExcel={handleDownloadExcel}
        children={
          <Button onClick={() => setIsActiveForm(true)} variant="default">
            Tambah Cabang <LucidePlus />
          </Button>
        }
      />
      <TableBookingAdmin
        valueTable={filterVal}
        handleEdit={handleSetValueEdit}
        deleteType={"tour"}
        tableHead={tableHead}
        handleDelete={handleDelete}
      />
      {isActiveForm && (
        <div
          className={`mx-auto max-w-full absolute z-[99] inset-0 justify-center flex  space-y-6 p-4 sm:p-6 lg:p-8   backdrop-blur-2xl`}
        >
          <div className="relative">
            <AddressForm
              onSubmit={onSubmit}
              defaultValuesData={isActiveForm}
              setSearch={setSearch}
              headerTitle={"Tambah Cabang Baru"}
              headerDesc={
                "Silahkan Lakukan Pencarian Dan Isi Form Untuk Penambahan Cabang Baru"
              }
              search={search}
              isBranch={true}
              setCordsMapClick={setCordsMapClick}
              formatListLocation={formatListLocation}
              formatLocatioClick={formatLocationClick}
            />
            <div className="absolute right-4 top-3">
              <Button onClick={() => setIsActiveForm(false)} variant="outline">
                Tutup Form
                <LucideX />
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
