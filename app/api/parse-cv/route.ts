import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { extractSkills } from "@/lib/engine/keywords";
import pdf from "pdf-parse";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient();

    // Verify auth
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const formData = await request.formData();
    const file = formData.get("file") as File | null;
    const userId = formData.get("userId") as string;
    const fileUrl = formData.get("fileUrl") as string;
    const fileName = formData.get("fileName") as string;

    if (!file || !userId || !fileUrl || !fileName) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    // Read the PDF file as buffer
    const buffer = Buffer.from(await file.arrayBuffer());

    // Handle CommonJS default export mismatch
    const pdfParse = (pdf as any).default || pdf;

    // Parse the CV
    const pdfData = await pdfParse(buffer);
    const extractedText = pdfData.text;

    // Extract skills using rule-based engine
    const skills = extractSkills(extractedText);

    // Save to database
    const { data: resume, error: dbError } = await supabase
      .from("resumes")
      .insert({
        user_id: userId,
        file_url: fileUrl,
        file_name: fileName,
        extracted_text: extractedText,
        extracted_skills: skills,
        is_primary: true,
      })
      .select()
      .single();

    if (dbError) {
      return NextResponse.json({ error: dbError.message }, { status: 500 });
    }

    // Also update profile skills (merge with existing)
    const { data: profile } = await supabase
      .from("profiles")
      .select("skills")
      .eq("id", userId)
      .single();

    const existingSkills = profile?.skills || [];
    const mergedSkills = Array.from(new Set([...existingSkills, ...skills]));

    await supabase
      .from("profiles")
      .update({ skills: mergedSkills, updated_at: new Date().toISOString() })
      .eq("id", userId);

    return NextResponse.json({
      success: true,
      resume,
      skills,
      text_length: extractedText.length,
    });
  } catch (err: unknown) {
    console.error("CV parse error:", err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to parse CV" },
      { status: 500 }
    );
  }
}
