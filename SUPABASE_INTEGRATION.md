# SkillSprint Supabase Integration Guide

This guide explains how to use the comprehensive Supabase integration for the SkillSprint SaaS application.

## 🗄️ Database Setup

First, run these SQL commands in your Supabase SQL editor to create the required tables:

```sql
-- Enable UUID extension if not already enabled
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create Users table
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create Resumes table
CREATE TABLE resumes (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    content TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create SkillReports table
CREATE TABLE skill_reports (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    skills JSONB,
    ai_summary TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX idx_resumes_user_id ON resumes(user_id);
CREATE INDEX idx_skill_reports_user_id ON skill_reports(user_id);
CREATE INDEX idx_users_email ON users(email);
```

## 📁 File Structure

The integration consists of the following files:

```
src/
├── integrations/supabase/
│   ├── client.ts          # Supabase client configuration
│   └── types.ts           # TypeScript types for database schema
├── services/
│   ├── authService.ts     # Authentication service
│   ├── resumeService.ts   # Resume CRUD operations
│   └── skillReportService.ts # Skill report CRUD operations
├── hooks/
│   └── useAuth.ts         # React hook for authentication
└── components/
    ├── AuthForms.tsx      # Authentication forms
    ├── ResumeManager.tsx  # Resume management components
    ├── SkillReportManager.tsx # Skill report management
    └── Dashboard.tsx      # Main dashboard component
```

## 🔐 Authentication

### Using the Auth Hook

```tsx
import { useAuth } from '@/hooks/useAuth';

function MyComponent() {
  const { user, loading, signUp, signIn, signOut } = useAuth();

  if (loading) return <div>Loading...</div>;
  
  if (!user) {
    return <SignInForm />;
  }

  return (
    <div>
      <p>Welcome, {user.email}!</p>
      <button onClick={signOut}>Sign Out</button>
    </div>
  );
}
```

### Authentication Forms

The `AuthForms.tsx` component provides ready-to-use forms:

```tsx
import { SignUpForm, SignInForm, ForgotPasswordForm } from '@/components/AuthForms';

// Use in your components
<SignUpForm />
<SignInForm />
<ForgotPasswordForm />
```

## 📄 Resume Management

### Using the Resume Service

```tsx
import { ResumeService } from '@/services/resumeService';

// Create a new resume
const result = await ResumeService.createResume({
  title: "Software Engineer Resume",
  content: "My professional resume content...",
  name: "John Doe",
  email: "john@example.com",
  education: [
    {
      institution: "University of Technology",
      degree: "Bachelor of Science",
      field: "Computer Science",
      startDate: "2018-09-01",
      endDate: "2022-05-01",
      gpa: "3.8"
    }
  ],
  experience: [
    {
      company: "Tech Corp",
      position: "Software Engineer",
      startDate: "2022-06-01",
      endDate: "2024-01-01",
      description: "Developed web applications using React and Node.js"
    }
  ],
  skills: ["JavaScript", "React", "Node.js", "TypeScript"]
});

if (result.success) {
  console.log('Resume created:', result.data);
} else {
  console.error('Error:', result.error);
}
```

### Resume Components

```tsx
import { ResumeList, ResumeForm } from '@/components/ResumeManager';

// Display all resumes
<ResumeList />

// Create/edit resume form
<ResumeForm onSuccess={() => console.log('Resume saved!')} />
```

## 📊 Skill Reports

### Using the Skill Report Service

```tsx
import { SkillReportService } from '@/services/skillReportService';

// Create a skill report
const result = await SkillReportService.createSkillReport({
  skills: [
    {
      name: "JavaScript",
      level: "advanced",
      category: "Programming",
      yearsOfExperience: 3,
      description: "Strong experience with modern JS frameworks"
    },
    {
      name: "React",
      level: "expert",
      category: "Frontend",
      yearsOfExperience: 4
    }
  ],
  ai_summary: "AI-generated skill analysis..."
});

if (result.success) {
  console.log('Skill report created:', result.data);
}
```

