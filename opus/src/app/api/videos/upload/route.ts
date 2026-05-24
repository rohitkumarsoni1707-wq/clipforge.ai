import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { prisma } from "@/lib/prisma";
import { generateUploadUrl, videoKey } from "@/lib/s3";
import { SUPPORTED_MIME_TYPES, PLANS } from "@/lib/constants";
import { v4 as uuidv4 } from "uuid";

/* ── POST /api/videos/upload ──
   Handles both direct file uploads and YouTube URL imports.
   Returns a presigned S3/R2 upload URL + video record ID.
*/
export async function POST(req: NextRequest) {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Get or create DB user
    const user = await prisma.user.findUnique({ where: { clerkId: userId } });
    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }
    if (user.isBanned) {
      return NextResponse.json({ error: "Account suspended" }, { status: 403 });
    }

    const body = await req.json();
    const { type, filename, contentType, fileSize, youtubeUrl } = body;

    // ── YouTube URL import ──
    if (type === "youtube" && youtubeUrl) {
      const isValidYt =
        youtubeUrl.includes("youtube.com/watch") ||
        youtubeUrl.includes("youtu.be/");

      if (!isValidYt) {
        return NextResponse.json({ error: "Invalid YouTube URL" }, { status: 400 });
      }

      const videoId = uuidv4();
      const storageKey = videoKey(user.id, videoId, "source.mp4");

      const video = await prisma.video.create({
        data: {
          id: videoId,
          userId: user.id,
          title: "YouTube Video",
          sourceUrl: youtubeUrl,
          sourceType: "youtube",
          storageKey,
          storageUrl: "",
          duration: 0,
          width: 1920,
          height: 1080,
          fileSize: 0,
          format: "mp4",
          status: "UPLOADING",
        },
      });

      // TODO: Queue YouTube download job via BullMQ
      // await videoProcessingQueue.add("download-youtube", { videoId: video.id, url: youtubeUrl });

      return NextResponse.json({
        data: { videoId: video.id, type: "youtube" },
        message: "YouTube video queued for download",
      });
    }

    // ── Direct file upload ──
    if (!filename || !contentType || !fileSize) {
      return NextResponse.json(
        { error: "filename, contentType, and fileSize are required" },
        { status: 400 }
      );
    }

    // Validate mime type
    if (!SUPPORTED_MIME_TYPES.includes(contentType as any)) {
      return NextResponse.json(
        { error: `Unsupported file type. Allowed: ${SUPPORTED_MIME_TYPES.join(", ")}` },
        { status: 400 }
      );
    }

    // Check plan file size limit
    const planKey = user.plan as keyof typeof PLANS;
    const maxSizeMB = PLANS[planKey]?.limits.maxFileSizeMB ?? 500;
    const fileSizeMB = fileSize / (1024 * 1024);

    if (fileSizeMB > maxSizeMB) {
      return NextResponse.json(
        { error: `File too large. Your ${user.plan} plan supports up to ${maxSizeMB} MB.` },
        { status: 413 }
      );
    }

    // Check storage limit
    const remainingStorageMB = user.storageLimit - user.storageUsedMB;
    if (fileSizeMB > remainingStorageMB) {
      return NextResponse.json(
        { error: "Storage limit exceeded. Please upgrade your plan or delete old videos." },
        { status: 413 }
      );
    }

    // Generate video ID and storage key
    const videoId = uuidv4();
    const ext = filename.split(".").pop() || "mp4";
    const storageKey = videoKey(user.id, videoId, `original.${ext}`);

    // Create DB record
    const video = await prisma.video.create({
      data: {
        id: videoId,
        userId: user.id,
        title: filename.replace(/\.[^.]+$/, ""),
        originalFilename: filename,
        sourceType: "upload",
        storageKey,
        storageUrl: "",
        duration: 0,
        width: 0,
        height: 0,
        fileSize: Math.round(fileSize),
        format: ext,
        status: "UPLOADING",
      },
    });

    // Generate presigned upload URL (valid for 1 hour)
    const uploadUrl = await generateUploadUrl(storageKey, contentType, 3600);

    return NextResponse.json({
      data: {
        videoId: video.id,
        uploadUrl,
        storageKey,
        expiresIn: 3600,
      },
    });
  } catch (error) {
    console.error("[video/upload] Error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
