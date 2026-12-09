import { Button } from "@/components/ui/button";

export default function HeaderAccpt({ setIsActiveParent, isActiveParent }) {
  const btnTabs = [
    { value: "joined", label: "Permintaan Masuk" },
    { value: "me", label: "Permintaan Terkirim" },
  ];

  return (
    <header className="border-b border-gray-200 pb-6">
      <div className="grid gap-3">
        <div>
          <h2 className="font-semibold uppercase tracking-wider text-[13px] text-gray-400 mb-1">
            Kelola Rombongan
          </h2>

          <h1 className="text-[26px] sm:text-3xl font-bold text-gray-900 tracking-tight">
            {isActiveParent === "joined"
              ? "Permintaan Bergabung"
              : "Permintaan Terkirim"}
          </h1>

          <p className="text-sm sm:text-base  text-gray-500 mt-2">
            {isActiveParent === "joined"
              ? "Tinjau dan kelola orang yang ingin bergabung dalam perjalanan Anda."
              : "Pantau status permintaan Anda untuk bergabung dengan perjalanan lain."}
          </p>
        </div>

        <div className="flex items-center gap-1 flex-wrap">
          {btnTabs?.map((s, i) => (
            <Button
              key={i}
              variant={isActiveParent === s.value ? "default" : "outline"}
              onClick={() => setIsActiveParent(s.value)}
            >
              {s.label}
            </Button>
          ))}
        </div>
      </div>
    </header>
  );
}