### Skill Report Components

```tsx
import { SkillReportList } from '@/components/SkillReportManager';

// Display all skill reports
<SkillReportList />
```

## 🎯 Complete Dashboard Example

```tsx
import { Dashboard } from '@/components/Dashboard';

function App() {
  return <Dashboard />;
}
```

## 🔧 Error Handling

All services return a consistent result format:

```tsx
interface ServiceResult<T = any> {
  success: boolean;
  data?: T;
  error?: string;
}
```

Example usage:

```tsx
const result = await ResumeService.getResumes();

if (result.success) {
  // Handle success
  setResumes(result.data);
} else {
  // Handle error
  setError(result.error);
}
```

## 🚀 AI Integration

The services include placeholder functions for AI integration:

### Resume Generation

```tsx
// Generate AI resume content
const result = await ResumeService.generateResumeContent({
  name: "John Doe",
  email: "john@example.com",
  education: [...],
  experience: [...],
  skills: [...]
});

if (result.success) {
  setResumeContent(result.data);
}
```

### Skill Analysis

```tsx
// Generate AI skill summary
const result = await SkillReportService.generateSkillSummary(skills);

if (result.success) {
  setSkillSummary(result.data);
}
```

## 🔒 Security Features

- **User Isolation**: All CRUD operations are scoped to the authenticated user
- **Cascade Deletes**: When a user is deleted, all their data is automatically removed
- **Input Validation**: All forms use Zod schemas for validation
- **Error Handling**: Comprehensive error handling with user-friendly messages

## 📱 Responsive Design

All components are built with responsive design using Tailwind CSS and shadcn/ui components.

## 🧪 Testing Examples

### Testing Authentication

```tsx
// Test sign up
const signUpResult = await signUp({
  name: "Test User",
  email: "test@example.com",
  password: "password123"
});

// Test sign in
const signInResult = await signIn({
  email: "test@example.com",
  password: "password123"
});
```

### Testing Resume Operations

```tsx
// Test creating a resume
const createResult = await ResumeService.createResume({
  title: "Test Resume",
  content: "Test content"
});

// Test getting resumes
const getResult = await ResumeService.getResumes();

// Test updating a resume
const updateResult = await ResumeService.updateResume(resumeId, {
  title: "Updated Title"
});

// Test deleting a resume
const deleteResult = await ResumeService.deleteResume(resumeId);
```

## 🔄 State Management

The integration uses React hooks for state management:

- `useAuth()` - Manages authentication state
- Local state in components for loading and error states
- Automatic session persistence through Supabase

## 📈 Performance Optimizations

- Database indexes on foreign keys and frequently queried fields
- Efficient queries with proper filtering by user_id
- Lazy loading of components
- Optimistic updates for better UX

## 🎨 Customization

You can easily customize the components by:

1. Modifying the UI components in the `components/` directory
2. Extending the service classes for additional functionality
3. Adding new validation rules to the Zod schemas
4. Customizing the AI integration functions

## 🚨 Troubleshooting

### Common Issues

1. **Authentication errors**: Check your Supabase configuration in `client.ts`
2. **Database errors**: Ensure you've run the SQL setup commands
3. **Type errors**: Make sure your `types.ts` file matches your database schema
4. **CORS errors**: Configure your Supabase project settings properly

### Debug Mode

Enable debug logging by adding this to your Supabase client:

```tsx
export const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
  auth: {
    storage: localStorage,
    persistSession: true,
    autoRefreshToken: true,
  },
  db: {
    schema: 'public'
  },
  global: {
    headers: {
      'X-Client-Info': 'skill-sprint-pro'
    }
  }
});
```

This integration provides a complete foundation for your SkillSprint SaaS application with authentication, CRUD operations, and AI integration capabilities.
