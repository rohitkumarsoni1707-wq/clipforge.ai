import { NextRequest, NextResponse } from "next/server";

// POST /api/upload — handle file uploads (returns presigned URL in production)
export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get("file") as File;

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    // Validate file type
    const validTypes = ["video/mp4", "video/quicktime", "video/x-msvideo", "video/x-matroska", "video/webm"];
    if (!validTypes.includes(file.type)) {
      return NextResponse.json({ error: "Invalid file type. Supported: MP4, MOV, AVI, MKV, WebM" }, { status: 400 });
    }

    // Validate file size (1GB for free, 10GB for Pro — using 1GB here)
    const maxSize = 1 * 1024 * 1024 * 1024; // 1GB
    if (file.size > maxSize) {
      return NextResponse.json({ error: "File too large. Free plan limit: 1GB" }, { status: 413 });
    }

    // In production: upload to Cloudflare R2 / AWS S3
    // const { uploadUrl, fileKey } = await getPresignedUploadUrl(file.name, file.type);
    // Return presigned URL for direct client upload

    // Mock response for demo
    const fileId = `file_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
    const mockFileUrl = `https://storage.clipforge.ai/uploads/${fileId}/${file.name}`;

    return NextResponse.json({
      success: true,
      fileId,
      fileName: file.name,
      fileSize: file.size,
      fileType: file.type,
      fileUrl: mockFileUrl,
      message: "File uploaded successfully",
    });
  } catch (error) {
    console.error("Upload error:", error);
    return NextResponse.json({ error: "Upload failed" }, { status: 500 });
  }
}

// GET /api/upload?fileId=xxx — get upload status
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const fileId = searchParams.get("fileId");

  if (!fileId) {
    return NextResponse.json({ error: "fileId required" }, { status: 400 });
  }

  return NextResponse.json({
    fileId,
    status: "ready",
    processingProgress: 100,
  });
}
