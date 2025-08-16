export type ResumeInput = {
  name: string;
  email: string;
  phone?: string;
  location?: string;
  summary?: string;
  skills: string[];
  experience: {
    role: string;
    company: string;
    start: string;
    end?: string;
    achievements?: string[];
  }[];
  education: {
    degree: string;
    school: string;
    start: string;
    end?: string;
    gpa?: string;
  }[];
  extras?: string[];
  targetRole?: string;
};

export type ResumeContent = {
  header: {
    name: string;
    email: string;
    phone?: string;
    location?: string;
  };
  summary: string;
  skills: string[];
  experience: {
    role: string;
    company: string;
    start: string;
    end?: string;
    bullets: string[];
  }[];
  education: {
    degree: string;
    school: string;
    start: string;
    end?: string;
    details?: string[];
  }[];
  extras?: string[];
  ats_keywords: string[];
};

export type ResumeStyle = 'modern' | 'classic' | 'minimal';

export type ResumeDocument = {
  id: string;
  user_id: string;
  title: string;
  style: ResumeStyle;
  content_json: ResumeContent;
  markdown?: string;
  pdf_url?: string;
  created_at: string;
};
