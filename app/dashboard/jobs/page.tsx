import { Briefcase } from "lucide-react";

export default function JobsPage() {
  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold mb-1">Job Matches</h1>
        <p className="text-gray-500 dark:text-gray-400">Jobs matched with your resume skills</p>
      </div>
      <div className="text-center py-20 text-gray-400">
        <Briefcase className="w-12 h-12 mx-auto mb-4 opacity-50" />
        <p className="text-lg font-medium mb-2">No jobs scraped yet</p>
        <p className="text-sm">Upload your resume first, then we&apos;ll find matching jobs for you.</p>
      </div>
    </div>
  );
}
