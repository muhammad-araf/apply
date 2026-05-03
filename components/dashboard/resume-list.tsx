"use client";

import { FileText, Star, Trash2 } from "lucide-react";
import type { Resume } from "@/types";

interface ResumeListProps {
  resumes: Resume[];
}

export function ResumeList({ resumes }: ResumeListProps) {
  if (resumes.length === 0) {
    return (
      <div className="text-center py-12 text-gray-400">
        <FileText className="w-10 h-10 mx-auto mb-3 opacity-50" />
        <p className="text-sm">No resumes uploaded yet</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold">Uploaded Resumes</h3>
      {resumes.map((resume) => (
        <div
          key={resume.id}
          className="p-5 rounded-2xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 hover:border-brand-200 dark:hover:border-brand-800 transition"
        >
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-brand-50 dark:bg-brand-900/30 flex items-center justify-center">
                <FileText className="w-5 h-5 text-brand-500" />
              </div>
              <div>
                <p className="font-medium text-sm">{resume.file_name}</p>
                <p className="text-xs text-gray-400">
                  {new Date(resume.created_at).toLocaleDateString()}
                  {resume.is_primary && (
                    <span className="ml-2 inline-flex items-center gap-1 text-amber-500">
                      <Star className="w-3 h-3" /> Primary
                    </span>
                  )}
                </p>
              </div>
            </div>
          </div>

          {/* Extracted Skills */}
          {resume.extracted_skills.length > 0 && (
            <div>
              <p className="text-xs text-gray-500 mb-2 font-medium">
                Extracted Skills ({resume.extracted_skills.length})
              </p>
              <div className="flex flex-wrap gap-1.5">
                {resume.extracted_skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-2.5 py-1 text-xs font-medium rounded-full bg-brand-50 dark:bg-brand-900/30 text-brand-700 dark:text-brand-400"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
