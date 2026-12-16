import { VIP_GUESTS } from "@/config/guests";

export interface StoredGuest {
  id: string;
  name: string;
  place: string;
  slug: string;
  sent?: boolean;
}

const REDIS_KEY = "gmpu:natal2026:guests";

export function toGuestSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function getDefaultStoredGuests(): StoredGuest[] {
  return VIP_GUESTS.map((g, i) => ({
    id: `vip-${i}-${g.slug}`,
    name: g.name,
    place: g.place,
    slug: g.slug,
    sent: false,
  }));
}

function getRedisCredentials(): { url: string; token: string } | null {
  // Check standard Vercel KV / Upstash env names first
  if (process.env.KV_REST_API_URL && process.env.KV_REST_API_TOKEN) {
    return {
      url: process.env.KV_REST_API_URL,
      token: process.env.KV_REST_API_TOKEN,
    };
  }
  if (
    process.env.UPSTASH_REDIS_REST_URL &&
    process.env.UPSTASH_REDIS_REST_TOKEN
  ) {
    return {
      url: process.env.UPSTASH_REDIS_REST_URL,
      token: process.env.UPSTASH_REDIS_REST_TOKEN,
    };
  }

  // Fallback: detect any custom-prefixed Vercel Upstash REST pair (*_REST_API_URL / *_REDIS_REST_URL)
  for (const [key, value] of Object.entries(process.env)) {
    if (!value) continue;
    if (key.endsWith("_REST_API_URL")) {
      const tokenKey = key.replace(/_REST_API_URL$/, "_REST_API_TOKEN");
      if (process.env[tokenKey]) {
        return { url: value, token: process.env[tokenKey]! };
      }
    }
    if (key.endsWith("_REDIS_REST_URL")) {
      const tokenKey = key.replace(/_REDIS_REST_URL$/, "_REDIS_REST_TOKEN");
      if (process.env[tokenKey]) {
        return { url: value, token: process.env[tokenKey]! };
      }
    }
  }

  return null;
}

export function isServerStorageConfigured(): boolean {
  return getRedisCredentials() !== null;
}

async function redisCommand<T = unknown>(
  command: (string | number)[]
): Promise<T | null> {
  const creds = getRedisCredentials();
  if (!creds) return null;

  const res = await fetch(creds.url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${creds.token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(command),
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error(`Redis REST error: ${res.status}`);
  }

  const data = (await res.json()) as { result: T };
  return data.result;
}

export async function readGuestsFromServer(): Promise<{
  guests: StoredGuest[];
  source: "redis" | "default";
}> {
  if (!isServerStorageConfigured()) {
    return { guests: getDefaultStoredGuests(), source: "default" };
  }

  try {
    const raw = await redisCommand<string | null>(["GET", REDIS_KEY]);
    if (!raw) {
      const defaults = getDefaultStoredGuests();
      await redisCommand(["SET", REDIS_KEY, JSON.stringify(defaults)]);
      return { guests: defaults, source: "redis" };
    }
    const parsed = JSON.parse(raw) as StoredGuest[];
    if (Array.isArray(parsed)) {
      return { guests: parsed, source: "redis" };
    }
    return { guests: getDefaultStoredGuests(), source: "redis" };
  } catch {
    return { guests: getDefaultStoredGuests(), source: "default" };
  }
}

export async function writeGuestsToServer(
  guests: StoredGuest[]
): Promise<boolean> {
  if (!isServerStorageConfigured()) return false;
  await redisCommand(["SET", REDIS_KEY, JSON.stringify(guests)]);
  return true;
}

export async function findGuestInServerBySlug(
  slug: string
): Promise<StoredGuest | undefined> {
  if (!isServerStorageConfigured()) return undefined;
  const normalized = slug.trim().toLowerCase();
  const { guests } = await readGuestsFromServer();
  return guests.find((g) => g.slug === normalized);
}
