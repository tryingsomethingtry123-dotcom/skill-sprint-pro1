# AI Resume Builder Setup Guide

## Quick Setup Instructions

### 1. Environment Variables
Create a `.env.local` file in the root directory with the following variables:

```env
# Supabase Configuration
VITE_SUPABASE_URL=your_supabase_url_here
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key_here

# AI Configuration
VITE_HUGGINGFACE_API_KEY=your_huggingface_api_key_here
```

### 2. Database Setup
Run the following SQL in your Supabase SQL Editor:

```sql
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
```

### 3. API Keys Setup

#### Hugging Face API Key
1. Go to [Hugging Face](https://huggingface.co/)
2. Create an account or sign in
3. Go to Settings → Access Tokens
4. Create a new token with "read" permissions
5. Copy the token to your `.env.local` file

#### Supabase Setup
1. Create a new project at [Supabase](https://supabase.com/)
2. Go to Settings → API
3. Copy the URL and anon key to your `.env.local` file
4. Run the database migration script in the SQL editor

### 4. Start the Application
```bash
npm run dev
```

## Features Implemented

✅ **AI Resume Generation**
- Uses Hugging Face Mistral-7B-Instruct model
- Generates ATS-optimized content with quantified achievements
- Creates professional summaries and bullet points

✅ **Professional Templates**
- Modern: Colorful gradient header with clean layout
- Classic: Traditional black and white design
- Minimal: Clean, simple design with subtle styling

✅ **PDF Export**
- Uses jsPDF for high-quality PDF generation
- Maintains template styling in PDF format
- Automatic filename generation

✅ **Database Integration**
- Saves resumes to Supabase with proper schema
- Row Level Security for user data protection
- Recent documents display in dashboard

✅ **User Experience**
- Form validation with React Hook Form
- Loading states and error handling
- Toast notifications for user feedback
- Template switching with instant preview

## File Structure

```
src/
├── components/
│   ├── resume/
│   │   └── templates/          # Resume template components
│   │       ├── Modern.tsx      # Modern template design
│   │       ├── Classic.tsx     # Classic template design
│   │       └── Minimal.tsx     # Minimal template design
│   └── ui/                     # Reusable UI components
├── lib/
│   ├── ai.ts                   # AI integration with Hugging Face
│   └── pdf.ts                  # PDF export utilities
├── pages/
│   ├── ResumeBuilder.tsx       # Main resume builder form
│   └── ResumePreview.tsx       # Resume preview and editing
├── services/
│   └── resumeService.ts        # Database operations
├── types/
│   └── resume.ts               # TypeScript type definitions
└── integrations/
    └── supabase/               # Supabase client and types
```

## Usage Flow

1. **Create Resume**: Fill out the form with personal info, skills, experience, and education
2. **Generate Content**: Click "Generate Resume" to create AI-optimized content
3. **Preview & Customize**: Switch between templates and preview the result
4. **Save & Export**: Save to dashboard and download as PDF

## Troubleshooting

### Common Issues

1. **AI Generation Fails**
   - Check your Hugging Face API key is valid
   - Ensure the API key has read permissions
   - Verify the model endpoint is accessible

2. **Database Errors**
   - Run the SQL migration script in Supabase
   - Check your Supabase URL and anon key
   - Verify RLS policies are properly set

3. **PDF Export Issues**
   - Ensure jsPDF is properly installed
   - Check browser console for errors
   - Try refreshing the page

### Support
For additional help, check the main README.md file or open an issue in the repository.
