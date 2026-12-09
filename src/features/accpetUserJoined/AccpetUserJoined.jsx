import Footer from "@/components/Footer/Footer";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { UseGetUserJoinedMe } from "./UseAccpetUserJoined";
import NewLoading from "@/components/loading/NewLoading";
import HeaderAccpt from "./components/Header";
import RequestCard from "./components/RequestCard";

export default function AccpetUserJoined() {
  const { data, isPending } = UseGetUserJoinedMe();
  if (isPending) return <NewLoading />;

  const status = (stats) => data?.filter((s) => s.statusAccept === stats);

  const tabsTrigger = [
    { value: "accept", label: "Disetujui" },
    { value: "pending", label: "Pending" },
    { value: "cancel", label: "Ditolak" },
  ];

  function handleCancel(id) {}

  function handleConfirm(id) {}

  return (
    <>
      <div className="bg-white min-h-[calc(100vh-6rem)] font-sans antialiased">
        <main className="max-w-3xl mx-auto px-6 sm:px-8 py-12 sm:py-16 flex flex-col gap-8">
          <HeaderAccpt />

          <Tabs defaultValue="pending" className="w-full gap-6">
            <TabsList className="inline-flex h-auto w-fit items-center gap-1 rounded-full bg-gray-100 p-1">
              {tabsTrigger.map((s, i) => (
                <TabsTrigger
                  key={i}
                  value={s.value}
                  className="cursor-pointer rounded-full px-4 py-1.5 text-sm font-medium text-gray-500 transition-colors data-active:bg-white data-active:text-gray-900 data-active:shadow-xs"
                >
                  <span>{s.label}</span>
                  <span className="ml-1.5 text-xs text-gray-400 tabular-nums">
                    {status(s.value)?.length || 0}
                  </span>
                </TabsTrigger>
              ))}
            </TabsList>

            {status("pending")?.length > 0 && (
              <TabsContent value="pending" className="flex flex-col gap-4">
                {status("pending")?.map((item, i) => (
                  <RequestCard
                    handleConfirm={handleConfirm}
                    handleCancel={handleCancel}
                    key={i}
                    item={item}
                  />
                ))}
              </TabsContent>
            )}
            {status("accept")?.length > 0 && (
              <TabsContent value="accept" className="flex flex-col gap-4">
                {status("accept")?.map((item, i) => (
                  <RequestCard
                    handleConfirm={handleConfirm}
                    handleCancel={handleCancel}
                    key={i}
                    item={item}
                  />
                ))}
              </TabsContent>
            )}
            {status("cancel")?.length > 0 && (
              <TabsContent value="cancel" className="flex flex-col gap-4">
                {status("cancel")?.map((item, i) => (
                  <RequestCard
                    handleConfirm={handleConfirm}
                    handleCancel={handleCancel}
                    key={i}
                    item={item}
                  />
                ))}
              </TabsContent>
            )}
          </Tabs>
        </main>
      </div>
      <Footer />
    </>
  );
}
