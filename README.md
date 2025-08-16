# SkillSprint Pro

A comprehensive AI-powered career development platform with resume building, skill analysis, and professional growth tools.

## Features

### 🚀 AI Resume Builder
- **Professional Templates**: Modern, Classic, and Minimal designs
- **ATS-Optimized Content**: AI-generated content that passes Applicant Tracking Systems
- **PDF Export**: Download your resume as a professional PDF
- **Template Switching**: Preview your resume in different styles instantly
- **Smart Content Generation**: Uses Hugging Face AI to create compelling, quantified achievements

### 📊 Skill Analysis
- Comprehensive skill assessment and tracking
- AI-powered skill gap analysis
- Professional development recommendations

### 💼 Dashboard
- Recent documents management
- Quick access to all your resumes
- Professional statistics and insights

## Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Supabase account
- Hugging Face API key

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd skill-sprint-pro-main
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env.local` file in the root directory:
   ```env
   # Supabase Configuration
   VITE_SUPABASE_URL=your_supabase_url_here
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key_here
   
   # AI Configuration
   VITE_HUGGINGFACE_API_KEY=your_huggingface_api_key_here
   ```

4. **Set up the database**
   Run the SQL script to create the resumes table:
   ```sql
   -- Copy and run the contents of update-resumes-table.sql in your Supabase SQL editor
   ```

5. **Start the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to `http://localhost:5173`

## API Keys Setup

### Hugging Face API Key
1. Go to [Hugging Face](https://huggingface.co/)
2. Create an account or sign in
3. Go to Settings → Access Tokens
4. Create a new token with "read" permissions
5. Copy the token to your `.env.local` file

### Supabase Setup
1. Create a new project at [Supabase](https://supabase.com/)
2. Go to Settings → API
3. Copy the URL and anon key to your `.env.local` file
4. Run the database migration script in the SQL editor

## Usage

### Creating Your First Resume
1. Sign up or log in to your account
2. Navigate to the Dashboard
3. Click "Generate Resume" in the AI Resume Builder card
4. Fill in your personal information, skills, experience, and education
5. Click "Generate Resume" to create AI-optimized content
6. Choose your preferred template (Modern, Classic, or Minimal)
7. Download as PDF or save to your dashboard

### Managing Resumes
- View all your resumes in the Dashboard
- Click "View" to preview any resume
- Switch between templates in the preview
- Download PDFs directly from the dashboard
- Edit existing resumes to update content

## Tech Stack

- **Frontend**: React 18, TypeScript, Tailwind CSS
- **UI Components**: shadcn/ui, Radix UI
- **State Management**: React Hook Form, React Query
- **AI Integration**: Hugging Face Inference API
- **Database**: Supabase (PostgreSQL)
- **PDF Generation**: jsPDF
- **Authentication**: Supabase Auth

## Project Structure

```
src/
├── components/
│   ├── resume/
│   │   └── templates/          # Resume template components
│   └── ui/                     # Reusable UI components
├── hooks/                      # Custom React hooks
├── lib/                        # Utility functions
│   ├── ai.ts                   # AI integration
│   └── pdf.ts                  # PDF export utilities
├── pages/                      # Page components
├── services/                   # API service functions
├── types/                      # TypeScript type definitions
└── integrations/
    └── supabase/               # Supabase client and types
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support, please open an issue in the GitHub repository or contact the development team.
