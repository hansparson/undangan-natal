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

async function resolveGuest(slug: string): Promise<{
  name: string;
  place: string;
}> {
  const serverGuest = await findGuestInServerBySlug(slug);
  if (serverGuest) {
    return { name: serverGuest.name, place: serverGuest.place };
  }
  const vipGuest = findVipGuestBySlug(slug);
  if (vipGuest) {
    return { name: vipGuest.name, place: vipGuest.place };
  }
  return { name: slugToDisplayName(slug), place: "Di Tempat" };
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guest = await resolveGuest(slug);

  const title = `Undangan Natal untuk ${guest.name} — ${EVENT_CONFIG.churchShortName}`;
  const description = `Mengundang Yth. ${guest.name} hadir pada ${EVENT_CONFIG.eventTitle}, ${EVENT_CONFIG.displayDate} (${EVENT_CONFIG.displayTime}) di ${EVENT_CONFIG.location.venueName}.`;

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

export default async function PersonalizedInvitationPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guest = await resolveGuest(slug);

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
      <InvitationClient
        initialGuestName={guest.name}
        initialGuestPlace={guest.place}
      />
    </Suspense>
  );
}
