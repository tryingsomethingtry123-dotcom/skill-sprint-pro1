import { supabase } from '../integrations/supabase/client';
import type { ResumeInput, ResumeContent, ResumeStyle, ResumeDocument } from '../types/resume';

export async function saveResume(
  userId: string,
  title: string,
  content: ResumeContent,
  style: ResumeStyle = 'modern',
  markdown?: string
): Promise<ResumeDocument> {
  const { data, error } = await supabase
    .from('resumes')
    .insert({
      user_id: userId,
      title,
      style,
      content_json: content,
      markdown,
    })
    .select()
    .single();

  if (error) {
    console.error('Error saving resume:', error);
    throw new Error('Failed to save resume');
  }

  return data as ResumeDocument;
}

export async function getUserResumes(userId: string): Promise<ResumeDocument[]> {
  const { data, error } = await supabase
    .from('resumes')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })
    .limit(10);

  if (error) {
    console.error('Error fetching resumes:', error);
    throw new Error('Failed to fetch resumes');
  }

  return data as ResumeDocument[];
}

export async function getResumeById(resumeId: string): Promise<ResumeDocument | null> {
  const { data, error } = await supabase
    .from('resumes')
    .select('*')
    .eq('id', resumeId)
    .single();

  if (error) {
    if (error.code === 'PGRST116') {
      return null; // Not found
    }
    console.error('Error fetching resume:', error);
    throw new Error('Failed to fetch resume');
  }

  return data as ResumeDocument;
}

export async function updateResume(
  resumeId: string,
  updates: Partial<{
    title: string;
    style: ResumeStyle;
    content_json: ResumeContent;
    markdown: string;
  }>
): Promise<ResumeDocument> {
  const { data, error } = await supabase
    .from('resumes')
    .update(updates)
    .eq('id', resumeId)
    .select()
    .single();

  if (error) {
    console.error('Error updating resume:', error);
    throw new Error('Failed to update resume');
  }

  return data as ResumeDocument;
}

export async function deleteResume(resumeId: string): Promise<void> {
  const { error } = await supabase
    .from('resumes')
    .delete()
    .eq('id', resumeId);

  if (error) {
    console.error('Error deleting resume:', error);
    throw new Error('Failed to delete resume');
  }
}

