import { Suspense } from "react";
import InvitationClient from "@/components/InvitationClient";

export default function HomePage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#24050A] text-[#F2CA50]">
          <p className="font-serif text-lg animate-pulse">
            Memuat Undangan Natal...
          </p>
        </div>
      }
    >
      <InvitationClient />
    </Suspense>
  );
}
