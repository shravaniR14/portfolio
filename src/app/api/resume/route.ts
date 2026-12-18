import { getSupabaseClient, isSupabaseConfigured } from "@/lib/supabase";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET() {
  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      {
        error:
          "Supabase URL in .env.local must be your project URL (https://<project-ref>.supabase.co), not https://supabase.co.",
      },
      { status: 503 }
    );
  }

  const supabase = getSupabaseClient();
  if (!supabase) {
    return NextResponse.json(
      { error: "Supabase client could not be initialized." },
      { status: 503 }
    );
  }

  const bucket = process.env.NEXT_PUBLIC_RESUME_BUCKET?.trim() || "resumes";
  const configuredFile =
    process.env.NEXT_PUBLIC_RESUME_FILE?.trim() ||
    "Shravani_Rudrawar_Resume.pdf";

  let targetFile = configuredFile;
  let { data: blob, error } = await supabase.storage
    .from(bucket)
    .download(targetFile);

  // Fallback: if exact filename differs, pick the first PDF in the bucket
  if (error || !blob) {
    const { data: files, error: listError } = await supabase.storage
      .from(bucket)
      .list("", { limit: 25 });

    if (!listError && files && files.length > 0) {
      const pdfFile = files.find((f) =>
        f.name.toLowerCase().endsWith(".pdf")
      );
      if (pdfFile) {
        targetFile = pdfFile.name;
        const retry = await supabase.storage.from(bucket).download(targetFile);
        blob = retry.data;
        error = retry.error;
      }
    }
  }

  if (error || !blob) {
    return NextResponse.json(
      {
        error: `Could not find "${configuredFile}" in Supabase Storage bucket "${bucket}". Upload your PDF to Storage -> ${bucket} and ensure the bucket is public.`,
      },
      { status: 404 }
    );
  }

  const arrayBuffer = await blob.arrayBuffer();

  return new NextResponse(arrayBuffer, {
    status: 200,
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${targetFile}"`,
      "Cache-Control": "no-store",
    },
  });
}
