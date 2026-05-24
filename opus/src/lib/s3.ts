import {
  S3Client,
  PutObjectCommand,
  GetObjectCommand,
  DeleteObjectCommand,
  HeadObjectCommand,
} from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

/* ── S3 / Cloudflare R2 Client ──
   Cloudflare R2 uses S3-compatible API — just set STORAGE_ENDPOINT
   to https://<ACCOUNT_ID>.r2.cloudflarestorage.com
   Leave STORAGE_ENDPOINT empty to use standard AWS S3.
*/
const s3Client = new S3Client({
  region: process.env.STORAGE_REGION || "auto",
  endpoint: process.env.STORAGE_ENDPOINT, // R2 endpoint or undefined for S3
  credentials: {
    accessKeyId: process.env.STORAGE_ACCESS_KEY!,
    secretAccessKey: process.env.STORAGE_SECRET_KEY!,
  },
  // Required for Cloudflare R2
  forcePathStyle: !!process.env.STORAGE_ENDPOINT,
});

const BUCKET = process.env.STORAGE_BUCKET!;
const CDN_URL = process.env.STORAGE_CDN_URL || "";

/** Get public CDN URL for a storage key */
export function getPublicUrl(key: string): string {
  if (CDN_URL) return `${CDN_URL}/${key}`;
  return `https://${BUCKET}.s3.${process.env.STORAGE_REGION}.amazonaws.com/${key}`;
}

/** Generate a pre-signed URL for uploading a file (PUT) */
export async function generateUploadUrl(
  key: string,
  contentType: string,
  expiresIn = 3600
): Promise<string> {
  const command = new PutObjectCommand({
    Bucket: BUCKET,
    Key: key,
    ContentType: contentType,
  });
  return getSignedUrl(s3Client, command, { expiresIn });
}

/** Generate a pre-signed URL for downloading a file (GET) */
export async function generateDownloadUrl(
  key: string,
  expiresIn = 3600,
  filename?: string
): Promise<string> {
  const command = new GetObjectCommand({
    Bucket: BUCKET,
    Key: key,
    ResponseContentDisposition: filename
      ? `attachment; filename="${filename}"`
      : undefined,
  });
  return getSignedUrl(s3Client, command, { expiresIn });
}

/** Delete a file from storage */
export async function deleteFile(key: string): Promise<void> {
  await s3Client.send(new DeleteObjectCommand({ Bucket: BUCKET, Key: key }));
}

/** Check if a file exists and get its metadata */
export async function getFileMetadata(key: string) {
  try {
    const response = await s3Client.send(
      new HeadObjectCommand({ Bucket: BUCKET, Key: key })
    );
    return {
      exists: true,
      size: response.ContentLength,
      contentType: response.ContentType,
      lastModified: response.LastModified,
    };
  } catch {
    return { exists: false };
  }
}

/** Generate storage key for a video */
export function videoKey(userId: string, videoId: string, filename: string): string {
  return `videos/${userId}/${videoId}/${filename}`;
}

/** Generate storage key for a clip */
export function clipKey(userId: string, clipId: string): string {
  return `clips/${userId}/${clipId}/output.mp4`;
}

/** Generate storage key for a thumbnail */
export function thumbnailKey(userId: string, id: string): string {
  return `thumbnails/${userId}/${id}/thumb.jpg`;
}

export { s3Client, BUCKET };
