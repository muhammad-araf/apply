"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Upload, FileText, Loader2, CheckCircle, AlertCircle } from "lucide-react";

interface ResumeUploaderProps {
  userId: string;
}

export function ResumeUploader({ userId }: ResumeUploaderProps) {
  const [dragActive, setDragActive] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [status, setStatus] = useState<"idle" | "uploading" | "parsing" | "done" | "error">("idle");
  const [error, setError] = useState("");
  const router = useRouter();

  const handleFile = useCallback(async (file: File) => {
    if (file.type !== "application/pdf") {
      setError("Please upload a PDF file");
      setStatus("error");
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setError("File must be less than 10MB");
      setStatus("error");
      return;
    }

    setUploading(true);
    setError("");
    setStatus("uploading");

    try {
      const supabase = createClient();
      const fileName = `${userId}/${Date.now()}-${file.name}`;

      // 1. Upload to Supabase Storage
      const { error: uploadError } = await supabase.storage
        .from("resumes")
        .upload(fileName, file);

      if (uploadError) throw new Error(uploadError.message);

      // 2. Get public URL
      const { data: urlData } = supabase.storage.from("resumes").getPublicUrl(fileName);

      // 3. Parse the CV
      setStatus("parsing");
      const formData = new FormData();
      formData.append("file", file);
      formData.append("userId", userId);
      formData.append("fileUrl", urlData.publicUrl);
      formData.append("fileName", file.name);

      const res = await fetch("/api/parse-cv", { method: "POST", body: formData });
      const result = await res.json();

      if (!res.ok) throw new Error(result.error || "Failed to parse CV");

      setStatus("done");
      setTimeout(() => {
        router.refresh();
        setStatus("idle");
      }, 2000);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Upload failed");
      setStatus("error");
    } finally {
      setUploading(false);
    }
  }, [userId, router]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  }, [handleFile]);

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  }, [handleFile]);

  return (
    <div
      className={`relative p-8 rounded-2xl border-2 border-dashed transition-all ${
        dragActive
          ? "border-brand-500 bg-brand-50 dark:bg-brand-900/20"
          : status === "error"
          ? "border-red-300 dark:border-red-800 bg-red-50 dark:bg-red-900/10"
          : status === "done"
          ? "border-emerald-300 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-900/10"
          : "border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 hover:border-brand-300 dark:hover:border-brand-700"
      }`}
      onDragOver={(e) => { e.preventDefault(); setDragActive(true); }}
      onDragLeave={() => setDragActive(false)}
      onDrop={handleDrop}
    >
      <input
        type="file"
        accept="application/pdf"
        onChange={handleChange}
        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        disabled={uploading}
        id="resume-upload"
      />
      <div className="text-center">
        {status === "uploading" && (
          <>
            <Loader2 className="w-10 h-10 text-brand-500 mx-auto mb-3 animate-spin" />
            <p className="text-sm font-medium">Uploading resume...</p>
          </>
        )}
        {status === "parsing" && (
          <>
            <Loader2 className="w-10 h-10 text-brand-500 mx-auto mb-3 animate-spin" />
            <p className="text-sm font-medium">Extracting skills from your CV...</p>
          </>
        )}
        {status === "done" && (
          <>
            <CheckCircle className="w-10 h-10 text-emerald-500 mx-auto mb-3" />
            <p className="text-sm font-medium text-emerald-700 dark:text-emerald-400">Resume uploaded & parsed!</p>
          </>
        )}
        {status === "error" && (
          <>
            <AlertCircle className="w-10 h-10 text-red-400 mx-auto mb-3" />
            <p className="text-sm font-medium text-red-600 dark:text-red-400">{error}</p>
            <p className="text-xs text-gray-400 mt-1">Try again</p>
          </>
        )}
        {status === "idle" && (
          <>
            <div className="w-14 h-14 rounded-2xl bg-brand-50 dark:bg-brand-900/30 flex items-center justify-center mx-auto mb-4">
              <Upload className="w-7 h-7 text-brand-500" />
            </div>
            <p className="font-medium mb-1">
              Drop your PDF here or{" "}
              <span className="text-brand-600 dark:text-brand-400">browse</span>
            </p>
            <p className="text-xs text-gray-400">PDF only, max 10MB</p>
          </>
        )}
      </div>
    </div>
  );
}
