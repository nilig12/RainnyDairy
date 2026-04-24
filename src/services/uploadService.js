import { getPresignedUploadUrl } from "@/lib/s3";

export async function getUploadUrl({ folder = "products", fileName, fileType }) {
  if (!fileName || !fileType) throw { status: 400, message: "fileName and fileType are required" };
  return getPresignedUploadUrl(folder, fileName, fileType);
}
