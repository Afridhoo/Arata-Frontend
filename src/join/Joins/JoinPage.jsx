import Footer from "@/components/Footer/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import { useState } from "react";
import { FiArrowRight, FiKey } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

export default function JoinPage() {
  const [inviteCode, setInviteCode] = useState("");
  const navigate = useNavigate();

  function handleShareLink() {
    if (!inviteCode)
      return toast.error("Code Join Masih Kosong", {
        description: "Silahkan Isi Code Join Terlebih Dahulu",
      });

    navigate(`/tripShared/${inviteCode}`);
  }
  return (
    <>
      <div className="bg-white min-h-[calc(100vh-6rem)] font-sans antialiased flex items-center justify-center px-6 sm:px-8 py-16">
        <main className="w-full max-w-md">
          <div className="border-b border-gray-200 pb-6 mb-8">
            <h2 className="font-semibold uppercase tracking-wider text-[13px] text-gray-400 mb-1">
              Berbagi Perjalanan
            </h2>
            <h1 className="text-[26px] sm:text-3xl font-bold text-gray-900 tracking-tight">
              Gabung Perjalanan
            </h1>
            <p className="text-sm text-gray-500 mt-2 leading-relaxed">
              Masukkan kode undangan perjalanan dari rombongan Anda untuk
              melihat informasi dan mengikuti perjalanan yang sama.
            </p>
          </div>

          <form className="grid gap-5">
            <div className="grid gap-2">
              <label
                htmlFor="inviteCode"
                className="text-sm font-semibold text-gray-800"
              >
                Kode Undangan
              </label>
              <div className="relative flex items-center">
                <FiKey className="absolute left-3.5 text-gray-400 text-base pointer-events-none" />
                <Input
                  id="inviteCode"
                  type="text"
                  onChange={(e) => setInviteCode(e.target.value)}
                  placeholder="Contoh: 238559"
                  className="h-11 pl-10 pr-4 rounded-xl border-gray-200 bg-white text-sm text-gray-900 placeholder:text-gray-400"
                />
              </div>
            </div>

            <Button
              type="button"
              onClick={handleShareLink}
              className="h-11 w-full rounded-xl text-sm font-semibold flex items-center justify-center gap-2"
            >
              <span>Konfirmasi Bergabung</span>
              <FiArrowRight className="text-base" />
            </Button>
          </form>
        </main>
      </div>
      <Footer />
    </>
  );
}
