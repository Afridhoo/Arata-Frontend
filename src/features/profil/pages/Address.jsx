import AddressForm from "../components/Address/AddressForm";
import { useEffect, useState } from "react";
import {
  UseDeleteAddressMe,
  UseGetAddressMe,
  UseGetLocationMeReverseGeocoding,
  UseGetSearchLocationMe,
  UsePostAddressMe,
} from "../hooks/UseAddressUser";
import {
  Normalize,
  NormalizeReverse,
} from "../components/Address/NormalizeResultSearch";
import { toast } from "sonner";
import NewLoading from "@/components/loading/NewLoading";
import CardAddress from "../components/Address/CardAddress";
import { Button } from "@/components/ui/button";
import { LucideX } from "lucide-react";

export default function Address() {
  const [searchDebaunce, setSearchDebaunce] = useState("");
  const [{ lat, lng }, setCordsMapClick] = useState({ lat: "", lng: "" });

  const { mutate, isPending } = UsePostAddressMe();
  const { mutate: DeleteAddress, isPending: LoadDelete } = UseDeleteAddressMe();
  const { data: AddressMe, isPending: LoadGet } = UseGetAddressMe();

  const { data } = UseGetSearchLocationMe({ search: searchDebaunce });
  const { data: resultReverse } = UseGetLocationMeReverseGeocoding({
    lat,
    lng,
  });

  const [search, setSearch] = useState("");
  const [typeLocation, setTypeLocation] = useState("rumah");
  const [isOpenForm, setIsOpenForm] = useState(false);

  useEffect(() => {
    if (!search) return;
    const time = setTimeout(() => setSearchDebaunce({ search }), 2000);
    return () => clearTimeout(time);
  }, [search]);

  if (isPending || LoadDelete || LoadGet) return <NewLoading />;

  function resetForm() {
    setCordsMapClick({ lat: "", lng: "" });
    setSearchDebaunce("");
    setSearch("");
  }

  function handleSubmit(val) {
    const getEmpty = Object.values(val);

    if (getEmpty.includes(""))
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
      _id,
    } = val;

    const formatPost = {
      postCode,
      county,
      coordinates: lat ? { lat, lng } : isOpenForm.coordinates,
      descriptionLocation,
      district,
      neighbourhood,
      state,
      typeLocation,
      _id,
    };

    mutate({ data: formatPost });
    
    setIsOpenForm(false);
    resetForm();
  }

  const formatListLocation = data && Normalize(data);
  const formatLocationClick = resultReverse && NormalizeReverse(resultReverse);

  function handleEdit(val) {
    setIsOpenForm({ ...val, postcode: val.postCode });
    resetForm();
  }

  function handleDeleteAddress(id) {
    DeleteAddress({ id });
    setIsOpenForm(false);
    resetForm();
  }
const enumLocation = ["rumah", "kantor"];
  return (
    <div className="mx-auto max-w-5xl space-y-6 p-4 sm:p-6 lg:p-8">
      <div>
        {!isOpenForm && (
          <CardAddress
            setIsOpenForm={setIsOpenForm}
            listAddress={AddressMe}
            handleEdit={handleEdit}
            handleDelete={handleDeleteAddress}
          />
        )}
      </div>

      <div className="flex flex-wrap justify-center items-start gap-10 relative">
        {isOpenForm && (
          <div>
            <AddressForm
              onSubmit={handleSubmit}
              setSearch={setSearch}
              typeLocation={typeLocation}
              setTypeLocation={setTypeLocation}
              enumLocation={enumLocation}
              search={search}
              defaultValuesData={isOpenForm}
              setCordsMapClick={setCordsMapClick}
              formatListLocation={formatListLocation}
              formatLocatioClick={formatLocationClick}
            />
            <div className="absolute right-4 top-3">
              <Button onClick={() => setIsOpenForm(false)} variant="outline">
                Tutup Form
                <LucideX />
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
