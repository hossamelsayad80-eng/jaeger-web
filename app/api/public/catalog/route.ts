import { NextResponse } from "next/server";
import { getAgentCatalog } from "@/lib/agent-catalog";
export const dynamic = "force-dynamic";
const headers = { "Cache-Control": "no-store" };
export async function GET() {
  try {
    const products = await getAgentCatalog();
    return NextResponse.json({ schemaVersion: 1, products }, { headers });
  } catch {
    return NextResponse.json({ error: "Catalogue unavailable" }, { status: 503, headers });
  }
}
