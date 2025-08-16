import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm, useFieldArray } from 'react-hook-form';
import { toast } from 'sonner';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Badge } from '../components/ui/badge';
import { Separator } from '../components/ui/separator';
import { Loader2, Plus, Trash2, Download, Save, Eye } from 'lucide-react';
import { ModernTemplate } from '../components/resume/templates/Modern';
import { ClassicTemplate } from '../components/resume/templates/Classic';
import { MinimalTemplate } from '../components/resume/templates/Minimal';
import { generateResume } from '../lib/ai';
import { saveResume } from '../services/resumeService';
import { exportResumeToPDF } from '../lib/pdf';
import { useAuth } from '../hooks/useAuth';
import type { ResumeInput, ResumeContent, ResumeStyle } from '../types/resume';

const ResumeBuilder: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedContent, setGeneratedContent] = useState<ResumeContent | null>(null);
  const [selectedTemplate, setSelectedTemplate] = useState<ResumeStyle>('modern');
  const [activeTab, setActiveTab] = useState('form');

  const {
    register,
    control,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<ResumeInput>({
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      location: '',
      summary: '',
      skills: [''],
      experience: [{
        role: '',
        company: '',
        start: '',
        end: '',
        achievements: ['']
      }],
      education: [{
        degree: '',
        school: '',
        start: '',
        end: '',
        gpa: ''
      }],
      extras: [''],
      targetRole: ''
    }
  });

  const {
    fields: skillsFields,
    append: appendSkill,
    remove: removeSkill,
  } = useFieldArray({
    control,
    name: 'skills',
  });

  const {
    fields: experienceFields,
    append: appendExperience,
    remove: removeExperience,
  } = useFieldArray({
    control,
    name: 'experience',
  });

  const {
    fields: educationFields,
    append: appendEducation,
    remove: removeEducation,
  } = useFieldArray({
    control,
    name: 'education',
  });

  const {
    fields: extrasFields,
    append: appendExtra,
    remove: removeExtra,
  } = useFieldArray({
    control,
    name: 'extras',
  });

  const onSubmit = async (data: ResumeInput) => {
    if (!user) {
      toast.error('Please log in to generate resumes');
      return;
    }

    setIsGenerating(true);
    try {
      const content = await generateResume(data);
      setGeneratedContent(content);
      setActiveTab('preview');
      toast.success('Resume generated successfully!');
    } catch (error) {
      console.error('Generation error:', error);
      toast.error('Failed to generate resume. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSaveResume = async () => {
    if (!user || !generatedContent) {
      toast.error('No content to save');
      return;
    }

    try {
      const formData = watch();
      const title = `${formData.targetRole || 'Resume'} - ${formData.name}`;
      
      await saveResume(user.id, title, generatedContent, selectedTemplate);
      toast.success('Resume saved to dashboard!');
      navigate('/dashboard');
    } catch (error) {
      console.error('Save error:', error);
      toast.error('Failed to save resume');
    }
  };

  const handleDownloadPDF = () => {
    if (!generatedContent) {
      toast.error('No content to download');
      return;
    }

    try {
      exportResumeToPDF(generatedContent, selectedTemplate);
      toast.success('PDF downloaded successfully!');
    } catch (error) {
      console.error('PDF export error:', error);
      toast.error('Failed to generate PDF');
    }
  };

  const renderTemplate = () => {
    if (!generatedContent) return null;

    switch (selectedTemplate) {
      case 'modern':
        return <ModernTemplate content={generatedContent} />;
      case 'classic':
        return <ClassicTemplate content={generatedContent} />;
      case 'minimal':
        return <MinimalTemplate content={generatedContent} />;
      default:
        return <ModernTemplate content={generatedContent} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">AI Resume Builder</h1>
          <p className="text-gray-600">Create professional, ATS-optimized resumes with AI assistance</p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="form">Resume Form</TabsTrigger>
            <TabsTrigger value="preview" disabled={!generatedContent}>
              Preview & Export
            </TabsTrigger>
          </TabsList>

          <TabsContent value="form" className="space-y-6">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {/* Personal Information */}
              <Card>
                <CardHeader>
                  <CardTitle>Personal Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Full Name *
                      </label>
                      <Input
                        {...register('name', { required: 'Name is required' })}
                        placeholder="John Doe"
                      />
                      {errors.name && (
                        <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Email *
                      </label>
                      <Input
                        {...register('email', { 
                          required: 'Email is required',
                          pattern: {
                            value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                            message: 'Invalid email address'
                          }
                        })}
                        placeholder="john@example.com"
                      />
                      {errors.email && (
                        <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Phone
                      </label>
                      <Input
                        {...register('phone')}
                        placeholder="+1 (555) 123-4567"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Location
                      </label>
                      <Input
                        {...register('location')}
                        placeholder="San Francisco, CA"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Target Role
                    </label>
                    <Input
                      {...register('targetRole')}
                      placeholder="Software Engineer"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Professional Summary
                    </label>
                    <Textarea
                      {...register('summary')}
                      placeholder="Brief overview of your professional background and career objectives..."
                      rows={3}
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Skills */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    Skills
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => appendSkill('')}
                    >
                      <Plus className="w-4 h-4 mr-1" />
                      Add Skill
                    </Button>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {skillsFields.map((field, index) => (
                    <div key={field.id} className="flex gap-2">
                      <Input
                        {...register(`skills.${index}` as const)}
                        placeholder="e.g., JavaScript, React, Node.js"
                      />
                      {skillsFields.length > 1 && (
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => removeSkill(index)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      )}
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Experience */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    Work Experience
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => appendExperience({
                        role: '',
                        company: '',
                        start: '',
                        end: '',
                        achievements: ['']
                      })}
                    >
                      <Plus className="w-4 h-4 mr-1" />
                      Add Experience
                    </Button>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {experienceFields.map((field, index) => (
                    <div key={field.id} className="border border-gray-200 rounded-lg p-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Job Title
                          </label>
                          <Input
                            {...register(`experience.${index}.role` as const)}
                            placeholder="Software Engineer"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Company
                          </label>
                          <Input
                            {...register(`experience.${index}.company` as const)}
                            placeholder="Tech Corp"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Start Date
                          </label>
                          <Input
                            {...register(`experience.${index}.start` as const)}
                            placeholder="Jan 2020"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            End Date
                          </label>
                          <Input
                            {...register(`experience.${index}.end` as const)}
                            placeholder="Present"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Key Achievements
                        </label>
                        <Textarea
                          {...register(`experience.${index}.achievements` as const)}
                          placeholder="Describe your key achievements and responsibilities..."
                          rows={3}
                        />
                      </div>
                      {experienceFields.length > 1 && (
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => removeExperience(index)}
                          className="mt-2"
                        >
                          <Trash2 className="w-4 h-4 mr-1" />
                          Remove Experience
                        </Button>
                      )}
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Education */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    Education
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => appendEducation({
                        degree: '',
                        school: '',
                        start: '',
                        end: '',
                        gpa: ''
                      })}
                    >
                      <Plus className="w-4 h-4 mr-1" />
                      Add Education
                    </Button>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {educationFields.map((field, index) => (
                    <div key={field.id} className="border border-gray-200 rounded-lg p-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Degree
                          </label>
                          <Input
                            {...register(`education.${index}.degree` as const)}
                            placeholder="Bachelor of Science"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            School
                          </label>
                          <Input
                            {...register(`education.${index}.school` as const)}
                            placeholder="University Name"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Start Date
                          </label>
                          <Input
                            {...register(`education.${index}.start` as const)}
                            placeholder="2016"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            End Date
                          </label>
                          <Input
                            {...register(`education.${index}.end` as const)}
                            placeholder="2020"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            GPA (Optional)
                          </label>
                          <Input
                            {...register(`education.${index}.gpa` as const)}
                            placeholder="3.8"
                          />
                        </div>
                      </div>
                      {educationFields.length > 1 && (
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => removeEducation(index)}
                          className="mt-2"
                        >
                          <Trash2 className="w-4 h-4 mr-1" />
                          Remove Education
                        </Button>
                      )}
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Additional Information */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    Additional Information
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => appendExtra('')}
                    >
                      <Plus className="w-4 h-4 mr-1" />
                      Add Item
                    </Button>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {extrasFields.map((field, index) => (
                    <div key={field.id} className="flex gap-2">
                      <Input
                        {...register(`extras.${index}` as const)}
                        placeholder="e.g., Certifications, Awards, Languages"
                      />
                      {extrasFields.length > 1 && (
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => removeExtra(index)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      )}
                    </div>
                  ))}
                </CardContent>
              </Card>

              <div className="flex justify-center">
                <Button
                  type="submit"
                  size="lg"
                  disabled={isGenerating}
                  className="px-8"
                >
                  {isGenerating ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Generating Resume...
                    </>
                  ) : (
                    'Generate Resume'
                  )}
                </Button>
              </div>
            </form>
          </TabsContent>

          <TabsContent value="preview" className="space-y-6">
            {generatedContent && (
              <>
                {/* Template Selection */}
                <Card>
                  <CardHeader>
                    <CardTitle>Choose Template</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex gap-2">
                      {(['modern', 'classic', 'minimal'] as ResumeStyle[]).map((style) => (
                        <Button
                          key={style}
                          variant={selectedTemplate === style ? 'default' : 'outline'}
                          onClick={() => setSelectedTemplate(style)}
                          className="capitalize"
                        >
                          {style}
                        </Button>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Action Buttons */}
                <div className="flex gap-4 justify-center">
                  <Button onClick={handleSaveResume} variant="outline">
                    <Save className="w-4 h-4 mr-2" />
                    Save to Dashboard
                  </Button>
                  <Button onClick={handleDownloadPDF}>
                    <Download className="w-4 h-4 mr-2" />
                    Download PDF
                  </Button>
                </div>

                {/* Resume Preview */}
                <div className="bg-white rounded-lg shadow-lg p-6">
                  {renderTemplate()}
                </div>
              </>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default ResumeBuilder;
