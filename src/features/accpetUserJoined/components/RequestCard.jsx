import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { STATUS_BADGE } from "./StatusBade";
import AvatarSimpleUse from "@/components/AvatarSimpleUse";
import { FiCheck, FiClock, FiMapPin, FiX } from "react-icons/fi";
import { formatDateId } from "@/utils/convertDate";
import { Badge } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function RequestCard({ item, handleCancel, handleConfirm }) {
  const { statusAccept, tourData, userJoined, createdAt, _id } = item || {};
  const { name, photo } = userJoined || {};
  const { name: tourName } = tourData || {};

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
              <p className="inline-flex items-center gap-1.5 text-sm text-gray-500">
                <FiMapPin className="size-3.5 shrink-0 text-gray-400" />
                <span className="truncate">{tourName}</span>
              </p>
              <p className="inline-flex items-center gap-1.5 text-xs text-gray-400 tabular-nums">
                <FiClock className="size-3.5 shrink-0" />
                <span>{formatDateId(createdAt)}</span>
              </p>
            </div>
          </div>

          <Badge
            variant="outline"
            className={`rounded-full px-3 py-1 h-auto text-xs font-medium shrink-0 ${badge.className}`}
          >
            {badge.label}
          </Badge>
        </div>
      </CardContent>

      <CardFooter className="bg-transparent border-t border-gray-100 px-5 sm:px-6 py-3.5 flex items-center justify-end gap-2.5">
        {handleCancel && (
          <Button
            type="button"
            onClick={() => handleCancel(_id)}
            variant="outline"
            className="rounded-full h-9 px-5 text-sm font-medium text-red-600 border-gray-200 hover:bg-red-50 hover:text-red-700 hover:border-red-200"
          >
            <FiX className="size-4" />
            <span>Tolak</span>
          </Button>
        )}

        {handleConfirm && (
          <Button
            type="button"
            className="rounded-full h-9 px-5 text-sm font-medium"
            onClick={() => handleConfirm(_id)}
          >
            <FiCheck className="size-4" />
            <span>Terima</span>
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}
