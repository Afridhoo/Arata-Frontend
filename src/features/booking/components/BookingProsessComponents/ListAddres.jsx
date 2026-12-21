import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  LucideArrowDown,
  LucideArrowUp,
  MapPin,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { useState } from "react";
import { BadgeSimpleUse } from "@/components/BadgeSimpleUse";

export default function ListAddres({ address, setLocationSelected }) {
  const addressList = Array.isArray(address) ? address : [];
  const [isActiveDropDown, setisActiveDropDown] = useState();
  const [checkBoxActive, setIsCheckbox] = useState("");

  function handleDropDown(id) {
    if (isActiveDropDown === id) setisActiveDropDown("");
    else setisActiveDropDown(id);
  }

  function handleCheckBox(id) {
    setIsCheckbox(id);
    setLocationSelected(id);
  }

  return (
    <section className="space-y-4 ">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <h2
            id="checkout-address-title"
            className="text-lg font-semibold tracking-tight text-slate-950"
          >
            Pilih alamat
          </h2>
          <p className="text-sm text-slate-500">
            Pilih alamat yang ingin digunakan untuk perjalanan ini.
          </p>
        </div>
        <Button
          render={<Link to="/AccountMe/Address" />}
          type="button"
          variant="outline"
          className="w-fit rounded-full border-slate-200 px-4 text-slate-700 hover:bg-slate-50"
        >
          Atur Alamat
          <ArrowUpRight aria-hidden="true" />
        </Button>
      </div>

      {addressList.length === 0 ? (
        <Card className="rounded-2xl border-dashed border-slate-200 bg-slate-50/70 shadow-none ">
          <CardContent className="flex flex-col items-center gap-3 px-6 py-8 text-center">
            <span className="flex size-11 items-center justify-center rounded-full bg-white text-slate-500 ring-1 ring-slate-200">
              <MapPin aria-hidden="true" size={19} />
            </span>
            <div className="space-y-1">
              <p className="text-sm font-medium text-slate-800">
                Belum ada alamat tersimpan
              </p>
              <p className="text-sm text-slate-500">
                Tambahkan alamat terlebih dahulu agar bisa memilihnya saat
                checkout.
              </p>
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3  ">
          {addressList.map((item, i) => {
            const { _id } = item;
            const checkIsActive = isActiveDropDown === _id;

            return (
              <Card
                key={i}
                onClick={() => handleCheckBox(_id)}
                className=" cursor-pointer rounded-2xl border-slate-200 bg-white shadow-none transition-colors hover:border-slate-300"
              >
                <CardHeader className="flex flex-row items-start justify-between gap-4 ">
                  <div className="flex min-w-0 items-start gap-3">
                    <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-500">
                      <MapPin aria-hidden="true" size={17} />
                    </span>
                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <CardTitle className="text-sm font-semibold capitalize text-slate-900">
                          {item?.typeLocation || "Alamat"}
                        </CardTitle>
                      </div>
                      <p className="break-words text-sm leading-5 text-slate-600">
                        {item?.descriptionLocation || "Alamat tersimpan"}
                      </p>
                      <BadgeSimpleUse
                        desc={checkIsActive ? "Tutup Detail" : "Lihat Detail"}
                        variant={checkIsActive ? "default" : "outline"}
                        handleDelete={() => handleDropDown(_id)}
                        icon={
                          checkIsActive ? (
                            <LucideArrowUp />
                          ) : (
                            <LucideArrowDown />
                          )
                        }
                      />
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <label className="cursor-pointer text-xs font-medium text-slate-500">
                      Pilih
                    </label>

                    <Checkbox
                      checked={checkBoxActive === _id}
                      className="size-5 rounded-md"
                      onCheckedChange={() => handleCheckBox(_id)}
                    />
                  </div>
                </CardHeader>

                {checkIsActive && (
                  <CardContent className=" transition-all  grid grid-cols-2 gap-x-4 gap-y-3 border-t border-slate-100 pt-4 sm:grid-cols-4">
                    <AddressDetail
                      label="Kelurahan / Desa"
                      value={item?.neighbourhood}
                    />
                    <AddressDetail label="Kecamatan" value={item?.district} />
                    <AddressDetail
                      label="Kabupaten / Kota"
                      value={item?.county}
                    />
                    <AddressDetail label="Provinsi" value={item?.state} />
                    <AddressDetail
                      label="Kode Pos"
                      value={item?.postCode}
                      className="col-span-2 sm:col-span-4"
                    />
                  </CardContent>
                )}
              </Card>
            );
          })}
        </div>
      )}
    </section>
  );
}

function AddressDetail({ label, value, className = "" }) {
  return (
    <div className={`min-w-0 space-y-1 ${className}`}>
      <p className="text-xs text-slate-400">{label}</p>
      <p className="break-words text-sm font-medium text-slate-700">
        {value || "—"}
      </p>
    </div>
  );
}
