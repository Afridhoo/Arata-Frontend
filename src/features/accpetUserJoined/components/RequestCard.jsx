import { Card, CardContent, CardFooter } from "@/components/ui/card";

import AvatarSimpleUse from "@/components/AvatarSimpleUse";
import { FiClock, FiMapPin } from "react-icons/fi";
import { formatDateId } from "@/utils/convertDate";
import { LucideBadgeCheck, LucideCheckCircle2, LucideX, LucideXCircle } from "lucide-react";

import { DialogSimpleUse } from "@/components/DialogSimpleUse";
import { STATUS_BADGE } from "./StatusBade";
import { Badge } from "@/components/ui/badge";
import { DialogDelete } from "@/components/DialogDelete";

export default function RequestCard({
  item,
  handleCancel,
  handleConfirm,
  textConfrim,
  textCancel,
}) {
  const {
    statusAccept,
    tourData,
    userJoined,
    createdAt,
    _id,
    confirmAt,
    userInvite,
    canceledAt,
  } = item || {};
  const { name, photo } = userJoined || {};
  const { name: tourName } = tourData || {};
  const { name: nameUserInvite, photo: photoUserInvite } = userInvite || {};
  const badge = STATUS_BADGE[statusAccept];


  return (
    <Card className="rounded-2xl border border-gray-200 bg-white shadow-xs ring-0 py-0">
      <CardContent className="p-5 sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-4 min-w-0">
            <AvatarSimpleUse photo={photo} noBage={true} isActive={true} />

            <div className="flex flex-col gap-1 min-w-0">
              <h2 className="text-base font-semibold text-gray-900 truncate">
                {name}
              </h2>
              <p className="inline-flex items-center gap-1.5 text-sm text-gray-700">
                <FiMapPin className="size-3.5 shrink-0 " />
                <span className="truncate">{tourName}</span>
              </p>
              <p className="inline-flex items-center gap-1.5 text-xs text-gray-600 tabular-nums">
                <FiClock className="size-3.5 shrink-0" />
                <span>Diminta : {formatDateId(createdAt)}</span>
              </p>

              {confirmAt && (
                <p className="inline-flex items-center gap-1.5 text-xs text-gray-800 tabular-nums">
                  <LucideCheckCircle2 className="size-3.5 shrink-0" />
                  <span>Disetujui : {formatDateId(confirmAt)}</span>
                </p>
              )}
              {canceledAt && (
                <p className="inline-flex items-center gap-1.5 text-xs text-gray-800 tabular-nums">
                  <LucideXCircle className="size-3.5 shrink-0" />
                  <span>Dibatalkan : {formatDateId(canceledAt)}</span>
                </p>
              )}
            </div>
          </div>

          <div className="grid gap-2">
            <Badge variant="outline">
              {badge?.label} <LucideBadgeCheck />
            </Badge>

            <div className="flex items-center gap-2 flex-wrap">
              <AvatarSimpleUse
                photo={photoUserInvite}
                noBage={true}
                isActive={true}
                size="xs"
              />
              <span>{nameUserInvite}</span>
            </div>
          </div>
        </div>
      </CardContent>

      <CardFooter className="bg-transparent border-t border-gray-100 px-5 sm:px-6 py-3.5 flex items-center justify-end gap-2.5">
        {handleCancel && (
          <DialogDelete
            text={textCancel || "Tolak"}
            title={`Yakin Ingin Membatalkan Permintaan Gabung ${name}`}
            desc={
              "User Yang Anda Batalkan Tidak Akan Mendapatkan Aksess Ke Perjalanan Anda Sampai Anda Mengkonfirmasi Lagi Pada Tab Ditolak"
            }
            defaultCss={true}
            styleBtn={"rounded-full"}
            icon={<LucideX />}
            onSubmit={() => handleCancel(_id)}
          />
        )}

        {handleConfirm && (
          <DialogSimpleUse
            btnText={textConfrim || "Konfirmasi"}
            title={`Yakin Ingin Konfirmasi Permintaan ${name}`}
            desc={
              "User Yang Anda Konfirmasi Akan Mendapatkan Aksess Ke Perjalanan Anda"
            }
            icon={<LucideBadgeCheck />}
            variant={"outline"}
            style={"rounded-full"}
            onSucsess={() => handleConfirm(_id)}
          />
        )}
      </CardFooter>
    </Card>
  );
}
