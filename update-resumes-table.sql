-- Update resumes table to support AI Resume Builder
-- Drop existing table if it exists
DROP TABLE IF EXISTS resumes;

-- Create new resumes table with proper schema
CREATE TABLE resumes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  style TEXT DEFAULT 'modern' CHECK (style IN ('modern', 'classic', 'minimal')),
  content_json JSONB NOT NULL,
  markdown TEXT,
  pdf_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create index for faster queries
CREATE INDEX idx_resumes_user_id ON resumes(user_id);
CREATE INDEX idx_resumes_created_at ON resumes(created_at DESC);

-- Enable RLS (Row Level Security)
ALTER TABLE resumes ENABLE ROW LEVEL SECURITY;

-- Create policy to allow users to only see their own resumes
CREATE POLICY "Users can view their own resumes" ON resumes
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own resumes" ON resumes
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own resumes" ON resumes
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own resumes" ON resumes
  FOR DELETE USING (auth.uid() = user_id);
