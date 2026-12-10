import Footer from "@/components/Footer/Footer";

import {
  UseDeleteAcceptUserJoined,
  UseGetUserJoinedMe,
  UsePostAcceptUserJoined,
} from "./UseAccpetUserJoined";
import NewLoading from "@/components/loading/NewLoading";
import HeaderAccpt from "./components/Header";

import UserJoined from "./components/UserJoined";
import { useState } from "react";
import MeJoined from "./components/MeJoined";

export default function AccpetUserJoined() {
  const { data, isPending } = UseGetUserJoinedMe();
  const { mutate: PostAccept, isPending: LoadPost } = UsePostAcceptUserJoined();
  const { mutate: DeleteAccept, isPending: LoadDelete } =
    UseDeleteAcceptUserJoined();

  const [isActiveParentTab, setIsActiveParentTab] = useState("joined");

  if (isPending || LoadPost || LoadDelete) return <NewLoading />;

  const tabsTrigger = [
    { value: "accept", label: "Disetujui" },
    { value: "pending", label: "Pending" },
    { value: "cancel", label: "Ditolak" },
  ];

  function handleCancelUserJoined(id) {
    DeleteAccept({ idUserJoinDelayed: id });
  }

  function handleConfirmUserJoined(id) {
    PostAccept({ idUserJoinDelayed: id });
  }

  return (
    <>
      <div className="bg-white min-h-[calc(100vh-6rem)] font-sans antialiased">
        <main className="max-w-3xl mx-auto px-6 sm:px-8 py-12 sm:py-16 flex flex-col gap-8">
          <HeaderAccpt
            isActiveParent={isActiveParentTab}
            setIsActiveParent={setIsActiveParentTab}
          />
          {isActiveParentTab === "joined" ? (
            <UserJoined
              tabsTrigger={tabsTrigger}
              isActiveParent={isActiveParentTab}
              handleCancel={handleCancelUserJoined}
              handleConfirm={handleConfirmUserJoined}
              data={data}
            />
          ) : (
            <MeJoined
              tabsTrigger={tabsTrigger}
              isActiveParent={isActiveParentTab}
              // handleCancel={handleCancelUserJoined}
              // handleConfirm={handleConfirmUserJoined}
              data={data}
            />
          )}
        </main>
      </div>
      <Footer />
    </>
  );
}
