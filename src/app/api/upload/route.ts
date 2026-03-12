import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import crypto from "crypto";

const UPLOAD_DIR = path.join(process.cwd(), "public", "uploads", "projects");
const HERO_UPLOAD_DIR = path.join(process.cwd(), "public", "uploads", "hero");

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get("file") as File | null;
    const type = formData.get("type") as string | null;
    const projectId = formData.get("projectId") as string | null;

    if (!file) {
      return NextResponse.json(
        { error: "File is required" },
        { status: 400 }
      );
    }

    // Validate file type
    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
      "image/gif",
      "video/mp4",
      "video/webm",
    ];
    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json(
        { error: "File type not allowed" },
        { status: 400 }
      );
    }

    // Max 50MB
    if (file.size > 50 * 1024 * 1024) {
      return NextResponse.json(
        { error: "File too large (max 50MB)" },
        { status: 400 }
      );
    }

    // Hero profile image upload
    if (type === "hero") {
      fs.mkdirSync(HERO_UPLOAD_DIR, { recursive: true });
      const ext = path.extname(file.name).replace(/[^a-zA-Z0-9.]/g, "");
      const uniqueName = `profile_${crypto.randomBytes(8).toString("hex")}${ext}`;
      const filePath = path.join(HERO_UPLOAD_DIR, uniqueName);
      const buffer = Buffer.from(await file.arrayBuffer());
      fs.writeFileSync(filePath, buffer);
      return NextResponse.json({ url: `/uploads/hero/${uniqueName}` });
    }

    // Project image/video upload
    if (!projectId) {
      return NextResponse.json(
        { error: "projectId is required for project uploads" },
        { status: 400 }
      );
    }

    // Sanitize projectId to prevent path traversal
    const safeProjectId = projectId.replace(/[^a-zA-Z0-9_-]/g, "");
    const projectDir = path.join(UPLOAD_DIR, safeProjectId);
    fs.mkdirSync(projectDir, { recursive: true });

    // Generate safe filename
    const ext = path.extname(file.name).replace(/[^a-zA-Z0-9.]/g, "");
    const uniqueName = `${crypto.randomBytes(8).toString("hex")}${ext}`;
    const filePath = path.join(projectDir, uniqueName);

    const buffer = Buffer.from(await file.arrayBuffer());
    fs.writeFileSync(filePath, buffer);

    const publicUrl = `/uploads/projects/${safeProjectId}/${uniqueName}`;
    return NextResponse.json({ url: publicUrl });
  } catch {
    return NextResponse.json(
      { error: "Upload failed" },
      { status: 500 }
    );
  }
}
