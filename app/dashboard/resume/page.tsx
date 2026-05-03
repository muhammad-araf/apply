import { createClient } from "@/lib/supabase/server";
import { ResumeUploader } from "@/components/dashboard/resume-uploader";
import { ResumeList } from "@/components/dashboard/resume-list";

export default async function ResumePage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  const { data: resumes } = await supabase
    .from("resumes")
    .select("*")
    .eq("user_id", user!.id)
    .order("created_at", { ascending: false });

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl font-bold mb-1">My Resume</h1>
        <p className="text-gray-500 dark:text-gray-400">
          Upload your CV and we&apos;ll extract skills automatically
        </p>
      </div>

      <ResumeUploader userId={user!.id} />
      <ResumeList resumes={resumes || []} />
    </div>
  );
}
