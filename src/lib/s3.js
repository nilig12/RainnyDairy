import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

const s3 = new S3Client({
  region: process.env.AWS_REGION,
  credentials: {
    accessKeyId:     process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  },
});

/**
 * @param {string} folder  - e.g. "products", "blogs", "avatars"
 * @param {string} fileName
 * @param {string} fileType - MIME type e.g. "image/png"
 * @returns {{ uploadUrl: string, imageUrl: string }}
 */
export async function getPresignedUploadUrl(folder, fileName, fileType) {
  const key = `${folder}/${Date.now()}-${fileName.replace(/\s+/g, "-")}`;

  const command = new PutObjectCommand({
    Bucket:      process.env.AWS_S3_BUCKET_NAME,
    Key:         key,
    ContentType: fileType,
  });

  const uploadUrl = await getSignedUrl(s3, command, { expiresIn: 60 });
  const imageUrl  = `${process.env.CLOUDFRONT_URL}/${key}`;

  return { uploadUrl, imageUrl };
}
