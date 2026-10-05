import { PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

// TODO: Migrate to Bun's S3 implementation?
const s3Client = new S3Client({
  region: Bun.env.AWS_BUCKET_REGION!,
  credentials: {
    accessKeyId: Bun.env.AWS_ACCESS_KEY!,
    secretAccessKey: Bun.env.AWS_SECRET_ACCESS_KEY!,
  },
});

export const createSignedUrl = async (fileName: string, fileSize: number) => {
  const putObjectCommand = new PutObjectCommand({
    Bucket: Bun.env.AWS_BUCKET_NAME!,
    Key: fileName,
    ContentLength: fileSize,
  });

  const signedUrl = await getSignedUrl(s3Client, putObjectCommand, {
    expiresIn: 60,
  });

  return signedUrl;
};

export const getVideoUrl = async (videoId: string, size: number) => {
  const videoPath = `videos/${videoId}.mp4`;
  return createSignedUrl(videoPath, size);
};

export const getThumbnailUrl = async (videoId: string, size: number) => {
  const thumbnailPath = `thumbnails/${videoId}.jpeg`;
  return createSignedUrl(thumbnailPath, size);
};
