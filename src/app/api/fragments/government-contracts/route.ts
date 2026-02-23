export const runtime = "nodejs";

import { NextRequest, NextResponse } from "next/server";
import { getCardById } from "@/components/funding/cards.config";
import {
  generateCardHtml,
  generateFragmentHtml,
} from "@/lib/html-builder";

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": process.env.ALLOWED_ORIGIN ?? "*",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
  "Vary": "Origin",
};

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: CORS_HEADERS });
}

export async function GET(request: NextRequest) {
  const card = getCardById("government-contracts");

  if (!card) {
    return NextResponse.json(
      { error: "Fragment not found" },
      { status: 404, headers: CORS_HEADERS }
    );
  }

  const { searchParams } = new URL(request.url);
  const mode = searchParams.get("mode") ?? "full";
  const baseUrl =
    process.env.NEXT_PUBLIC_BASE_URL ??
    `https://${request.headers.get("host")}`;

  const html =
    mode === "card-only"
      ? generateCardHtml({ card, baseUrl })
      : generateFragmentHtml({ card, baseUrl });

  return new NextResponse(html, {
    status: 200,
    headers: {
      ...CORS_HEADERS,
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "public, max-age=60, stale-while-revalidate=300",
    },
  });
}
