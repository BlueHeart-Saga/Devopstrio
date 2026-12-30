import { NextResponse } from "next/server";
import { searchSite } from "@/lib/echo-search";

// POST keeps visitors' questions out of URLs and access logs.
export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const question = typeof body?.question === "string" ? body.question.trim().slice(0, 200) : "";
  if (!question) {
    return NextResponse.json({ error: "Please type a question." }, { status: 400 });
  }
  try {
    return NextResponse.json(await searchSite(question));
  } catch (error) {
    console.error("Echo search failed:", error);
    return NextResponse.json({ error: "Search is unavailable right now." }, { status: 500 });
  }
}
