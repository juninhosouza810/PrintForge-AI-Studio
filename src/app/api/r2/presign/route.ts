import { NextResponse } from "next/server";
import { PutObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { r2Client, R2_BUCKET } from "@/lib/r2";

export async function POST(req: Request) {
  try {
    const { filename, contentType, projectId } = await req.json();
    const safeName = String(filename || "modelo.stl").replace(/[^a-zA-Z0-9._-]/g, "_");
    const safeProject = String(projectId || "default").replace(/[^a-zA-Z0-9_-]/g, "_");
    const key = `projects/${safeProject}/${Date.now()}-${safeName}`;

    const command = new PutObjectCommand({
      Bucket: R2_BUCKET,
      Key: key,
      ContentType: contentType || "model/stl",
    });

    const uploadUrl = await getSignedUrl(r2Client, command, { expiresIn: 300 });
    return NextResponse.json({
      uploadUrl,
      key,
      publicUrl: `${process.env.R2_PUBLIC_URL}/${key}`,
    });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Falha ao gerar URL assinada do R2" }, { status: 500 });
  }
}
