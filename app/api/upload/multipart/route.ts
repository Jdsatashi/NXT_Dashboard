import { NextResponse } from "next/server";
import { Upload } from "@aws-sdk/lib-storage";
import { r2Client } from "@/lib/r2";
import ENV from "@/utils/env";

export async function POST(req: Request) {
  const formData = await req.formData();
  const file = formData.get("file") as File;
  const key = formData.get("key") as string;
  const bucket = ENV.CLF_BUCKET!;

  if (!file)
    return NextResponse.json({ error: "Missing file" }, { status: 400 });

  const buffer = Buffer.from(await file.arrayBuffer());

  const upload = new Upload({
    client: r2Client,
    params: {
      Bucket: bucket,
      Key: key,
      Body: buffer,
      ContentType: file.type || "application/octet-stream",
    },
    partSize: 10 * 1024 * 1024, // 10MB/chunk
    leavePartsOnError: false,
  });

  await upload.done();

  return NextResponse.json({ message: "Multipart upload complete", key });
}

export async function GET(req: Request) {
  return NextResponse.json({ message: "Hello World!" });
}
