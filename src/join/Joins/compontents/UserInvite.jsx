import AvatarSimpleUse from "@/components/AvatarSimpleUse";
import CtaUserNeedLogin from "@/components/CtaUserNeedLogin";
import { Badge } from "@/components/ui/badge";

import { LucideArrowUpRight } from "lucide-react";
import { BsWhatsapp } from "react-icons/bs";

export default function UserInvite({ user, userIsExist, handleSaveTrip }) {
  const { name, photo, telphone } = user || {};

  return (
    <section className=" mt-10">
      <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">
        Di Undang Oleh
      </h2>
      <div className="flex max-w-full overflow-x-auto gap-10 md:gap-24 items-start ">
        <div className="grid items-center gap-4">
          <div className="flex items-center gap-2">
            <AvatarSimpleUse isActive={true} photo={photo} />

            <div>
              <p className="max-w-25 md:max-w-full truncate text-base font-semibold text-gray-900">
                {name}
              </p>

              <p className="text-sm  text-gray-600 mt-0.5 flex items-center gap-1">
                <BsWhatsapp /> {telphone}
              </p>
            </div>
          </div>
          {!userIsExist ? (
            <div>
              <CtaUserNeedLogin
                text={"Simpan Perjalanan"}
                style="h-[20px] text-xs"
                icon={<LucideArrowUpRight />}
              />
            </div>
          ) : (
            <Badge onClick={handleSaveTrip} className={"cursor-pointer"}>
              Simpan Perjalanan <LucideArrowUpRight />
            </Badge>
          )}
        </div>
      </div>
    </section>
  );
}
