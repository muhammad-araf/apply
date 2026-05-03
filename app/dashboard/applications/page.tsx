import { Send } from "lucide-react";

export default function ApplicationsPage() {
  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold mb-1">Applications</h1>
        <p className="text-gray-500 dark:text-gray-400">Track your job applications</p>
      </div>
      <div className="text-center py-20 text-gray-400">
        <Send className="w-12 h-12 mx-auto mb-4 opacity-50" />
        <p className="text-lg font-medium mb-2">No applications yet</p>
        <p className="text-sm">Your sent applications will appear here.</p>
      </div>
    </div>
  );
}
