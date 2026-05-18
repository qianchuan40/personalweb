import { writeFile, mkdir, readFile, writeFile as write } from "fs/promises";
import { join } from "path";
import { NextResponse } from "next/server";

const UPLOAD_DIR = join(process.cwd(), "public", "uploads", "photos");
const MANIFEST = join(UPLOAD_DIR, "manifest.json");
const MAX_SIZE = 20 * 1024 * 1024; // 20 MB

export async function POST(req: Request) {
  try {
    await mkdir(UPLOAD_DIR, { recursive: true });

    const form = await req.formData();
    const file = form.get("file") as File | null;

    if (!file) {
      return NextResponse.json({ error: "未选择文件" }, { status: 400 });
    }

    if (!file.type.startsWith("image/")) {
      return NextResponse.json({ error: "只支持图片格式" }, { status: 400 });
    }

    if (file.size > MAX_SIZE) {
      return NextResponse.json({ error: "文件不超过 20MB" }, { status: 400 });
    }

    const ext = file.name.split(".").pop() ?? "jpg";
    const name = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
    const buf = Buffer.from(await file.arrayBuffer());
    await writeFile(join(UPLOAD_DIR, name), buf);

    // Update manifest
    let manifest: string[] = [];
    try {
      const raw = await readFile(MANIFEST, "utf-8");
      manifest = JSON.parse(raw);
    } catch {
      // manifest doesn't exist yet
    }
    manifest.push(`/uploads/photos/${name}`);
    await write(MANIFEST, JSON.stringify(manifest, null, 2), "utf-8");

    return NextResponse.json({ ok: true, url: `/uploads/photos/${name}` });
  } catch {
    return NextResponse.json({ error: "上传失败" }, { status: 500 });
  }
}

export async function GET() {
  try {
    const raw = await readFile(MANIFEST, "utf-8");
    return NextResponse.json(JSON.parse(raw));
  } catch {
    return NextResponse.json([]);
  }
}
