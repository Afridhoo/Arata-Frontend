import AvatarSimpleUse from "@/components/AvatarSimpleUse";
import { BadgeSimpleUse } from "@/components/BadgeSimpleUse";
import { formatDateId } from "@/utils/convertDate";
import { Calendar, Users2 } from "lucide-react";

export default function RenderListTour({ dataTour, handleClickList }) {
  return (
    <div className="grid gap-3">
      {dataTour?.map((s, i) => {
        const { name, imageCover, isPrivate, startLocation, _id } = s;
        const { address, date } = startLocation;

        const { from, to } = date || {};

        return (
          <div
            key={_id}
            onClick={() => handleClickList(_id)}
            className="cursor-pointer hover:bg-gray-200 flex shrink-0 items-start gap-3 rounded-xl bg-white/95 p-3 shadow-md transition hover:shadow-lg"
          >
            <p className="font-semibold text-sm text-gray-400">{i + 1}</p>
            <div className="shrink-0">
              <AvatarSimpleUse
                photo={imageCover}
                isActive={true}
                noBage={true}
              />
            </div>

            <div className="flex min-w-0 flex-1 flex-col items-start gap-1">
              <span className="w-full truncate text-sm font-semibold text-gray-800">
                {name}
              </span>
              <BadgeSimpleUse
                variant={"ghost"}
                icon={<Users2 />}
                desc={isPrivate ? "Tour Private" : "Tour Publik"}
              />
              <div className=" flex items-center gap-2 ">
                <span className="line-clamp-2 text-xs text-gray-500">
                  {address}
                </span>
              </div>

              {date && (
                <div>
                  <BadgeSimpleUse
                    variant={"outline"}
                    icon={<Calendar />}
                    desc={`${formatDateId(from, true)} - ${formatDateId(to, true)}`}
                  />
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
