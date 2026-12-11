import { NextResponse } from "next/server";
import { links } from "@/data/profile";
import { dbName, getMongoClient, isMongoConfigured } from "@/lib/mongodb";

export const dynamic = "force-dynamic";

type ClickDoc = { _id: string; count: number };

const validIds = new Set(links.map((l) => l.id));

async function collection() {
  const client = await getMongoClient();
  return client.db(dbName).collection<ClickDoc>("clicks");
}

/** 링크별 클릭 수 조회 */
export async function GET() {
  if (!isMongoConfigured()) {
    return NextResponse.json({ error: "DB not configured" }, { status: 503 });
  }
  try {
    const docs = await (await collection()).find({}).toArray();
    const counts: Record<string, number> = {};
    for (const d of docs) counts[d._id] = d.count;
    return NextResponse.json({ counts });
  } catch (err) {
    console.error("[clicks GET]", err);
    return NextResponse.json({ error: "Failed to load" }, { status: 500 });
  }
}

/** 링크 클릭 1회 기록 — body: { id: string } */
export async function POST(req: Request) {
  if (!isMongoConfigured()) {
    return NextResponse.json({ error: "DB not configured" }, { status: 503 });
  }
  let id: unknown;
  try {
    ({ id } = await req.json());
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }
  if (typeof id !== "string" || !validIds.has(id)) {
    return NextResponse.json({ error: "Unknown link id" }, { status: 400 });
  }
  try {
    await (await collection()).updateOne(
      { _id: id },
      { $inc: { count: 1 } },
      { upsert: true },
    );
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[clicks POST]", err);
    return NextResponse.json({ error: "Failed to record" }, { status: 500 });
  }
}
