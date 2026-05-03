import { createClient } from "@/lib/supabase/server";
import { FileText, Briefcase, Send, Upload } from "lucide-react";
import Link from "next/link";

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  const { count: resumeCount } = await supabase
    .from("resumes").select("*", { count: "exact", head: true }).eq("user_id", user!.id);
  const { count: jobCount } = await supabase
    .from("jobs").select("*", { count: "exact", head: true });
  const { count: appCount } = await supabase
    .from("applications").select("*", { count: "exact", head: true }).eq("user_id", user!.id);

  const stats = [
    { label: "Resumes", value: resumeCount || 0, icon: FileText, color: "from-blue-500 to-cyan-500", href: "/dashboard/resume" },
    { label: "Jobs Found", value: jobCount || 0, icon: Briefcase, color: "from-brand-500 to-brand-600", href: "/dashboard/jobs" },
    { label: "Applications", value: appCount || 0, icon: Send, color: "from-emerald-500 to-teal-500", href: "/dashboard/applications" },
  ];

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl font-bold mb-1">Welcome back! 👋</h1>
        <p className="text-gray-500 dark:text-gray-400">Here&apos;s your application overview</p>
      </div>

      {/* Stats */}
      <div className="grid sm:grid-cols-3 gap-4">
        {stats.map((s) => (
          <Link key={s.label} href={s.href} className="group p-5 rounded-2xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 hover:border-brand-200 dark:hover:border-brand-800 transition-all hover:shadow-lg hover:-translate-y-0.5">
            <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${s.color} flex items-center justify-center mb-3`}>
              <s.icon className="w-5 h-5 text-white" />
            </div>
            <p className="text-3xl font-bold">{s.value}</p>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{s.label}</p>
          </Link>
        ))}
      </div>

      {/* Quick actions */}
      <div className="p-6 rounded-2xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800">
        <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
        <div className="grid sm:grid-cols-2 gap-3">
          <Link href="/dashboard/resume" className="flex items-center gap-3 p-4 rounded-xl bg-brand-50 dark:bg-brand-900/20 text-brand-700 dark:text-brand-400 hover:bg-brand-100 dark:hover:bg-brand-900/30 transition">
            <Upload className="w-5 h-5" />
            <span className="font-medium">Upload Resume</span>
          </Link>
          <Link href="/dashboard/jobs" className="flex items-center gap-3 p-4 rounded-xl bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400 hover:bg-emerald-100 dark:hover:bg-emerald-900/30 transition">
            <Briefcase className="w-5 h-5" />
            <span className="font-medium">Browse Jobs</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
