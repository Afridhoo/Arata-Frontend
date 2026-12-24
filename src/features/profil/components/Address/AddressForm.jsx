import { useForm } from "react-hook-form";
import InputUseForm from "../../../../components/InputUseForm";
import { FiSave, FiSearch } from "react-icons/fi";
import ButtonCta from "../../../../components/ButtonCta";
import {
  Building2,
  Hash,
  Home,
  Landmark,
  LucideMap,
  MapPin,
  MapPinPenIcon,
  Phone,
} from "lucide-react";
import RenderMap from "./Map/RenderMap";
import { Input } from "@/components/ui/input";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";

export default function AddressForm({
  onSubmit,
  setSearch,
  search,
  setCordsMapClick,
  formatListLocation,
  formatLocatioClick,
  setTypeLocation,
  typeLocation,
  defaultValuesData,
  enumLocation,
  isBranch,
  headerTitle,
  headerDesc,
}) {
  const {
    register: registerInfo,
    handleSubmit: handleSubmitInfo,
    setValues,
  } = useForm({
    defaultValues: defaultValuesData,
  });

  console.log(defaultValuesData);

  useEffect(() => {
    if (!formatLocatioClick) return;

    setValues({
      postcode: formatLocatioClick.postcode ?? "",
      state: formatLocatioClick.state ?? "",
      county: formatLocatioClick.county ?? "",
      district: formatLocatioClick.district ?? "",
      neighbourhood: formatLocatioClick.neighbourhood ?? "",
      descriptionLocation: "",

      ...(isBranch && {
        name: defaultValuesData.name,
        telphone: defaultValuesData.telphone,
      }),
    });
  }, [formatLocatioClick, setValues]);

  return (
    <div className=" bg-white shadow-sm rounded-2xl w-[800px]">
      <div className="flex items-center gap-3  px-5 py-3 border-b border-gray-300">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-neutral-200 bg-neutral-50 text-neutral-700">
          <MapPinPenIcon className="text-base" size={20} />
        </span>
        <div>
          <h2 className="text-sm font-bold text-neutral-900">
            {headerTitle || "Lokasi Anda"}
          </h2>
          <p className="text-xs text-neutral-400">
            {headerDesc || "Silahkan Masukan Lokasi Anda"}
          </p>
        </div>
      </div>
      <form
        onSubmit={handleSubmitInfo(onSubmit)}
        className="space-y-5 p-6 sm:p-7  overflow-y-auto max-h-[600px]"
      >
        <div className="grid gap-5">
          {isBranch && (
            <div className="flex items-center gap-3 mt-5">
              <InputUseForm
                label={"Nama Cabang"}
                Icon={LucideMap}
                placeholder={"Nama Cabang Harus Unik Contoh : Jakarta-Arata-1"}
                type={"text"}
                {...registerInfo("name")}
                noActivefooterLabel={true}
              />

              <InputUseForm
                label={"Nomor Telphone Cabang"}
                Icon={Phone}
                placeholder={"Contoh : 0800-1123-2234"}
                type={"text"}
                {...registerInfo("telphone")}
                noActivefooterLabel={true}
              />
            </div>
          )}

          <div>
            <InputUseForm
              label={"Kode Pos"}
              Icon={Hash}
              className={"w-full"}
              placeholder={"Contoh : 30265"}
              type={"text"}
              noActivefooterLabel={true}
              {...registerInfo("postcode")}
            />
            <div className="flex items-center gap-3 mt-5">
              <InputUseForm
                label={"Provinsi"}
                Icon={LucideMap}
                placeholder={"Contoh : Sumatera Selatan"}
                type={"text"}
                {...registerInfo("state")}
                noActivefooterLabel={true}
              />

              <InputUseForm
                label={"Kabupaten/Kota"}
                Icon={Building2}
                placeholder={"Contoh : Palembang"}
                type={"text"}
                {...registerInfo("county")}
                noActivefooterLabel={true}
              />
            </div>

            <div className="flex items-center gap-3 mt-5">
              <InputUseForm
                label={"Kecamatan"}
                noActivefooterLabel={true}
                Icon={Landmark}
                placeholder={"Contoh : Seberang Ulu II"}
                type={"text"}
                {...registerInfo("district")}
              />

              <InputUseForm
                label={"Kelurahan/Desa"}
                Icon={Home}
                noActivefooterLabel={true}
                placeholder={"Contoh : Sentosa"}
                type={"text"}
                {...registerInfo("neighbourhood")}
              />
            </div>

            <InputUseForm
              label={"Deskripsi Lokasi"}
              Icon={MapPin}
              noActivefooterLabel={true}
              classNameIpt={"h-20"}
              className={"w-full pt-4"}
              placeholder={"Contoh : Komplek A No 5"}
              type={"text"}
              {...registerInfo("descriptionLocation")}
            />
          </div>

          <div className="grid gap-4 mt-10">
            <div className="relative">
              <FiSearch
                aria-hidden="true"
                size={16}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <Input
                type="text"
                placeholder="Cari Lokasi"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="h-11 rounded-xl border-slate-200 bg-white pl-10 shadow-sm"
              />
            </div>
            <div className="relative z-[1] w-full max-w-full">
              <RenderMap
                setCordsMapClick={setCordsMapClick}
                defaultValues={defaultValuesData}
                formatListLocation={formatListLocation}
              />
            </div>
          </div>
        </div>
        <div className="flex justify-between border-t border-neutral-100 pt-20">
          {enumLocation && (
            <div className="flex items-center gap-3 ">
              <span className="text-sm font-semibold text-gray-500">
                Tipe Lokasi
              </span>
              {enumLocation?.map((s) => (
                <Button
                  onClick={() => setTypeLocation(s)}
                  variant={typeLocation === s ? "default" : "outline"}
                >
                  {s}
                </Button>
              ))}
            </div>
          )}
          <div>
            <ButtonCta
              text={"Simpan Perubahan"}
              Icon={FiSave}
              type={"submit"}
            />
          </div>
        </div>
      </form>
    </div>
  );
}
