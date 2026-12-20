import { DialogDelete } from "@/components/DialogDelete";
import { EmptySimpleUse } from "@/components/EmptySimpleUse";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { LucidePlus } from "lucide-react";
import { FiEdit2, FiMapPin, FiTrash2 } from "react-icons/fi";

export default function CardAddress({
  listAddress,
  handleEdit,
  handleDelete,
  setIsOpenForm,
}) {
  if (listAddress.length === 0)
    return (
      <EmptySimpleUse
        title="Belum Ada Alamat Tersimpan"
        desc="Alamat yang Anda simpan akan ditampilkan di sini."
        icon={<FiMapPin />}
        btnText={"Tambah Alamat"}
        onClick={() => setIsOpenForm(true)}
      />
    );

  return (
    <section className="mx-auto w-full max-w-5xl space-y-5">
      <header className="flex items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
            Profil
          </p>
          <h2 className="mt-1 text-xl font-semibold tracking-tight text-slate-900">
            Alamat tersimpan
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Daftar alamat yang terhubung dengan akun Anda.
          </p>
        </div>
        <div className="flex items-center gap-5 flex-wrap">
          <Button onClick={() => setIsOpenForm(true)} variant="outline">
            <LucidePlus size={16} /> Tambah Alamat
          </Button>

          <Badge
            variant="outline"
            className="rounded-full bg-slate-100 px-3 py-1 text-slate-600"
          >
            {listAddress.length} Alamat
          </Badge>
        </div>
      </header>

      <div className="grid gap-4 sm:grid-cols-2">
        {listAddress.map((address) => (
          <Card
            key={address._id}
            className="rounded-2xl border-slate-200/80 bg-white shadow-sm transition-shadow hover:shadow-md"
          >
            <CardHeader className="flex flex-row items-start justify-between gap-4 pb-0">
              <div className="min-w-0 space-y-3">
                <div className="flex items-center gap-2">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-600">
                    <FiMapPin aria-hidden="true" size={17} />
                  </span>
                  <Badge
                    variant="outline"
                    className="rounded-full border-slate-200 px-2.5 font-medium capitalize text-slate-600"
                  >
                    {address.typeLocation || "Alamat"}
                  </Badge>
                </div>
                <div className="space-y-1">
                  <CardTitle className="text-sm text-slate-500">
                    Detail lokasi
                  </CardTitle>
                  <CardDescription className="break-words text-base font-semibold leading-6 text-slate-900">
                    {address.descriptionLocation || "Alamat tersimpan"}
                  </CardDescription>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-1">
                <Button
                  type="button"
                  onClick={() => handleEdit(address)}
                  variant="ghost"
                  size="icon"
                  aria-label="Edit alamat"
                  title="Edit alamat"
                  className="size-9 rounded-full text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                >
                  <FiEdit2 aria-hidden="true" size={16} />
                </Button>

                <DialogDelete
                  icon={<FiTrash2 size={16} />}
                  title={"Apakah Anda yakin Ingin Menghapus Alamat Ini"}
                  desc={
                    "Pastikan Lagi Lokasi ini Sedang Tidak Dipakai Untuk Perjalanan Aktif Anda"
                  }
                  defaultCss={true}
                  onSubmit={() => handleDelete(address?._id)}
                />
              </div>
            </CardHeader>

            <CardContent className="pt-5">
              <Separator className="bg-slate-100" />
              <dl className="grid grid-cols-2 gap-x-4 gap-y-4 pt-4">
                <div className="space-y-1">
                  <dt className="text-xs text-slate-400">Kelurahan / Desa</dt>
                  <dd className="break-words text-sm font-medium text-slate-700">
                    {address.neighbourhood || "—"}
                  </dd>
                </div>
                <div className="space-y-1">
                  <dt className="text-xs text-slate-400">Kecamatan</dt>
                  <dd className="break-words text-sm font-medium text-slate-700">
                    {address.district || "—"}
                  </dd>
                </div>
                <div className="space-y-1">
                  <dt className="text-xs text-slate-400">Kabupaten / Kota</dt>
                  <dd className="break-words text-sm font-medium text-slate-700">
                    {address.county || "—"}
                  </dd>
                </div>
                <div className="space-y-1">
                  <dt className="text-xs text-slate-400">Provinsi</dt>
                  <dd className="break-words text-sm font-medium text-slate-700">
                    {address.state || "—"}
                  </dd>
                </div>
                <div className="col-span-2 space-y-1">
                  <dt className="text-xs text-slate-400">Kode Pos</dt>
                  <dd className="text-sm font-medium text-slate-700">
                    {address.postCode || "—"}
                  </dd>
                </div>
              </dl>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
