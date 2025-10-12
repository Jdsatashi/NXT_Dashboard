import { S3Client } from "@aws-sdk/client-s3";

export const r2Client = new S3Client({
  region: "auto",
  endpoint: process.env.NEXT_PUBLIC_CLF_ENDPOINT,
  credentials: {
    accessKeyId: process.env.NEXT_PUBLIC_CLF_ACCESS_ID!,
    secretAccessKey: process.env.NEXT_PUBLIC_CLF_ACCESS_SECRET!,
  },
});
