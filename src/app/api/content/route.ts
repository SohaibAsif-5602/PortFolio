import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const dataFilePath = path.join(process.cwd(), "src", "data", "content.json");

function readContent() {
  const raw = fs.readFileSync(dataFilePath, "utf-8");
  return JSON.parse(raw);
}

function writeContent(data: Record<string, unknown>) {
  fs.writeFileSync(dataFilePath, JSON.stringify(data, null, 2), "utf-8");
}

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const section = searchParams.get("section");
    const content = readContent();

    if (section && content[section] !== undefined) {
      return NextResponse.json({ data: content[section] });
    }

    return NextResponse.json({ data: content });
  } catch {
    return NextResponse.json({ error: "Failed to read content" }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const section = searchParams.get("section");
    const body = await req.json();

    if (!section) {
      return NextResponse.json({ error: "Section parameter is required" }, { status: 400 });
    }

    const content = readContent();
    content[section] = body;
    writeContent(content);

    return NextResponse.json({ success: true, data: content[section] });
  } catch {
    return NextResponse.json({ error: "Failed to update content" }, { status: 500 });
  }
}
