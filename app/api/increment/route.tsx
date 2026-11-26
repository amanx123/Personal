import { NextRequest, NextResponse } from "next/server";
import { Redis } from "@upstash/redis";

export const runtime = "edge";

export async function POST(request: NextRequest): Promise<NextResponse> {
  if (
    !process.env.UPSTASH_REDIS_REST_URL ||
    !process.env.UPSTASH_REDIS_REST_TOKEN
  ) {
    return new NextResponse(null, { status: 204 });
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return new NextResponse("Invalid JSON", { status: 400 });
  }

  const slug = typeof body?.slug === "string" ? body.slug : undefined;
  if (!slug) {
    return new NextResponse("Slug not found", { status: 400 });
  }

  const redis = Redis.fromEnv();
  const ip = request.headers.get("x-forwarded-for") ?? "127.0.0.1";
  if (ip) {
    // Hashing the IP in order to not store directly in your db.
    const buf = await crypto.subtle.digest(
      "SHA-256",
      new TextEncoder().encode(ip),
    );
    const hash = Array.from(new Uint8Array(buf))
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("");

    //deduplicate the ip for each slug
    const isNew = await redis.set(["deduplicate", hash, slug].join(":"), true, {
      nx: true,
      ex: 24 * 60 * 60,
    });

    if (!isNew) {
      return new NextResponse(null, { status: 202 });
    }
  }
  await redis.incrbyfloat(["pageviews", "blogs", slug].join(":"), 0.5);
  return new NextResponse(null, { status: 202 });
}
