// ==========================================
// Applly — Core TypeScript Types
// ==========================================

export interface Profile {
  id: string;
  full_name: string;
  email: string;
  phone: string | null;
  linkedin_url: string | null;
  portfolio_url: string | null;
  location: string | null;
  skills: string[];
  experience_summary: string | null;
  created_at: string;
  updated_at: string;
}

export interface Resume {
  id: string;
  user_id: string;
  file_url: string;
  file_name: string;
  extracted_text: string | null;
  extracted_skills: string[];
  is_primary: boolean;
  created_at: string;
}

export interface Job {
  id: string;
  title: string;
  company: string;
  location: string | null;
  description: string | null;
  requirements: string | null;
  job_url: string;
  source: string;
  hr_email: string | null;
  scraped_at: string;
  is_active: boolean;
}

export interface JobMatch {
  id: string;
  user_id: string;
  resume_id: string;
  job_id: string;
  match_score: number;
  matched_skills: string[];
  missing_skills: string[];
  created_at: string;
  // Joined data
  job?: Job;
}

export interface Application {
  id: string;
  user_id: string;
  job_id: string;
  tailored_resume_url: string | null;
  email_subject: string | null;
  email_body: string | null;
  status: 'draft' | 'ready' | 'sent' | 'replied' | 'rejected';
  sent_at: string | null;
  created_at: string;
  // Joined data
  job?: Job;
}
