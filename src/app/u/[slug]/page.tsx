import { Suspense } from "react";
import type { Metadata } from "next";
import InvitationClient from "@/components/InvitationClient";
import { EVENT_CONFIG } from "@/config/event";
import {
  findVipGuestBySlug,
  slugToDisplayName,
  VIP_GUESTS,
} from "@/config/guests";
import { findGuestInServerBySlug } from "@/lib/guest-store";

export function generateStaticParams() {
  return VIP_GUESTS.map((guest) => ({ slug: guest.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const vipGuest = findVipGuestBySlug(slug);
  const displayName = vipGuest ? vipGuest.name : slugToDisplayName(slug);

  const title = `Undangan Natal untuk ${displayName} — ${EVENT_CONFIG.churchShortName}`;
  const description = `Mengundang Yth. ${displayName} hadir pada ${EVENT_CONFIG.eventTitle}, ${EVENT_CONFIG.displayDate} (${EVENT_CONFIG.displayTime}) di ${EVENT_CONFIG.location.venueName}.`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "website",
      locale: "id_ID",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

async function GuestInvitationLoader({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const serverGuest = await findGuestInServerBySlug(slug);
  const vipGuest = findVipGuestBySlug(slug);

  const guestName =
    serverGuest?.name ?? vipGuest?.name ?? slugToDisplayName(slug);
  const guestPlace = serverGuest?.place ?? vipGuest?.place ?? "Di Tempat";

  return (
    <InvitationClient
      initialGuestName={guestName}
      initialGuestPlace={guestPlace}
    />
  );
}

export default function PersonalizedInvitationPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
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
      <GuestInvitationLoader params={params} />
    </Suspense>
  );
}
