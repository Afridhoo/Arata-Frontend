import AvatarSimpleUse from "@/components/AvatarSimpleUse";
import { BadgeSimpleUse } from "@/components/BadgeSimpleUse";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Check } from "lucide-react";
import { useEffect, useState } from "react";
import { FiSearch } from "react-icons/fi";

export default function DisplayListUserAccToBookingTour({
  dataUser,
  setSearchValue,
  userPrivate,
  setUserPrivate,
  oldUserPrivate,
}) {
  const [search, setSearch] = useState("");

  useEffect(() => {
    if (!search) return;
    const time = setTimeout(() => setSearchValue(search), 2000);
    return () => clearTimeout(time);
  }, [search]);

  function handleCheckBox(id) {
    const check = userPrivate?.some((s) => s === id);
    if (check) setUserPrivate((s) => s.filter((x) => x !== id));
    else setUserPrivate((x) => [...x, id]);
  }

  return (
    <div className="w-full max-w-xs rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
      <span className="text-sm font-semibold text-gray-700">
        Cari User Yang Bisa Ikut Serta
      </span>

      <div className="mt-3">
        <div className="relative">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />

          <Input
            value={search}
            type="text"
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari nama user..."
            className="pl-9"
          />
        </div>

        {oldUserPrivate && oldUserPrivate?.length > 0 && (
          <div className="mt-3 grid max-h-[120px] grid-cols-1 gap-1 overflow-y-auto pr-1">
            {oldUserPrivate?.map((s, i) => {
              const { email, photo, name, telphone, _id, isActiveTrip } = s;

              return (
                <div
                  key={i}
                  className="rounded-lg px-2 py-2 transition-colors hover:bg-gray-50 relative"
                >
                  <div className="flex items-center gap-3">
                    <AvatarSimpleUse
                      photo={photo}
                      noBage={true}
                      isActive={true}
                    />
                    <div className="flex min-w-0 flex-col">
                      <span className="truncate text-sm font-semibold text-gray-700">
                        {name}
                      </span>
                      <span className="truncate text-xs text-gray-400">
                        {email}
                      </span>
                      <div className="flex items-center gap-4">
                        <span className="truncate text-xs text-gray-400">
                          {telphone}
                        </span>
                        <BadgeSimpleUse
                          desc={"Ditambahkan"}
                          variant={"ghost"}
                          icon={<Check />}
                        />
                      </div>
                    </div>
                  </div>
                  <div className=" absolute right-0 top-3">
                    <Checkbox
                      defaultChecked={true}
                      disabled={isActiveTrip}
                      onCheckedChange={() => handleCheckBox(_id)}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {dataUser && dataUser.length > 0 && (
          <div className="mt-3 grid max-h-[120px] grid-cols-1 gap-1 overflow-y-auto pr-1">
            {dataUser?.map((s, i) => {
              const { email, photo, name, telphone, _id, isActiveTrip } = s;
              return (
                <div
                  key={i}
                  className="rounded-lg px-2 py-2 transition-colors hover:bg-gray-50 relative"
                >
                  <div className="flex items-center gap-3">
                    <AvatarSimpleUse
                      photo={photo}
                      noBage={true}
                      isActive={true}
                    />
                    <div className="flex min-w-0 flex-col">
                      <span className="truncate text-sm font-semibold text-gray-700">
                        {name}
                      </span>
                      <span className="truncate text-xs text-gray-400">
                        {email}
                      </span>
                      <span className="truncate text-xs text-gray-400">
                        {telphone}
                      </span>
                    </div>
                  </div>
                  <div className=" absolute right-0 top-3">
                    <Checkbox
                      disabled={isActiveTrip}
                      onCheckedChange={() => handleCheckBox(_id)}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
