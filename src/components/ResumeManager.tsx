import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { ResumeService, ResumeData, Education, Experience } from '@/services/resumeService';
import { Loader2, Plus, Edit, Trash2, FileText, Download } from 'lucide-react';

const resumeSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  content: z.string().optional(),
  name: z.string().optional(),
  email: z.string().email('Invalid email').optional().or(z.literal('')),
  education: z.array(z.object({
    institution: z.string(),
    degree: z.string(),
    field: z.string(),
    startDate: z.string(),
    endDate: z.string().optional(),
    gpa: z.string().optional(),
    description: z.string().optional(),
  })).optional(),
  experience: z.array(z.object({
    company: z.string(),
    position: z.string(),
    startDate: z.string(),
    endDate: z.string().optional(),
    description: z.string(),
    achievements: z.array(z.string()).optional(),
  })).optional(),
  skills: z.array(z.string()).optional(),
});

type ResumeFormData = z.infer<typeof resumeSchema>;

export function ResumeList() {
  const [resumes, setResumes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadResumes();
  }, []);

  const loadResumes = async () => {
    setLoading(true);
    setError(null);

    try {
      const result = await ResumeService.getResumes();
      if (result.success) {
        setResumes(result.data || []);
      } else {
        setError(result.error || 'Failed to load resumes');
      }
    } catch (err) {
      setError('An unexpected error occurred');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this resume?')) return;

    try {
      const result = await ResumeService.deleteResume(id);
      if (result.success) {
        setResumes(resumes.filter(resume => resume.id !== id));
      } else {
        setError(result.error || 'Failed to delete resume');
      }
    } catch (err) {
      setError('An unexpected error occurred');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center p-8">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {error && (
        <Alert variant="destructive">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">My Resumes</h2>
        <ResumeForm onSuccess={loadResumes} />
      </div>

      {resumes.length === 0 ? (
        <Card>
          <CardContent className="p-8 text-center">
            <FileText className="h-12 w-12 mx-auto text-gray-400 mb-4" />
            <h3 className="text-lg font-semibold mb-2">No resumes yet</h3>
            <p className="text-gray-600 mb-4">Create your first professional resume to get started</p>
            <ResumeForm onSuccess={loadResumes} />
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {resumes.map((resume) => (
            <Card key={resume.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-lg">{resume.title}</CardTitle>
                    <CardDescription>
                      Created {new Date(resume.created_at).toLocaleDateString()}
                    </CardDescription>
                  </div>
                  <div className="flex gap-2">
                    <ResumeForm resume={resume} onSuccess={loadResumes} />
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleDelete(resume.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600 line-clamp-3">
                  {resume.content || 'No content yet'}
                </p>
                <div className="mt-4 flex gap-2">
                  <Button variant="outline" size="sm">
                    <Download className="h-4 w-4 mr-2" />
                    Export
                  </Button>
                  <Button variant="outline" size="sm">
                    <Edit className="h-4 w-4 mr-2" />
                    Edit
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

export function ResumeForm({ 
  resume, 
  onSuccess 
}: { 
  resume?: any; 
  onSuccess: () => void; 
}) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isOpen, setIsOpen] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
  } = useForm<ResumeFormData>({
    resolver: zodResolver(resumeSchema),
  });

  useEffect(() => {
    if (resume) {
      setValue('title', resume.title);
      setValue('content', resume.content);
    }
  }, [resume, setValue]);

  const onSubmit = async (data: ResumeFormData) => {
    setIsLoading(true);
    setError(null);

    try {
      let result;
      if (resume) {
        result = await ResumeService.updateResume(resume.id, data);
      } else {
        result = await ResumeService.createResume(data);
      }

      if (result.success) {
        setIsOpen(false);
        reset();
        onSuccess();
      } else {
        setError(result.error || 'Failed to save resume');
      }
    } catch (err) {
      setError('An unexpected error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  const generateContent = async () => {
    const formData = {
      name: 'John Doe',
      email: 'john@example.com',
      education: [
        {
          institution: 'University of Technology',
          degree: 'Bachelor of Science',
          field: 'Computer Science',
          startDate: '2018-09-01',
          endDate: '2022-05-01',
          gpa: '3.8',
          description: 'Graduated with honors',
        },
      ] as Education[],
      experience: [
        {
          company: 'Tech Corp',
          position: 'Software Engineer',
          startDate: '2022-06-01',
          endDate: '2024-01-01',
          description: 'Developed web applications using React and Node.js',
          achievements: ['Led team of 3 developers', 'Improved performance by 40%'],
        },
      ] as Experience[],
      skills: ['JavaScript', 'React', 'Node.js', 'TypeScript', 'PostgreSQL'],
    };

    try {
      const result = await ResumeService.generateResumeContent(formData);
      if (result.success && result.data) {
        setValue('content', result.data);
      }
    } catch (err) {
      setError('Failed to generate content');
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant={resume ? "outline" : "default"} size={resume ? "sm" : "default"}>
          {resume ? (
            <>
              <Edit className="h-4 w-4 mr-2" />
              Edit
            </>
          ) : (
            <>
              <Plus className="h-4 w-4 mr-2" />
              New Resume
            </>
          )}
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{resume ? 'Edit Resume' : 'Create New Resume'}</DialogTitle>
          <DialogDescription>
            {resume ? 'Update your resume information' : 'Create a new professional resume'}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {error && (
            <Alert variant="destructive">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <div className="space-y-2">
            <Label htmlFor="title">Resume Title</Label>
            <Input
              id="title"
              {...register('title')}
              placeholder="e.g., Software Engineer Resume"
              disabled={isLoading}
            />
            {errors.title && (
              <p className="text-sm text-red-500">{errors.title.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="content">Content</Label>
            <div className="space-y-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={generateContent}
                disabled={isLoading}
              >
                Generate AI Content
              </Button>
              <Textarea
                id="content"
                {...register('content')}
                placeholder="Enter your resume content or use AI generation..."
                rows={10}
                disabled={isLoading}
              />
            </div>
            {errors.content && (
              <p className="text-sm text-red-500">{errors.content.message}</p>
            )}
          </div>

          <div className="flex justify-end gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => setIsOpen(false)}
              disabled={isLoading}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Saving...
                </>
              ) : (
                resume ? 'Update Resume' : 'Create Resume'
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

