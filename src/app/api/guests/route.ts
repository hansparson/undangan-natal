import { NextRequest, NextResponse } from "next/server";
import {
  getDefaultStoredGuests,
  isServerStorageConfigured,
  readGuestsFromServer,
  StoredGuest,
  toGuestSlug,
  writeGuestsToServer,
} from "@/lib/guest-store";

export async function GET() {
  const { guests, source } = await readGuestsFromServer();
  return NextResponse.json({
    guests,
    source,
    serverConfigured: isServerStorageConfigured(),
  });
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as { name?: string; place?: string };
    const trimmedName = body.name?.trim();
    if (!trimmedName) {
      return NextResponse.json(
        { error: "Nama tamu tidak boleh kosong" },
        { status: 400 }
      );
    }

    const trimmedPlace = body.place?.trim() || "Di Tempat";
    const { guests } = await readGuestsFromServer();

    const baseSlug = toGuestSlug(trimmedName) || `tamu-${Date.now()}`;
    const existingSlugs = new Set(guests.map((g) => g.slug));
    let slug = baseSlug;
    let counter = 2;
    while (existingSlugs.has(slug)) {
      slug = `${baseSlug}-${counter}`;
      counter += 1;
    }

    const newGuest: StoredGuest = {
      id: `guest-${Date.now()}`,
      name: trimmedName,
      place: trimmedPlace,
      slug,
      sent: false,
    };

    const updated = [...guests, newGuest];
    const saved = await writeGuestsToServer(updated);

    return NextResponse.json({
      guest: newGuest,
      guests: updated,
      savedToServer: saved,
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Gagal menyimpan tamu" },
      { status: 500 }
    );
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const body = (await req.json()) as { id?: string; sent?: boolean };
    if (!body.id) {
      return NextResponse.json({ error: "ID diperlukan" }, { status: 400 });
    }

    const { guests } = await readGuestsFromServer();
    const updated = guests.map((g) =>
      g.id === body.id
        ? { ...g, sent: typeof body.sent === "boolean" ? body.sent : !g.sent }
        : g
    );
    const saved = await writeGuestsToServer(updated);

    return NextResponse.json({ guests: updated, savedToServer: saved });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Gagal memperbarui status" },
      { status: 500 }
    );
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const reset = searchParams.get("reset") === "true";
    const id = searchParams.get("id");

    if (reset) {
      const defaults = getDefaultStoredGuests();
      const saved = await writeGuestsToServer(defaults);
      return NextResponse.json({ guests: defaults, savedToServer: saved });
    }

    if (!id) {
      return NextResponse.json({ error: "ID diperlukan" }, { status: 400 });
    }

    const { guests } = await readGuestsFromServer();
    const updated = guests.filter((g) => g.id !== id);
    const saved = await writeGuestsToServer(updated);

    return NextResponse.json({ guests: updated, savedToServer: saved });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Gagal menghapus tamu" },
      { status: 500 }
    );
  }
}
